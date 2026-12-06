import { z } from "@/lib/zod";
import type { AuthTokenType } from "@/generated/prisma/client";
import { prisma } from "../db";
import { AppError, parseOrThrow } from "../errors";
import { hashPassword, verifyPassword, dummyVerify } from "../auth/password";
import { randomToken, sha256 } from "../auth/crypto";
import { createSession, revokeAllSessions } from "../auth/session";
import { rateLimit } from "../rate-limit";
import { enqueueEmail, forgetRecipient, kickOutbox } from "../email/outbox";
import { audit } from "../audit";
import { env } from "../env";
import { isValidTimeZone } from "@/lib/time";
import { MIN_AGE, TERMS_VERSION } from "@/lib/legal";
import { lockNotebook } from "./notebook-sync";

export const passwordSchema = z
  .string()
  .min(10, "Use at least 10 characters.")
  .max(128, "Use at most 128 characters.")
  .refine((p) => /[a-zA-Z]/.test(p) && /[0-9]/.test(p), "Include at least one letter and one number.");

const emailSchema = z.string().trim().toLowerCase().email("Enter a valid email address.").max(254);

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: emailSchema,
  password: passwordSchema,
  timezone: z
    .string()
    .default("Asia/Kolkata")
    .refine((tz) => isValidTimeZone(tz), "Invalid timezone."),
  acceptTerms: z.literal(true, { error: "You must accept the terms and privacy policy." }),
  confirmAge: z.literal(true, { error: `You must be ${MIN_AGE} or older to create an account.` }),
});

const TOKEN_TTL: Record<AuthTokenType, number> = {
  EMAIL_VERIFY: 5 * 60 * 1000, // 5 minutes (maintainer, WI-038)
  PASSWORD_RESET: 3600 * 1000,
};

async function issueToken(userId: string, type: AuthTokenType) {
  const raw = randomToken(32);
  // Invalidate previous unused tokens of the same type.
  await prisma.authToken.updateMany({ where: { userId, type, usedAt: null }, data: { usedAt: new Date() } });
  await prisma.authToken.create({
    data: { userId, type, tokenHash: sha256(raw), expiresAt: new Date(Date.now() + TOKEN_TTL[type]) },
  });
  return raw;
}

async function consumeToken(raw: string, type: AuthTokenType) {
  if (!raw || raw.length > 100) throw new AppError("BAD_REQUEST", "This link is invalid or has expired.");
  const token = await prisma.authToken.findUnique({ where: { tokenHash: sha256(raw) } });
  if (!token || token.type !== type || token.usedAt || token.expiresAt < new Date()) {
    throw new AppError("BAD_REQUEST", "This link is invalid or has expired.");
  }
  const claimed = await prisma.authToken.updateMany({
    where: { id: token.id, usedAt: null },
    data: { usedAt: new Date() },
  });
  if (claimed.count === 0) throw new AppError("BAD_REQUEST", "This link is invalid or has expired.");
  return token;
}

export async function sendVerificationEmail(userId: string) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (user.emailVerifiedAt) return;
  const raw = await issueToken(user.id, "EMAIL_VERIFY");
  await enqueueEmail(prisma, {
    to: user.email,
    template: "verify-email",
    payload: { name: user.name, link: `${env().APP_URL}/verify-email?token=${raw}` },
  });
  kickOutbox();
}

export async function register(input: unknown, ctx: { ip: string; userAgent?: string | null }) {
  const data = parseOrThrow(registerSchema, input);
  await rateLimit(`register:ip:${ctx.ip}`, 10, 3600);
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    throw new AppError(
      "CONFLICT",
      "An account with this email already exists. Try signing in or resetting your password.",
      {
        email: "An account with this email already exists.",
      },
    );
  }
  const now = new Date();
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash: await hashPassword(data.password),
      timezone: data.timezone,
      termsAcceptedAt: now,
      termsVersion: TERMS_VERSION,
      ageConfirmedAt: now,
    },
  });
  await audit({ actorId: user.id, action: "user.register", entityType: "User", entityId: user.id });
  await sendVerificationEmail(user.id);
  const session = await createSession(user.id, user.role, ctx.userAgent);
  return { user, session };
}

