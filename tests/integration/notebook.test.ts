import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import type { SessionUser } from "@/server/auth/session";
import { getStudentAnalytics } from "@/server/services/analytics";
import { getAttemptResult, saveAnswers, startAttempt, submitAttempt } from "@/server/services/attempts";
import { processAccountDeletion } from "@/server/services/auth";
import { getTestLeaderboard } from "@/server/services/leaderboard";
import * as nb from "@/server/services/notebook";
import { correctChoice, createPublishedTest, createUser, enroll, resetDb, wrongChoice } from "../helpers";

type Fixture = Awaited<ReturnType<typeof createPublishedTest>>;

/** Submit an attempt; picks are per question: r(ight), w(rong), anything else is skipped. */
async function take(u: SessionUser, fx: Fixture, picks: string, mode = "PRACTICE") {
  const { attemptId } = await startAttempt(u, fx.test.id, { mode, consent: true });
  const answers = [...picks].flatMap((p, i) => {
    const q = fx.questions[i];
    return p === "r" || p === "w"
      ? [{ questionId: q.id, selectedChoiceId: p === "r" ? correctChoice(q) : wrongChoice(q) }]
      : [];
  });
  if (answers.length) await saveAnswers(u, attemptId, { answers });
  await submitAttempt(u, attemptId);
  return attemptId;
}
const ids = (r: Awaited<ReturnType<typeof nb.listNotebook>>) => r.items.map((i) => i.questionId).sort();
const qids = (fx: Fixture, ...idx: number[]) => idx.map((i) => fx.questions[i].id).sort();

