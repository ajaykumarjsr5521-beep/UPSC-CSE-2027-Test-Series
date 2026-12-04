import type { Metadata } from "next";
import Link from "next/link";
import { Alert, Badge, EmptyState, PageHeader, Pagination } from "@/components/ui";
import { formatDate } from "@/lib/time";
import { requirePageUser } from "@/server/auth/current";
import { canUseNotebook, listNotebook, listNotebookTopics, type NotebookReason } from "@/server/services/notebook";

export const metadata: Metadata = { title: "Mistake notebook" };
export const dynamic = "force-dynamic";

const REASONS: Record<NotebookReason, { label: string; color: "red" | "gray" | "blue" }> = {
  INCORRECT: { label: "Incorrect", color: "red" },
  SKIPPED: { label: "Skipped", color: "gray" },
  BOOKMARKED: { label: "Bookmarked", color: "blue" },
};

export default async function NotebookPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const param = (k: string) => (typeof sp[k] === "string" ? sp[k].slice(0, 64) : "");
  const user = await requirePageUser("/notebook");
  const header = (
    <PageHeader title="Mistake notebook" subtitle="Questions you got wrong, skipped or bookmarked in submitted tests" />
  );
  if (!canUseNotebook(user))
    return (
      <div>
        {header}
        <Alert kind="warn" title="Verify your email">
          Verify your email address to use the mistake notebook.{" "}
          <Link className="link" href="/verify-email">
            Verify email
          </Link>
        </Alert>
      </div>
    );

  const subjectId = param("subject");
  const topicId = param("topic");
  const reason = (param("reason") in REASONS ? param("reason") : "") as NotebookReason | "";
  const status = param("status") === "MASTERED" ? "MASTERED" : "ACTIVE";
  const [r, subjects] = await Promise.all([
    listNotebook(user, { subjectId, topicId, reason, status, page: Math.trunc(Number(param("page"))) || 1 }),
    listNotebookTopics(user),
  ]);
  const filtered = !!(subjectId || topicId || reason);
  const href = (over: Record<string, string>) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries({ subject: subjectId, topic: topicId, reason, status, ...over }))
      if (v && v !== "ACTIVE") q.set(k, v);
    return q.size ? `/notebook?${q}` : "/notebook";
  };

  return (
    <div>
      {header}
      <nav aria-label="Question status" className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ["ACTIVE", `Active (${r.active})`],
            ["MASTERED", `Mastered (${r.mastered})`],
          ] as const
        ).map(([s, label]) => (
          <Link
            key={s}
            href={href({ status: s })}
            aria-current={status === s ? "page" : undefined}
            className={status === s ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
          >
            {label}
          </Link>
        ))}
      </nav>
      <form method="get" className="card mb-6 grid gap-3 md:grid-cols-4" aria-label="Filter notebook">
        {status === "MASTERED" && <input type="hidden" name="status" value="MASTERED" />}
        <div>
          <label htmlFor="subject" className="label">
            Subject
          </label>
          <select id="subject" name="subject" defaultValue={subjectId} className="input">
            <option value="">All subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="topic" className="label">
            Topic
          </label>
          <select id="topic" name="topic" defaultValue={topicId} className="input">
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
          <label htmlFor="reason" className="label">
            Reason
          </label>
          <select id="reason" name="reason" defaultValue={reason} className="input">
            <option value="">Any reason</option>
            {Object.entries(REASONS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end gap-2">
          <button type="submit" className="btn-primary">
            Apply filters
          </button>
          {filtered && (
            <Link className="btn-ghost" href={href({ subject: "", topic: "", reason: "" })}>
              Clear
            </Link>
          )}
        </div>
      </form>
      {r.items.length === 0 ? (
        <EmptyState
          title={
            filtered
              ? "No questions match these filters"
              : status === "MASTERED"
                ? "No mastered questions yet"
                : "Nothing to revise right now"
          }
        >
          {status === "MASTERED"
            ? "Questions move here when you answer them correctly on a retry."
            : "Questions you get wrong, skip or bookmark in a submitted test appear here."}
        </EmptyState>
      ) : (
        <ol className="space-y-4">
          {r.items.map((i) => (
            <li key={i.questionId} className="card">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                {i.reasons.map((x) => (
                  <Badge key={x} color={REASONS[x].color}>
                    {REASONS[x].label}
                  </Badge>
                ))}
                <span>
                  {i.subjectName} › {i.topicName}
                </span>
                <span>
                  {i.testTitle} · {formatDate(i.lastSubmittedAt, user.timezone)}
                </span>
              </div>
              <p id={`q-${i.questionId}`} className="line-clamp-4 whitespace-pre-line text-sm text-slate-900">
                {i.stem}
              </p>
              <Link
                className="btn-primary btn-sm mt-3"
                href={`/notebook/${i.questionId}`}
                aria-describedby={`q-${i.questionId}`}
              >
                Retry
              </Link>
            </li>
          ))}
        </ol>
      )}
      <Pagination page={r.page} pages={r.pages} hrefFor={(p) => href({ page: String(p) })} />
    </div>
  );
}
