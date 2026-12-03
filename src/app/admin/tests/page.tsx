import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listSeriesOptions, listTestsAdmin } from "@/server/queries/admin-content";
import { PageHeader, StatusBadge, EmptyState, Pagination } from "@/components/ui";
import { FORMAT_LABEL } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { CONTENT_STATUSES, hrefWith, label, oneOf, sp, spPage, TEST_FORMATS, type SearchParams } from "../_lib/util";

export const metadata: Metadata = { title: "Tests — Admin" };

export default async function TestsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("content.edit");
  const params = await searchParams;
  const seriesOptions = await listSeriesOptions();
  const seriesId = seriesOptions.some((s) => s.id === sp(params, "seriesId")) ? sp(params, "seriesId") : undefined;
  const status = oneOf(sp(params, "status"), CONTENT_STATUSES);
  const format = oneOf(sp(params, "format"), TEST_FORMATS);
  const q = sp(params, "q", 100);
  const page = spPage(params);
  const data = await listTestsAdmin({ seriesId, status, format, q: q || undefined, page });

  return (
    <div>
      <PageHeader
        title="Tests"
        subtitle={`${data.total} tests`}
        actions={
          <Link href={hrefWith("/admin/tests/new", { seriesId })} className="btn-primary">
            New test
          </Link>
        }
      />
      <form
        method="get"
        className="card mb-4 grid gap-3 sm:grid-cols-4 sm:items-end"
        role="search"
        aria-label="Filter tests"
      >
        <div>
          <label htmlFor="q" className="label">
            Title contains
          </label>
          <input id="q" name="q" className="input" defaultValue={q} />
        </div>
        <div>
          <label htmlFor="seriesId" className="label">
            Series
          </label>
          <select id="seriesId" name="seriesId" className="input" defaultValue={seriesId ?? ""}>
            <option value="">All series</option>
            {seriesOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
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
                {label(s)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="format" className="label">
            Format
          </label>
          <select id="format" name="format" className="input" defaultValue={format ?? ""}>
            <option value="">All formats</option>
            {TEST_FORMATS.map((f) => (
              <option key={f} value={f}>
                {FORMAT_LABEL[f]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 sm:col-span-4">
          <button type="submit" className="btn-primary btn-sm">
            Apply filters
          </button>
          <Link href="/admin/tests" className="btn-ghost btn-sm">
            Reset
          </Link>
        </div>
      </form>
      {data.items.length === 0 ? (
        <EmptyState title="No tests match these filters" />
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Series</th>
                <th scope="col">Format</th>
                <th scope="col">Status</th>
                <th scope="col" className="text-right">
                  Questions
                </th>
                <th scope="col">Version</th>
                <th scope="col">Updated</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((t) => (
                <tr key={t.id}>
                  <td>
                    <Link href={`/admin/tests/${t.id}`} className="link font-medium">
                      {t.title}
                    </Link>
                    {t.publishAt && t.publishAt > new Date() && t.status === "PUBLISHED" && (
                      <div className="text-xs text-amber-800">Scheduled {formatDateTime(t.publishAt)}</div>
                    )}
                  </td>
                  <td>
                    <Link href={`/admin/series/${t.series.id}`} className="link">
                      {t.series.title}
                    </Link>
                  </td>
                  <td>{FORMAT_LABEL[t.format] ?? t.format}</td>
                  <td>
                    <StatusBadge status={t.status} />
                  </td>
                  <td className="text-right">{t._count.questions}</td>
                  <td>{t.currentVersion ? `v${t.currentVersion.version}` : "—"}</td>
                  <td className="whitespace-nowrap">{formatDateTime(t.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={data.page}
        pages={data.pages}
        hrefFor={(p) => hrefWith("/admin/tests", { q, seriesId, status, format, page: p })}
      />
    </div>
  );
}
