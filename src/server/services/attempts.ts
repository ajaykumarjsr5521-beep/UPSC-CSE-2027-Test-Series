import { z } from "@/lib/zod";
import type { AttemptEventType, AttemptMode, Prisma, SubmitReason } from "@/generated/prisma/client";
import { prisma } from "../db";
import { AppError, notFound, parseOrThrow } from "../errors";
import { logEvent } from "../log";
import type { SessionUser } from "../auth/session";
import { can } from "../auth/permissions";
import { checkTestAccess } from "./catalog";
import { parseSnapshot, toPublicQuestions, type TestSnapshot } from "../tests/snapshot";
import { scoreAttempt, x100ToDecimalString } from "../tests/scoring";
import { recordActivity } from "./activity";
import { syncAttempt } from "./notebook-sync";
import { rateLimit } from "../rate-limit";

/** Grace period for network latency on autosave/submit after the deadline. */
export const DEADLINE_GRACE_MS = 15_000;

/** Events that mean the exam page was hidden / the student switched tab or window. */
export const TERMINATING_EVENTS: AttemptEventType[] = ["VISIBILITY_HIDDEN", "WINDOW_BLUR"];
const CLIENT_EVENTS = [
  "VISIBILITY_HIDDEN",
  "WINDOW_BLUR",
  "COPY_BLOCKED",
  "CONTEXT_MENU_BLOCKED",
  "PRINT_BLOCKED",
  "SCREENSHOT_KEY",
  "FULLSCREEN_EXIT",
] as const satisfies readonly AttemptEventType[];

const startSchema = z.object({
  mode: z.enum(["PRACTICE", "TIMED"]),
  consent: z.literal(true, { error: "You must accept the exam integrity policy to begin." }),
});

const ACCESS_MESSAGES: Record<string, string> = {
  NOT_FOUND: "Test not found.",
  NOT_LIVE: "This test is not open for attempts right now.",
  SIGN_IN: "Please sign in to attempt this test.",
  VERIFY_EMAIL: "Verify your email address before attempting tests.",
  ENROLL: "Enroll in this test series to attempt this test.",
  ACCOUNT: "Your account cannot attempt tests right now.",
};

export async function startAttempt(user: SessionUser, testId: string, input: unknown) {
  const { mode } = parseOrThrow(startSchema, input);
  const access = await checkTestAccess(user, testId);
  if (!access.ok)
    throw new AppError(access.reason === "SIGN_IN" ? "UNAUTHENTICATED" : "FORBIDDEN", ACCESS_MESSAGES[access.reason]);
  await rateLimit(`attempt-start:${user.id}`, 30, 3600);

  const test = await prisma.test.findUniqueOrThrow({ where: { id: testId } });
  if (mode === "PRACTICE" && !test.allowPractice)
    throw new AppError("BAD_REQUEST", "Practice mode is not available for this test.");

  return prisma.$transaction(
    async (tx) => {
      // Resume an in-progress attempt instead of creating duplicates.
      const existing = await tx.attempt.findFirst({ where: { userId: user.id, testId, status: "IN_PROGRESS" } });
      if (existing) return { attemptId: existing.id, resumed: true };
      const priorTimed = await tx.attempt.count({ where: { userId: user.id, testId, mode: "TIMED" } });
      const now = new Date();
      const attempt = await tx.attempt.create({
        data: {
          userId: user.id,
          testId,
          testVersionId: test.currentVersionId!,
          mode: mode as AttemptMode,
          integrityConsentAt: now,
          startedAt: now,
          deadlineAt: mode === "TIMED" ? new Date(now.getTime() + test.durationMinutes * 60_000) : null,
          rankable: mode === "TIMED" && priorTimed === 0,
        },
      });
      await tx.attemptEvent.create({ data: { attemptId: attempt.id, type: "STARTED", meta: { mode } } });
      return { attemptId: attempt.id, resumed: false };
    },
    { isolationLevel: "Serializable" },
  );
}

async function loadOwnedAttempt(user: SessionUser, attemptId: string) {
  const attempt = await prisma.attempt.findUnique({
    where: { id: attemptId },
    include: { testVersion: true, test: { select: { tabSwitchPolicy: true, title: true, id: true, seriesId: true } } },
  });
  // Treat "not yours" exactly like "does not exist" to avoid leaking attempt ids.
  if (!attempt || attempt.userId !== user.id) throw notFound("Attempt not found.");
  return attempt;
}

