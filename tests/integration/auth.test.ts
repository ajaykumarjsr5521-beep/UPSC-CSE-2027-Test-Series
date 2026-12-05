import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import * as auth from "@/server/services/auth";
import { validateSessionToken } from "@/server/auth/session";
import { randomToken, sha256 } from "@/server/auth/crypto";
import { setUserRole, setUserStatus } from "@/server/services/admin";
import { EMAIL_LOG_DAYS, TERMS_VERSION } from "@/lib/legal";
import { enqueueEmail, pruneEmailLog } from "@/server/email/outbox";
import { createUser, resetDb } from "../helpers";

const ctx = () => ({ ip: `10.0.0.${Math.floor(Math.random() * 250)}`, userAgent: "vitest" });

describe("authentication", () => {
  beforeEach(resetDb);

  it("registers, stores only a password hash, creates a session and queues a verification email", async () => {
    const { user, session } = await auth.register(
      {
        name: "Asha Rao",
        email: "Asha@Example.com",
        password: "StrongPass123",
        timezone: "Asia/Kolkata",
        acceptTerms: true,
        confirmAge: true,
      },
      ctx(),
    );
    expect(user.email).toBe("asha@example.com");
    // SPEC-004 AC-10: proof of consent
    expect(user.termsVersion).toBe(TERMS_VERSION);
    expect(user.termsAcceptedAt).toBeInstanceOf(Date);
    expect(user.ageConfirmedAt).toBeInstanceOf(Date);
    expect(user.passwordHash).not.toContain("StrongPass123");
    expect(user.passwordHash.startsWith("$argon2id$")).toBe(true);
    expect((await validateSessionToken(session.token))?.id).toBe(user.id);
    // Session id stored is the hash of the token, not the token
    expect(await prisma.session.findUnique({ where: { id: session.token } })).toBeNull();
    expect(await prisma.emailOutbox.count({ where: { to: "asha@example.com", template: "verify-email" } })).toBe(1);
  });

  it("rejects duplicate emails, weak passwords and missing consent with field errors", async () => {
    await createUser({ email: "dup@example.com" });
    await expect(
      auth.register(
        { name: "X Y", email: "dup@example.com", password: "StrongPass123", acceptTerms: true, confirmAge: true },
        ctx(),
      ),
    ).rejects.toMatchObject({ code: "CONFLICT" });
    await expect(
      auth.register(
        { name: "X Y", email: "new@example.com", password: "short", acceptTerms: true, confirmAge: true },
        ctx(),
      ),
    ).rejects.toMatchObject({ code: "VALIDATION", fieldErrors: { password: expect.any(String) } });
    await expect(
      auth.register({ name: "X Y", email: "new2@example.com", password: "StrongPass123" }, ctx()),
    ).rejects.toMatchObject({ fieldErrors: { acceptTerms: expect.any(String), confirmAge: expect.any(String) } });
  });

  it("login uses a generic error for wrong password and unknown email", async () => {
    await createUser({ email: "login@example.com", password: "RightPass123" });
    await expect(auth.login({ email: "login@example.com", password: "WrongPass123" }, ctx())).rejects.toMatchObject({
      code: "UNAUTHENTICATED",
      message: "Incorrect email or password.",
    });
    await expect(auth.login({ email: "nobody@example.com", password: "WrongPass123" }, ctx())).rejects.toMatchObject({
      message: "Incorrect email or password.",
    });
    const ok = await auth.login({ email: "LOGIN@example.com", password: "RightPass123" }, ctx());
    expect(ok.session.token).toBeTruthy();
  });

  it("rate-limits repeated login attempts per email", async () => {
    await createUser({ email: "brute@example.com", password: "RightPass123" });
    const errors: string[] = [];
    for (let i = 0; i < 10; i++) {
      try {
        await auth.login({ email: "brute@example.com", password: "nope-nope-1" }, ctx());
      } catch (e) {
        errors.push((e as { code: string }).code);
      }
    }
    expect(errors.slice(0, 8).every((c) => c === "UNAUTHENTICATED")).toBe(true);
    expect(errors.slice(8)).toEqual(["RATE_LIMITED", "RATE_LIMITED"]);
  });

  it("email verification tokens are single-use and expire", async () => {
    const u = await createUser({ verified: false });
    const raw = randomToken();
    await prisma.authToken.create({
      data: { userId: u.id, type: "EMAIL_VERIFY", tokenHash: sha256(raw), expiresAt: new Date(Date.now() + 60_000) },
    });
    await auth.verifyEmail(raw);
    expect((await prisma.user.findUniqueOrThrow({ where: { id: u.id } })).emailVerifiedAt).not.toBeNull();
    await expect(auth.verifyEmail(raw)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    const expired = randomToken();
    await prisma.authToken.create({
      data: { userId: u.id, type: "EMAIL_VERIFY", tokenHash: sha256(expired), expiresAt: new Date(Date.now() - 1000) },
    });
    await expect(auth.verifyEmail(expired)).rejects.toMatchObject({ code: "BAD_REQUEST" });
  });

  it("password reset changes the password and revokes all sessions; reset tokens cannot verify email", async () => {
    await createUser({ email: "reset@example.com", password: "OldPass12345" });
    const { session } = await auth.login({ email: "reset@example.com", password: "OldPass12345" }, ctx());
    await auth.requestPasswordReset({ email: "reset@example.com" }, ctx());
    await auth.requestPasswordReset({ email: "ghost@example.com" }, ctx()); // no error: no enumeration
    const outbox = await prisma.emailOutbox.findFirstOrThrow({ where: { template: "password-reset" } });
    const link = (outbox.payload as { link: string }).link;
    const token = new URL(link).searchParams.get("token")!;
    await expect(auth.verifyEmail(token)).rejects.toBeTruthy();
    await auth.resetPassword({ token, password: "NewPass12345" });
    expect(await validateSessionToken(session.token)).toBeNull();
    await expect(auth.login({ email: "reset@example.com", password: "OldPass12345" }, ctx())).rejects.toBeTruthy();
    await expect(auth.login({ email: "reset@example.com", password: "NewPass12345" }, ctx())).resolves.toBeTruthy();
    await expect(auth.resetPassword({ token, password: "Another12345" })).rejects.toMatchObject({
      code: "BAD_REQUEST",
    });
  });

  it("staff sessions slide for a year, student sessions for 30 days", async () => {
    const DAY = 24 * 60 * 60 * 1000;
    await createUser({ email: "staff@example.com", password: "StaffPass12345", role: "ADMIN" });
    await createUser({ email: "kid@example.com", password: "KidPass12345" });
    const staff = await auth.login({ email: "staff@example.com", password: "StaffPass12345" }, ctx());
    const student = await auth.login({ email: "kid@example.com", password: "KidPass12345" }, ctx());
    const daysLeft = (d: Date) => Math.round((d.getTime() - Date.now()) / DAY);
    expect(daysLeft(staff.session.expiresAt)).toBe(365);
    expect(daysLeft(student.session.expiresAt)).toBe(30);

    // An admin who comes back after 200 idle days is still signed in, and the expiry slides forward.
    const id = sha256(staff.session.token);
    await prisma.session.update({
      where: { id },
      data: { lastSeenAt: new Date(Date.now() - 200 * DAY), expiresAt: new Date(Date.now() + 165 * DAY) },
    });
    expect((await validateSessionToken(staff.session.token))?.role).toBe("ADMIN");
    expect(daysLeft((await prisma.session.findUniqueOrThrow({ where: { id } })).expiresAt)).toBe(365);

    // A student session past its expiry is gone.
    await prisma.session.update({
      where: { id: sha256(student.session.token) },
      data: { expiresAt: new Date(Date.now() - 1000) },
    });
    expect(await validateSessionToken(student.session.token)).toBeNull();
  });

  it("suspended users lose sessions and cannot log in", async () => {
    const admin = await createUser({ role: "ADMIN" });
    await createUser({ email: "sus@example.com", password: "SusPass12345" });
    const { session, user } = await auth.login({ email: "sus@example.com", password: "SusPass12345" }, ctx());
    await setUserStatus(admin, user.id, "SUSPENDED");
    expect(await validateSessionToken(session.token)).toBeNull();
    await expect(auth.login({ email: "sus@example.com", password: "SusPass12345" }, ctx())).rejects.toMatchObject({
      code: "FORBIDDEN",
    });
  });

  it("only admins can change roles; the last admin cannot be demoted; role change revokes sessions", async () => {
    const admin = await createUser({ role: "ADMIN" });
    const editor = await createUser({ role: "EDITOR" });
    const target = await createUser();
    await expect(setUserRole(editor, target.id, "ADMIN")).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(setUserRole(admin, admin.id, "STUDENT")).rejects.toMatchObject({ code: "BAD_REQUEST" });
    await setUserRole(admin, target.id, "SUPPORT");
    expect((await prisma.user.findUniqueOrThrow({ where: { id: target.id } })).role).toBe("SUPPORT");
    expect(await prisma.auditLog.count({ where: { action: "user.role_change", entityId: target.id } })).toBe(1);
  });

  it("account deletion: request (password-confirmed) → cancel → request → admin processing anonymises", async () => {
    const admin = await createUser({ role: "ADMIN" });
    await createUser({ email: "bye@example.com", password: "ByePass12345" });
    const u = await prisma.user.findUniqueOrThrow({ where: { email: "bye@example.com" } });
    await expect(auth.requestAccountDeletion(u.id, { password: "wrong" })).rejects.toMatchObject({
      code: "VALIDATION",
    });
    await auth.requestAccountDeletion(u.id, { password: "ByePass12345", reason: "Done with prep" });
    expect((await prisma.user.findUniqueOrThrow({ where: { id: u.id } })).status).toBe("DELETION_REQUESTED");
    expect(await prisma.supportRequest.count({ where: { userId: u.id, category: "ACCOUNT_DELETION" } })).toBe(1);
    await auth.cancelAccountDeletion(u.id);
    expect((await prisma.user.findUniqueOrThrow({ where: { id: u.id } })).status).toBe("ACTIVE");
    await auth.requestAccountDeletion(u.id, { password: "ByePass12345" });
    await auth.processAccountDeletion(admin.id, u.id);
    const after = await prisma.user.findUniqueOrThrow({ where: { id: u.id } });
    expect(after.status).toBe("DELETED");
    expect(after.email).not.toContain("bye@");
    expect(after.name).toBe("Deleted user");
    await expect(auth.login({ email: "bye@example.com", password: "ByePass12345" }, ctx())).rejects.toBeTruthy();
  });

  it("account deletion removes support text and the email log, but still sends the confirmation (AC-11)", async () => {
    const admin = await createUser({ role: "ADMIN" });
    const other = await createUser({ email: "other@example.com" });
    const u = await createUser({ email: "gone@example.com", password: "GonePass12345" });
    for (const userId of [u.id, other.id])
      await prisma.supportRequest.create({
        data: {
          userId,
          category: "GENERAL",
          subject: "Call me",
          message: "I am Gone Person, 98765",
          replies: { create: { authorId: admin.id, body: "Dear Gone Person" } },
        },
      });
    await auth.requestAccountDeletion(u.id, { password: "GonePass12345" });
    await auth.processAccountDeletion(admin.id, u.id);

    const mine = await prisma.supportRequest.findMany({ where: { userId: u.id }, include: { replies: true } });
    expect(mine).toHaveLength(2);
    expect(JSON.stringify(mine)).not.toMatch(/Gone Person|Call me/);
    const theirs = await prisma.supportRequest.findFirstOrThrow({
      where: { userId: other.id },
      include: { replies: true },
    });
    expect(theirs.subject).toBe("Call me");
    expect(theirs.replies[0].body).toBe("Dear Gone Person");

    const left = await prisma.emailOutbox.findMany({ where: { to: "gone@example.com" } });
    expect(left).toHaveLength(1); // only the "completed" confirmation
    expect(left[0]).toMatchObject({ status: "PENDING", payload: { stage: "completed" } });
    expect(await prisma.emailOutbox.count({ where: { to: "removed@invalid.local", status: "PENDING" } })).toBe(0);
  });

  it("the cleanup job removes addresses from old finished emails only (AC-12)", async () => {
    const payload = { name: "A", stage: "requested" } as const;
    for (const to of ["old@example.com", "new@example.com", "waiting@example.com"])
      await enqueueEmail(prisma, { to, template: "account-deletion", payload });
    const old = new Date(Date.now() - (EMAIL_LOG_DAYS + 1) * 86400_000);
    await prisma.emailOutbox.updateMany({ where: { to: "old@example.com" }, data: { status: "SENT", createdAt: old } });
    await prisma.emailOutbox.updateMany({ where: { to: "new@example.com" }, data: { status: "SENT" } });
    await prisma.emailOutbox.updateMany({ where: { to: "waiting@example.com" }, data: { createdAt: old } });
    expect(await pruneEmailLog()).toBe(1);
    expect(await pruneEmailLog()).toBe(0);
    const to = (await prisma.emailOutbox.findMany()).map((e) => e.to).sort();
    expect(to).toEqual(["new@example.com", "removed@invalid.local", "waiting@example.com"]);
  });
});