export async function login(input: unknown, ctx: { ip: string; userAgent?: string | null }) {
  const data = parseOrThrow(
    z.object({ email: emailSchema, password: z.string().min(1, "Enter your password.").max(128) }),
    input,
  );
  await rateLimit(`login:ip:${ctx.ip}`, 30, 900);
  await rateLimit(`login:email:${data.email}`, 8, 900);
  const user = await prisma.user.findUnique({ where: { email: data.email } });
  const generic = new AppError("UNAUTHENTICATED", "Incorrect email or password.");
  if (!user) {
    await dummyVerify(data.password);
    throw generic;
  }
  if (!(await verifyPassword(user.passwordHash, data.password))) throw generic;
  if (user.status === "SUSPENDED")
    throw new AppError("FORBIDDEN", "This account is suspended. Please contact support.");
  if (user.status === "DELETED") throw generic;
  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  const session = await createSession(user.id, user.role, ctx.userAgent);
  return { user, session };
}

export async function verifyEmail(rawToken: string) {
  const token = await consumeToken(rawToken, "EMAIL_VERIFY");
  await prisma.user.update({ where: { id: token.userId }, data: { emailVerifiedAt: new Date() } });
  await audit({ actorId: token.userId, action: "user.verify_email", entityType: "User", entityId: token.userId });
}

export async function resendVerification(userId: string) {
  // 6 an hour: with 5-minute links, a student may need a few tries.
  await rateLimit(`verify-resend:${userId}`, 6, 3600);
  await sendVerificationEmail(userId);
}

/** Always succeeds from the caller's perspective to avoid account enumeration. */
export async function requestPasswordReset(input: unknown, ctx: { ip: string }) {
  const { email } = parseOrThrow(z.object({ email: emailSchema }), input);
  await rateLimit(`reset:ip:${ctx.ip}`, 10, 3600);
  await rateLimit(`reset:email:${email}`, 3, 3600);
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || user.status === "DELETED") return;
  const raw = await issueToken(user.id, "PASSWORD_RESET");
  await enqueueEmail(prisma, {
    to: user.email,
    template: "password-reset",
    payload: { name: user.name, link: `${env().APP_URL}/reset-password?token=${raw}` },
  });
  kickOutbox();
}

export async function resetPassword(input: unknown) {
  const data = parseOrThrow(z.object({ token: z.string().min(1), password: passwordSchema }), input);
  const token = await consumeToken(data.token, "PASSWORD_RESET");
  await prisma.user.update({
    where: { id: token.userId },
    // A successful reset via the emailed link also proves email ownership.
    data: { passwordHash: await hashPassword(data.password), emailVerifiedAt: new Date() },
  });
  await revokeAllSessions(token.userId);
  await audit({ actorId: token.userId, action: "user.password_reset", entityType: "User", entityId: token.userId });
}

export async function changePassword(userId: string, sessionId: string, input: unknown) {
  const data = parseOrThrow(
    z.object({ currentPassword: z.string().min(1, "Enter your current password."), newPassword: passwordSchema }),
    input,
  );
  await rateLimit(`change-password:${userId}`, 5, 900);
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (!(await verifyPassword(user.passwordHash, data.currentPassword))) {
    throw new AppError("VALIDATION", "Current password is incorrect.", {
      currentPassword: "Current password is incorrect.",
    });
  }
  await prisma.user.update({ where: { id: userId }, data: { passwordHash: await hashPassword(data.newPassword) } });
  await revokeAllSessions(userId, sessionId);
  await audit({ actorId: userId, action: "user.password_change", entityType: "User", entityId: userId });
}

export const profileSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  displayName: z
    .string()
    .trim()
    .max(40)
    .optional()
    .transform((v) => v || null),
  showOnLeaderboard: z.coerce.boolean().default(false),
  timezone: z.string().refine((tz) => isValidTimeZone(tz), "Invalid timezone."),
  emailReminders: z.coerce.boolean().default(false),
  reminderLeadHours: z.coerce.number().int().min(1, "Minimum 1 hour.").max(168, "Maximum 7 days (168 hours)."),
});

export async function updateProfile(userId: string, input: unknown) {
  const data = parseOrThrow(profileSchema, input);
  await prisma.user.update({ where: { id: userId }, data });
}

