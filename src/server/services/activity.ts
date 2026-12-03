import { prisma, type Tx } from "../db";
import { dateKeyToUtcDate, localDateKey, utcDateToKey, addDaysToKey } from "@/lib/time";
import { computeStreak } from "../tests/streaks";

/** Record a study or test activity on the student's local calendar day. */
export async function recordActivity(tx: Tx, userId: string, kind: "study" | "test", at = new Date()) {
  const user = await tx.user.findUniqueOrThrow({ where: { id: userId }, select: { timezone: true } });
  const day = dateKeyToUtcDate(localDateKey(at, user.timezone));
  const inc =
    kind === "test" ? { studyCount: { increment: 1 }, testCount: { increment: 1 } } : { studyCount: { increment: 1 } };
  await tx.activityDay.upsert({
    where: { userId_day: { userId, day } },
    create: { userId, day, studyCount: 1, testCount: kind === "test" ? 1 : 0 },
    update: inc,
  });
}

/** Count today as a study day if it isn't one yet. Repeated calls on the same day change nothing. */
export async function ensureStudyDay(tx: Tx, userId: string, at = new Date()) {
  const user = await tx.user.findUniqueOrThrow({ where: { id: userId }, select: { timezone: true } });
  const day = dateKeyToUtcDate(localDateKey(at, user.timezone));
  await tx.activityDay.createMany({ data: [{ userId, day, studyCount: 1 }], skipDuplicates: true });
}

export async function getStreaks(userId: string, now = new Date()) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { timezone: true } });
  const today = localDateKey(now, user.timezone);
  const since = dateKeyToUtcDate(addDaysToKey(today, -400));
  const days = await prisma.activityDay.findMany({ where: { userId, day: { gte: since } }, orderBy: { day: "asc" } });
  const studyDays = days.filter((d) => d.studyCount > 0).map((d) => utcDateToKey(d.day));
  const testDays = days.filter((d) => d.testCount > 0).map((d) => utcDateToKey(d.day));
  return {
    today,
    timezone: user.timezone,
    study: computeStreak(studyDays, today),
    test: computeStreak(testDays, today),
    calendar: days.map((d) => ({ day: utcDateToKey(d.day), study: d.studyCount, test: d.testCount })),
  };
}
