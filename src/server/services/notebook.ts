import type { Prisma } from "@/generated/prisma/client";
import { z } from "@/lib/zod";
import { prisma } from "../db";
import { AppError, notFound, parseOrThrow } from "../errors";
import type { SessionUser } from "../auth/session";
import { rateLimit } from "../rate-limit";
import { parseSnapshot, toPublicQuestions, type SnapshotQuestion } from "../tests/snapshot";
import { ensureStudyDay } from "./activity";
import { lockNotebook } from "./notebook-sync";

/** Mistake notebook (SPEC-007). Questions come only from the student's own submitted attempts. */

export const NOTEBOOK_PAGE_SIZE = 10;

export type NotebookReason = "INCORRECT" | "SKIPPED" | "BOOKMARKED";
export type NotebookFilters = {
  subjectId?: string;
  topicId?: string;
  reason?: NotebookReason | "";
  status?: "ACTIVE" | "MASTERED";
  page?: number;
};

/** FR-1: wrong or skipped last time, or bookmarked. */
const IN_NOTEBOOK: Prisma.StudentQuestionWhereInput = {
  OR: [{ lastOutcome: { not: "CORRECT" } }, { bookmarkedAt: { not: null } }],
};

type Row = { lastOutcome: string; bookmarkedAt: Date | null };
function reasonsOf(r: Row): NotebookReason[] {
  const reasons: NotebookReason[] = [];
  if (r.lastOutcome === "INCORRECT") reasons.push("INCORRECT");
  if (r.lastOutcome === "SKIPPED") reasons.push("SKIPPED");
  if (r.bookmarkedAt) reasons.push("BOOKMARKED");
  return reasons;
}

export function canUseNotebook(user: SessionUser) {
  return user.emailVerified && (user.status === "ACTIVE" || user.status === "DELETION_REQUESTED");
}
function assertNotebook(user: SessionUser) {
  if (!canUseNotebook(user))
    throw new AppError("FORBIDDEN", "Verify your email address before using the mistake notebook.");
}

export async function listNotebook(user: SessionUser, f: NotebookFilters = {}) {
  assertNotebook(user);
  const and: Prisma.StudentQuestionWhereInput[] = [IN_NOTEBOOK];
  if (f.subjectId) and.push({ subjectId: f.subjectId });
  if (f.topicId) and.push({ topicId: f.topicId });
  if (f.reason === "BOOKMARKED") and.push({ bookmarkedAt: { not: null } });
  else if (f.reason) and.push({ lastOutcome: f.reason });
  const base = { userId: user.id, AND: and };
  const [active, mastered] = await Promise.all([
    prisma.studentQuestion.count({ where: { ...base, masteredAt: null } }),
    prisma.studentQuestion.count({ where: { ...base, masteredAt: { not: null } } }),
  ]);
  const showMastered = f.status === "MASTERED";
  const pages = Math.max(1, Math.ceil((showMastered ? mastered : active) / NOTEBOOK_PAGE_SIZE));
  const page = Math.min(Math.max(1, f.page ?? 1), pages);
  const rows = await prisma.studentQuestion.findMany({
    where: { ...base, masteredAt: showMastered ? { not: null } : null },
    orderBy: [{ lastSubmittedAt: "desc" }, { questionId: "asc" }],
    skip: (page - 1) * NOTEBOOK_PAGE_SIZE,
    take: NOTEBOOK_PAGE_SIZE,
  });
  const versions = await prisma.testVersion.findMany({
    where: { id: { in: [...new Set(rows.map((r) => r.testVersionId))] } },
    select: { id: true, snapshot: true, test: { select: { title: true } } },
  });
  const byVersion = new Map(
    versions.map((v) => [
      v.id,
      { title: v.test.title, questions: new Map(parseSnapshot(v.snapshot).questions.map((q) => [q.id, q])) },
    ]),
  );
  return {
    page,
    pages,
    active,
    mastered,
    items: rows.flatMap((r) => {
      const v = byVersion.get(r.testVersionId);
      const q = v?.questions.get(r.questionId);
      if (!v || !q) return [];
      // Stem only: no choices, answer key or explanation (FR-5).
      return [
        {
          questionId: q.id,
          stem: q.stem,
          subjectName: q.subjectName,
          topicName: q.topicName,
          testTitle: v.title,
          reasons: reasonsOf(r),
          lastSubmittedAt: r.lastSubmittedAt,
        },
      ];
    }),
  };
}