function isExpired(a: { deadlineAt: Date | null }, now: number, grace = 0) {
  return !!a.deadlineAt && now > a.deadlineAt.getTime() + grace;
}

/**
 * Finalise an attempt exactly once (idempotent; safe under concurrent submit/autosave/time-up).
 * Scores server-side against the frozen snapshot — client-provided scores are never accepted.
 */
export async function finalizeAttempt(attemptId: string, reason: SubmitReason, eventMeta?: Prisma.InputJsonValue) {
  return prisma.$transaction(async (tx) => {
    const now = new Date();
    const claim = await tx.attempt.updateMany({
      where: { id: attemptId, status: "IN_PROGRESS" },
      data: { status: "SUBMITTED", submitReason: reason, submittedAt: now, notebookSyncedAt: now },
    });
    if (claim.count === 0) return { alreadySubmitted: true };

    const attempt = await tx.attempt.findUniqueOrThrow({
      where: { id: attemptId },
      include: { testVersion: true, answers: true },
    });
    const snapshot = parseSnapshot(attempt.testVersion.snapshot);
    const result = scoreAttempt(
      snapshot,
      attempt.answers.map((a) => ({
        questionId: a.questionId,
        selectedChoiceId: a.selectedChoiceId,
        timeSpentSec: a.timeSpentSec,
      })),
    );
    const effectiveEnd = attempt.deadlineAt && now > attempt.deadlineAt ? attempt.deadlineAt : now;
    const timeTakenSec = Math.max(0, Math.round((effectiveEnd.getTime() - attempt.startedAt.getTime()) / 1000));

    for (const o of result.outcomes) {
      const existing = attempt.answers.find((a) => a.questionId === o.questionId);
      if (existing) {
        await tx.answer.update({
          where: { id: existing.id },
          data: { isCorrect: o.isCorrect, marksAwarded: x100ToDecimalString(o.marksX100) },
        });
      }
    }
    await tx.attemptTopicStat.createMany({
      data: result.topics.map((t) => ({
        attemptId,
        subjectId: t.subjectId,
        topicId: t.topicId,
        total: t.total,
        correct: t.correct,
        incorrect: t.incorrect,
        unanswered: t.unanswered,
        score: x100ToDecimalString(t.scoreX100),
        timeSec: t.timeSec,
      })),
      skipDuplicates: true,
    });
    await tx.attempt.update({
      where: { id: attemptId },
      data: {
        score: x100ToDecimalString(result.scoreX100),
        maxScore: x100ToDecimalString(result.maxScoreX100),
        correctCount: result.correct,
        incorrectCount: result.incorrect,
        unansweredCount: result.unanswered,
        accuracy: result.accuracy.toFixed(2),
        timeTakenSec,
      },
    });
    const eventType: AttemptEventType =
      reason === "TAB_SWITCH" ? "TERMINATED" : reason === "TIME_UP" ? "TIME_UP" : "SUBMITTED";
    await tx.attemptEvent.create({ data: { attemptId, type: eventType, meta: eventMeta ?? { reason } } });
    await syncAttempt(tx, { ...attempt, submittedAt: now }, snapshot, result.outcomes);
    await recordActivity(tx, attempt.userId, "test", now);
    return { alreadySubmitted: false };
  });
}

/** Exam client state. Contains NO answer keys or explanations. */
export async function getAttemptState(user: SessionUser, attemptId: string) {
  let attempt = await loadOwnedAttempt(user, attemptId);
  if (attempt.status === "IN_PROGRESS" && isExpired(attempt, Date.now())) {
    await finalizeAttempt(attempt.id, "TIME_UP");
    attempt = await loadOwnedAttempt(user, attemptId);
  }
  const snapshot = parseSnapshot(attempt.testVersion.snapshot);
  const answers = await prisma.answer.findMany({
    where: { attemptId },
    select: { questionId: true, selectedChoiceId: true, markedForReview: true, timeSpentSec: true },
  });
  return {
    id: attempt.id,
    status: attempt.status,
    submitReason: attempt.submitReason,
    mode: attempt.mode,
    testId: attempt.testId,
    title: snapshot.title,
    durationMinutes: snapshot.durationMinutes,
    marksPerCorrect: snapshot.marksPerCorrectX100 / 100,
    negativeMarks: snapshot.negativeMarksX100 / 100,
    tabSwitchPolicy: attempt.mode === "TIMED" ? attempt.test.tabSwitchPolicy : "LOG_ONLY",
    serverNow: new Date().toISOString(),
    deadlineAt: attempt.deadlineAt?.toISOString() ?? null,
    questions: toPublicQuestions(snapshot),
    answers,
  };
}

const saveSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1).max(40),
        selectedChoiceId: z.string().min(1).max(40).nullable(),
        markedForReview: z.boolean().default(false),
        timeSpentSec: z
          .number()
          .int()
          .min(0)
          .max(24 * 3600)
          .default(0),
      }),
    )
    .max(200),
});

/** Autosave (idempotent upserts). Rejects changes after the deadline (+grace) and on submitted attempts. */
export async function saveAnswers(user: SessionUser, attemptId: string, input: unknown) {
  const { answers } = parseOrThrow(saveSchema, input);
  const attempt = await loadOwnedAttempt(user, attemptId);
  if (attempt.status !== "IN_PROGRESS") return { status: attempt.status, saved: 0 };
  if (isExpired(attempt, Date.now(), DEADLINE_GRACE_MS)) {
    await finalizeAttempt(attempt.id, "TIME_UP");
    return { status: "SUBMITTED" as const, saved: 0 };
  }
  const snapshot: TestSnapshot = parseSnapshot(attempt.testVersion.snapshot);
  const qMap = new Map(snapshot.questions.map((q) => [q.id, q]));
  for (const a of answers) {
    const q = qMap.get(a.questionId);
    if (!q) throw new AppError("VALIDATION", "Unknown question for this attempt.");
    if (a.selectedChoiceId && !q.choices.some((c) => c.id === a.selectedChoiceId))
      throw new AppError("VALIDATION", "Invalid answer choice.");
  }
  await prisma.$transaction(
    answers.map((a) =>
      prisma.answer.upsert({
        where: { attemptId_questionId: { attemptId, questionId: a.questionId } },
        create: { attemptId, ...a },
        update: {
          selectedChoiceId: a.selectedChoiceId,
          markedForReview: a.markedForReview,
          timeSpentSec: a.timeSpentSec,
        },
      }),
    ),
  );
  // Re-check status: if the attempt was finalised concurrently, report it so the client stops.
  const fresh = await prisma.attempt.findUniqueOrThrow({ where: { id: attemptId }, select: { status: true } });
  return { status: fresh.status, saved: answers.length };
}

const eventSchema = z.object({
  type: z.enum(CLIENT_EVENTS),
  meta: z.object({ questionIndex: z.number().int().min(0).max(500).optional() }).optional(),
});

/**
 * Record an integrity event. For TIMED attempts under the TERMINATE policy, a hidden-page or
 * window-switch event immediately terminates and auto-submits the attempt.
 */
export async function recordAttemptEvent(user: SessionUser, attemptId: string, input: unknown) {
  const { type, meta } = parseOrThrow(eventSchema, input);
  const attempt = await loadOwnedAttempt(user, attemptId);
  await rateLimit(`attempt-events:${attemptId}`, 300, 3600);
  if (attempt.status !== "IN_PROGRESS")
    return { status: attempt.status, terminated: attempt.submitReason === "TAB_SWITCH" };
  await prisma.attemptEvent.create({ data: { attemptId, type, meta: meta ?? undefined } });
  const terminate =
    attempt.mode === "TIMED" && attempt.test.tabSwitchPolicy === "TERMINATE" && TERMINATING_EVENTS.includes(type);
  if (terminate) {
    const { alreadySubmitted } = await finalizeAttempt(attemptId, "TAB_SWITCH", { trigger: type });
    if (!alreadySubmitted) logEvent("info", "exam.terminated", { attemptId, testId: attempt.testId, trigger: type });
    return { status: "SUBMITTED" as const, terminated: true };
  }
  return { status: "IN_PROGRESS" as const, terminated: false };
}

