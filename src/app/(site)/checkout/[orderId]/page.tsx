import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageUser } from "@/server/auth/current";
import { getCheckout } from "@/server/services/payments";
import { AppError } from "@/server/errors";
import { Alert, PageHeader, StatusBadge } from "@/components/ui";
import { formatPaise } from "@/lib/format";
import CheckoutClient from "@/components/CheckoutClient";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;
  const user = await requirePageUser(`/checkout/${orderId}`);
  let data;
  try {
    data = await getCheckout(user, orderId);
  } catch (e) {
    if (e instanceof AppError && e.code === "NOT_FOUND") notFound();
    throw e;
  }
  const { order, config } = data;
  return (
    <div className="mx-auto max-w-lg">
      <PageHeader title="Checkout" subtitle={`Order ${order.receiptNumber}`} />
      <div className="card space-y-4">
        <div className="flex justify-between text-sm">
          <span>{order.productTitle}</span>
          <span className="font-semibold">{formatPaise(order.amountPaise, order.currency)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Status</span>
          <StatusBadge status={order.status} />
        </div>
        {order.status === "PAID" ? (
          <Alert kind="success">
            Payment verified — you&apos;re enrolled.{" "}
            <Link className="link" href={`/orders/${order.id}`}>
              View receipt
            </Link>
          </Alert>
        ) : order.status === "PENDING" ? (
          <Alert kind="warn">
            Your payment is being confirmed with the payment provider. This page and your order history update
            automatically once it is verified.
          </Alert>
        ) : order.status === "CREATED" && config ? (
          <CheckoutClient orderId={order.id} config={config} user={{ name: user.name, email: user.email }} />
        ) : (
          <Alert kind="warn">
            This order is {order.status.toLowerCase().replace("_", " ")}.{" "}
            <Link className="link" href="/series">
              Start a new enrollment
            </Link>
          </Alert>
        )}
        <p className="text-xs text-slate-500">
          We never see or store your card details. Payments are processed by our payment provider and verified on our
          server.
        </p>
      </div>
    </div>
  );
}
