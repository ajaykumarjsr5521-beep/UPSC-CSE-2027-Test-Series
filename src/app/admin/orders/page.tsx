import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listOrders } from "@/server/services/admin";
import { PageHeader, StatusBadge, EmptyState, Pagination } from "@/components/ui";
import { formatPaise } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { hrefWith, label, oneOf, ORDER_STATUSES, sp, spPage, type SearchParams } from "../_lib/util";

export const metadata: Metadata = { title: "Orders — Admin" };

export default async function OrdersPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("orders.read");
  const params = await searchParams;
  const status = oneOf(sp(params, "status"), ORDER_STATUSES);
  const q = sp(params, "q", 100);
  const page = spPage(params);
  const data = await listOrders({ status, q: q || undefined, page });

  return (
    <div>
      <PageHeader title="Orders" subtitle={`${data.total.toLocaleString("en-IN")} orders`} />
      <form
        method="get"
        className="card mb-4 grid gap-3 sm:grid-cols-3 sm:items-end"
        role="search"
        aria-label="Filter orders"
      >
        <div className="sm:col-span-2">
          <label htmlFor="q" className="label">
            Receipt number, email or provider order ID
          </label>
          <input id="q" name="q" className="input" defaultValue={q} />
        </div>
        <div>
          <label htmlFor="status" className="label">
            Status
          </label>
          <select id="status" name="status" className="input" defaultValue={status ?? ""}>
            <option value="">All statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {label(s)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 sm:col-span-3">
          <button type="submit" className="btn-primary btn-sm">
            Apply filters
          </button>
          <Link href="/admin/orders" className="btn-ghost btn-sm">
            Reset
          </Link>
        </div>
      </form>
      {data.items.length === 0 ? (
        <EmptyState title="No orders found" />
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Receipt</th>
                <th scope="col">Student</th>
                <th scope="col">Product</th>
                <th scope="col" className="text-right">
                  Amount
                </th>
                <th scope="col">Status</th>
                <th scope="col">Created</th>
                <th scope="col">Paid</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono text-xs">
                    <Link href={`/admin/orders/${o.id}`} className="link">
                      {o.receiptNumber}
                    </Link>
                  </td>
                  <td>
                    {o.user.name}
                    <div className="text-xs text-slate-500">{o.user.email}</div>
                  </td>
                  <td>{o.productTitle}</td>
                  <td className="text-right">{formatPaise(o.amountPaise, o.currency)}</td>
                  <td>
                    <StatusBadge status={o.status} />
                    {o.refunds.length > 0 && <div className="text-xs text-slate-500">{o.refunds.length} refund(s)</div>}
                  </td>
                  <td className="whitespace-nowrap">{formatDateTime(o.createdAt)}</td>
                  <td className="whitespace-nowrap">{o.paidAt ? formatDateTime(o.paidAt) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={data.page}
        pages={data.pages}
        hrefFor={(p) => hrefWith("/admin/orders", { q, status, page: p })}
      />
    </div>
  );
}
