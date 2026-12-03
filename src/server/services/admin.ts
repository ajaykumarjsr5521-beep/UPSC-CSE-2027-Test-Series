import { z } from "@/lib/zod";
import { parseDateInput } from "@/lib/time";
import type { OrderStatus, Prisma, Role, SupportStatus } from "@/generated/prisma/client";
import { prisma } from "../db";
import { AppError, notFound, parseOrThrow } from "../errors";
import type { SessionUser } from "../auth/session";
import { audit } from "../audit";
import { revokeAllSessions } from "../auth/session";
import { assertCan, can } from "../auth/permissions";

// ───────────── Users & roles ─────────────

export async function listUsers(f: { q?: string; role?: string; status?: string; page?: number }) {
  const where: Prisma.UserWhereInput = {};
  if (f.q) where.OR = [{ email: { contains: f.q.toLowerCase() } }, { name: { contains: f.q, mode: "insensitive" } }];
  if (f.role) where.role = f.role as Role;
  if (f.status) where.status = f.status as Prisma.EnumUserStatusFilter["equals"];
  const page = Math.max(1, f.page ?? 1);
  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * 30,
      take: 30,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        status: true,
        emailVerifiedAt: true,
        createdAt: true,
        lastLoginAt: true,
      },
    }),
    prisma.user.count({ where }),
  ]);
  return { items, total, page, pages: Math.max(1, Math.ceil(total / 30)) };
}

export async function getUserDetail(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      displayName: true,
      role: true,
      status: true,
      timezone: true,
      emailVerifiedAt: true,
      createdAt: true,
      lastLoginAt: true,
      deletionRequestedAt: true,
      enrollments: { include: { product: true } },
      orders: { orderBy: { createdAt: "desc" }, take: 20 },
      attempts: { orderBy: { startedAt: "desc" }, take: 20, include: { test: { select: { title: true } } } },
    },
  });
  if (!user) throw notFound("User not found.");
  return user;
}

export async function setUserRole(actor: SessionUser, userId: string, role: Role) {
  if (!can(actor.role, "users.manage")) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
  if (actor.id === userId) throw new AppError("BAD_REQUEST", "You cannot change your own role.");
  const parsed = z.enum(["STUDENT", "SUPPORT", "EDITOR", "ADMIN"]).parse(role);
  const before = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (before.role === "ADMIN" && parsed !== "ADMIN") {
    const admins = await prisma.user.count({ where: { role: "ADMIN", status: "ACTIVE" } });
    if (admins <= 1) throw new AppError("CONFLICT", "At least one active administrator is required.");
  }
  await prisma.user.update({ where: { id: userId }, data: { role: parsed } });
  await revokeAllSessions(userId); // force re-login with new privileges
  await audit({
    actorId: actor.id,
    action: "user.role_change",
    entityType: "User",
    entityId: userId,
    details: { from: before.role, to: parsed },
  });
}

export async function setUserStatus(actor: SessionUser, userId: string, status: "ACTIVE" | "SUSPENDED") {
  if (!can(actor.role, "users.manage")) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
  if (actor.id === userId) throw new AppError("BAD_REQUEST", "You cannot change your own status.");
  const u = await prisma.user.findUniqueOrThrow({ where: { id: userId } });
  if (u.status === "DELETED") throw new AppError("CONFLICT", "Deleted accounts cannot be changed.");
  await prisma.user.update({ where: { id: userId }, data: { status } });
  if (status === "SUSPENDED") await revokeAllSessions(userId);
  await audit({
    actorId: actor.id,
    action: `user.${status === "SUSPENDED" ? "suspend" : "reactivate"}`,
    entityType: "User",
    entityId: userId,
  });
}

// ───────────── Orders & reports ─────────────

export async function listOrders(f: { status?: string; q?: string; page?: number }) {
  const where: Prisma.OrderWhereInput = {};
  if (f.status) where.status = f.status as OrderStatus;
  if (f.q)
    where.OR = [
      { receiptNumber: { contains: f.q.toUpperCase() } },
      { user: { email: { contains: f.q.toLowerCase() } } },
      { providerOrderId: f.q },
    ];
  const page = Math.max(1, f.page ?? 1);
  const [items, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * 30,
      take: 30,
      include: { user: { select: { email: true, name: true } }, refunds: true },
    }),
    prisma.order.count({ where }),
  ]);
  return { items, total, page, pages: Math.max(1, Math.ceil(total / 30)) };
}

