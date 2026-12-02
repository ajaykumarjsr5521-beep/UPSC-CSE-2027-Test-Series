import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listSeriesAdmin } from "@/server/queries/admin-content";
import { PageHeader, StatusBadge, EmptyState } from "@/components/ui";
import { FORMAT_LABEL, formatPaise } from "@/lib/format";
import { formatDate } from "@/lib/time";

export const metadata: Metadata = { title: "Series — Admin" };

export default async function SeriesListPage() {
  await requirePagePermission("content.edit");
  const series = await listSeriesAdmin();
  return (
    <div>
      <PageHeader
        title="Test series & pricing"
        subtitle="Each series is a sellable product. Prices are stored in paise."
        actions={
          <Link href="/admin/series/new" className="btn-primary">
            New series
          </Link>
        }
      />
      {series.length === 0 ? (
        <EmptyState
          title="No test series yet"
          action={
            <Link href="/admin/series/new" className="btn-primary">
              Create the first series
            </Link>
          }
        />
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Format</th>
                <th scope="col">Status</th>
                <th scope="col" className="text-right">
                  Price
                </th>
                <th scope="col" className="text-right">
                  Tests
                </th>
                <th scope="col">Availability</th>
              </tr>
            </thead>
            <tbody>
              {series.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Link href={`/admin/series/${s.id}`} className="link font-medium">
                      {s.title}
                    </Link>
                    <div className="text-xs text-slate-500">{s.slug}</div>
                  </td>
                  <td>
                    {FORMAT_LABEL[s.format] ?? s.format} · {s.paper}
                  </td>
                  <td>
                    <StatusBadge status={s.status} />
                  </td>
                  <td className="text-right">{formatPaise(s.product.pricePaise, s.product.currency)}</td>
                  <td className="text-right">{s._count.tests}</td>
                  <td className="whitespace-nowrap text-xs text-slate-600">
                    {s.availableFrom ? formatDate(s.availableFrom) : "Now"} →{" "}
                    {s.availableUntil ? formatDate(s.availableUntil) : "open-ended"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
