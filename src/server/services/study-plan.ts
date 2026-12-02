import { z } from "@/lib/zod";
import { prisma } from "../db";
import { AppError, notFound, parseOrThrow } from "../errors";
import type { SessionUser } from "../auth/session";
import { recordActivity } from "./activity";
import { localDateKey, dateKeyToUtcDate, formatDateTime, parseDateInput } from "@/lib/time";
import { enqueueEmail, kickOutbox } from "../email/outbox";
import { env } from "../env";
import { audit } from "../audit";
import { getSetting } from "./settings";
import { assertCan } from "../auth/permissions";

export async function listPublishedSchedules(userId: string) {
  const [schedules, subs] = await Promise.all([
    prisma.studySchedule.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { startDate: "asc" },
      include: { series: { select: { title: true, slug: true } }, _count: { select: { items: true } } },
    }),
    prisma.scheduleSubscription.findMany({ where: { userId }, select: { scheduleId: true } }),
  ]);
  const subscribed = new Set(subs.map((s) => s.scheduleId));
  return schedules.map((s) => ({ ...s, subscribed: subscribed.has(s.id) }));
}

export async function setSubscription(user: SessionUser, scheduleId: string, subscribe: boolean) {
  const schedule = await prisma.studySchedule.findUnique({ where: { id: scheduleId } });
  if (!schedule || schedule.status !== "PUBLISHED") throw notFound("Study plan not found.");
  if (subscribe) {
    await prisma.scheduleSubscription.upsert({
      where: { userId_scheduleId: { userId: user.id, scheduleId } },
      create: { userId: user.id, scheduleId },
      update: {},
    });
  } else {
    await prisma.scheduleSubscription.deleteMany({ where: { userId: user.id, scheduleId } });
  }
}

export type TimelineStatus = "COMPLETED" | "IN_PROGRESS" | "NOT_STARTED";

/** Syllabus timeline for a student with progress, recommended dates and next recommended item. */
export async function getStudyPlan(user: SessionUser, scheduleId: string, now = new Date()) {
  const schedule = await prisma.studySchedule.findUnique({
    where: { id: scheduleId },
    include: {
      series: { select: { title: true, slug: true } },
      items: {
        orderBy: [{ sortOrder: "asc" }, { studyStart: "asc" }],
        include: {
          topic: { include: { subject: true } },
          recommendedTest: { select: { id: true, title: true, status: true, durationMinutes: true } },
          progress: { where: { userId: user.id } },
        },
      },
    },
  });
  if (!schedule || schedule.status !== "PUBLISHED") throw notFound("Study plan not found.");
  const todayKey = localDateKey(now, user.timezone);
  const today = dateKeyToUtcDate(todayKey);
  const items = schedule.items.map((i) => {
    const status = (i.progress[0]?.status ?? "NOT_STARTED") as TimelineStatus;
    const phase = i.studyEnd < today ? "past" : i.studyStart > today ? "future" : "current";
    return {
      id: i.id,
      title: i.title,
      notes: i.notes,
      subject: i.topic.subject.name,
      topic: i.topic.name,
      studyStart: i.studyStart,
      studyEnd: i.studyEnd,
      testAt: i.testAt,
      recommendedTest: i.recommendedTest && i.recommendedTest.status === "PUBLISHED" ? i.recommendedTest : null,
      status,
      completedAt: i.progress[0]?.completedAt ?? null,
      phase,
      overdue: phase === "past" && status !== "COMPLETED",
    };
  });
  const completed = items.filter((i) => i.status === "COMPLETED").length;
  const next = items.find((i) => i.status !== "COMPLETED") ?? null;
  const nextTest = items.find((i) => i.testAt && i.testAt > now && i.recommendedTest) ?? null;
  return {
    schedule: {
      id: schedule.id,
      title: schedule.title,
      description: schedule.description,
      startDate: schedule.startDate,
      endDate: schedule.endDate,
      series: schedule.series,
    },
    items,
    progress: {
      completed,
      total: items.length,
      percent: items.length ? Math.round((completed / items.length) * 100) : 0,
      overdue: items.filter((i) => i.overdue).length,
    },
    next,
    nextTest,
  };
}

