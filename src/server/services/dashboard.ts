import { prisma } from "../db";
import type { SessionUser } from "../auth/session";
import { getStreaks } from "./activity";
import { getUpcomingScheduledTests, getStudyPlan } from "./study-plan";
import { getUserRanks } from "./leaderboard";

export async function getActiveAnnouncements(userId: string, now = new Date()) {
  const products = await prisma.enrollment.findMany({
    where: { userId, status: "ACTIVE" },
    select: { productId: true },
  });
  return prisma.announcement.findMany({
    where: {
      publishedAt: { lte: now },
      OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
      AND: [{ OR: [{ productId: null }, { productId: { in: products.map((p) => p.productId) } }] }],
    },
    orderBy: { publishedAt: "desc" },
    take: 5,
  });
}

export async function getDashboard(user: SessionUser) {
  const now = new Date();
  const [enrollments, upcoming, recent, streaks, announcements, ranks, subs, inProgress, unread] = await Promise.all([
    prisma.enrollment.findMany({
      where: { userId: user.id, status: "ACTIVE" },
      include: {
        product: {
          include: { testSeries: { include: { tests: { where: { status: "PUBLISHED" }, select: { id: true } } } } },
        },
      },
    }),
    getUpcomingScheduledTests(user.id, 5, now),
    prisma.attempt.findMany({
      where: { userId: user.id, status: "SUBMITTED" },
      orderBy: { submittedAt: "desc" },
      take: 5,
      include: { test: { select: { title: true } } },
    }),
    getStreaks(user.id, now),
    getActiveAnnouncements(user.id, now),
    getUserRanks(user.id),
    prisma.scheduleSubscription.findMany({
      where: { userId: user.id, schedule: { status: "PUBLISHED" } },
      select: { scheduleId: true },
      take: 1,
    }),
    prisma.attempt.findMany({
      where: { userId: user.id, status: "IN_PROGRESS" },
      include: { test: { select: { title: true } } },
    }),
    prisma.notification.count({ where: { userId: user.id, readAt: null } }),
  ]);

  // Per-series progress = distinct tests submitted / tests published
  const testIds = enrollments.flatMap((e) => e.product.testSeries?.tests.map((t) => t.id) ?? []);
  const done = await prisma.attempt.findMany({
    where: { userId: user.id, status: "SUBMITTED", testId: { in: testIds } },
    distinct: ["testId"],
    select: { testId: true },
  });
  const doneSet = new Set(done.map((d) => d.testId));
  const series = enrollments
    .filter((e) => e.product.testSeries)
    .map((e) => {
      const s = e.product.testSeries!;
      const completed = s.tests.filter((t) => doneSet.has(t.id)).length;
      return {
        id: s.id,
        slug: s.slug,
        title: s.title,
        total: s.tests.length,
        completed,
        percent: s.tests.length ? Math.round((completed / s.tests.length) * 100) : 0,
      };
    });

  const plan = subs[0] ? await getStudyPlan(user, subs[0].scheduleId, now).catch(() => null) : null;
  const latestRank = ranks.at(-1) ?? null;
  return { series, upcoming, recent, streaks, announcements, latestRank, plan, inProgress, unread };
}

export async function listNotifications(userId: string) {
  return prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 50 });
}

export async function markNotificationsRead(userId: string) {
  await prisma.notification.updateMany({ where: { userId, readAt: null }, data: { readAt: new Date() } });
}
