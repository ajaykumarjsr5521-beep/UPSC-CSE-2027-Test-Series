import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { listMyOrders } from "@/server/services/payments";
import { EmptyState, PageHeader, StatusBadge } from "@/components/ui";
import { ActionForm, SubmitButton } from "@/components/form";
import { cancelOrderAction } from "@/app/actions/student";
import { AutoRefresh } from "@/components/student/AutoRefresh";
import { formatPaise } from "@/lib/format";
import { formatDateTime } from "@/lib/time";

export const metadata: Metadata = { title: "Orders & receipts" };

export default async function OrdersPage() {
  const user = await requirePageUser("/orders");
  const orders = await listMyOrders(user.id);

  return (
    <div>
      <PageHeader
        title="Orders & receipts"
        subtitle="Payment status is verified with the payment provider on our server — never from your browser alone."
      />
      {orders.some((o) => o.status === "PENDING") && <AutoRefresh />}
      {orders.length === 0 ? (
        <EmptyState
          title="No orders yet"
          action={
            <Link className="btn-primary" href="/series">
              Browse test series
            </Link>
          }
        >
          Free series enroll instantly and don&apos;t create an order.
        </EmptyState>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <caption className="sr-only">Your orders</caption>
            <thead>
              <tr>
                <th scope="col">Receipt no.</th>
                <th scope="col">Product</th>
                <th scope="col">Amount</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="whitespace-nowrap font-mono text-xs">{o.receiptNumber}</td>
                  <td>{o.productTitle}</td>
                  <td className="whitespace-nowrap">{formatPaise(o.amountPaise, o.currency)}</td>
                  <td>
                    <StatusBadge status={o.status} />
                    {o.status === "PENDING" && (
                      <span className="block text-xs text-slate-500">Updates automatically</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap">{formatDateTime(o.createdAt, user.timezone)}</td>
                  <td>
                    <div className="flex flex-wrap items-start gap-2">
                      <Link className="btn-secondary btn-sm" href={`/orders/${o.id}`}>
                        {o.status === "PAID" || o.status === "REFUNDED" || o.status === "REFUND_PENDING"
                          ? "View receipt"
                          : "Details"}
                        <span className="sr-only"> for {o.receiptNumber}</span>
                      </Link>
                      {o.status === "CREATED" && (
                        <>
                          <Link className="btn-primary btn-sm" href={`/checkout/${o.id}`}>
                            Retry payment<span className="sr-only"> for {o.receiptNumber}</span>
                          </Link>
                          <ActionForm action={cancelOrderAction} className="space-y-1">
                            <input type="hidden" name="orderId" value={o.id} />
                            <SubmitButton className="btn-ghost btn-sm" pendingText="Cancelling…">
                              Cancel<span className="sr-only"> order {o.receiptNumber}</span>
                            </SubmitButton>
                          </ActionForm>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-4 text-sm text-slate-600">
        Questions about a payment or refund?{" "}
        <Link className="link" href="/support">
          Contact support
        </Link>{" "}
        and mention your receipt number.
      </p>
    </div>
  );
}
