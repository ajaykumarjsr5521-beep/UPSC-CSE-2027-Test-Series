import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import { checkTestAccess } from "@/server/services/catalog";
import {
  finalizeExpiredAttempts,
  getAttemptResult,
  getAttemptState,
  recordAttemptEvent,
  saveAnswers,
  startAttempt,
  submitAttempt,
} from "@/server/services/attempts";
import { correctChoice, createPublishedTest, createUser, enroll, resetDb, wrongChoice } from "../helpers";

const consent = { mode: "TIMED", consent: true };

describe("test access (server-side authorization)", () => {
  beforeEach(resetDb);

  it("paid tests require an active enrollment; free tests do not", async () => {
    const { test, product } = await createPublishedTest({ access: "ENROLLED" });
    const free = await createPublishedTest({ access: "FREE" });
    const u = await createUser();
    expect(await checkTestAccess(u, test.id)).toEqual({ ok: false, reason: "ENROLL" });
    await expect(startAttempt(u, test.id, consent)).rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(await checkTestAccess(u, free.test.id)).toEqual({ ok: true });
    await enroll(u.id, product.id);
    expect(await checkTestAccess(u, test.id)).toEqual({ ok: true });
    await prisma.enrollment.updateMany({ where: { userId: u.id }, data: { status: "REVOKED" } });
    expect(await checkTestAccess(u, test.id)).toEqual({ ok: false, reason: "ENROLL" });
  });

  it("blocks signed-out, unverified users, unpublished and scheduled-future tests", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    expect(await checkTestAccess(null, test.id)).toEqual({ ok: false, reason: "SIGN_IN" });
    const unverified = await createUser({ verified: false });
    expect(await checkTestAccess(unverified, test.id)).toEqual({ ok: false, reason: "VERIFY_EMAIL" });
    const scheduled = await createPublishedTest({ access: "FREE", publishAt: new Date(Date.now() + 86400_000) });
    const u = await createUser();
    expect(await checkTestAccess(u, scheduled.test.id)).toEqual({ ok: false, reason: "NOT_LIVE" });
    await prisma.test.update({ where: { id: test.id }, data: { status: "DRAFT" } });
    expect(await checkTestAccess(u, test.id)).toEqual({ ok: false, reason: "NOT_LIVE" });
  });

  it("requires explicit integrity consent", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    const u = await createUser();
    await expect(startAttempt(u, test.id, { mode: "TIMED" })).rejects.toMatchObject({ code: "VALIDATION" });
  });

  it("never exposes answer keys or explanations before submission; other users cannot read the attempt", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    const u = await createUser();
    const other = await createUser();
    const { attemptId } = await startAttempt(u, test.id, consent);
    const state = await getAttemptState(u, attemptId);
    const json = JSON.stringify(state);
    expect(json).not.toContain("correctChoiceId");
    expect(json).not.toContain("isCorrect");
    expect(json).not.toMatch(/Explanation \d/);
    await expect(getAttemptResult(u, attemptId)).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(getAttemptState(other, attemptId)).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(saveAnswers(other, attemptId, { answers: [] })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("attempt lifecycle: autosave, submission, scoring", () => {
  beforeEach(resetDb);

  it("autosaves idempotently, validates choices, scores server-side with negative marking", async () => {
    const { test, questions } = await createPublishedTest({ access: "FREE", n: 4 });
    const u = await createUser();
    const { attemptId } = await startAttempt(u, test.id, consent);
    const [q1, q2, q3] = questions;
    await saveAnswers(u, attemptId, {
      answers: [{ questionId: q1.id, selectedChoiceId: wrongChoice(q1), markedForReview: true, timeSpentSec: 5 }],
    });
    // Change answer (upsert, not duplicate)
    await saveAnswers(u, attemptId, {
      answers: [{ questionId: q1.id, selectedChoiceId: correctChoice(q1), markedForReview: true, timeSpentSec: 9 }],
    });
    await saveAnswers(u, attemptId, {
      answers: [
        { questionId: q2.id, selectedChoiceId: wrongChoice(q2), timeSpentSec: 3 },
        { questionId: q3.id, selectedChoiceId: null },
      ],
    });
    expect(await prisma.answer.count({ where: { attemptId } })).toBe(3);
    await expect(
      saveAnswers(u, attemptId, { answers: [{ questionId: q1.id, selectedChoiceId: correctChoice(q2) }] }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
    await expect(
      saveAnswers(u, attemptId, { answers: [{ questionId: "not-a-question", selectedChoiceId: null }] }),
    ).rejects.toMatchObject({ code: "VALIDATION" });

    // Resume returns the same attempt
    expect((await startAttempt(u, test.id, consent)).attemptId).toBe(attemptId);

    await submitAttempt(u, attemptId);
    const r = await getAttemptResult(u, attemptId);
    expect(r.attempt).toMatchObject({
      score: 1.34,
      maxScore: 8,
      correct: 1,
      incorrect: 1,
      unanswered: 2,
      accuracy: 50,
    });
    expect(r.questions[0].correctChoiceId).toBeTruthy();
    expect(r.questions[0].explanation).toBe("Explanation 1");
    expect(r.topics.reduce((s, t) => s + t.total, 0)).toBe(4);
  });

  it("submission is idempotent under concurrency and later autosaves are ignored", async () => {
    const { test, questions } = await createPublishedTest({ access: "FREE", n: 2 });
    const u = await createUser();
    const { attemptId } = await startAttempt(u, test.id, consent);
    await saveAnswers(u, attemptId, {
      answers: [{ questionId: questions[0].id, selectedChoiceId: correctChoice(questions[0]) }],
    });
    await Promise.all([submitAttempt(u, attemptId), submitAttempt(u, attemptId), submitAttempt(u, attemptId)]);
    expect(await prisma.attemptTopicStat.count({ where: { attemptId } })).toBe(2);
    expect(await prisma.attemptEvent.count({ where: { attemptId, type: "SUBMITTED" } })).toBe(1);
    const late = await saveAnswers(u, attemptId, {
      answers: [{ questionId: questions[1].id, selectedChoiceId: correctChoice(questions[1]) }],
    });
    expect(late.status).toBe("SUBMITTED");
    expect(Number((await prisma.attempt.findUniqueOrThrow({ where: { id: attemptId } })).score)).toBe(2);
  });

  it("expired timed attempts are auto-submitted with TIME_UP", async () => {
    const { test, questions } = await createPublishedTest({ access: "FREE", n: 2 });
    const u = await createUser();
    const { attemptId } = await startAttempt(u, test.id, consent);
    await saveAnswers(u, attemptId, {
      answers: [{ questionId: questions[0].id, selectedChoiceId: correctChoice(questions[0]) }],
    });
    await prisma.attempt.update({ where: { id: attemptId }, data: { deadlineAt: new Date(Date.now() - 60_000) } });
    const r = await saveAnswers(u, attemptId, {
      answers: [{ questionId: questions[1].id, selectedChoiceId: correctChoice(questions[1]) }],
    });
    expect(r.status).toBe("SUBMITTED");
    const a = await prisma.attempt.findUniqueOrThrow({ where: { id: attemptId } });
    expect(a.submitReason).toBe("TIME_UP");
    expect(Number(a.score)).toBe(2); // the late answer was rejected

    const other = await startAttempt(await createUser(), test.id, consent);
    await prisma.attempt.update({
      where: { id: other.attemptId },
      data: { deadlineAt: new Date(Date.now() - 60_000) },
    });
    expect((await finalizeExpiredAttempts()).finalized).toBe(1);
  });

  it("only the first timed attempt is rankable", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    const u = await createUser();
    const a1 = await startAttempt(u, test.id, consent);
    await submitAttempt(u, a1.attemptId);
    const a2 = await startAttempt(u, test.id, consent);
    await submitAttempt(u, a2.attemptId);
    const p = await startAttempt(u, test.id, { mode: "PRACTICE", consent: true });
    const rows = await prisma.attempt.findMany({ where: { userId: u.id }, orderBy: { startedAt: "asc" } });
    expect(rows.map((r) => r.rankable)).toEqual([true, false, false]);
    expect(rows[2].id).toBe(p.attemptId);
    expect(rows[2].deadlineAt).toBeNull();
  });
});

describe("tab-switch termination", () => {
  beforeEach(resetDb);

  it("terminates and auto-submits a TIMED attempt when the page becomes hidden, keeping saved answers", async () => {
    const { test, questions } = await createPublishedTest({ access: "FREE", n: 3, policy: "TERMINATE" });
    const u = await createUser();
    const { attemptId } = await startAttempt(u, test.id, consent);
    await saveAnswers(u, attemptId, {
      answers: [{ questionId: questions[0].id, selectedChoiceId: correctChoice(questions[0]) }],
    });
    const r = await recordAttemptEvent(u, attemptId, { type: "VISIBILITY_HIDDEN", meta: { questionIndex: 0 } });
    expect(r).toEqual({ status: "SUBMITTED", terminated: true });
    const a = await prisma.attempt.findUniqueOrThrow({ where: { id: attemptId }, include: { events: true } });
    expect(a.status).toBe("SUBMITTED");
    expect(a.submitReason).toBe("TAB_SWITCH");
    expect(Number(a.score)).toBe(2);
    expect(a.events.map((e) => e.type).sort()).toEqual(["STARTED", "TERMINATED", "VISIBILITY_HIDDEN"]);
    // Further events are not recorded and do not re-score
    expect(await recordAttemptEvent(u, attemptId, { type: "WINDOW_BLUR" })).toEqual({
      status: "SUBMITTED",
      terminated: true,
    });
  });

  it("window blur also terminates; deterrent events only log", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    const u = await createUser();
    const { attemptId } = await startAttempt(u, test.id, consent);
    expect(await recordAttemptEvent(u, attemptId, { type: "COPY_BLOCKED" })).toEqual({
      status: "IN_PROGRESS",
      terminated: false,
    });
    expect(await recordAttemptEvent(u, attemptId, { type: "SCREENSHOT_KEY" })).toEqual({
      status: "IN_PROGRESS",
      terminated: false,
    });
    expect(await recordAttemptEvent(u, attemptId, { type: "WINDOW_BLUR" })).toEqual({
      status: "SUBMITTED",
      terminated: true,
    });
  });

  it("does not terminate PRACTICE attempts or LOG_ONLY tests, and rejects unknown/server-only event types", async () => {
    const { test } = await createPublishedTest({ access: "FREE" });
    const u = await createUser();
    const p = await startAttempt(u, test.id, { mode: "PRACTICE", consent: true });
    expect(await recordAttemptEvent(u, p.attemptId, { type: "VISIBILITY_HIDDEN" })).toEqual({
      status: "IN_PROGRESS",
      terminated: false,
    });
    await expect(recordAttemptEvent(u, p.attemptId, { type: "SUBMITTED" })).rejects.toMatchObject({
      code: "VALIDATION",
    });

    const logOnly = await createPublishedTest({ access: "FREE", policy: "LOG_ONLY" });
    const t = await startAttempt(u, logOnly.test.id, consent);
    expect(await recordAttemptEvent(u, t.attemptId, { type: "VISIBILITY_HIDDEN" })).toEqual({
      status: "IN_PROGRESS",
      terminated: false,
    });
    expect(await prisma.attemptEvent.count({ where: { attemptId: t.attemptId, type: "VISIBILITY_HIDDEN" } })).toBe(1);
  });
});
