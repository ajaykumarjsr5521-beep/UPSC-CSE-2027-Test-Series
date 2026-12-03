import "server-only";
import { notFound } from "next/navigation";
import { prisma } from "../db";
import { AppError } from "../errors";

/** Read-only lookups used by student-facing pages. */

/** Profile fields not carried on SessionUser. */
export async function getStudentProfile(userId: string) {
  return prisma.user.findUniqueOrThrow({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      displayName: true,
      showOnLeaderboard: true,
      timezone: true,
      emailReminders: true,
      reminderLeadHours: true,
      status: true,
      deletionRequestedAt: true,
      emailVerifiedAt: true,
      createdAt: true,
    },
  });
}

/** Published test for a leaderboard page (title + series for breadcrumbs). */
export async function getLeaderboardTest(testId: string) {
  return prisma.test.findFirst({
    where: { id: testId, status: "PUBLISHED" },
    select: { id: true, title: true, format: true, series: { select: { title: true, slug: true } } },
  });
}

/** Published series looked up by slug for the series leaderboard. */
export async function getLeaderboardSeries(slug: string) {
  return prisma.testSeries.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: { id: true, slug: true, title: true },
  });
}

/** Run a service call and turn its NOT_FOUND AppError into the Next.js 404 page. */
export async function orNotFound<T>(p: Promise<T>): Promise<T> {
  try {
    return await p;
  } catch (err) {
    if (err instanceof AppError && err.code === "NOT_FOUND") notFound();
    throw err;
  }
}

/** Whether the student follows a given study schedule. */
export async function isFollowingSchedule(userId: string, scheduleId: string) {
  const s = await prisma.scheduleSubscription.findUnique({
    where: { userId_scheduleId: { userId, scheduleId } },
    select: { scheduleId: true },
  });
  return !!s;
}

/** Unread in-app notifications, for the site header badge. */
export async function countUnreadNotifications(userId: string) {
  return prisma.notification.count({ where: { userId, readAt: null } });
}

/** Published tests in published series, for the home page stats. */
export async function countPublishedTests() {
  return prisma.test.count({ where: { status: "PUBLISHED", series: { status: "PUBLISHED" } } });
}

/** Test with series, product, current version and question count, for the instructions page. */
export async function getTestInstructions(testId: string) {
  return prisma.test.findUnique({
    where: { id: testId },
    include: {
      series: { include: { product: true } },
      currentVersion: { select: { version: true } },
      _count: { select: { questions: true } },
    },
  });
}

/** The student's open attempt on a test (if any) and how many TIMED attempts they have made. */
export async function getStudentTestAttempts(userId: string, testId: string) {
  const [inProgress, priorTimed] = await Promise.all([
    prisma.attempt.findFirst({ where: { userId, testId, status: "IN_PROGRESS" } }),
    prisma.attempt.count({ where: { userId, testId, mode: "TIMED" } }),
  ]);
  return { inProgress, priorTimed };
}
