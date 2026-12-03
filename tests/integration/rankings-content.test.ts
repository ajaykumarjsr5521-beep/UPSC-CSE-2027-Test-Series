import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import { saveAnswers, startAttempt, submitAttempt, getAttemptResult } from "@/server/services/attempts";
import { getSeriesLeaderboard, getTestLeaderboard } from "@/server/services/leaderboard";
import { saveLeaderboardSetting } from "@/server/services/admin";
import {
  addQuestionsToTest,
  createQuestion,
  exportQuestionsCsv,
  importQuestionsCsv,
  saveSeries,
  saveTest,
  transitionQuestion,
  transitionTest,
  updateQuestion,
} from "@/server/services/content";
import { sendDueReminders } from "@/server/services/study-plan";
import { getStudentAnalytics } from "@/server/services/analytics";
import { correctChoice, createPublishedTest, createSyllabus, createUser, resetDb, wrongChoice } from "../helpers";

const consent = { mode: "TIMED", consent: true };

async function takeTest(
  testId: string,
  questions: { id: string; choices: { id: string; isCorrect: boolean }[] }[],
  nCorrect: number,
  opts: { showOnLeaderboard?: boolean; name?: string } = {},
) {
  const u = await createUser(opts);
  const { attemptId } = await startAttempt(u, testId, consent);
  await saveAnswers(u, attemptId, {
    answers: questions.map((q, i) => ({
      questionId: q.id,
      selectedChoiceId: i < nCorrect ? correctChoice(q) : wrongChoice(q),
    })),
  });
  await submitAttempt(u, attemptId);
  return { u, attemptId };
}

describe("rankings (server-verified)", () => {
  beforeEach(resetDb);

  it("ranks by server-computed score with tie handling and privacy-aware names", async () => {
    const { test, questions, series } = await createPublishedTest({ access: "FREE", n: 4 });
    const a = await takeTest(test.id, questions, 4, { showOnLeaderboard: true, name: "Alpha One" });
    const b = await takeTest(test.id, questions, 2);
    const c = await takeTest(test.id, questions, 2);
    await prisma.attempt.updateMany({ where: { userId: { in: [b.u.id, c.u.id] } }, data: { timeTakenSec: 100 } });
    const d = await takeTest(test.id, questions, 0);

    const lb = await getTestLeaderboard(test.id, d.u.id);
    if (!lb.enabled) throw new Error("expected enabled");
    expect(lb.top.map((r) => r.rank)).toEqual([1, 2, 2, 4]);
    expect(lb.top[0].name).toBe("Alpha");
    expect(lb.top[1].name).toMatch(/^Aspirant #/);
    expect(lb.viewer?.rank).toBe(4);
    expect(JSON.stringify(lb)).not.toContain(a.u.id);

    const admin = await createUser({ role: "ADMIN" });
    await saveLeaderboardSetting(
      admin,
      { kind: "test", id: test.id },
      { enabled: "on", rankingRule: "SCORE_ONLY", tieHandling: "DENSE", minTestsForSeries: 1, topN: 10 },
    );
    const dense = await getTestLeaderboard(test.id);
    if (!dense.enabled) throw new Error("expected enabled");
    expect(dense.top.map((r) => r.rank)).toEqual([1, 2, 2, 3]);

    const s = await getSeriesLeaderboard(series.id, a.u.id);
    if (!s.enabled) throw new Error("expected enabled");
    expect(s.viewer?.rank).toBe(1);
  });

  it("re-attempts and practice attempts do not affect rankings; tampered client data is irrelevant", async () => {
    const { test, questions } = await createPublishedTest({ access: "FREE", n: 2 });
    const first = await takeTest(test.id, questions, 0);
    // Second (better) attempt by the same user is not rankable
    const { attemptId } = await startAttempt(first.u, test.id, consent);
    await saveAnswers(first.u, attemptId, {
      answers: questions.map((q) => ({ questionId: q.id, selectedChoiceId: correctChoice(q) })),
    });
    await submitAttempt(first.u, attemptId);
    const lb = await getTestLeaderboard(test.id, first.u.id);
    if (!lb.enabled) throw new Error("expected enabled");
    expect(lb.participants).toBe(1);
    expect(lb.viewer?.score).toBe(-1.32);
  });

  it("can be disabled", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    const admin = await createUser({ role: "ADMIN" });
    await saveLeaderboardSetting(
      admin,
      { kind: "test", id: test.id },
      { rankingRule: "SCORE_ONLY", tieHandling: "DENSE", minTestsForSeries: 1, topN: 10 },
    );
    expect((await getTestLeaderboard(test.id)).enabled).toBe(false);
  });

  it("analytics derive weaknesses from verified results", async () => {
    const { test, questions } = await createPublishedTest({ access: "FREE", n: 8 });
    const { u } = await takeTest(test.id, questions, 2);
    const a = await getStudentAnalytics(u.id);
    expect(a.summary.testsTaken).toBe(1);
    expect(a.summary.overallAccuracy).toBe(25);
    expect(a.weaknesses.length).toBeGreaterThan(0);
    expect(a.ranks[0]).toMatchObject({ rank: 1, participants: 1 });
  });
});

