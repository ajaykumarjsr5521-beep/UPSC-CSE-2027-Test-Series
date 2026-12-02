import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import { getStudyPlan, setTopicProgress, setSubscription } from "@/server/services/study-plan";
import { beginEnrollment } from "@/server/services/payments";
import { createPublishedTest, createUser, resetDb } from "../helpers";

// SPEC-006: study plan timeline, topic progress and enrollment auto-subscription (written with WI-008).

const d = (s: string) => new Date(`${s}T00:00:00.000Z`);
const NOW = new Date("2027-02-10T12:00:00.000Z"); // mid-day in both UTC and Asia/Kolkata

async function planFixture(opts: { recommendedPublished?: boolean } = {}) {
  const fx = await createPublishedTest({ access: "FREE" });
  if (opts.recommendedPublished === false)
    await prisma.test.update({ where: { id: fx.test.id }, data: { status: "DRAFT" } });
  const schedule = await prisma.studySchedule.create({
    data: { title: "Plan", status: "PUBLISHED", startDate: d("2027-01-01"), endDate: d("2027-06-30") },
  });
  const mk = (title: string, start: string, end: string, extra: object = {}) =>
    prisma.scheduleItem.create({
      data: {
        scheduleId: schedule.id,
        topicId: fx.topics[0].id,
        title,
        studyStart: d(start),
        studyEnd: d(end),
        ...extra,
      },
    });
  const past = await mk("Past topic", "2027-01-01", "2027-01-05");
  const current = await mk("Current topic", "2027-02-08", "2027-02-12");
  const future = await mk("Future topic", "2027-03-01", "2027-03-05", {
    recommendedTestId: fx.test.id,
    testAt: new Date("2027-03-06T04:30:00.000Z"),
  });
  return { fx, schedule, past, current, future };
}

describe("study plan timeline (SPEC-006)", () => {
  beforeEach(resetDb);

  it("derives phase, overdue, progress, next item and next test in the student's timezone", async () => {
    const { schedule, past, current, future, fx } = await planFixture();
    const user = await createUser({ timezone: "Asia/Kolkata" });
    await setTopicProgress(user, current.id, { status: "COMPLETED" });

    const plan = await getStudyPlan(user, schedule.id, NOW);
    const byId = new Map(plan.items.map((i) => [i.id, i]));
    expect(byId.get(past.id)).toMatchObject({ phase: "past", status: "NOT_STARTED", overdue: true });
    expect(byId.get(current.id)).toMatchObject({ phase: "current", status: "COMPLETED", overdue: false });
    expect(byId.get(future.id)).toMatchObject({ phase: "future", status: "NOT_STARTED", overdue: false });
    expect(plan.progress).toEqual({ completed: 1, total: 3, percent: 33, overdue: 1 });
    expect(plan.next?.id).toBe(past.id); // first not-completed item in plan order
    expect(plan.nextTest?.id).toBe(future.id);
    expect(plan.nextTest?.recommendedTest?.id).toBe(fx.test.id);
  });

  it("hides recommended tests that are not published, and 404s unpublished plans", async () => {
    const { schedule, future } = await planFixture({ recommendedPublished: false });
    const user = await createUser();
    const plan = await getStudyPlan(user, schedule.id, NOW);
    expect(plan.items.find((i) => i.id === future.id)?.recommendedTest).toBeNull();
    expect(plan.nextTest).toBeNull();

    await prisma.studySchedule.update({ where: { id: schedule.id }, data: { status: "DRAFT" } });
    await expect(getStudyPlan(user, schedule.id, NOW)).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(setSubscription(user, schedule.id, true)).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("topic progress (SPEC-006)", () => {
  beforeEach(resetDb);

  it("subscribes the student, keeps the first completion time, and credits one study activity", async () => {
    const { schedule, current } = await planFixture();
    const user = await createUser();
    const key = { userId_scheduleItemId: { userId: user.id, scheduleItemId: current.id } };

    await setTopicProgress(user, current.id, { status: "COMPLETED" });
    expect(await prisma.scheduleSubscription.count({ where: { userId: user.id, scheduleId: schedule.id } })).toBe(1);
    const first = await prisma.studentTopicProgress.findUniqueOrThrow({ where: key });
    expect(first.completedAt).toBeInstanceOf(Date);

    await setTopicProgress(user, current.id, { status: "COMPLETED" }); // re-marking keeps the original time
    expect((await prisma.studentTopicProgress.findUniqueOrThrow({ where: key })).completedAt).toEqual(
      first.completedAt,
    );
    const activity = await prisma.activityDay.findMany({ where: { userId: user.id } });
    expect(activity.map((a) => a.studyCount)).toEqual([1]); // credited once, not per click

    await setTopicProgress(user, current.id, { status: "IN_PROGRESS" });
    expect((await prisma.studentTopicProgress.findUniqueOrThrow({ where: key })).completedAt).toBeNull();
    await expect(setTopicProgress(user, current.id, { status: "DONE" })).rejects.toMatchObject({ code: "VALIDATION" });
  });
});

describe("enrollment auto-subscription (SPEC-006)", () => {
  beforeEach(resetDb);

  it("subscribes a newly enrolled student to the series' published schedules only", async () => {
    const fx = await createPublishedTest({ access: "FREE", pricePaise: 0 });
    const base = { startDate: d("2027-01-01"), endDate: d("2027-06-30"), seriesId: fx.series.id };
    const published = await prisma.studySchedule.create({ data: { ...base, title: "Live plan", status: "PUBLISHED" } });
    const draft = await prisma.studySchedule.create({ data: { ...base, title: "Draft plan", status: "DRAFT" } });
    const user = await createUser();

    await beginEnrollment(user, fx.series.id);

    const subs = await prisma.scheduleSubscription.findMany({
      where: { userId: user.id },
      select: { scheduleId: true },
    });
    expect(subs.map((s) => s.scheduleId)).toEqual([published.id]);
    expect(subs.map((s) => s.scheduleId)).not.toContain(draft.id);
  });
});
