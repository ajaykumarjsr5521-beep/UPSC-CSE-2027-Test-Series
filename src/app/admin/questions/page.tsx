import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listQuestions } from "@/server/services/content";
import { listSubjectsWithTopics } from "@/server/services/catalog";
import { questionStatusCounts } from "@/server/queries/admin-content";
import { PageHeader, StatusBadge, EmptyState, Pagination } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { CONTENT_STATUSES, hrefWith, label, oneOf, sp, spPage, type SearchParams } from "../_lib/util";

export const metadata: Metadata = { title: "Question bank — Admin" };

export default async function QuestionsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("content.edit");
  const params = await searchParams;
  const subjects = await listSubjectsWithTopics();
  const subjectId = subjects.some((s) => s.id === sp(params, "subjectId")) ? sp(params, "subjectId") : "";
  const topicId = subjects.some((s) => s.topics.some((t) => t.id === sp(params, "topicId")))
    ? sp(params, "topicId")
    : "";
  const status = oneOf(sp(params, "status"), CONTENT_STATUSES);
  const q = sp(params, "q", 100);
  const page = spPage(params);
  const [data, counts] = await Promise.all([
    listQuestions({
      subjectId: subjectId || undefined,
      topicId: topicId || undefined,
      status,
      q: q || undefined,
      page,
    }),
    questionStatusCounts(),
  ]);

  return (
    <div>
      <PageHeader
        title="Question bank"
        subtitle={`${data.total.toLocaleString("en-IN")} matching questions`}
        actions={
          <>
            <Link href="/admin/questions/new" className="btn-primary">
              New question
            </Link>
            <Link href="/admin/questions/import" className="btn-secondary">
              Import CSV
            </Link>
            <a href={hrefWith("/admin/questions/export", { subjectId, status })} className="btn-secondary" download>
              Export CSV
            </a>
          </>
        }
      />
      <nav aria-label="Status counts" className="mb-4 flex flex-wrap gap-2">
        <Link
          href={hrefWith("/admin/questions", { subjectId, topicId, q })}
          className={`btn-sm ${!status ? "btn-primary" : "btn-secondary"}`}
        >
          All ({Object.values(counts).reduce((a, b) => a + b, 0)})
        </Link>
        {CONTENT_STATUSES.map((s) => (
          <Link
            key={s}
            href={hrefWith("/admin/questions", { subjectId, topicId, q, status: s })}
            className={`btn-sm ${status === s ? "btn-primary" : "btn-secondary"}`}
            aria-current={status === s ? "true" : undefined}
          >
            {s === "PUBLISHED" ? "Approved" : label(s)} ({counts[s]})
          </Link>
        ))}
      </nav>
      <form
        method="get"
        className="card mb-4 grid gap-3 sm:grid-cols-4 sm:items-end"
        role="search"
        aria-label="Filter questions"
      >
        <div>
          <label htmlFor="q" className="label">
            Text or key
          </label>
          <input id="q" name="q" className="input" defaultValue={q} />
        </div>
        <div>
          <label htmlFor="subjectId" className="label">
            Subject
          </label>
          <select id="subjectId" name="subjectId" className="input" defaultValue={subjectId}>
            <option value="">All subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="topicId" className="label">
            Topic
          </label>
          <select id="topicId" name="topicId" className="input" defaultValue={topicId}>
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
          <label htmlFor="status" className="label">
            Status
          </label>
          <select id="status" name="status" className="input" defaultValue={status ?? ""}>
            <option value="">All statuses</option>
            {CONTENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s === "PUBLISHED" ? "Approved (published)" : label(s)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 sm:col-span-4">
          <button type="submit" className="btn-primary btn-sm">
            Apply filters
          </button>
          <Link href="/admin/questions" className="btn-ghost btn-sm">
            Reset
          </Link>
        </div>
      </form>
      {data.items.length === 0 ? (
        <EmptyState
          title="No questions found"
          action={
            <Link href="/admin/questions/new" className="btn-primary">
              Add a question
            </Link>
          }
        />
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Question</th>
                <th scope="col">Subject / topic</th>
                <th scope="col">Difficulty</th>
                <th scope="col">Status</th>
                <th scope="col" className="text-right">
                  Ver.
                </th>
                <th scope="col" className="text-right">
                  Tests
                </th>
                <th scope="col">Updated</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((x) => (
                <tr key={x.id}>
                  <td className="min-w-72">
                    <Link href={`/admin/questions/${x.id}`} className="link">
                      {x.stem.length > 140 ? `${x.stem.slice(0, 140)}…` : x.stem}
                    </Link>
                    {x.externalKey && <div className="font-mono text-xs text-slate-500">{x.externalKey}</div>}
                  </td>
                  <td>
                    {x.subject.name}
                    <div className="text-xs text-slate-500">{x.topic.name}</div>
                  </td>
                  <td>{label(x.difficulty)}</td>
                  <td>
                    <StatusBadge status={x.status} />
                  </td>
                  <td className="text-right">{x.version}</td>
                  <td className="text-right">{x._count.tests}</td>
                  <td className="whitespace-nowrap">{formatDateTime(x.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={data.page}
        pages={data.pages}
        hrefFor={(p) => hrefWith("/admin/questions", { q, subjectId, topicId, status, page: p })}
      />
    </div>
  );
}