export async function requestAccountDeletion(userId: string, input: unknown) {
  const { password, reason } = parseOrThrow(
    z.object({ password: z.string().min(1, "Confirm with your password."), reason: z.string().max(500).optional() }),
    input,
  );
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (!(await verifyPassword(user.passwordHash, password))) {
    throw new AppError("VALIDATION", "Password is incorrect.", { password: "Password is incorrect." });
  }
  if (user.status === "DELETION_REQUESTED") return;
  await prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: { status: "DELETION_REQUESTED", deletionRequestedAt: new Date() },
    });
    await tx.supportRequest.create({
      data: {
        userId,
        category: "ACCOUNT_DELETION",
        subject: "Account deletion request",
        message: reason?.trim() || "Student requested account deletion from profile settings.",
      },
    });
    await enqueueEmail(tx, {
      to: user.email,
      template: "account-deletion",
      payload: { name: user.name, stage: "requested" },
    });
    await audit({ actorId: userId, action: "user.deletion_requested", entityType: "User", entityId: userId }, tx);
  });
  kickOutbox();
}

export async function cancelAccountDeletion(userId: string) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (user.status !== "DELETION_REQUESTED") return;
  await prisma.$transaction(async (tx) => {
    await tx.user.update({ where: { id: userId }, data: { status: "ACTIVE", deletionRequestedAt: null } });
    await tx.supportRequest.updateMany({
      where: { userId, category: "ACCOUNT_DELETION", status: { in: ["OPEN", "IN_PROGRESS"] } },
      data: { status: "CLOSED" },
    });
    await enqueueEmail(tx, {
      to: user.email,
      template: "account-deletion",
      payload: { name: user.name, stage: "cancelled" },
    });
    await audit({ actorId: userId, action: "user.deletion_cancelled", entityType: "User", entityId: userId }, tx);
  });
  kickOutbox();
}

/**
 * Admin-processed deletion: anonymises personal data, support text and the email log, and removes sessions; attempts'
 * personal linkage stays only via the anonymised user row. Orders/payments are retained
 * (minimal fields) for tax/legal record keeping.
 */
export async function processAccountDeletion(actorId: string, userId: string) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (user.status === "DELETED") return;
  if (user.status !== "DELETION_REQUESTED")
    throw new AppError("CONFLICT", "The user has not requested account deletion.");
  if (user.role !== "STUDENT") throw new AppError("BAD_REQUEST", "Remove staff roles before deleting a staff account.");
  const originalEmail = user.email;
  await prisma.$transaction(async (tx) => {
    await lockNotebook(tx, userId); // before the user row, in the same order as finalizeAttempt
    await tx.user.update({
      where: { id: userId },
      data: {
        status: "DELETED",
        deletedAt: new Date(),
        email: `deleted+${userId}@invalid.local`,
        name: "Deleted user",
        displayName: null,
        showOnLeaderboard: false,
        emailReminders: false,
        passwordHash: await hashPassword(randomToken(24)),
      },
    });
    await tx.session.deleteMany({ where: { userId } });
    await tx.authToken.deleteMany({ where: { userId } });
    await tx.notification.deleteMany({ where: { userId } });
    await tx.scheduleSubscription.deleteMany({ where: { userId } });
    await tx.studentQuestion.deleteMany({ where: { userId } });
    await tx.supportRequest.updateMany({
      where: { userId, category: "ACCOUNT_DELETION", status: { in: ["OPEN", "IN_PROGRESS"] } },
      data: { status: "RESOLVED" },
    });
    // Free text can identify the person, including staff replies that quote them.
    await tx.supportRequest.updateMany({ where: { userId }, data: { subject: "[removed]", message: "[removed]" } });
    await tx.supportReply.updateMany({ where: { request: { userId } }, data: { body: "[removed]" } });
    await forgetRecipient(tx, originalEmail); // before queueing the confirmation below
    await enqueueEmail(tx, {
      to: originalEmail,
      template: "account-deletion",
      payload: { name: user.name, stage: "completed" },
    });
    await audit({ actorId, action: "user.deleted", entityType: "User", entityId: userId }, tx);
  });
  kickOutbox();
}