const progressSchema = z.object({ status: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED"]) });

export async function setTopicProgress(user: SessionUser, scheduleItemId: string, input: unknown) {
  const { status } = parseOrThrow(progressSchema, input);
  const item = await prisma.scheduleItem.findUnique({ where: { id: scheduleItemId }, include: { schedule: true } });
  if (!item || item.schedule.status !== "PUBLISHED") throw notFound("Study plan item not found.");
  await prisma.$transaction(async (tx) => {
    const prev = await tx.studentTopicProgress.findUnique({
      where: { userId_scheduleItemId: { userId: user.id, scheduleItemId } },
    });
    await tx.studentTopicProgress.upsert({
      where: { userId_scheduleItemId: { userId: user.id, scheduleItemId } },
      create: { userId: user.id, scheduleItemId, status, completedAt: status === "COMPLETED" ? new Date() : null },
      update: { status, completedAt: status === "COMPLETED" ? (prev?.completedAt ?? new Date()) : null },
    });
    await tx.scheduleSubscription.upsert({
      where: { userId_scheduleId: { userId: user.id, scheduleId: item.scheduleId } },
      create: { userId: user.id, scheduleId: item.scheduleId },
      update: {},
    });
    if (status === "COMPLETED" && prev?.status !== "COMPLETED") await recordActivity(tx, user.id, "study");
  });
}

/** Upcoming scheduled tests for the dashboard (from subscribed, published schedules). */
export async function getUpcomingScheduledTests(userId: string, limit = 5, now = new Date()) {
  return prisma.scheduleItem.findMany({
    where: { testAt: { gt: now }, schedule: { status: "PUBLISHED", subscriptions: { some: { userId } } } },
    orderBy: { testAt: "asc" },
    take: limit,
    include: {
      recommendedTest: { select: { id: true, title: true } },
      schedule: { select: { id: true, title: true } },
      topic: { select: { name: true } },
    },
  });
}

/**
 * Reminder job. For every subscribed student with reminders enabled, sends one in-app
 * notification + email when a scheduled test is within the student's lead time
 * (falls back to the admin-configured default). Idempotent via dedupe keys.
 */
export async function sendDueReminders(now = new Date()) {
  const cfg = await getSetting("reminders");
  if (!cfg.enabled) return { sent: 0, disabled: true };
  const maxLeadHours = 168;
  const items = await prisma.scheduleItem.findMany({
    where: {
      testAt: { gt: now, lte: new Date(now.getTime() + maxLeadHours * 3600_000) },
      schedule: { status: "PUBLISHED" },
    },
    include: {
      recommendedTest: { select: { title: true } },
      schedule: {
        include: {
          subscriptions: {
            include: {
              user: {
                select: {
                  id: true,
                  email: true,
                  name: true,
                  timezone: true,
                  emailReminders: true,
                  reminderLeadHours: true,
                  status: true,
                },
              },
            },
          },
        },
      },
    },
  });
  let sent = 0;
  for (const item of items) {
    for (const sub of item.schedule.subscriptions) {
      const u = sub.user;
      if (u.status !== "ACTIVE") continue;
      const lead = u.reminderLeadHours || cfg.defaultLeadHours;
      if (item.testAt!.getTime() - now.getTime() > lead * 3600_000) continue;
      const key = `reminder:${u.id}:${item.id}:${item.testAt!.toISOString()}`;
      const title = item.recommendedTest?.title ?? item.title;
      const when = formatDateTime(item.testAt!, u.timezone);
      const created = await prisma.$transaction(async (tx) => {
        const exists = await tx.notification.findUnique({ where: { dedupeKey: key } });
        if (exists) return false;
        await tx.notification.create({
          data: {
            userId: u.id,
            type: "TEST_REMINDER",
            title: `Upcoming: ${title}`,
            body: `Scheduled for ${when}.`,
            link: `/study-plan/${item.scheduleId}`,
            dedupeKey: key,
          },
        });
        if (u.emailReminders && cfg.email) {
          await enqueueEmail(tx, {
            to: u.email,
            template: "test-reminder",
            payload: { name: u.name, title, when, link: `${env().APP_URL}/study-plan/${item.scheduleId}` },
            dedupeKey: key,
          });
        }
        return true;
      });
      if (created) sent++;
    }
  }
  kickOutbox();
  return { sent };
}

// ─────────── Admin ───────────

const scheduleSchema = z
  .object({
    title: z.string().trim().min(3).max(150),
    description: z.string().max(2000).default(""),
    startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
    endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
    seriesId: z
      .string()
      .optional()
      .transform((v) => v || null),
  })
  .refine((d) => d.endDate >= d.startDate, { message: "End date must be on or after start date.", path: ["endDate"] });

export async function saveSchedule(actor: SessionUser, id: string | null, input: unknown) {
  assertCan(actor, "schedule.manage");
  const d = parseOrThrow(scheduleSchema, input);
  const data = {
    title: d.title,
    description: d.description,
    startDate: dateKeyToUtcDate(d.startDate),
    endDate: dateKeyToUtcDate(d.endDate),
    seriesId: d.seriesId,
  };
  const s = id
    ? await prisma.studySchedule.update({ where: { id }, data })
    : await prisma.studySchedule.create({ data });
  await audit({
    actorId: actor.id,
    action: id ? "schedule.update" : "schedule.create",
    entityType: "StudySchedule",
    entityId: s.id,
  });
  return s;
}

const itemSchema = z
  .object({
    topicId: z.string().min(1, "Choose a topic."),
    title: z.string().trim().min(2).max(150),
    notes: z.string().max(1000).default(""),
    studyStart: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
    studyEnd: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
    recommendedTestId: z
      .string()
      .optional()
      .transform((v) => v || null),
    testAt: z
      .string()
      .optional()
      .transform((v) => (v ? parseDateInput(v) : null))
      .refine((v) => v === null || !isNaN(v.getTime()), "Invalid date/time.")
      .refine((v) => v === null || !isNaN(v.getTime()), "Invalid date/time."),
    sortOrder: z.coerce.number().int().min(0).max(10000).default(0),
  })
  .refine((d) => d.studyEnd >= d.studyStart, { message: "End must be on or after start.", path: ["studyEnd"] });

export async function saveScheduleItem(actor: SessionUser, scheduleId: string, itemId: string | null, input: unknown) {
  assertCan(actor, "schedule.manage");
  const d = parseOrThrow(itemSchema, input);
  const data = {
    topicId: d.topicId,
    title: d.title,
    notes: d.notes,
    studyStart: dateKeyToUtcDate(d.studyStart),
    studyEnd: dateKeyToUtcDate(d.studyEnd),
    recommendedTestId: d.recommendedTestId,
    testAt: d.testAt,
    sortOrder: d.sortOrder,
  };
  const item = itemId
    ? await prisma.scheduleItem.update({ where: { id: itemId, scheduleId }, data })
    : await prisma.scheduleItem.create({ data: { ...data, scheduleId } });
  await audit({
    actorId: actor.id,
    action: itemId ? "schedule.item_update" : "schedule.item_create",
    entityType: "StudySchedule",
    entityId: scheduleId,
    details: { itemId: item.id },
  });
  return item;
}

export async function deleteScheduleItem(actor: SessionUser, scheduleId: string, itemId: string) {
  assertCan(actor, "schedule.manage");
  await prisma.scheduleItem.delete({ where: { id: itemId, scheduleId } });
  await audit({
    actorId: actor.id,
    action: "schedule.item_delete",
    entityType: "StudySchedule",
    entityId: scheduleId,
    details: { itemId },
  });
}

export async function setScheduleStatus(
  actor: SessionUser,
  scheduleId: string,
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED",
) {
  assertCan(actor, "schedule.manage");
  const s = await prisma.studySchedule.findUnique({
    where: { id: scheduleId },
    include: { _count: { select: { items: true } } },
  });
  if (!s) throw notFound();
  if (status === "PUBLISHED" && s._count.items === 0)
    throw new AppError("VALIDATION", "Add at least one topic before publishing.");
  await prisma.studySchedule.update({
    where: { id: scheduleId },
    data: { status, publishedAt: status === "PUBLISHED" ? new Date() : s.publishedAt },
  });
  await audit({
    actorId: actor.id,
    action: `schedule.${status.toLowerCase()}`,
    entityType: "StudySchedule",
    entityId: scheduleId,
  });
}
