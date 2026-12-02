import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can, type Permission } from "@/server/auth/permissions";
import { getReports } from "@/server/services/admin";
import { PageHeader, Stat, StatusBadge, EmptyState } from "@/components/ui";
import { formatPaise } from "@/lib/format";
import { sp, type SearchParams } from "./_lib/util";

export const metadata: Metadata = { title: "Admin overview" };

const QUICK: { href: string; label: string; desc: string; perm: Permission }[] = [
  { href: "/admin/questions/new", label: "New question", desc: "Add a question to the bank", perm: "content.edit" },
  {
    href: "/admin/questions?status=IN_REVIEW",
    label: "Review queue",
    desc: "Questions awaiting review",
    perm: "content.review",
  },
  {
    href: "/admin/tests?status=IN_REVIEW",
    label: "Tests in review",
    desc: "Approve and publish tests",
    perm: "content.publish",
  },
  { href: "/admin/questions/import", label: "Bulk import", desc: "Import questions from CSV", perm: "content.edit" },
  { href: "/admin/schedules", label: "Study schedules", desc: "Plan topics and test dates", perm: "schedule.manage" },
  { href: "/admin/announcements", label: "Announcements", desc: "Notify students", perm: "announcements.manage" },
  { href: "/admin/support", label: "Support queue", desc: "Open student requests", perm: "support.manage" },
  { href: "/admin/users", label: "Users", desc: "Find a student account", perm: "users.read" },
  { href: "/admin/orders", label: "Orders", desc: "Payments and refunds", perm: "orders.read" },
];

export default async function AdminHome({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const user = await requirePagePermission("admin.access");
  const params = await searchParams;
  const days = [7, 30, 90].includes(Number(sp(params, "days"))) ? Number(sp(params, "days")) : 30;
  const showReports = can(user.role, "reports.read");
  const r = showReports ? await getReports(days) : null;
  const quick = QUICK.filter((q) => can(user.role, q.perm));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Overview"
        subtitle={r ? `Key numbers for the last ${days} days.` : `Welcome, ${user.name}.`}
        actions={
          r && (
            <div className="flex gap-1" role="group" aria-label="Report period">
              {[7, 30, 90].map((d) => (
                <Link
                  key={d}
                  href={`/admin?days=${d}`}
                  className={`btn-sm ${d === days ? "btn-primary" : "btn-secondary"}`}
                  aria-current={d === days ? "true" : undefined}
                >
                  {d} days
                </Link>
              ))}
            </div>
          )
        }
      />

      {r && (
        <>
          <section aria-labelledby="kpi" className="space-y-4">
            <h2 id="kpi" className="sr-only">
              Key metrics
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat label="Gross revenue" value={formatPaise(r.grossPaise)} hint={`${r.paidOrders} paid orders`} />
              <Stat label="Refunds processed" value={formatPaise(r.refundedPaise)} hint={`${r.refunds} refunds`} />
              <Stat label="Students" value={r.students.toLocaleString("en-IN")} hint={`${r.newStudents} new`} />
              <Stat
                label="Attempts submitted"
                value={r.attempts.toLocaleString("en-IN")}
                hint={`${r.terminated} ended by tab switch`}
              />
            </div>
          </section>
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="card" aria-labelledby="by-status">
              <h2 id="by-status" className="mb-3 font-semibold">
                Orders by status
              </h2>
              {r.byStatus.length === 0 ? (
                <EmptyState title="No orders in this period" />
              ) : (
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">Status</th>
                        <th scope="col" className="text-right">
                          Orders
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {r.byStatus.map((s) => (
                        <tr key={s.status}>
                          <td>
                            <StatusBadge status={s.status} />
                          </td>
                          <td className="text-right">{s.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
            <section className="card" aria-labelledby="top-products">
              <h2 id="top-products" className="mb-3 font-semibold">
                Top products
              </h2>
              {r.byProduct.length === 0 ? (
                <EmptyState title="No paid orders in this period" />
              ) : (
                <div className="overflow-x-auto">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">Product</th>
                        <th scope="col" className="text-right">
                          Orders
                        </th>
                        <th scope="col" className="text-right">
                          Revenue
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {r.byProduct.map((p) => (
                        <tr key={p.title}>
                          <td>{p.title}</td>
                          <td className="text-right">{p.count}</td>
                          <td className="text-right">{formatPaise(p.paise)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </>
      )}

      {quick.length > 0 && (
        <section aria-labelledby="quick">
          <h2 id="quick" className="mb-3 font-semibold">
            Quick links
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quick.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="card block hover:border-brand-600">
                  <span className="font-medium text-brand-800">{q.label}</span>
                  <span className="mt-1 block text-sm text-slate-600">{q.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