export async function submitAttempt(user: SessionUser, attemptId: string) {
  const attempt = await loadOwnedAttempt(user, attemptId);
  if (attempt.status !== "IN_PROGRESS") return { status: attempt.status };
  const reason: SubmitReason = isExpired(attempt, Date.now()) ? "TIME_UP" : "USER";
  await finalizeAttempt(attemptId, reason);
  return { status: "SUBMITTED" as const };
}

/** Sweep expired attempts (cron) so abandoned timed attempts get finalised and ranked. */
export async function finalizeExpiredAttempts() {
  const expired = await prisma.attempt.findMany({
    where: { status: "IN_PROGRESS", deadlineAt: { lt: new Date(Date.now() - DEADLINE_GRACE_MS) } },
    select: { id: true },
    take: 500,
  });
  for (const a of expired) await finalizeAttempt(a.id, "TIME_UP");
  return { finalized: expired.length };
}

/**
 * Full result with answer keys and explanations. Only available AFTER submission,
 * to the attempt owner or staff with content/support permissions.
 */
export async function getAttemptResult(user: SessionUser, attemptId: string) {
  const attempt = await prisma.attempt.findUnique({
    where: { id: attemptId },
    include: {
      testVersion: true,
      answers: true,
      topicStats: true,
      events: { orderBy: { at: "asc" }, select: { type: true, at: true } },
      test: {
        select: { id: true, title: true, format: true, paper: true, series: { select: { slug: true, title: true } } },
      },
    },
  });
  const staff = can(user.role, "content.edit") || can(user.role, "support.manage");
  if (!attempt || (attempt.userId !== user.id && !staff)) throw notFound("Result not found.");
  if (attempt.status !== "SUBMITTED")
    throw new AppError("FORBIDDEN", "Results are available after the attempt is submitted.");
  const snapshot = parseSnapshot(attempt.testVersion.snapshot);
  const byQ = new Map(attempt.answers.map((a) => [a.questionId, a]));
  const topicNames = new Map(
    snapshot.questions.map((q) => [q.topicId, { topic: q.topicName, subject: q.subjectName }]),
  );
  return {
    attempt: {
      id: attempt.id,
      mode: attempt.mode,
      submitReason: attempt.submitReason,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      score: Number(attempt.score),
      maxScore: Number(attempt.maxScore),
      correct: attempt.correctCount ?? 0,
      incorrect: attempt.incorrectCount ?? 0,
      unanswered: attempt.unansweredCount ?? 0,
      accuracy: Number(attempt.accuracy ?? 0),
      timeTakenSec: attempt.timeTakenSec ?? 0,
      rankable: attempt.rankable,
      userId: attempt.userId,
    },
    test: attempt.test,
    durationMinutes: snapshot.durationMinutes,
    marksPerCorrect: snapshot.marksPerCorrectX100 / 100,
    negativeMarks: snapshot.negativeMarksX100 / 100,
    events: attempt.events,
    topics: attempt.topicStats.map((t) => ({
      ...topicNames.get(t.topicId),
      topicId: t.topicId,
      total: t.total,
      correct: t.correct,
      incorrect: t.incorrect,
      unanswered: t.unanswered,
      score: Number(t.score),
      timeSec: t.timeSec,
    })),
    questions: snapshot.questions.map((q, i) => {
      const a = byQ.get(q.id);
      return {
        index: i,
        id: q.id,
        subjectName: q.subjectName,
        topicName: q.topicName,
        stem: q.stem,
        choices: q.choices,
        correctChoiceId: q.correctChoiceId,
        explanation: q.explanation,
        selectedChoiceId: a?.selectedChoiceId ?? null,
        isCorrect: a?.isCorrect ?? null,
        marks: a?.marksAwarded ? Number(a.marksAwarded) : 0,
        timeSpentSec: a?.timeSpentSec ?? 0,
      };
    }),
  };
}

export async function listMyAttempts(userId: string, take = 50) {
  return prisma.attempt.findMany({
    where: { userId },
    orderBy: { startedAt: "desc" },
    take,
    include: { test: { select: { title: true, format: true, series: { select: { title: true, slug: true } } } } },
  });
}
