import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { restoreQuestionAction, retryQuestionAction, revealAnswerAction } from "@/app/actions/notebook";
import { ActionForm, SubmitButton } from "@/components/form";
import { BookmarkButton } from "@/components/student/BookmarkButton";
import { RetryQuestion } from "@/components/student/RetryQuestion";
import { Badge, PageHeader } from "@/components/ui";
import { requirePageUser } from "@/server/auth/current";
import { AppError } from "@/server/errors";
import { getRetryQuestion } from "@/server/services/notebook";

export const metadata: Metadata = { title: "Retry question" };
export const dynamic = "force-dynamic";

export default async function RetryPage({ params }: { params: Promise<{ questionId: string }> }) {
  const { questionId } = await params;
  const user = await requirePageUser(`/notebook/${questionId}`);
  let r;
  try {
    r = await getRetryQuestion(user, questionId);
  } catch (e) {
    if (e instanceof AppError && e.code === "NOT_FOUND") notFound();
    if (e instanceof AppError && e.code === "FORBIDDEN") redirect("/notebook");
    throw e;
  }
  const q = r.question;
  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-sm">
        <Link className="link" href="/notebook">
          ← Mistake notebook
        </Link>
      </p>
      <PageHeader title="Retry question" subtitle={`${q.subjectName} › ${q.topicName}`} />
      <RetryQuestion
        questionId={q.id}
        stem={q.stem}
        choices={q.choices}
        retry={retryQuestionAction}
        reveal={revealAnswerAction}
      />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {r.mastered && <Badge color="green">Mastered</Badge>}
        {r.mastered && (
          <ActionForm action={restoreQuestionAction} className="flex flex-wrap items-center gap-2">
            <input type="hidden" name="questionId" value={q.id} />
            <SubmitButton className="btn-secondary btn-sm">Move back to active</SubmitButton>
          </ActionForm>
        )}
        <BookmarkButton questionId={q.id} on={r.bookmarked} label="this question" />
      </div>
    </div>
  );
}
