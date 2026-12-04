import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import type { SessionUser } from "@/server/auth/session";
import { saveAnswers, startAttempt, submitAttempt, finalizeAttempt } from "@/server/services/attempts";
import { syncPendingAttempts } from "@/server/services/notebook-sync";
import { correctChoice, createPublishedTest, createUser, resetDb, wrongChoice } from "../helpers";

type Fixture = Awaited<ReturnType<typeof createPublishedTest>>;
type Pick = "right" | "wrong" | "skip";

async function start(u: SessionUser, fx: Fixture, picks: Pick[]) {
  const { attemptId } = await startAttempt(u, fx.test.id, { mode: "PRACTICE", consent: true });
  const answers = picks.flatMap((p, i) =>
    p === "skip"
      ? []
      : [
          {
            questionId: fx.questions[i].id,
            selectedChoiceId: (p === "right" ? correctChoice : wrongChoice)(fx.questions[i]),
          },
        ],
  );
  if (answers.length) await saveAnswers(u, attemptId, { answers });
  return attemptId;
}
async function take(u: SessionUser, fx: Fixture, picks: Pick[]) {
  const id = await start(u, fx, picks);
  await submitAttempt(u, id);
  return id;
}
async function outcomes(u: SessionUser, fx: Fixture) {
  const rows = await prisma.studentQuestion.findMany({ where: { userId: u.id } });
  return fx.questions.map((q) => rows.find((r) => r.questionId === q.id)?.lastOutcome ?? null);
}

describe("notebook sync (SPEC-007)", () => {
  let u: SessionUser;
  let fx: Fixture;
  beforeEach(async () => {
    await resetDb();
    u = await createUser();
    fx = await createPublishedTest({ access: "FREE", n: 3 });
  });

  it("AC-2: in-progress attempts add nothing; submitting records every question, including skipped ones", async () => {
    const id = await start(u, fx, ["right", "wrong", "skip"]);
    expect(await prisma.studentQuestion.count()).toBe(0);
    await submitAttempt(u, id);
    expect(await outcomes(u, fx)).toEqual(["CORRECT", "INCORRECT", "SKIPPED"]);
  });

  it("AC-6: a later wrong or skipped answer reactivates a mastered question; a later correct one does not", async () => {
    await take(u, fx, ["wrong", "wrong", "wrong"]);
    await prisma.studentQuestion.updateMany({ data: { masteredAt: new Date() } });
    await new Promise((r) => setTimeout(r, 5));
    await take(u, fx, ["right", "wrong", "skip"]);
    const rows = await prisma.studentQuestion.findMany();
    expect(fx.questions.map((q) => !!rows.find((r) => r.questionId === q.id)!.masteredAt)).toEqual([
      true,
      false,
      false,
    ]);
  });

  it("concurrent submits of attempts that share questions all succeed", async () => {
    const ids = await Promise.all(
      Array.from({ length: 4 }, async () => {
        const a = await prisma.attempt.create({
          data: {
            userId: u.id,
            testId: fx.test.id,
            testVersionId: fx.test.currentVersionId!,
            mode: "PRACTICE",
            integrityConsentAt: new Date(),
          },
        });
        return a.id;
      }),
    );
    await Promise.all(ids.map((id) => finalizeAttempt(id, "USER")));
    expect(await prisma.studentQuestion.count()).toBe(3);
  });

  it("the job rebuilds missing rows, keeps the newest outcome and is safe to repeat", async () => {
    const older = await take(u, fx, ["wrong", "right", "skip"]);
    await take(u, fx, ["right", "wrong", "skip"]);
    const expected = ["CORRECT", "INCORRECT", "SKIPPED"];

    // Everything missing, as for data from before the feature.
    await prisma.studentQuestion.deleteMany();
    await prisma.attempt.updateMany({ data: { notebookSyncedAt: null } });
    expect(await syncPendingAttempts()).toEqual({ synced: 2, scanned: 2 });
    expect(await outcomes(u, fx)).toEqual(expected);
    expect(await syncPendingAttempts()).toEqual({ synced: 0, scanned: 0 });

    // An older attempt synced after a newer one must not win.
    await prisma.attempt.update({ where: { id: older }, data: { notebookSyncedAt: null } });
    await syncPendingAttempts();
    expect(await outcomes(u, fx)).toEqual(expected);
  });

  it("a late sync of an old wrong answer does not undo mastery", async () => {
    const id = await take(u, fx, ["wrong", "wrong", "wrong"]);
    await new Promise((r) => setTimeout(r, 5));
    await prisma.studentQuestion.updateMany({ data: { masteredAt: new Date() } });
    await prisma.attempt.update({ where: { id }, data: { notebookSyncedAt: null } });
    await syncPendingAttempts();
    expect(await prisma.studentQuestion.count({ where: { masteredAt: null } })).toBe(0);
  });

  it("skips users whose account has been deleted", async () => {
    const id = await start(u, fx, ["wrong", "wrong", "wrong"]);
    await prisma.user.update({ where: { id: u.id }, data: { status: "DELETED", deletedAt: new Date() } });
    await finalizeAttempt(id, "TIME_UP");
    expect(await prisma.studentQuestion.count()).toBe(0);
  });
});
