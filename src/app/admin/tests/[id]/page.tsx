import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { getTestEditor, listPatterns, listSeriesOptions } from "@/server/queries/admin-content";
import { listQuestions } from "@/server/services/content";
import { listSubjectsWithTopics } from "@/server/services/catalog";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, EmptyState, Alert, Badge, Pagination } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { CONTENT_STATUSES, hrefWith, label, oneOf, sp, spPage, toIstInput, type SearchParams } from "../../_lib/util";
import { TestForm, toPatternOptions } from "../_form";
import {
  addQuestionsAction,
  addSectionAction,
  assignSectionAction,
  removeQuestionAction,
  testWorkflowAction,
  updateTestAction,
} from "../actions";

export const metadata: Metadata = { title: "Edit test — Admin" };

const truncate = (s: string, n = 140) => (s.length > n ? `${s.slice(0, n)}…` : s);

export default async function TestEditorPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const user = await requirePagePermission("content.edit");
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const test = await getTestEditor(id);
  if (!test) notFound();

  const subjects = await listSubjectsWithTopics();
  const bankSubject = subjects.some((s) => s.id === sp(query, "bankSubject")) ? sp(query, "bankSubject") : "";
  const bankTopic = subjects.some((s) => s.topics.some((t) => t.id === sp(query, "bankTopic")))
    ? sp(query, "bankTopic")
    : "";
  const bankStatusRaw = sp(query, "bankStatus");
  const bankStatus = bankStatusRaw === "ALL" ? undefined : (oneOf(bankStatusRaw, CONTENT_STATUSES) ?? "PUBLISHED");
  const bankQ = sp(query, "bankQ", 100);
  const bankPage = spPage(query, "bankPage");
  const [series, patterns, bank] = await Promise.all([
    listSeriesOptions(),
    listPatterns(),
    listQuestions({
      subjectId: bankSubject || undefined,
      topicId: bankTopic || undefined,
      status: bankStatus,
      q: bankQ || undefined,
      page: bankPage,
    }),
  ]);

  const canReview = can(user.role, "content.review");
  const canPublish = can(user.role, "content.publish");
  const inTest = new Set(test.questions.map((q) => q.questionId));
  const unapproved = test.questions.filter((q) => q.question.status !== "PUBLISHED").length;
  const scheduled = test.status === "PUBLISHED" && test.publishAt && test.publishAt > new Date();
  const bankHref = (p: number) =>
    `${hrefWith(`/admin/tests/${test.id}`, { bankQ, bankSubject, bankTopic, bankStatus: bankStatusRaw || undefined, bankPage: p })}#bank`;

  return (
    <div className="space-y-6">
      <PageHeader
        title={test.title}
        subtitle={
          <>
            <Link href={`/admin/series/${test.series.id}`} className="link">
              {test.series.title}
            </Link>{" "}
            · <StatusBadge status={test.status} /> ·{" "}
            {test.currentVersion ? `Live version v${test.currentVersion.version}` : "Never published"} ·{" "}
            {test.questions.length} questions{" "}
            {test.unpublishedChanges && <Badge color="amber">unpublished changes</Badge>}
          </>
        }
        actions={
          <>
            <Link href={`/admin/tests/${test.id}/preview`} className="btn-secondary btn-sm">
              Preview with answers
            </Link>
            <Link href="/admin/tests" className="btn-ghost btn-sm">
              All tests
            </Link>
          </>
        }
      />
      {sp(query, "created") && <Alert kind="success">Test created as a draft. Add sections and questions below.</Alert>}
      {scheduled && (
        <Alert kind="info">Scheduled to become visible to students at {formatDateTime(test.publishAt!)} (IST).</Alert>
      )}
      {test.unpublishedChanges && (
        <Alert kind="warn" title="Unpublished changes">
          {test.questionsChangedSincePublish
            ? "Questions used in this test were edited after the live version was published. "
            : "This test was edited after the live version was published. "}
          Students keep seeing v{test.currentVersion?.version} until you publish again.
        </Alert>
      )}
      {unapproved > 0 && (
        <Alert kind="warn">
          {unapproved} question{unapproved === 1 ? " is" : "s are"} not approved. Only approved (published) questions
          can be published in a test.
        </Alert>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section aria-labelledby="meta">
            <h2 id="meta" className="mb-2 font-semibold">
              Test details
            </h2>
            <TestForm
              action={updateTestAction.bind(null, test.id)}
              test={test}
              series={series}
              patterns={toPatternOptions(patterns)}
            />
          </section>

          <section className="card" aria-labelledby="questions">
            <h2 id="questions" className="mb-3 font-semibold">
              Questions ({test.questions.length})
            </h2>
            {test.questions.length === 0 ? (
              <EmptyState title="No questions yet">Search the question bank below and add questions.</EmptyState>
            ) : (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">Question</th>
                      <th scope="col">Status</th>
                      <th scope="col">Section</th>
                      <th scope="col">
                        <span className="sr-only">Remove</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {test.questions.map((tq, i) => (
                      <tr key={tq.id}>
                        <td>{i + 1}</td>
                        <td className="min-w-64">
                          <Link href={`/admin/questions/${tq.questionId}`} className="link">
                            {truncate(tq.question.stem)}
                          </Link>
                          <div className="text-xs text-slate-500">
                            {tq.question.subject.name} · {tq.question.topic.name} · {label(tq.question.difficulty)}
                          </div>
                        </td>
                        <td>
                          <StatusBadge status={tq.question.status} />
                        </td>
                        <td>
                          <ActionForm
                            action={assignSectionAction.bind(null, test.id, tq.questionId)}
                            className="flex flex-wrap items-center gap-1"
                          >
                            <label htmlFor={`sec-${tq.id}`} className="sr-only">
                              Section for question {i + 1}
                            </label>
                            <select
                              id={`sec-${tq.id}`}
                              name="sectionId"
                              className="input w-40 py-1"
                              defaultValue={tq.sectionId ?? ""}
                            >
                              <option value="">No section</option>
                              {test.sections.map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.title}
                                </option>
                              ))}
                            </select>
                            <SubmitButton className="btn-secondary btn-sm">Move</SubmitButton>
                          </ActionForm>
                        </td>
                        <td>
                          <ActionForm
                            action={removeQuestionAction.bind(null, test.id, tq.questionId)}
                            className="flex items-center gap-1"
                          >
                            <SubmitButton className="btn-ghost btn-sm text-red-700" pendingText="…">
                              Remove<span className="sr-only"> question {i + 1}</span>
                            </SubmitButton>
                          </ActionForm>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section id="bank" className="card space-y-4" aria-labelledby="bank-h">
            <h2 id="bank-h" className="font-semibold">
              Add questions from the bank
            </h2>
            <form
              method="get"
              action={`/admin/tests/${test.id}#bank`}
              className="grid gap-3 sm:grid-cols-4 sm:items-end"
              role="search"
              aria-label="Search question bank"
            >
              <div>
                <label htmlFor="bankQ" className="label">
                  Text or key
                </label>
                <input id="bankQ" name="bankQ" className="input" defaultValue={bankQ} />
              </div>
              <div>
                <label htmlFor="bankSubject" className="label">
                  Subject
                </label>
                <select id="bankSubject" name="bankSubject" className="input" defaultValue={bankSubject}>
                  <option value="">All subjects</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bankTopic" className="label">
                  Topic
                </label>
                <select id="bankTopic" name="bankTopic" className="input" defaultValue={bankTopic}>
                  <option value="">All topics</option>
                  {subjects.map((s) => (
                    <optgroup key={s.id} label={s.name}>
                      {s.topics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bankStatus" className="label">
                  Status
                </label>
                <select id="bankStatus" name="bankStatus" className="input" defaultValue={bankStatusRaw || "PUBLISHED"}>
                  <option value="PUBLISHED">Approved (published)</option>
                  <option value="DRAFT">Draft</option>
                  <option value="IN_REVIEW">In review</option>
                  <option value="ALL">All statuses</option>
                </select>
              </div>
              <div className="sm:col-span-4">
                <button type="submit" className="btn-secondary btn-sm">
                  Search bank
                </button>
              </div>
            </form>

            {bank.items.length === 0 ? (
              <EmptyState title="No questions match" />
            ) : (
              <ActionForm action={addQuestionsAction.bind(null, test.id)} resetOnSuccess className="space-y-3">
                <fieldset>
                  <legend className="mb-2 text-sm text-slate-600">
                    {bank.total} matching questions. Only approved questions can be published; others are shown for
                    planning.
                  </legend>
                  <ul className="divide-y divide-slate-100 rounded-md border border-slate-200">
                    {bank.items.map((q) => {
                      const already = inTest.has(q.id);
                      const disabled = already || q.status === "ARCHIVED";
                      return (
                        <li key={q.id} className="flex items-start gap-3 p-3">
                          <input
                            id={`bq-${q.id}`}
                            type="checkbox"
                            name="questionIds[]"
                            value={q.id}
                            disabled={disabled}
                            className="mt-1 h-4 w-4"
                          />
                          <label htmlFor={`bq-${q.id}`} className="flex-1 text-sm">
                            <span className={disabled ? "text-slate-500" : "text-slate-900"}>
                              {truncate(q.stem, 200)}
                            </span>
                            <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <StatusBadge status={q.status} /> {q.subject.name} · {q.topic.name} ·{" "}
                              {label(q.difficulty)}
                              {q.externalKey && <span className="font-mono">{q.externalKey}</span>}
                              {already && <Badge color="blue">already in test</Badge>}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </fieldset>
                <div className="flex flex-wrap items-end gap-3">
                  <div>
                    <label htmlFor="add-section" className="label">
                      Add to section
                    </label>
                    <select id="add-section" name="sectionId" className="input" defaultValue="">
                      <option value="">No section</option>
                      {test.sections.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <SubmitButton>Add selected questions</SubmitButton>
                </div>
              </ActionForm>
            )}
            <Pagination page={bank.page} pages={bank.pages} hrefFor={bankHref} />
          </section>
        </div>

        <div className="space-y-6">
          <section className="card space-y-3" aria-labelledby="workflow">
            <h2 id="workflow" className="font-semibold">
              Workflow
            </h2>
            <p className="text-sm text-slate-600">
              Status: <StatusBadge status={test.status} />
            </p>
            <div className="flex flex-wrap gap-2">
              {test.status === "DRAFT" && (
                <ActionForm action={testWorkflowAction.bind(null, test.id, "submit")} className="space-y-2">
                  <SubmitButton className="btn-secondary btn-sm">Submit for review</SubmitButton>
                </ActionForm>
              )}
              {test.status === "IN_REVIEW" && canReview && (
                <ActionForm action={testWorkflowAction.bind(null, test.id, "reject")} className="space-y-2">
                  <SubmitButton className="btn-secondary btn-sm">Reject (back to draft)</SubmitButton>
                </ActionForm>
              )}
              {test.status !== "ARCHIVED" && canPublish && (
                <ActionForm
                  action={testWorkflowAction.bind(null, test.id, "publish")}
                  confirm={
                    test.status === "PUBLISHED"
                      ? "This creates a new version; new attempts will use it immediately."
                      : "The test becomes visible to students immediately."
                  }
                  className="space-y-2"
                >
                  <SubmitButton className="btn-primary btn-sm">
                    {test.status === "PUBLISHED" ? "Publish new version now" : "Publish now"}
                  </SubmitButton>
                </ActionForm>
              )}
              {test.status === "PUBLISHED" && canPublish && (
                <ActionForm
                  action={testWorkflowAction.bind(null, test.id, "unpublish")}
                  confirm="Students will no longer see this test."
                  className="space-y-2"
                >
                  <SubmitButton className="btn-secondary btn-sm">Unpublish</SubmitButton>
                </ActionForm>
              )}
              {test.status === "ARCHIVED" && canPublish && (
                <ActionForm action={testWorkflowAction.bind(null, test.id, "restore")} className="space-y-2">
                  <SubmitButton className="btn-secondary btn-sm">Restore</SubmitButton>
                </ActionForm>
              )}
              {test.status !== "ARCHIVED" && canPublish && (
                <ActionForm
                  action={testWorkflowAction.bind(null, test.id, "archive")}
                  confirm="Archived tests are hidden and cannot be attempted."
                  className="space-y-2"
                >
                  <SubmitButton className="btn-danger btn-sm">Archive</SubmitButton>
                </ActionForm>
              )}
            </div>
            {test.status !== "ARCHIVED" && canPublish && (
              <ActionForm
                action={testWorkflowAction.bind(null, test.id, "schedule")}
                className="space-y-2 border-t border-slate-100 pt-3"
              >
                <Field
                  name="publishAt"
                  label="Schedule publish (IST)"
                  type="datetime-local"
                  defaultValue={scheduled ? toIstInput(test.publishAt) : ""}
                  hint="Publishes a new version now; students can see it from this date and time."
                />
                <SubmitButton className="btn-secondary btn-sm">Schedule publish</SubmitButton>
              </ActionForm>
            )}
            {!canPublish && (
              <p className="text-xs text-slate-500">Publishing requires the content.publish permission.</p>
            )}
          </section>

          <section className="card space-y-3" aria-labelledby="sections">
            <h2 id="sections" className="font-semibold">
              Sections
            </h2>
            {test.sections.length === 0 ? (
              <p className="text-sm text-slate-600">No sections. Questions are shown in one list.</p>
            ) : (
              <ul className="space-y-1 text-sm">
                {test.sections.map((s) => (
                  <li key={s.id} className="flex justify-between gap-2">
                    <span>
                      {s.sortOrder}. {s.title}
                    </span>
                    <span className="text-slate-500">{s._count.questions} q</span>
                  </li>
                ))}
              </ul>
            )}
            <ActionForm
              action={addSectionAction.bind(null, test.id)}
              resetOnSuccess
              className="space-y-3 border-t border-slate-100 pt-3"
            >
              <Field name="title" label="New section title" required placeholder="e.g. Polity" />
              <Field name="sortOrder" label="Order" type="number" min={0} defaultValue={test.sections.length} />
              <SubmitButton className="btn-secondary btn-sm">Add section</SubmitButton>
            </ActionForm>
          </section>

          <section className="card" aria-labelledby="versions">
            <h2 id="versions" className="mb-3 font-semibold">
              Published versions
            </h2>
            {test.versions.length === 0 ? (
              <p className="text-sm text-slate-600">Not published yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100 text-sm">
                {test.versions.map((v) => (
                  <li key={v.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <span className="font-medium">
                      v{v.version} {v.id === test.currentVersionId && <Badge color="green">current</Badge>}
                    </span>
                    <span className="text-xs text-slate-600">
                      {formatDateTime(v.createdAt)}
                      {v.publishedByEmail ? ` · ${v.publishedByEmail}` : ""} · {v._count.attempts} attempts
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
