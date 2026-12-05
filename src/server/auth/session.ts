import type { Role, UserStatus } from "@/generated/prisma/client";
import { prisma } from "../db";
import { randomToken, sha256 } from "./crypto";

export { SESSION_COOKIE } from "./cookie";
const DAY_MS = 24 * 60 * 60 * 1000;
/** Sliding server-side expiry for students (ADR-0016). */
export const SESSION_TTL_MS = 30 * DAY_MS;
/** Staff (support, editor, admin) stay signed in while they keep using the site (ADR-0016). */
export const STAFF_SESSION_TTL_MS = 365 * DAY_MS;
export const sessionTtlMs = (role: Role) => (role === "STUDENT" ? SESSION_TTL_MS : STAFF_SESSION_TTL_MS);
const TOUCH_INTERVAL_MS = 60 * 60 * 1000;

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  displayName: string | null;
  role: Role;
  status: UserStatus;
  timezone: string;
  emailVerified: boolean;
  sessionId: string;
};

export async function createSession(userId: string, role: Role, userAgent?: string | null) {
  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + sessionTtlMs(role));
  // Only the hash of the token is stored; a database leak does not yield usable cookies.
  await prisma.session.create({
    data: { id: sha256(token), userId, expiresAt, userAgent: userAgent?.slice(0, 200) ?? null },
  });
  return { token, expiresAt };
}

/** Resolve a raw cookie token to an active user, sliding the expiry. */
export async function validateSessionToken(token: string | undefined | null): Promise<SessionUser | null> {
  if (!token || token.length > 100) return null;
  const id = sha256(token);
  const session = await prisma.session.findUnique({ where: { id }, include: { user: true } });
  if (!session) return null;
  const now = Date.now();
  if (session.expiresAt.getTime() < now) {
    await prisma.session.deleteMany({ where: { id } });
    return null;
  }
  const u = session.user;
  if (u.status === "SUSPENDED" || u.status === "DELETED") {
    await prisma.session.deleteMany({ where: { userId: u.id } });
    return null;
  }
  if (now - session.lastSeenAt.getTime() > TOUCH_INTERVAL_MS) {
    await prisma.session
      .update({ where: { id }, data: { lastSeenAt: new Date(now), expiresAt: new Date(now + sessionTtlMs(u.role)) } })
      .catch(() => undefined);
  }
  return {
    id: u.id,
    email: u.email,
    name: u.name,
    displayName: u.displayName,
    role: u.role,
    status: u.status,
    timezone: u.timezone,
    emailVerified: !!u.emailVerifiedAt,
    sessionId: id,
  };
}

export async function revokeSession(sessionId: string) {
  await prisma.session.deleteMany({ where: { id: sessionId } });
}

export async function revokeAllSessions(userId: string, exceptSessionId?: string) {
  await prisma.session.deleteMany({ where: { userId, ...(exceptSessionId ? { NOT: { id: exceptSessionId } } : {}) } });
}
