import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listSupportQueue } from "@/server/services/admin";
import { PageHeader, StatusBadge, EmptyState, Badge } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { label, oneOf, sp, SUPPORT_STATUSES, type SearchParams } from "../_lib/util";

export const metadata: Metadata = { title: "Support — Admin" };

export default async function SupportQueuePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("support.manage");
  const params = await searchParams;
  const status = oneOf(sp(params, "status"), SUPPORT_STATUSES);
  const items = await listSupportQueue({ status });

  return (
    <div>
      <PageHeader
        title="Support queue"
        subtitle={
          status
            ? `${label(status)} requests (oldest first, up to 100)`
            : "Open and in-progress requests (oldest first, up to 100)"
        }
      />
      <nav aria-label="Filter by status" className="mb-4 flex flex-wrap gap-2">
        <Link
          href="/admin/support"
          className={`btn-sm ${!status ? "btn-primary" : "btn-secondary"}`}
          aria-current={!status ? "true" : undefined}
        >
          Active
        </Link>
        {SUPPORT_STATUSES.map((s) => (
          <Link
            key={s}
            href={`/admin/support?status=${s}`}
            className={`btn-sm ${status === s ? "btn-primary" : "btn-secondary"}`}
            aria-current={status === s ? "true" : undefined}
          >
            {label(s)}
          </Link>
        ))}
      </nav>
      {items.length === 0 ? (
        <EmptyState title="No requests here">Nothing waiting right now.</EmptyState>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Subject</th>
                <th scope="col">Category</th>
                <th scope="col">Student</th>
                <th scope="col">Status</th>
                <th scope="col">Assignee</th>
                <th scope="col" className="text-right">
                  Replies
                </th>
                <th scope="col">Opened</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id}>
                  <td>
                    <Link href={`/admin/support/${r.id}`} className="link font-medium">
                      {r.subject}
                    </Link>
                  </td>
                  <td>
                    {r.category === "ACCOUNT_DELETION" ? (
                      <Badge color="red">account deletion</Badge>
                    ) : (
                      label(r.category)
                    )}
                  </td>
                  <td>
                    {r.user.name}
                    <div className="text-xs text-slate-500">{r.user.email}</div>
                  </td>
                  <td>
                    <StatusBadge status={r.status} />
                  </td>
                  <td>{r.assignee?.name ?? "—"}</td>
                  <td className="text-right">{r._count.replies}</td>
                  <td className="whitespace-nowrap">{formatDateTime(r.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
