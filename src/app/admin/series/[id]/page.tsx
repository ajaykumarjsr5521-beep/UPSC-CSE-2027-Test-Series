import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { getSeriesAdmin } from "@/server/queries/admin-content";
import { ActionForm, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, EmptyState, Alert } from "@/components/ui";
import { FORMAT_LABEL, formatPaise } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { sp, type SearchParams } from "../../_lib/util";
import { SeriesForm } from "../_form";
import { setSeriesStatusAction, updateSeriesAction } from "../actions";

export const metadata: Metadata = { title: "Edit series — Admin" };

export default async function EditSeriesPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const user = await requirePagePermission("content.edit");
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const s = await getSeriesAdmin(id);
  if (!s) notFound();
  const canPublish = can(user.role, "content.publish");

  return (
    <div className="space-y-6">
      <PageHeader
        title={s.title}
        subtitle={
          <>
            <StatusBadge status={s.status} /> · {formatPaise(s.product.pricePaise, s.product.currency)} ·{" "}
            {s.tests.length} tests
          </>
        }
        actions={
          <Link href="/admin/series" className="btn-secondary btn-sm">
            All series
          </Link>
        }
      />
      {sp(query, "created") && <Alert kind="success">Series created as a draft.</Alert>}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SeriesForm
            action={updateSeriesAction.bind(null, s.id)}
            series={s}
            pricePaise={s.product.pricePaise}
            compareAtPricePaise={s.product.compareAtPricePaise}
          />
        </div>
        <div className="space-y-6">
          <section className="card space-y-3" aria-labelledby="status">
            <h2 id="status" className="font-semibold">
              Status
            </h2>
            <p className="text-sm text-slate-600">
              Currently <StatusBadge status={s.status} />. Published series appear in the public catalogue.
            </p>
            {!canPublish ? (
              <p className="text-sm text-slate-600">You do not have permission to publish.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {s.status !== "PUBLISHED" && (
                  <ActionForm action={setSeriesStatusAction.bind(null, s.id, "PUBLISHED")} className="space-y-2">
                    <SubmitButton className="btn-primary btn-sm">Publish</SubmitButton>
                  </ActionForm>
                )}
                {s.status === "PUBLISHED" && (
                  <ActionForm
                    action={setSeriesStatusAction.bind(null, s.id, "DRAFT")}
                    confirm="Unpublishing hides the series from the catalogue."
                    className="space-y-2"
                  >
                    <SubmitButton className="btn-secondary btn-sm">Unpublish</SubmitButton>
                  </ActionForm>
                )}
                {s.status === "ARCHIVED" && (
                  <ActionForm action={setSeriesStatusAction.bind(null, s.id, "DRAFT")} className="space-y-2">
                    <SubmitButton className="btn-secondary btn-sm">Restore to draft</SubmitButton>
                  </ActionForm>
                )}
                {s.status !== "ARCHIVED" && (
                  <ActionForm
                    action={setSeriesStatusAction.bind(null, s.id, "ARCHIVED")}
                    confirm="Archiving removes the series from sale. Enrolled students keep their history."
                    className="space-y-2"
                  >
                    <SubmitButton className="btn-danger btn-sm">Archive</SubmitButton>
                  </ActionForm>
                )}
              </div>
            )}
          </section>

          <section className="card" aria-labelledby="tests">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 id="tests" className="font-semibold">
                Tests in this series
              </h2>
              <Link href={`/admin/tests/new?seriesId=${s.id}`} className="btn-primary btn-sm">
                New test
              </Link>
            </div>
            {s.tests.length === 0 ? (
              <EmptyState title="No tests yet" />
            ) : (
              <ul className="divide-y divide-slate-100">
                {s.tests.map((t) => (
                  <li key={t.id} className="py-2">
                    <Link href={`/admin/tests/${t.id}`} className="link font-medium">
                      {t.title}
                    </Link>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <StatusBadge status={t.status} /> {FORMAT_LABEL[t.format] ?? t.format} · {t._count.questions}{" "}
                      questions
                      {t.publishAt && <span>· releases {formatDateTime(t.publishAt)}</span>}
                    </div>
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