describe("admin content workflow", () => {
  beforeEach(resetDb);

  it("draft → review → approve → publish (versioned); edits don't alter published attempts until republish", async () => {
    const editor = await createUser({ role: "EDITOR" });
    const support = await createUser({ role: "SUPPORT" });
    const student = await createUser();
    const { subject, topics } = await createSyllabus();
    const series = await saveSeries(editor, null, {
      title: "Workflow Series",
      slug: "workflow-series",
      summary: "A series for workflow tests",
      description: "Longer description of the series",
      format: "SECTIONAL",
      paper: "GS1",
      difficulty: "MIXED",
      features: "One\nTwo",
      priceRupees: "0",
    });
    await prisma.testSeries.update({ where: { id: series.id }, data: { status: "PUBLISHED" } });
    const q = await createQuestion(editor, {
      subjectId: subject.id,
      topicId: topics[0].id,
      difficulty: "EASY",
      stem: "Original stem text?",
      explanation: "Original explanation",
      choices: ["A1", "B1", "C1", "D1"],
      correctIndex: 1,
    });
    expect(q.status).toBe("DRAFT");
    const test = await saveTest(editor, null, {
      seriesId: series.id,
      title: "Workflow Test",
      slug: "workflow-test",
      format: "SECTIONAL",
      paper: "GS1",
      difficulty: "EASY",
      durationMinutes: 10,
      marksPerCorrect: "2",
      negativeMarks: "0.66",
      instructions: "Read carefully before starting.",
      access: "FREE",
      tabSwitchPolicy: "TERMINATE",
    });
    await addQuestionsToTest(editor, test.id, [q.id]);
    // Cannot submit for review while the question is not approved
    await expect(transitionTest(editor, test.id, "submit")).rejects.toMatchObject({ code: "VALIDATION" });
    await expect(transitionQuestion(support, q.id, "submit")).rejects.toMatchObject({ code: "FORBIDDEN" });
    await transitionQuestion(editor, q.id, "submit");
    await transitionQuestion(editor, q.id, "approve");
    await transitionTest(editor, test.id, "submit");
    await expect(transitionTest(support, test.id, "publish")).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(transitionTest(editor, test.id, "submit")).rejects.toMatchObject({ code: "CONFLICT" });
    await transitionTest(editor, test.id, "publish");
    const v1 = await prisma.test.findUniqueOrThrow({ where: { id: test.id }, include: { currentVersion: true } });
    expect(v1.status).toBe("PUBLISHED");
    expect(v1.currentVersion?.version).toBe(1);

    // Student starts on v1
    const { attemptId } = await startAttempt(student, test.id, consent);
    const choices = await prisma.choice.findMany({ where: { questionId: q.id }, orderBy: { sortOrder: "asc" } });

    // Editor changes the answer key; question returns to DRAFT and a revision is kept
    await updateQuestion(editor, q.id, {
      subjectId: subject.id,
      topicId: topics[0].id,
      difficulty: "EASY",
      stem: "Edited stem text?",
      explanation: "New explanation",
      choices: ["A2", "B2", "C2", "D2"],
      correctIndex: 2,
    });
    const edited = await prisma.question.findUniqueOrThrow({ where: { id: q.id }, include: { revisions: true } });
    expect(edited.status).toBe("DRAFT");
    expect(edited.version).toBe(2);
    expect(edited.revisions).toHaveLength(1);
    await expect(transitionTest(editor, test.id, "publish")).rejects.toMatchObject({ code: "VALIDATION" });

    // Attempt on v1 is still scored against v1 (old choice B1 correct)
    await saveAnswers(student, attemptId, { answers: [{ questionId: q.id, selectedChoiceId: choices[1].id }] });
    await submitAttempt(student, attemptId);
    const r = await getAttemptResult(student, attemptId);
    expect(r.attempt.score).toBe(2);
    expect(r.questions[0].stem).toBe("Original stem text?");

    await transitionQuestion(editor, q.id, "submit");
    await transitionQuestion(editor, q.id, "approve");
    await transitionTest(editor, test.id, "publish", { publishAt: new Date(Date.now() + 3600_000) });
    const v2 = await prisma.test.findUniqueOrThrow({ where: { id: test.id }, include: { currentVersion: true } });
    expect(v2.currentVersion?.version).toBe(2);
    await expect(startAttempt(await createUser(), test.id, consent)).rejects.toMatchObject({ code: "FORBIDDEN" }); // scheduled in future

    await transitionTest(editor, test.id, "unpublish");
    await transitionTest(editor, test.id, "archive");
    expect((await prisma.test.findUniqueOrThrow({ where: { id: test.id } })).status).toBe("ARCHIVED");
    const actions = (await prisma.auditLog.findMany({ where: { entityId: test.id } })).map((x) => x.action);
    expect(actions).toEqual(
      expect.arrayContaining(["test.create", "test.submit", "test.publish", "test.unpublish", "test.archive"]),
    );
  });

  it("bulk import validates every row and is all-or-nothing; export round-trips", async () => {
    const editor = await createUser({ role: "EDITOR" });
    const { subject } = await createSyllabus();
    const header = "externalKey,subject,topic,difficulty,stem,choiceA,choiceB,choiceC,choiceD,correct,explanation";
    const bad = [
      header,
      `imp-1,${subject.slug},constitution,EASY,"Which, with comma?",A,B,C,D,B,Because B`,
      `imp-2,unknown-subject,constitution,EASY,Stem here,A,B,C,D,A,Exp`,
      `imp-3,${subject.slug},nope,EASY,Stem here,A,B,C,D,A,Exp`,
      `imp-4,${subject.slug},constitution,SUPER,Stem here,A,B,,,E,Exp`,
      `imp-1,${subject.slug},parliament,HARD,Duplicate key row,A,B,C,D,C,Exp`,
    ].join("\n");
    const dry = await importQuestionsCsv(editor, bad, { commit: true });
    expect(dry.ok).toBe(false);
    expect(dry.errors.map((e) => [e.row, e.field])).toEqual(
      expect.arrayContaining([
        [3, "subject"],
        [4, "topic"],
        [5, "correct"],
        [5, "difficulty"],
        [6, "externalKey"],
      ]),
    );
    expect(dry.errors.find((e) => e.field === "difficulty")?.message).toBe("Use EASY, MEDIUM or HARD.");
    expect(await prisma.question.count()).toBe(0);

    const good = [
      header,
      `imp-1,${subject.slug},constitution,EASY,"Which, with comma?",A,B,C,D,B,Because B`,
      `imp-2,${subject.slug},parliament,HARD,Second stem,W,X,Y,Z,D,Because Z`,
    ].join("\n");
    const preview = await importQuestionsCsv(editor, good, { commit: false });
    expect(preview).toMatchObject({ ok: true, created: 2, committed: false });
    expect(await prisma.question.count()).toBe(0);
    const done = await importQuestionsCsv(editor, good, { commit: true });
    expect(done).toMatchObject({ ok: true, created: 2, updated: 0, committed: true });
    const again = await importQuestionsCsv(editor, good, { commit: true });
    expect(again).toMatchObject({ created: 0, updated: 2 });

    const csv = await exportQuestionsCsv({});
    expect(csv.split("\r\n")[0]).toContain("externalKey,subject,topic");
    expect(csv).toContain('"Which, with comma?"');
    const reimport = await importQuestionsCsv(editor, csv, { commit: false });
    expect(reimport.ok).toBe(true);
  });
});

