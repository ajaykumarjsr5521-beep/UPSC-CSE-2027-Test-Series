import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { requirePageUser } from "@/server/auth/current";
import { getAttemptState } from "@/server/services/attempts";
import { AppError } from "@/server/errors";
import ExamClient, { type ExamState } from "@/components/exam/ExamClient";

export const metadata: Metadata = { title: "Exam in progress", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AttemptPage({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = await params;
  const user = await requirePageUser(`/attempts/${attemptId}`);
  let state;
  try {
    state = await getAttemptState(user, attemptId);
  } catch (e) {
    if (e instanceof AppError && e.code === "NOT_FOUND") notFound();
    throw e;
  }
  if (state.status === "SUBMITTED") redirect(`/results/${attemptId}`);
  return <ExamClient initial={state as ExamState} />;
}
