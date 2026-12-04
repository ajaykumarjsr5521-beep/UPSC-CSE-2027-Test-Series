"use server";

import { revalidatePath } from "next/cache";
import { runAction, type ActionResult } from "@/lib/action";
import { requireUser } from "@/server/auth/current";
import { AppError } from "@/server/errors";
import * as notebook from "@/server/services/notebook";

export type RetryAnswer = { correct?: boolean; choiceId?: string; correctChoiceId: string; explanation: string };
export type RetryResult = { ok: true; answer: RetryAnswer } | { ok: false; error: string };

function assertId(v: unknown): string {
  if (typeof v !== "string" || !v || v.length > 64) throw new AppError("BAD_REQUEST", "Invalid request.");
  return v;
}

async function answerAction(fn: () => Promise<RetryAnswer>): Promise<RetryResult> {
  let answer: RetryAnswer | undefined;
  const r = await runAction(async () => {
    answer = await fn();
  });
  if (r.ok) return { ok: true, answer: answer! };
  return { ok: false, error: r.fieldErrors?.choiceId ?? r.error };
}

export async function retryQuestionAction(questionId: string, choiceId: string): Promise<RetryResult> {
  return answerAction(async () => notebook.submitRetry(await requireUser(), assertId(questionId), { choiceId }));
}

export async function revealAnswerAction(questionId: string): Promise<RetryResult> {
  return answerAction(async () => notebook.revealAnswer(await requireUser(), assertId(questionId)));
}

export async function setBookmarkAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const on = fd.get("on") === "1";
    await notebook.setBookmark(await requireUser(), assertId(fd.get("questionId")), on);
    revalidatePath("/notebook", "layout");
    revalidatePath("/results/[attemptId]", "page");
    return on ? "Added to your notebook." : "Bookmark removed.";
  });
}

export async function restoreQuestionAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    await notebook.restoreQuestion(await requireUser(), assertId(fd.get("questionId")));
    revalidatePath("/notebook", "layout");
    return "Moved back to your active questions.";
  });
}
