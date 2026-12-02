import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listSubjectsWithTopics } from "@/server/services/catalog";
import { PageHeader } from "@/components/ui";
import { QuestionForm } from "../_form";
import { createQuestionAction } from "../actions";

export const metadata: Metadata = { title: "New question — Admin" };

export default async function NewQuestionPage() {
  await requirePagePermission("content.edit");
  const subjects = await listSubjectsWithTopics();
  return (
    <div className="max-w-3xl">
      <PageHeader
        title="New question"
        subtitle="New questions start as drafts and must be approved before they can be published in a test."
        actions={
          <Link href="/admin/questions" className="btn-secondary btn-sm">
            Cancel
          </Link>
        }
      />
      <QuestionForm
        action={createQuestionAction}
        subjects={subjects.map((s) => ({
          id: s.id,
          name: s.name,
          topics: s.topics.map((t) => ({ id: t.id, name: t.name })),
        }))}
      />
    </div>
  );
}
