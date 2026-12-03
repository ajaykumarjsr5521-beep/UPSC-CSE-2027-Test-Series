import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { getOrderAdmin } from "@/server/queries/admin-ops";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, EmptyState, Alert } from "@/components/ui";
import { formatPaise } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { label } from "../../_lib/util";
import { refundOrderAction } from "../actions";

export const metadata: Metadata = { title: "Order — Admin" };

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requirePagePermission("orders.read");
  const { id } = await params;
  const o = await getOrderAdmin(id);
  if (!o) notFound();
  const canRefund = can(user.role, "orders.refund");
  const canUsers = can(user.role, "users.read");

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Order ${o.receiptNumber}`}
        subtitle={
          <>
            <StatusBadge status={o.status} /> · {formatPaise(o.amountPaise, o.currency)} · {o.productTitle}
          </>
        }
        actions={
          <Link href="/admin/orders" className="btn-secondary btn-sm">
            All orders
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card lg:col-span-2" aria-labelledby="details">
          <h2 id="details" className="mb-3 font-semibold">
            Details
          </h2>
          <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Student</dt>
              <dd>
                {canUsers ? (
                  <Link href={`/admin/users/${o.user.id}`} className="link">
                    {o.user.name}
                  </Link>
                ) : (
                  o.user.name
                )}{" "}
                <span className="text-slate-500">({o.user.email})</span>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Provider</dt>
              <dd>
                {o.provider} <span className="font-mono text-xs">{o.providerOrderId ?? "—"}</span>
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Created</dt>
              <dd>{formatDateTime(o.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Paid</dt>
              <dd>{o.paidAt ? formatDateTime(o.paidAt) : "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Enrollment</dt>
              <dd>{o.enrollment ? <StatusBadge status={o.enrollment.status} /> : "—"}</dd>
            </div>
            {o.failureReason && (
              <div>
                <dt className="text-slate-500">Failure reason</dt>
                <dd>{o.failureReason}</dd>
              </div>
            )}
          </dl>
        </section>

        <section className="card space-y-3" aria-labelledby="refund">
          <h2 id="refund" className="font-semibold">
            Refund
          </h2>
          {!canRefund ? (
            <p className="text-sm text-slate-600">Refunds require the orders.refund permission.</p>
          ) : o.status !== "PAID" ? (
            <p className="text-sm text-slate-600">
              Only paid orders can be refunded. This order is {label(o.status).toLowerCase()}.
            </p>
          ) : (
            <ActionForm
              action={refundOrderAction.bind(null, o.id)}
              confirm={`Refund this order? The student loses access to “${o.productTitle}” immediately.`}
            >
              <Field
                name="reason"
                label="Reason"
                as="textarea"
                rows={3}
                required
                hint="Recorded in the audit log (3–300 characters)."
              />
              <Field
                name="amountRupees"
                label="Partial amount (₹)"
                type="number"
                min={1}
                step="0.01"
                hint={`Optional. Leave empty to refund the full ${formatPaise(o.amountPaise, o.currency)}.`}
              />
              <SubmitButton className="btn-danger" pendingText="Refunding…">
                Refund order
              </SubmitButton>
            </ActionForm>
          )}
          {o.status === "REFUND_PENDING" && (
            <Alert kind="info">A refund is being processed by the payment provider.</Alert>
          )}
        </section>
      </div>

      <section className="card" aria-labelledby="payments">
        <h2 id="payments" className="mb-3 font-semibold">
          Payments
        </h2>
        {o.payments.length === 0 ? (
          <EmptyState title="No payment attempts" />
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Payment ID</th>
                  <th scope="col">Status</th>
                  <th scope="col">Method</th>
                  <th scope="col" className="text-right">
                    Amount
                  </th>
                  <th scope="col">Error</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {o.payments.map((p) => (
                  <tr key={p.id}>
                    <td className="font-mono text-xs">{p.providerPaymentId}</td>
                    <td>
                      <StatusBadge status={p.status} />
                    </td>
                    <td>{p.method ?? "—"}</td>
                    <td className="text-right">{formatPaise(p.amountPaise, o.currency)}</td>
                    <td className="text-xs">{p.errorCode ?? "—"}</td>
                    <td className="whitespace-nowrap">{formatDateTime(p.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="card" aria-labelledby="refunds">
        <h2 id="refunds" className="mb-3 font-semibold">
          Refunds
        </h2>
        {o.refunds.length === 0 ? (
          <EmptyState title="No refunds" />
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Amount</th>
                  <th scope="col">Status</th>
                  <th scope="col">Reason</th>
                  <th scope="col">Initiated by</th>
                  <th scope="col">Provider ref</th>
                  <th scope="col">Time</th>
                </tr>
              </thead>
              <tbody>
                {o.refunds.map((r) => (
                  <tr key={r.id}>
                    <td>{formatPaise(r.amountPaise, o.currency)}</td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>{r.reason}</td>
                    <td className="text-xs">{r.initiatedByEmail}</td>
                    <td className="font-mono text-xs">{r.providerRefundId ?? "—"}</td>
                    <td className="whitespace-nowrap">{formatDateTime(r.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
