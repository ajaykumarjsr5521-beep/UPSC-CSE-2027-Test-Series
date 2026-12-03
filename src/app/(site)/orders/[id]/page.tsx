import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { getOrderForUser } from "@/server/services/payments";
import { orNotFound } from "@/server/queries/student-pages";
import { env } from "@/server/env";
import { Alert, PageHeader, StatusBadge } from "@/components/ui";
import { ActionForm, SubmitButton } from "@/components/form";
import { PrintButton } from "@/components/student/PrintButton";
import { AutoRefresh } from "@/components/student/AutoRefresh";
import { cancelOrderAction } from "@/app/actions/student";
import { formatPaise } from "@/lib/format";
import { formatDateTime } from "@/lib/time";

export const metadata: Metadata = { title: "Receipt" };

const STATUS_NOTE: Partial<Record<string, { kind: "info" | "warn" | "error" | "success"; text: string }>> = {
  CREATED: { kind: "info", text: "This order is awaiting payment. You can retry the payment or cancel the order." },
  PENDING: {
    kind: "warn",
    text: "Your payment is being confirmed with the payment provider. This page and your access will update automatically once it is confirmed — usually within a few minutes. Please don't pay again.",
  },
  PAID: { kind: "success", text: "Payment received. Your enrollment is active." },
  FAILED: {
    kind: "error",
    text: "This payment did not go through. If money was debited from your account, contact support with your receipt number.",
  },
  CANCELLED: { kind: "info", text: "This order was cancelled. No payment was taken." },
  REFUND_PENDING: { kind: "warn", text: "A refund has been initiated and is being processed by the payment provider." },
  REFUNDED: { kind: "info", text: "This order has been refunded." },
};

export default async function OrderReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requirePageUser(`/orders/${id}`);
  const order = await orNotFound(getOrderForUser(user, id, false));
  const seller = env();
  const tz = user.timezone;
  const note = STATUS_NOTE[order.status];
  const isReceipt = order.status === "PAID" || order.status === "REFUNDED" || order.status === "REFUND_PENDING";
  const captured = order.payments.filter((p) => p.status === "CAPTURED");
  const refunded = order.refunds.filter((r) => r.status === "PROCESSED").reduce((s, r) => s + r.amountPaise, 0);

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm print:hidden">
        <Link className="link" href="/orders">
          Orders
        </Link>{" "}
        <span aria-hidden="true">/</span> <span className="text-slate-600">{order.receiptNumber}</span>
      </nav>
      <div className="print:hidden">
        <PageHeader
          title={isReceipt ? "Payment receipt" : "Order details"}
          subtitle="Payment status is verified with the payment provider on our server."
          actions={
            <>
              {order.status === "CREATED" && (
                <>
                  <Link className="btn-primary" href={`/checkout/${order.id}`}>
                    Retry payment
                  </Link>
                  <ActionForm action={cancelOrderAction} className="space-y-1" confirm="Cancel this unpaid order?">
                    <input type="hidden" name="orderId" value={order.id} />
                    <SubmitButton className="btn-secondary">Cancel order</SubmitButton>
                  </ActionForm>
                </>
              )}
              <PrintButton />
            </>
          }
        />
        {note && <Alert kind={note.kind}>{note.text}</Alert>}
        {(order.status === "PENDING" || order.status === "REFUND_PENDING") && <AutoRefresh />}
      </div>

      <article aria-labelledby="receipt-title" className="card mx-auto max-w-3xl print:border-0 print:shadow-none">
        <header className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:justify-between">
          <div>
            <h2 id="receipt-title" className="text-xl font-bold text-slate-900">
              {isReceipt ? "Receipt" : "Order summary"}
            </h2>
            <dl className="mt-2 space-y-0.5 text-sm">
              <div>
                <dt className="inline text-slate-500">Receipt no.: </dt>
                <dd className="inline font-mono">{order.receiptNumber}</dd>
              </div>
              <div>
                <dt className="inline text-slate-500">Order date: </dt>
                <dd className="inline">{formatDateTime(order.createdAt, tz)}</dd>
              </div>
              {order.paidAt && (
                <div>
                  <dt className="inline text-slate-500">Paid on: </dt>
                  <dd className="inline">{formatDateTime(order.paidAt, tz)}</dd>
                </div>
              )}
              <div>
                <dt className="inline text-slate-500">Status: </dt>
                <dd className="inline">
                  <StatusBadge status={order.status} />
                </dd>
              </div>
            </dl>
          </div>
          <div className="text-sm sm:text-right">
            <p className="font-semibold text-slate-900">{seller.INVOICE_SELLER_NAME}</p>
            {seller.INVOICE_SELLER_ADDRESS && (
              <p className="whitespace-pre-line text-slate-600">{seller.INVOICE_SELLER_ADDRESS}</p>
            )}
            {seller.INVOICE_SELLER_GSTIN && <p className="text-slate-600">GSTIN: {seller.INVOICE_SELLER_GSTIN}</p>}
          </div>
        </header>

        <section aria-labelledby="billed-to" className="border-b border-slate-200 py-4 text-sm">
          <h3 id="billed-to" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Billed to
          </h3>
          <p className="mt-1 font-medium text-slate-900">{order.user.name}</p>
          <p className="text-slate-600">{order.user.email}</p>
        </section>

        <section aria-labelledby="items-heading" className="py-4">
          <h3 id="items-heading" className="sr-only">
            Items
          </h3>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Qty</th>
                  <th scope="col" className="text-right">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    {order.productTitle}
                    <span className="block text-xs text-slate-500">UPSC CSE Prelims test series — online access</span>
                  </td>
                  <td>1</td>
                  <td className="text-right">{formatPaise(order.amountPaise, order.currency)}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan={2} className="text-right normal-case">
                    Total
                  </th>
                  <td className="text-right font-semibold">{formatPaise(order.amountPaise, order.currency)}</td>
                </tr>
                {refunded > 0 && (
                  <tr>
                    <th scope="row" colSpan={2} className="text-right normal-case">
                      Refunded
                    </th>
                    <td className="text-right">−{formatPaise(refunded, order.currency)}</td>
                  </tr>
                )}
              </tfoot>
            </table>
          </div>
        </section>

        <section aria-labelledby="payment-heading" className="border-t border-slate-200 pt-4 text-sm">
          <h3 id="payment-heading" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Payment
          </h3>
          {order.payments.length ? (
            <ul className="mt-1 space-y-1">
              {(captured.length ? captured : order.payments).map((p) => (
                <li key={p.providerPaymentId}>
                  Reference <span className="font-mono">{p.providerPaymentId}</span> · {order.provider}
                  {p.method ? ` · ${p.method}` : ""} · <StatusBadge status={p.status} />{" "}
                  <span className="text-slate-500">({formatDateTime(p.createdAt, tz)})</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-slate-600">No payment has been recorded for this order yet.</p>
          )}
          {order.failureReason && order.status === "FAILED" && (
            <p className="mt-1 text-red-700">Reason: {order.failureReason}</p>
          )}

          {order.refunds.length > 0 && (
            <>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">Refunds</h3>
              <ul className="mt-1 space-y-1">
                {order.refunds.map((r, i) => (
                  <li key={i}>
                    {formatPaise(r.amountPaise, order.currency)} · <StatusBadge status={r.status} />{" "}
                    <span className="text-slate-500">({formatDateTime(r.createdAt, tz)})</span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-4 text-xs text-slate-500">
            Payment status is verified with the payment provider on our server. We never store your card or bank
            details. This is a computer-generated document and does not require a signature.
          </p>
        </section>
      </article>
    </div>
  );
}