describe("mistake notebook (SPEC-007)", () => {
  let u: SessionUser;
  let fx: Fixture;
  beforeEach(async () => {
    await resetDb();
    u = await createUser();
    fx = await createPublishedTest({ access: "FREE", n: 4 });
  });

  it("AC-1: lists wrong and skipped questions once each, from the most recent attempt, with reasons", async () => {
    await take(u, fx, "wwww");
    await take(u, fx, "rws-");
    const r = await nb.listNotebook(u);
    expect(ids(r)).toEqual(qids(fx, 1, 2, 3));
    const reason = (i: number) => r.items.find((x) => x.questionId === fx.questions[i].id)!.reasons;
    expect([reason(1), reason(2), reason(3)]).toEqual([["INCORRECT"], ["SKIPPED"], ["SKIPPED"]]);
    await nb.setBookmark(u, fx.questions[0].id, true);
    await nb.setBookmark(u, fx.questions[1].id, true);
    const b = await nb.listNotebook(u);
    expect(ids(b)).toEqual(qids(fx, 0, 1, 2, 3));
    expect(b.items.find((x) => x.questionId === fx.questions[1].id)!.reasons).toEqual(["INCORRECT", "BOOKMARKED"]);
  });

  it("AC-3: questions the student never submitted are not found", async () => {
    await take(u, fx, "wwww");
    const other = await createUser();
    const q = fx.questions[0];
    for (const call of [
      () => nb.setBookmark(other, q.id, true),
      () => nb.getRetryQuestion(other, q.id),
      () => nb.submitRetry(other, q.id, { choiceId: correctChoice(q) }),
      () => nb.revealAnswer(other, q.id),
      () => nb.restoreQuestion(other, q.id),
    ])
      await expect(call()).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect((await nb.listNotebook(other)).items).toEqual([]);
  });

  it("AC-4: the list and the retry question carry no answer key or explanation", async () => {
    await take(u, fx, "wwww");
    const sent = JSON.stringify([await nb.listNotebook(u), await nb.getRetryQuestion(u, fx.questions[0].id)]);
    expect(sent).not.toMatch(/correctChoiceId|isCorrect|xplanation/);
    expect(sent).toContain("Sample question 1?");
  });

  it("AC-5: a correct retry masters the question, a wrong one keeps or makes it active, revealing changes nothing", async () => {
    await take(u, fx, "wwww");
    const [a, b, c] = fx.questions;
    expect(await nb.submitRetry(u, a.id, { choiceId: correctChoice(a) })).toMatchObject({
      correct: true,
      correctChoiceId: correctChoice(a),
      explanation: "Explanation 1",
    });
    expect(await nb.submitRetry(u, b.id, { choiceId: wrongChoice(b) })).toMatchObject({
      correct: false,
      explanation: "Explanation 2",
    });
    expect(await nb.revealAnswer(u, c.id)).toEqual({ correctChoiceId: correctChoice(c), explanation: "Explanation 3" });
    expect(ids(await nb.listNotebook(u))).toEqual(qids(fx, 1, 2, 3));
    expect(ids(await nb.listNotebook(u, { status: "MASTERED" }))).toEqual(qids(fx, 0));

    await nb.restoreQuestion(u, a.id);
    expect(ids(await nb.listNotebook(u))).toEqual(qids(fx, 0, 1, 2, 3));
    await nb.submitRetry(u, a.id, { choiceId: correctChoice(a) });
    await nb.submitRetry(u, a.id, { choiceId: wrongChoice(a) });
    expect((await nb.listNotebook(u, { status: "MASTERED" })).items).toEqual([]);
  });

  it("rejects a missing choice or one from another question", async () => {
    await take(u, fx, "wwww");
    const [a, b] = fx.questions;
    await expect(nb.submitRetry(u, a.id, {})).rejects.toMatchObject({ fieldErrors: { choiceId: "Choose an answer." } });
    await expect(nb.submitRetry(u, a.id, { choiceId: correctChoice(b) })).rejects.toMatchObject({ code: "VALIDATION" });
  });

  it("AC-7: shows and checks the version the student attempted, not later edits", async () => {
    await take(u, fx, "wwww");
    const q = fx.questions[0];
    await prisma.question.update({ where: { id: q.id }, data: { stem: "Edited stem?", explanation: "Edited" } });
    await prisma.choice.updateMany({ where: { questionId: q.id }, data: { isCorrect: false } });
    expect((await nb.getRetryQuestion(u, q.id)).question.stem).toBe("Sample question 1?");
    expect(await nb.submitRetry(u, q.id, { choiceId: correctChoice(q) })).toMatchObject({
      correct: true,
      explanation: "Explanation 1",
    });
  });

  it("AC-8: retries leave results, analytics and leaderboards unchanged", async () => {
    const attemptId = await take(u, fx, "rww-", "TIMED");
    const state = async () =>
      JSON.stringify([
        await getAttemptResult(u, attemptId),
        await getStudentAnalytics(u.id),
        await getTestLeaderboard(fx.test.id, u.id),
      ]);
    const before = await state();
    for (const q of fx.questions) await nb.submitRetry(u, q.id, { choiceId: correctChoice(q) });
    expect(await state()).toBe(before);
  });

  it("AC-9: filters by subject, topic, reason and status, and paginates newest first", async () => {
    await take(u, fx, "ww--");
    const big = await createPublishedTest({ access: "FREE", n: 12 });
    await take(u, big, "");
    expect(ids(await nb.listNotebook(u, { subjectId: fx.subject.id }))).toEqual(qids(fx, 0, 1, 2, 3));
    expect(ids(await nb.listNotebook(u, { topicId: fx.topics[0].id }))).toEqual(qids(fx, 0, 2));
    expect(ids(await nb.listNotebook(u, { reason: "INCORRECT" }))).toEqual(qids(fx, 0, 1));
    expect((await nb.listNotebook(u, { reason: "BOOKMARKED" })).items).toEqual([]);

    const p1 = await nb.listNotebook(u);
    const p2 = await nb.listNotebook(u, { page: 2 });
    expect([p1.active, p1.pages, p1.items.length, p2.items.length]).toEqual([16, 2, 10, 6]);
    const bigIds = new Set(big.questions.map((q) => q.id));
    expect(p1.items.every((i) => bigIds.has(i.questionId))).toBe(true);
    expect(new Set([...ids(p1), ...ids(p2)]).size).toBe(16);
    expect((await nb.listNotebookTopics(u)).flatMap((s) => s.topics)).toHaveLength(4);
  });

  it("AC-10: needs a verified email but no enrolment; many retries count as one study activity", async () => {
    const paid = await createPublishedTest({ access: "ENROLLED", n: 3 });
    const e = await enroll(u.id, paid.product.id);
    await take(u, paid, "www");
    await prisma.enrollment.delete({ where: { id: e.id } });
    await prisma.activityDay.deleteMany();
    for (const q of paid.questions) await nb.submitRetry(u, q.id, { choiceId: wrongChoice(q) });
    expect(ids(await nb.listNotebook(u))).toEqual(qids(paid, 0, 1, 2));
    expect(await prisma.activityDay.findMany()).toMatchObject([{ studyCount: 1, testCount: 0 }]);

    const unverified = { ...u, emailVerified: false };
    await expect(nb.listNotebook(unverified)).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(nb.revealAnswer(unverified, paid.questions[0].id)).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("retries and reveals share a rate limit", async () => {
    await take(u, fx, "wwww");
    const key = `notebook:${u.id}`;
    const windowStart = new Date(Math.floor(Date.now() / 3600_000) * 3600_000);
    await prisma.rateLimit.create({ data: { key, windowStart, count: 300 } });
    await expect(nb.revealAnswer(u, fx.questions[0].id)).rejects.toMatchObject({ code: "RATE_LIMITED" });
  });

  it("processing an account deletion removes the notebook", async () => {
    await take(u, fx, "wwww");
    const admin = await createUser({ role: "ADMIN" });
    await prisma.user.update({ where: { id: u.id }, data: { status: "DELETION_REQUESTED" } });
    await processAccountDeletion(admin.id, u.id);
    expect(await prisma.studentQuestion.count()).toBe(0);
  });
});
