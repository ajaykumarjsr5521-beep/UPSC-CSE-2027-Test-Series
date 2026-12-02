import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listSchedulesAdmin } from "@/server/queries/admin-ops";
import { PageHeader, StatusBadge, EmptyState } from "@/components/ui";
import { formatDateOnly } from "@/lib/time";

export const metadata: Metadata = { title: "Study schedules — Admin" };

export default async function SchedulesPage() {
  await requirePagePermission("schedule.manage");
  const items = await listSchedulesAdmin();
  return (
    <div>
      <PageHeader
        title="Study schedules"
        subtitle="Syllabus timelines with topic dates and scheduled tests. Students get reminders before scheduled tests."
        actions={
          <Link href="/admin/schedules/new" className="btn-primary">
            New schedule
          </Link>
        }
      />
      {items.length === 0 ? (
        <EmptyState
          title="No schedules yet"
          action={
            <Link href="/admin/schedules/new" className="btn-primary">
              Create a schedule
            </Link>
          }
        />
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Title</th>
                <th scope="col">Status</th>
                <th scope="col">Dates</th>
                <th scope="col">Series</th>
                <th scope="col" className="text-right">
                  Items
                </th>
                <th scope="col" className="text-right">
                  Subscribers
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Link href={`/admin/schedules/${s.id}`} className="link font-medium">
                      {s.title}
                    </Link>
                  </td>
                  <td>
                    <StatusBadge status={s.status} />
                  </td>
                  <td className="whitespace-nowrap">
                    {formatDateOnly(s.startDate)} – {formatDateOnly(s.endDate)}
                  </td>
                  <td>{s.series?.title ?? "—"}</td>
                  <td className="text-right">{s._count.items}</td>
                  <td className="text-right">{s._count.subscriptions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