export async function getReports(days = 30) {
  const since = new Date(Date.now() - days * 86400_000);
  const [paid, refunded, byStatus, byProduct, students, newStudents, attempts, terminated] = await Promise.all([
    prisma.order.aggregate({
      where: { status: { in: ["PAID", "REFUND_PENDING", "REFUNDED"] }, paidAt: { gte: since } },
      _sum: { amountPaise: true },
      _count: true,
    }),
    prisma.refund.aggregate({
      where: { status: "PROCESSED", createdAt: { gte: since } },
      _sum: { amountPaise: true },
      _count: true,
    }),
    prisma.order.groupBy({ by: ["status"], where: { createdAt: { gte: since } }, _count: { _all: true } }),
    prisma.order.groupBy({
      by: ["productTitle"],
      where: { status: "PAID", paidAt: { gte: since } },
      _sum: { amountPaise: true },
      _count: { _all: true },
      orderBy: { _sum: { amountPaise: "desc" } },
      take: 10,
    }),
    prisma.user.count({ where: { role: "STUDENT", status: { not: "DELETED" } } }),
    prisma.user.count({ where: { role: "STUDENT", createdAt: { gte: since } } }),
    prisma.attempt.count({ where: { status: "SUBMITTED", submittedAt: { gte: since } } }),
    prisma.attempt.count({ where: { submitReason: "TAB_SWITCH", submittedAt: { gte: since } } }),
  ]);
  return {
    days,
    grossPaise: paid._sum.amountPaise ?? 0,
    paidOrders: paid._count,
    refundedPaise: refunded._sum.amountPaise ?? 0,
    refunds: refunded._count,
    byStatus: byStatus.map((s) => ({ status: s.status, count: s._count._all })),
    byProduct: byProduct.map((p) => ({ title: p.productTitle, count: p._count._all, paise: p._sum.amountPaise ?? 0 })),
    students,
    newStudents,
    attempts,
    terminated,
  };
}

// ───────────── Support ─────────────

const ticketSchema = z.object({
  category: z.enum(["GENERAL", "PAYMENT", "ACCOUNT", "CONTENT_ERROR"]),
  subject: z.string().trim().min(3, "Add a subject.").max(200),
  message: z.string().trim().min(10, "Describe the issue (at least 10 characters).").max(5000),
});

export async function createSupportRequest(user: SessionUser, input: unknown) {
  const d = parseOrThrow(ticketSchema, input);
  const open = await prisma.supportRequest.count({
    where: { userId: user.id, status: { in: ["OPEN", "IN_PROGRESS"] } },
  });
  if (open >= 10) throw new AppError("RATE_LIMITED", "You have too many open requests. Please wait for a response.");
  return prisma.supportRequest.create({ data: { ...d, userId: user.id } });
}

export async function listMySupport(userId: string) {
  return prisma.supportRequest.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      replies: {
        where: { internal: false },
        orderBy: { createdAt: "asc" },
        include: { author: { select: { name: true, role: true } } },
      },
    },
  });
}

export async function replyAsStudent(user: SessionUser, requestId: string, body: string) {
  const r = await prisma.supportRequest.findUnique({ where: { id: requestId } });
  if (!r || r.userId !== user.id) throw notFound("Request not found.");
  const text = parseOrThrow(z.string().trim().min(1).max(5000), body);
  await prisma.$transaction([
    prisma.supportReply.create({ data: { requestId, authorId: user.id, body: text } }),
    prisma.supportRequest.update({
      where: { id: requestId },
      data: { status: r.status === "RESOLVED" || r.status === "CLOSED" ? "OPEN" : r.status },
    }),
  ]);
}

export async function listSupportQueue(f: { status?: string }) {
  return prisma.supportRequest.findMany({
    where: f.status ? { status: f.status as SupportStatus } : { status: { in: ["OPEN", "IN_PROGRESS"] } },
    orderBy: { createdAt: "asc" },
    take: 100,
    include: {
      user: { select: { name: true, email: true, id: true, status: true } },
      assignee: { select: { name: true } },
      _count: { select: { replies: true } },
    },
  });
}

export async function getSupportRequest(id: string) {
  const r = await prisma.supportRequest.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, email: true, status: true } },
      replies: { orderBy: { createdAt: "asc" }, include: { author: { select: { name: true, role: true } } } },
    },
  });
  if (!r) throw notFound();
  return r;
}

export async function staffReply(actor: SessionUser, requestId: string, input: unknown) {
  assertCan(actor, "support.manage");
  if (!(await prisma.supportRequest.findUnique({ where: { id: requestId }, select: { id: true } })))
    throw notFound("Request not found.");
  const d = parseOrThrow(
    z.object({
      body: z.string().trim().min(1, "Write a reply.").max(5000),
      internal: z.coerce.boolean().default(false),
      status: z.enum(["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"]),
    }),
    input,
  );
  await prisma.$transaction(async (tx) => {
    await tx.supportReply.create({ data: { requestId, authorId: actor.id, body: d.body, internal: d.internal } });
    const r = await tx.supportRequest.update({
      where: { id: requestId },
      data: { status: d.status, assigneeId: actor.id },
    });
    if (!d.internal) {
      await tx.notification.create({
        data: { userId: r.userId, type: "SUPPORT", title: "Support replied", body: r.subject, link: "/support" },
      });
    }
    await audit(
      {
        actorId: actor.id,
        action: "support.reply",
        entityType: "SupportRequest",
        entityId: requestId,
        details: { status: d.status, internal: d.internal },
      },
      tx,
    );
  });
}

