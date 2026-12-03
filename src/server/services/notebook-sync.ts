import type { QuestionOutcome } from "@/generated/prisma/client";
import { prisma, type Tx } from "../db";
import { scoreAttempt } from "../tests/scoring";
import { parseSnapshot, type TestSnapshot } from "../tests/snapshot";

/**
 * Serialises notebook writes per student until the transaction ends. Two attempts finishing together, or an account
 * deletion racing a late exam sweep, would otherwise deadlock or leave rows behind.
 */
export async function lockNotebook(tx: Tx, userId: string) {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${`notebook:${userId}`}, 0))`;
}

type SubmittedAttempt = { userId: string; testVersionId: string; submittedAt: Date };

/**
 * Copy a submitted attempt's outcomes to StudentQuestion (SPEC-007, ADR-0015). Older attempts never overwrite newer
 * ones, so this is safe to repeat and to run out of order.
 */
export async function syncAttempt(
  tx: Tx,
  attempt: SubmittedAttempt,
  snapshot: TestSnapshot,
  outcomes: { questionId: string; isCorrect: boolean | null }[],
) {
  const { userId, testVersionId, submittedAt } = attempt;
  await lockNotebook(tx, userId);
  const user = await tx.user.findUniqueOrThrow({ where: { id: userId }, select: { deletedAt: true } });
  if (user.deletedAt) return;

  const outcomeOf = new Map<string, QuestionOutcome>(
    outcomes.map((o) => [
      o.questionId,
      o.isCorrect === null ? "SKIPPED" : o.isCorrect ? ("CORRECT" as const) : ("INCORRECT" as const),
    ]),
  );
  const existing = await tx.studentQuestion.findMany({
    where: { userId, questionId: { in: [...outcomeOf.keys()] } },
    select: { questionId: true },
  });
  const known = new Set(existing.map((r) => r.questionId));
  await tx.studentQuestion.createMany({
    data: snapshot.questions
      .filter((q) => !known.has(q.id))
      .map((q) => ({
        userId,
        questionId: q.id,
        subjectId: q.subjectId,
        topicId: q.topicId,
        testVersionId,
        lastOutcome: outcomeOf.get(q.id) ?? "SKIPPED",
        lastSubmittedAt: submittedAt,
      })),
  });
  if (known.size === 0) return;

  for (const outcome of ["CORRECT", "INCORRECT", "SKIPPED"] as const) {
    const questionId = { in: [...known].filter((id) => outcomeOf.get(id) === outcome) };
    if (questionId.in.length === 0) continue;
    await tx.studentQuestion.updateMany({
      where: { userId, questionId, lastSubmittedAt: { lte: submittedAt } },
      data: { lastOutcome: outcome, lastSubmittedAt: submittedAt, testVersionId },
    });
    if (outcome !== "CORRECT")
      await tx.studentQuestion.updateMany({
        where: { userId, questionId, masteredAt: { lt: submittedAt } },
        data: { masteredAt: null },
      });
  }
}

/** Cron job: sync submitted attempts that finalizeAttempt didn't (older data, or an old app version mid-deploy). */
export async function syncPendingAttempts(limit = 200) {
  const pending = await prisma.attempt.findMany({
    where: { status: "SUBMITTED", notebookSyncedAt: null, submittedAt: { not: null } },
    orderBy: { submittedAt: "asc" },
    take: limit,
    select: { id: true },
  });
  let synced = 0;
  for (const { id } of pending) {
    await prisma.$transaction(async (tx) => {
      const claim = await tx.attempt.updateMany({
        where: { id, notebookSyncedAt: null },
        data: { notebookSyncedAt: new Date() },
      });
      if (claim.count === 0) return;
      const a = await tx.attempt.findUniqueOrThrow({ where: { id }, include: { testVersion: true, answers: true } });
      const snapshot = parseSnapshot(a.testVersion.snapshot);
      await syncAttempt(
        tx,
        { ...a, submittedAt: a.submittedAt! },
        snapshot,
        scoreAttempt(snapshot, a.answers).outcomes,
      );
      synced++;
    });
  }
  return { synced, scanned: pending.length };
}
