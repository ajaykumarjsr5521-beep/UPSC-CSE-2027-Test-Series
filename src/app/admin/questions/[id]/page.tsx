import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { getQuestionAdmin } from "@/server/queries/admin-content";
import { listSubjectsWithTopics } from "@/server/services/catalog";
import { ActionForm, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, Alert, Badge } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { label, sp, type SearchParams } from "../../_lib/util";
import { QuestionForm } from "../_form";
import { questionWorkflowAction, updateQuestionAction } from "../actions";

export const metadata: Metadata = { title: "Edit question — Admin" };

export default async function EditQuestionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const user = await requirePagePermission("content.edit");
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const [q, subjects] = await Promise.all([getQuestionAdmin(id), listSubjectsWithTopics()]);
  if (!q) notFound();
  const canReview = can(user.role, "content.review");
  const canPublish = can(user.role, "content.publish");
  const archived = q.status === "ARCHIVED";

  const wf = (action: string, text: string, cls = "btn-secondary btn-sm", confirm?: string) => (
    <ActionForm
      key={action}
      action={questionWorkflowAction.bind(null, q.id, action)}
      confirm={confirm}
      className="space-y-2"
    >
      <SubmitButton className={cls}>{text}</SubmitButton>
    </ActionForm>
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit question"
        subtitle={
          <>
            <StatusBadge status={q.status} /> · version {q.version} · {q.subject.name} / {q.topic.name}
            {q.externalKey && <span className="ml-1 font-mono text-xs">· {q.externalKey}</span>}
          </>
        }
        actions={
          <Link href="/admin/questions" className="btn-secondary btn-sm">
            Question bank
          </Link>
        }
      />
      {sp(query, "created") && (
        <Alert kind="success">Question created as a draft. Submit it for review when ready.</Alert>
      )}
      {q._count.tests > 0 && !archived && (
        <Alert kind="info">
          Used in {q._count.tests} test{q._count.tests === 1 ? "" : "s"}. Edits create a new version; already-published
          test versions keep the old text until those tests are republished.
        </Alert>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          {archived ? (
            <div className="card space-y-3">
              <Alert kind="warn">Archived questions cannot be edited. Restore it to draft first.</Alert>
              <p className="whitespace-pre-wrap">{q.stem}</p>
              <ul className="space-y-1 text-sm">
                {q.choices.map((c) => (
                  <li key={c.id} className={c.isCorrect ? "font-medium text-emerald-800" : ""}>
                    {c.label}. {c.text} {c.isCorrect && "(correct)"}
                  </li>
                ))}
              </ul>
              <p className="whitespace-pre-wrap text-sm text-slate-600">{q.explanation}</p>
            </div>
          ) : (
            <QuestionForm
              action={updateQuestionAction.bind(null, q.id)}
              subjects={subjects.map((s) => ({
                id: s.id,
                name: s.name,
                topics: s.topics.map((t) => ({ id: t.id, name: t.name })),
              }))}
              question={q}
            />
          )}
        </div>
        <div className="space-y-6">
          <section className="card space-y-3" aria-labelledby="wf">
            <h2 id="wf" className="font-semibold">
              Review workflow
            </h2>
            <p className="text-sm text-slate-600">
              Draft → In review → Approved (published). Only approved questions can be published in tests.
            </p>
            <div className="flex flex-wrap gap-2">
              {q.status === "DRAFT" && wf("submit", "Submit for review", "btn-primary btn-sm")}
              {q.status === "IN_REVIEW" && canReview && wf("approve", "Approve", "btn-primary btn-sm")}
              {q.status === "IN_REVIEW" && canReview && wf("reject", "Reject (back to draft)")}
              {!archived &&
                canPublish &&
                wf("archive", "Archive", "btn-danger btn-sm", "Archived questions cannot be added to tests.")}
              {archived && canPublish && wf("restore", "Restore to draft")}
            </div>
          </section>

          <section className="card" aria-labelledby="meta">
            <h2 id="meta" className="mb-2 font-semibold">
              Details
            </h2>
            <dl className="space-y-1 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Author</dt>
                <dd>{q.author?.email ?? "—"}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Difficulty</dt>
                <dd>{label(q.difficulty)}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Created</dt>
                <dd>{formatDateTime(q.createdAt)}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">Updated</dt>
                <dd>{formatDateTime(q.updatedAt)}</dd>
              </div>
            </dl>
            {q.tests.length > 0 && (
              <>
                <h3 className="mb-1 mt-4 text-sm font-semibold">Used in tests</h3>
                <ul className="space-y-1 text-sm">
                  {q.tests.map(({ test }) => (
                    <li key={test.id} className="flex items-center justify-between gap-2">
                      <Link href={`/admin/tests/${test.id}`} className="link">
                        {test.title}
                      </Link>
                      <StatusBadge status={test.status} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section className="card" aria-labelledby="rev">
            <h2 id="rev" className="mb-2 font-semibold">
              Revision history
            </h2>
            <ul className="divide-y divide-slate-100 text-sm">
              <li className="flex justify-between gap-2 py-2">
                <span className="font-medium">
                  v{q.version} <Badge color="green">current</Badge>
                </span>
                <span className="text-xs text-slate-600">{formatDateTime(q.updatedAt)}</span>
              </li>
              {q.revisions.map((r) => (
                <li key={r.id} className="flex flex-wrap justify-between gap-2 py-2">
                  <span>v{r.version}</span>
                  <span className="text-xs text-slate-600">
                    replaced {formatDateTime(r.createdAt)}
                    {r.editedByEmail ? ` by ${r.editedByEmail}` : ""}
                  </span>
                </li>
              ))}
            </ul>
            {q.revisions.length === 0 && <p className="mt-1 text-xs text-slate-500">No earlier versions.</p>}
          </section>
        </div>
      </div>
    </div>
  );
}