// ───────────── Announcements ─────────────

const announcementSchema = z.object({
  title: z.string().trim().min(3).max(150),
  body: z.string().trim().min(3).max(4000),
  productId: z
    .string()
    .optional()
    .transform((v) => v || null),
  publish: z.coerce.boolean().default(false),
  expiresAt: z
    .string()
    .optional()
    .transform((v) => (v ? parseDateInput(v) : null))
    .refine((v) => v === null || !isNaN(v.getTime()), "Invalid date/time."),
});

export async function createAnnouncement(actor: SessionUser, input: unknown) {
  assertCan(actor, "announcements.manage");
  const d = parseOrThrow(announcementSchema, input);
  const a = await prisma.announcement.create({
    data: {
      title: d.title,
      body: d.body,
      productId: d.productId,
      publishedAt: d.publish ? new Date() : null,
      expiresAt: d.expiresAt,
      createdById: actor.id,
    },
  });
  await audit({ actorId: actor.id, action: "announcement.create", entityType: "Announcement", entityId: a.id });
  return a;
}

export async function setAnnouncementPublished(actor: SessionUser, id: string, publish: boolean) {
  assertCan(actor, "announcements.manage");
  await prisma.announcement.update({ where: { id }, data: { publishedAt: publish ? new Date() : null } });
  await audit({
    actorId: actor.id,
    action: publish ? "announcement.publish" : "announcement.unpublish",
    entityType: "Announcement",
    entityId: id,
  });
}

export async function deleteAnnouncement(actor: SessionUser, id: string) {
  assertCan(actor, "announcements.manage");
  await prisma.announcement.delete({ where: { id } });
  await audit({ actorId: actor.id, action: "announcement.delete", entityType: "Announcement", entityId: id });
}

// ───────────── Leaderboard settings ─────────────

const lbSchema = z.object({
  enabled: z.coerce.boolean().default(false),
  rankingRule: z.enum(["SCORE_THEN_TIME", "SCORE_THEN_ACCURACY", "SCORE_ONLY"]),
  tieHandling: z.enum(["STANDARD", "DENSE"]),
  minTestsForSeries: z.coerce.number().int().min(1).max(100),
  topN: z.coerce.number().int().min(10).max(1000),
});

export async function saveLeaderboardSetting(
  actor: SessionUser,
  scope: { kind: "default" } | { kind: "series"; id: string } | { kind: "test"; id: string },
  input: unknown,
) {
  assertCan(actor, "leaderboard.manage");
  const d = parseOrThrow(lbSchema, input);
  if (scope.kind === "default") {
    const existing = await prisma.leaderboardSetting.findFirst({ where: { isDefault: true } });
    if (existing) await prisma.leaderboardSetting.update({ where: { id: existing.id }, data: d });
    else await prisma.leaderboardSetting.create({ data: { ...d, isDefault: true } });
  } else if (scope.kind === "series") {
    await prisma.leaderboardSetting.upsert({
      where: { seriesId: scope.id },
      create: { ...d, seriesId: scope.id },
      update: d,
    });
  } else {
    await prisma.leaderboardSetting.upsert({
      where: { testId: scope.id },
      create: { ...d, testId: scope.id },
      update: d,
    });
  }
  await audit({
    actorId: actor.id,
    action: "leaderboard.update",
    entityType: "LeaderboardSetting",
    entityId: scope.kind === "default" ? "default" : scope.id,
    details: d,
  });
}

export async function deleteLeaderboardOverride(actor: SessionUser, id: string) {
  assertCan(actor, "leaderboard.manage");
  const s = await prisma.leaderboardSetting.findUnique({ where: { id } });
  if (!s || s.isDefault) throw new AppError("BAD_REQUEST", "Cannot delete the default setting.");
  await prisma.leaderboardSetting.delete({ where: { id } });
  await audit({
    actorId: actor.id,
    action: "leaderboard.delete_override",
    entityType: "LeaderboardSetting",
    entityId: id,
  });
}

// ───────────── Audit ─────────────

export async function listAudit(f: { entityType?: string; actorId?: string; action?: string; page?: number }) {
  const where: Prisma.AuditLogWhereInput = {};
  if (f.entityType) where.entityType = f.entityType;
  if (f.actorId) where.actorId = f.actorId;
  if (f.action) where.action = { startsWith: f.action };
  const page = Math.max(1, f.page ?? 1);
  const [items, total] = await Promise.all([
    prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * 50,
      take: 50,
      include: { actor: { select: { email: true, name: true } } },
    }),
    prisma.auditLog.count({ where }),
  ]);
  return { items, total, page, pages: Math.max(1, Math.ceil(total / 50)) };
}
