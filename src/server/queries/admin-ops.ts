import "server-only";
import { prisma } from "@/server/db";

/** Read-only queries for admin operations screens (orders, announcements, schedules, leaderboards, audit). */

export async function listProducts() {
  return prisma.product.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      title: true,
      pricePaise: true,
      currency: true,
      isActive: true,
      testSeries: { select: { id: true, status: true } },
    },
  });
}

/** Staff order view. Never selects password hashes or card data (none is stored). */
export async function getOrderAdmin(id: string) {
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, email: true } },
      payments: {
        orderBy: { createdAt: "asc" },
        select: {
          id: true,
          provider: true,
          providerPaymentId: true,
          status: true,
          amountPaise: true,
          method: true,
          errorCode: true,
          createdAt: true,
        },
      },
      refunds: { orderBy: { createdAt: "asc" } },
      enrollment: { select: { status: true, source: true } },
    },
  });
  if (!order) return null;
  const initiatorIds = [...new Set(order.refunds.map((r) => r.initiatedById))];
  const initiators = initiatorIds.length
    ? await prisma.user.findMany({ where: { id: { in: initiatorIds } }, select: { id: true, email: true } })
    : [];
  const emailById = new Map(initiators.map((u) => [u.id, u.email]));
  return {
    ...order,
    refunds: order.refunds.map((r) => ({ ...r, initiatedByEmail: emailById.get(r.initiatedById) ?? r.initiatedById })),
  };
}

export async function listAnnouncementsAdmin() {
  const items = await prisma.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  const ids = [...new Set(items.flatMap((a) => [a.productId, a.createdById]).filter((x): x is string => !!x))];
  const [products, users] = await Promise.all([
    prisma.product.findMany({ where: { id: { in: ids } }, select: { id: true, title: true } }),
    prisma.user.findMany({ where: { id: { in: ids } }, select: { id: true, email: true } }),
  ]);
  const pt = new Map(products.map((p) => [p.id, p.title]));
  const ue = new Map(users.map((u) => [u.id, u.email]));
  return items.map((a) => ({
    ...a,
    productTitle: a.productId ? (pt.get(a.productId) ?? "Unknown product") : null,
    createdByEmail: ue.get(a.createdById) ?? null,
  }));
}

export async function listSchedulesAdmin() {
  return prisma.studySchedule.findMany({
    orderBy: [{ startDate: "desc" }],
    include: { series: { select: { title: true } }, _count: { select: { items: true, subscriptions: true } } },
  });
}

export async function getScheduleAdmin(id: string) {
  return prisma.studySchedule.findUnique({
    where: { id },
    include: {
      series: { select: { id: true, title: true } },
      _count: { select: { subscriptions: true } },
      items: {
        orderBy: [{ sortOrder: "asc" }, { studyStart: "asc" }],
        include: {
          topic: { select: { name: true, subject: { select: { name: true } } } },
          recommendedTest: { select: { id: true, title: true, status: true } },
        },
      },
    },
  });
}

export async function listLeaderboardSettings() {
  return prisma.leaderboardSetting.findMany({
    orderBy: [{ isDefault: "desc" }, { updatedAt: "desc" }],
    include: { series: { select: { id: true, title: true } }, test: { select: { id: true, title: true } } },
  });
}

export async function auditEntityTypes() {
  const rows = await prisma.auditLog.findMany({
    distinct: ["entityType"],
    select: { entityType: true },
    orderBy: { entityType: "asc" },
  });
  return rows.map((r) => r.entityType);
}