/** Subjects and topics that occur in the student's notebook, for the filter form. */
export async function listNotebookTopics(user: SessionUser) {
  assertNotebook(user);
  const rows = await prisma.studentQuestion.groupBy({ by: ["topicId"], where: { userId: user.id, ...IN_NOTEBOOK } });
  const topicIds = rows.map((r) => r.topicId);
  return prisma.subject.findMany({
    where: { topics: { some: { id: { in: topicIds } } } },
    orderBy: { name: "asc" },
    select: {
      id: true,
      name: true,
      topics: { where: { id: { in: topicIds } }, orderBy: { name: "asc" }, select: { id: true, name: true } },
    },
  });
}

async function loadQuestion(user: SessionUser, questionId: string) {
  assertNotebook(user);
  const row = await prisma.studentQuestion.findUnique({
    where: { userId_questionId: { userId: user.id, questionId } },
    include: { testVersion: { select: { snapshot: true } } },
  });
  if (!row) throw notFound("Question not found.");
  const snapshot = parseSnapshot(row.testVersion.snapshot);
  const question = snapshot.questions.find((q) => q.id === questionId);
  if (!question) throw notFound("Question not found.");
  return { row, snapshot, question };
}

export async function getRetryQuestion(user: SessionUser, questionId: string) {
  const { row, snapshot } = await loadQuestion(user, questionId);
  return {
    question: toPublicQuestions(snapshot).find((q) => q.id === questionId)!,
    reasons: reasonsOf(row),
    bookmarked: !!row.bookmarkedAt,
    mastered: !!row.masteredAt,
  };
}

const answerOf = (q: SnapshotQuestion) => ({ correctChoiceId: q.correctChoiceId, explanation: q.explanation });
const limitRetries = (user: SessionUser) => rateLimit(`notebook:${user.id}`, 300, 3600);

const retrySchema = z.object({ choiceId: z.string("Choose an answer.").min(1, "Choose an answer.").max(64) });

/** Check a retry on the server. Never touches attempts, scores, ranks or analytics (FR-8). */
export async function submitRetry(user: SessionUser, questionId: string, input: unknown) {
  const { choiceId } = parseOrThrow(retrySchema, input);
  const { question } = await loadQuestion(user, questionId);
  if (!question.choices.some((c) => c.id === choiceId))
    throw new AppError("VALIDATION", "Choose one of the listed answers.", { choiceId: "Choose an answer." });
  await limitRetries(user);
  const correct = choiceId === question.correctChoiceId;
  await prisma.$transaction(async (tx) => {
    await lockNotebook(tx, user.id);
    await tx.studentQuestion.updateMany({
      where: { userId: user.id, questionId },
      data: { masteredAt: correct ? new Date() : null },
    });
    await ensureStudyDay(tx, user.id);
  });
  return { correct, choiceId, ...answerOf(question) };
}

export async function revealAnswer(user: SessionUser, questionId: string) {
  const { question } = await loadQuestion(user, questionId);
  await limitRetries(user);
  return answerOf(question);
}

async function updateRow(user: SessionUser, questionId: string, data: Prisma.StudentQuestionUpdateManyMutationInput) {
  assertNotebook(user);
  const r = await prisma.studentQuestion.updateMany({ where: { userId: user.id, questionId }, data });
  if (r.count === 0) throw notFound("Question not found.");
}

/** Bookmarking also makes a mastered question active again: the student wants to revisit it. */
export const setBookmark = (user: SessionUser, questionId: string, on: boolean) =>
  updateRow(user, questionId, on ? { bookmarkedAt: new Date(), masteredAt: null } : { bookmarkedAt: null });

export const restoreQuestion = (user: SessionUser, questionId: string) =>
  updateRow(user, questionId, { masteredAt: null });

/** questionId → bookmarked. Questions that aren't in the student's records are absent. */
export async function getBookmarks(user: SessionUser, questionIds: string[]) {
  const rows = await prisma.studentQuestion.findMany({
    where: { userId: user.id, questionId: { in: questionIds } },
    select: { questionId: true, bookmarkedAt: true },
  });
  return new Map(rows.map((r) => [r.questionId, !!r.bookmarkedAt]));
}