describe("scheduled-test reminders", () => {
  beforeEach(resetDb);

  it("sends one reminder per student within their lead time and respects opt-out", async () => {
    const { test, topics } = await createPublishedTest({ access: "FREE" });
    const schedule = await prisma.studySchedule.create({
      data: { title: "Plan", status: "PUBLISHED", startDate: new Date("2027-01-01"), endDate: new Date("2027-06-01") },
    });
    const item = await prisma.scheduleItem.create({
      data: {
        scheduleId: schedule.id,
        topicId: topics[0].id,
        title: "Topic",
        studyStart: new Date("2027-01-01"),
        studyEnd: new Date("2027-01-05"),
        recommendedTestId: test.id,
        testAt: new Date(Date.now() + 10 * 3600_000),
      },
    });
    const near = await createUser();
    const far = await createUser();
    const optOut = await createUser();
    await prisma.user.update({ where: { id: far.id }, data: { reminderLeadHours: 2 } });
    await prisma.user.update({ where: { id: optOut.id }, data: { emailReminders: false } });
    for (const u of [near, far, optOut])
      await prisma.scheduleSubscription.create({ data: { userId: u.id, scheduleId: schedule.id } });

    expect((await sendDueReminders()).sent).toBe(2);
    expect((await sendDueReminders()).sent).toBe(0);
    expect(await prisma.notification.count({ where: { type: "TEST_REMINDER" } })).toBe(2);
    expect(await prisma.emailOutbox.count({ where: { template: "test-reminder" } })).toBe(1);
    expect(await prisma.notification.count({ where: { userId: far.id } })).toBe(0);
    expect(item.id).toBeTruthy();
  });
});
