import { z } from "@/lib/zod";
import type { Order, PaymentStatus } from "@/generated/prisma/client";
import { prisma, type Tx } from "../db";
import { AppError, logUnexpected, notFound, parseOrThrow } from "../errors";
import { logEvent } from "../log";
import type { SessionUser } from "../auth/session";
import { getPaymentProvider } from "../payments";
import { PAYMENTS_CLOSED_MESSAGE } from "../payments/disabled";
import type { ProviderPayment, WebhookEventParsed } from "../payments/provider";
import { randomToken } from "../auth/crypto";
import { enqueueEmail, kickOutbox } from "../email/outbox";
import { audit } from "../audit";
import { env } from "../env";
import { rateLimit } from "../rate-limit";
import { hasActiveEnrollment } from "./catalog";
import { assertCan } from "../auth/permissions";

const ORDER_REUSE_WINDOW_MS = 30 * 60 * 1000;

function newReceiptNumber(now = new Date()) {
  const d = now.toISOString().slice(0, 10).replace(/-/g, "");
  return `UTS-${d}-${randomToken(5).replace(/[-_]/g, "X").toUpperCase()}`;
}

/** Lock the order row for the rest of the transaction so concurrent callbacks serialise. */
async function lockOrder(tx: Tx, orderId: string) {
  await tx.$queryRaw`SELECT id FROM "Order" WHERE id = ${orderId} FOR UPDATE`;
  return tx.order.findUniqueOrThrow({ where: { id: orderId }, include: { user: true } });
}

async function grantEnrollment(
  tx: Tx,
  args: { userId: string; productId: string; source: "FREE" | "PURCHASE" | "ADMIN_GRANT"; orderId?: string },
) {
  return tx.enrollment.upsert({
    where: { userId_productId: { userId: args.userId, productId: args.productId } },
    create: {
      userId: args.userId,
      productId: args.productId,
      source: args.source,
      orderId: args.orderId ?? null,
      status: "ACTIVE",
    },
    update: { status: "ACTIVE", source: args.source, ...(args.orderId ? { orderId: args.orderId } : {}) },
  });
}

/** Auto-subscribe the student to published study schedules linked to the series. */
async function subscribeLinkedSchedules(tx: Tx, userId: string, productId: string) {
  const schedules = await tx.studySchedule.findMany({
    where: { status: "PUBLISHED", series: { productId } },
    select: { id: true },
  });
  for (const s of schedules) {
    await tx.scheduleSubscription.upsert({
      where: { userId_scheduleId: { userId, scheduleId: s.id } },
      create: { userId, scheduleId: s.id },
      update: {},
    });
  }
}

/**
 * Enroll in a series. Free series (price 0) enroll immediately; paid series create
 * (or reuse) an order and return provider checkout parameters. Access is NOT granted here.
 */
export async function beginEnrollment(user: SessionUser, seriesId: string) {
  if (!user.emailVerified) throw new AppError("FORBIDDEN", "Verify your email address before enrolling.");
  await rateLimit(`checkout:${user.id}`, 20, 3600);
  const series = await prisma.testSeries.findUnique({ where: { id: seriesId }, include: { product: true } });
  if (!series || series.status !== "PUBLISHED" || !series.product.isActive) throw notFound("Test series not found.");
  if (series.availableUntil && series.availableUntil < new Date())
    throw new AppError("BAD_REQUEST", "Enrollment for this series has closed.");
  if (await hasActiveEnrollment(prisma, user.id, series.productId)) return { kind: "already-enrolled" as const };

  const product = series.product;
  if (product.pricePaise === 0) {
    await prisma.$transaction(async (tx) => {
      await grantEnrollment(tx, { userId: user.id, productId: product.id, source: "FREE" });
      await subscribeLinkedSchedules(tx, user.id, product.id);
      await enqueueEmail(tx, {
        to: user.email,
        template: "enrollment-confirmed",
        payload: {
          name: user.name,
          productTitle: product.title,
          receiptNumber: null,
          link: `${env().APP_URL}/dashboard`,
        },
        dedupeKey: `enroll-free:${user.id}:${product.id}`,
      });
      await audit({ actorId: user.id, action: "enrollment.free", entityType: "Product", entityId: product.id }, tx);
    });
    kickOutbox();
    return { kind: "enrolled" as const };
  }

  const provider = getPaymentProvider();
  // PAYMENT_PROVIDER=none: refuse before creating an order, so no FAILED orders pile up.
  if (provider.name === "none") throw new AppError("PAYMENT", PAYMENTS_CLOSED_MESSAGE);
  // Reuse a recent unpaid order for the same product at the same price (avoids duplicate orders on retries).
  const reusable = await prisma.order.findFirst({
    where: {
      userId: user.id,
      productId: product.id,
      status: "CREATED",
      provider: provider.name,
      amountPaise: product.pricePaise,
      createdAt: { gt: new Date(Date.now() - ORDER_REUSE_WINDOW_MS) },
    },
    orderBy: { createdAt: "desc" },
  });
  if (reusable?.providerOrderId) return { kind: "checkout" as const, orderId: reusable.id };

  const order = await prisma.order.create({
    data: {
      receiptNumber: newReceiptNumber(),
      userId: user.id,
      productId: product.id,
      productTitle: product.title,
      amountPaise: product.pricePaise,
      currency: product.currency,
      provider: provider.name,
    },
  });
  try {
    const { providerOrderId } = await provider.createOrder({
      amountPaise: order.amountPaise,
      currency: order.currency,
      receipt: order.receiptNumber,
      notes: { orderId: order.id },
    });
    await prisma.order.update({ where: { id: order.id }, data: { providerOrderId } });
  } catch (err) {
    logUnexpected("payments.createOrder", err);
    await prisma.order.update({
      where: { id: order.id },
      data: { status: "FAILED", failureReason: "Could not reach payment provider" },
    });
    throw new AppError("PAYMENT", "We couldn't start the payment. Please try again in a moment.");
  }
  await audit({
    actorId: user.id,
    action: "order.created",
    entityType: "Order",
    entityId: order.id,
    details: { amountPaise: order.amountPaise },
  });
  return { kind: "checkout" as const, orderId: order.id };
}

export async function getCheckout(user: SessionUser, orderId: string) {
  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order || order.userId !== user.id) throw notFound("Order not found.");
  const provider = getPaymentProvider();
  return {
    order,
    config:
      order.providerOrderId && order.provider === provider.name
        ? provider.checkoutConfig({
            providerOrderId: order.providerOrderId,
            amountPaise: order.amountPaise,
            currency: order.currency,
          })
        : null,
  };
}

const PAYMENT_STATUS: Record<ProviderPayment["status"], PaymentStatus> = {
  created: "CREATED",
  authorized: "AUTHORIZED",
  captured: "CAPTURED",
  failed: "FAILED",
  refunded: "REFUNDED",
};

/**
 * Apply an authoritative provider payment to our order. Idempotent: duplicate callbacks,
 * webhook retries and concurrent deliveries converge on one Payment row, one Enrollment and one email.
 */
export async function applyProviderPayment(p: ProviderPayment, source: "callback" | "webhook" | "reconcile") {
  const providerName = getPaymentProvider().name;
  const base = await prisma.order.findUnique({ where: { providerOrderId: p.orderId } });
  if (!base) throw new AppError("NOT_FOUND", "Order not found for payment.");

  const outcome = await prisma.$transaction(async (tx) => {
    const order = await lockOrder(tx, base.id);
    await tx.payment.upsert({
      where: { provider_providerPaymentId: { provider: providerName, providerPaymentId: p.id } },
      create: {
        orderId: order.id,
        provider: providerName,
        providerPaymentId: p.id,
        status: PAYMENT_STATUS[p.status],
        amountPaise: p.amountPaise,
        method: p.method?.slice(0, 40) ?? null,
        errorCode: p.errorCode?.slice(0, 100) ?? null,
      },
      update: { status: PAYMENT_STATUS[p.status], errorCode: p.errorCode?.slice(0, 100) ?? null },
    });

    if (p.status === "captured") {
      if (p.amountPaise !== order.amountPaise || p.currency !== order.currency) {
        await audit(
          {
            actorId: null,
            action: "payment.amount_mismatch",
            entityType: "Order",
            entityId: order.id,
            details: { expected: order.amountPaise, got: p.amountPaise, source },
          },
          tx,
        );
        return "mismatch" as const;
      }
      if (order.status === "PAID" || order.status === "REFUND_PENDING" || order.status === "REFUNDED")
        return "noop" as const;
      // CREATED / PENDING / FAILED / CANCELLED → PAID: money was captured, so access must be granted.
      await tx.order.update({
        where: { id: order.id },
        data: { status: "PAID", paidAt: new Date(), failureReason: null },
      });
      await grantEnrollment(tx, {
        userId: order.userId,
        productId: order.productId,
        source: "PURCHASE",
        orderId: order.id,
      });
      await subscribeLinkedSchedules(tx, order.userId, order.productId);
      await enqueueEmail(tx, {
        to: order.user.email,
        template: "enrollment-confirmed",
        payload: {
          name: order.user.name,
          productTitle: order.productTitle,
          receiptNumber: order.receiptNumber,
          link: `${env().APP_URL}/orders/${order.id}`,
        },
        dedupeKey: `order-paid:${order.id}`,
      });
      await tx.notification.upsert({
        where: { dedupeKey: `order-paid:${order.id}` },
        create: {
          userId: order.userId,
          type: "ENROLLMENT",
          title: "Enrollment active",
          body: `You're enrolled in ${order.productTitle}.`,
          link: `/orders/${order.id}`,
          dedupeKey: `order-paid:${order.id}`,
        },
        update: {},
      });
      await audit(
        {
          actorId: null,
          action: "order.paid",
          entityType: "Order",
          entityId: order.id,
          details: { source, paymentId: p.id },
        },
        tx,
      );
      return "paid" as const;
    }
    if (p.status === "authorized") {
      if (order.status === "CREATED" || order.status === "CANCELLED" || order.status === "FAILED") {
        await tx.order.update({ where: { id: order.id }, data: { status: "PENDING" } });
      }
      return "pending" as const;
    }
    if (p.status === "failed") {
      if (order.status === "CREATED" || order.status === "PENDING") {
        const reason = (p.errorDescription || p.errorCode || "Payment failed").slice(0, 300);
        await tx.order.update({ where: { id: order.id }, data: { status: "FAILED", failureReason: reason } });
        await enqueueEmail(tx, {
          to: order.user.email,
          template: "payment-failed",
          payload: { name: order.user.name, productTitle: order.productTitle, reason, link: `${env().APP_URL}/orders` },
          dedupeKey: `payment-failed:${p.id}`,
        });
        await audit(
          { actorId: null, action: "order.failed", entityType: "Order", entityId: order.id, details: { source } },
          tx,
        );
      }
      return "failed" as const;
    }
    return "noop" as const;
  });
  kickOutbox();
  return outcome;
}

const confirmSchema = z.object({
  orderId: z.string().min(1).max(40),
  providerPaymentId: z.string().min(1).max(400),
  signature: z.string().min(1).max(200),
});

/**
 * Checkout callback from the browser. The client's claim of success is NOT trusted:
 * we verify the signature and then fetch the payment status from the provider.
 */
export async function confirmCheckout(user: SessionUser, input: unknown) {
  const data = parseOrThrow(confirmSchema, input);
  await rateLimit(`checkout-confirm:${user.id}`, 30, 3600);
  const order = await prisma.order.findUnique({ where: { id: data.orderId } });
  if (!order || order.userId !== user.id || !order.providerOrderId) throw notFound("Order not found.");
  const provider = getPaymentProvider();
  if (
    !provider.verifyCheckoutSignature({
      providerOrderId: order.providerOrderId,
      providerPaymentId: data.providerPaymentId,
      signature: data.signature,
    })
  ) {
    await audit({ actorId: user.id, action: "payment.bad_signature", entityType: "Order", entityId: order.id });
    throw new AppError(
      "PAYMENT",
      "We could not verify this payment. If money was debited, it will be reconciled automatically.",
    );
  }
  let payment: ProviderPayment;
  try {
    payment = await provider.fetchPayment(data.providerPaymentId);
  } catch (err) {
    logUnexpected("payments.fetchPayment", err);
    await prisma.order.updateMany({ where: { id: order.id, status: "CREATED" }, data: { status: "PENDING" } });
    return { status: "PENDING" as const };
  }
  if (payment.orderId !== order.providerOrderId)
    throw new AppError("PAYMENT", "Payment does not belong to this order.");
  await applyProviderPayment(payment, "callback");
  const fresh = await prisma.order.findUniqueOrThrow({ where: { id: order.id } });
  return { status: fresh.status };
}

/** Student closed the checkout. Only an unpaid CREATED order can be cancelled. */
export async function cancelOrder(user: SessionUser, orderId: string) {
  const r = await prisma.order.updateMany({
    where: { id: orderId, userId: user.id, status: "CREATED" },
    data: { status: "CANCELLED" },
  });
  return { cancelled: r.count === 1 };
}

/** Verified, de-duplicated webhook processing. */
export async function handleWebhook(providerName: string, rawBody: string, headers: Headers) {
  const provider = getPaymentProvider();
  if (provider.name !== providerName) throw new AppError("NOT_FOUND", "Unknown provider.");
  let event: WebhookEventParsed | null;
  try {
    event = provider.parseWebhook(rawBody, headers);
  } catch {
    event = null;
  }
  if (!event) {
    logEvent("warn", "payments.webhook_rejected", { provider: provider.name });
    throw new AppError("UNAUTHENTICATED", "Invalid webhook signature.");
  }

  const existing = await prisma.webhookEvent.findUnique({
    where: { provider_eventId: { provider: provider.name, eventId: event.eventId } },
  });
  if (existing?.processedAt) return { duplicate: true };
  const row =
    existing ??
    (await prisma.webhookEvent
      .create({ data: { provider: provider.name, eventId: event.eventId, type: event.kind } })
      .catch(async () =>
        prisma.webhookEvent.findUniqueOrThrow({
          where: { provider_eventId: { provider: provider.name, eventId: event!.eventId } },
        }),
      ));

  if (event.kind === "payment.captured" || event.kind === "payment.authorized" || event.kind === "payment.failed") {
    const known = await prisma.order.findUnique({ where: { providerOrderId: event.payment.orderId } });
    if (known) await applyProviderPayment(event.payment, "webhook");
  } else if (event.kind === "refund.processed" || event.kind === "refund.failed") {
    await applyRefundStatus({
      providerRefundId: event.refundId,
      providerPaymentId: event.paymentId,
      amountPaise: event.amountPaise,
      processed: event.kind === "refund.processed",
    });
  }
  // Marked processed only after successful handling, so a failure lets the provider retry.
  await prisma.webhookEvent.update({ where: { id: row.id }, data: { processedAt: new Date() } });
  return { duplicate: false };
}

/** Reconcile CREATED/PENDING orders with the provider (cron). Handles lost callbacks and pending payments. */
export async function reconcilePendingOrders(olderThanMs = 10 * 60 * 1000) {
  const provider = getPaymentProvider();
  const orders = await prisma.order.findMany({
    where: {
      status: { in: ["CREATED", "PENDING"] },
      provider: provider.name,
      providerOrderId: { not: null },
      updatedAt: { lt: new Date(Date.now() - olderThanMs) },
    },
    take: 100,
  });
  let updated = 0;
  for (const o of orders) {
    try {
      const payments = await provider.fetchOrderPayments(o.providerOrderId!);
      const best =
        payments.find((p) => p.status === "captured") ??
        payments.find((p) => p.status === "authorized") ??
        payments.find((p) => p.status === "failed");
      if (best) {
        await applyProviderPayment(best, "reconcile");
        updated++;
      } else if (Date.now() - o.createdAt.getTime() > 24 * 3600 * 1000) {
        await prisma.order.updateMany({
          where: { id: o.id, status: { in: ["CREATED", "PENDING"] } },
          data: { status: "CANCELLED", failureReason: "Expired without payment" },
        });
        updated++;
      }
    } catch (err) {
      logUnexpected("payments.reconcile", err);
    }
  }
  return { checked: orders.length, updated };
}

const refundSchema = z.object({
  reason: z.string().trim().min(3, "Enter a refund reason.").max(300),
  amountPaise: z.coerce.number().int().positive().optional(),
});

/** Admin refund. Access is revoked when the refund is initiated. */
export async function refundOrder(actor: SessionUser, orderId: string, input: unknown) {
  assertCan(actor, "orders.refund");
  const { reason, amountPaise } = parseOrThrow(refundSchema, input);
  const provider = getPaymentProvider();
  const prepared = await prisma.$transaction(async (tx) => {
    const order = await lockOrder(tx, orderId);
    if (order.status !== "PAID") throw new AppError("CONFLICT", "Only paid orders can be refunded.");
    const payment = await tx.payment.findFirst({
      where: { orderId, status: "CAPTURED" },
      orderBy: { createdAt: "desc" },
    });
    if (!payment) throw new AppError("CONFLICT", "No captured payment found for this order.");
    if (amountPaise !== undefined && amountPaise > order.amountPaise)
      throw new AppError("VALIDATION", "Refund cannot exceed the amount paid.", {
        amountPaise: "Refund cannot exceed the amount paid.",
      });
    const amount = amountPaise ?? order.amountPaise;
    const refund = await tx.refund.create({ data: { orderId, amountPaise: amount, reason, initiatedById: actor.id } });
    await tx.order.update({ where: { id: orderId }, data: { status: "REFUND_PENDING" } });
    await tx.enrollment.updateMany({ where: { orderId }, data: { status: "REVOKED" } });
    await audit(
      {
        actorId: actor.id,
        action: "order.refund_initiated",
        entityType: "Order",
        entityId: orderId,
        details: { amount, reason },
      },
      tx,
    );
    return { order, payment, refund, amount };
  });

  try {
    const r = await provider.refund({
      providerPaymentId: prepared.payment.providerPaymentId,
      amountPaise: prepared.amount,
      notes: { orderId },
    });
    await prisma.refund.update({ where: { id: prepared.refund.id }, data: { providerRefundId: r.providerRefundId } });
    await prisma.$transaction((tx) =>
      enqueueEmail(tx, {
        to: prepared.order.user.email,
        template: "refund-initiated",
        payload: {
          name: prepared.order.user.name,
          productTitle: prepared.order.productTitle,
          amountPaise: prepared.amount,
          receiptNumber: prepared.order.receiptNumber,
        },
        dedupeKey: `refund-initiated:${prepared.refund.id}`,
      }),
    );
    if (r.status === "processed") {
      await applyRefundStatus({
        providerRefundId: r.providerRefundId,
        providerPaymentId: prepared.payment.providerPaymentId,
        amountPaise: prepared.amount,
        processed: true,
      });
    }
  } catch (err) {
    logUnexpected("payments.refund", err);
    // Roll back to PAID and restore access: the provider did not accept the refund.
    await prisma.$transaction(async (tx) => {
      await tx.refund.update({ where: { id: prepared.refund.id }, data: { status: "FAILED" } });
      await tx.order.update({ where: { id: orderId }, data: { status: "PAID" } });
      await tx.enrollment.updateMany({ where: { orderId }, data: { status: "ACTIVE" } });
      await audit({ actorId: actor.id, action: "order.refund_failed", entityType: "Order", entityId: orderId }, tx);
    });
    throw new AppError("PAYMENT", "The payment provider rejected the refund. No changes were made.");
  }
  kickOutbox();
}

async function applyRefundStatus(args: {
  providerRefundId: string;
  providerPaymentId: string;
  amountPaise: number;
  processed: boolean;
}) {
  const providerName = getPaymentProvider().name;
  await prisma.$transaction(async (tx) => {
    let refund = await tx.refund.findUnique({ where: { providerRefundId: args.providerRefundId } });
    if (!refund) {
      // Refund initiated outside the app (e.g. provider dashboard).
      const payment = await tx.payment.findUnique({
        where: { provider_providerPaymentId: { provider: providerName, providerPaymentId: args.providerPaymentId } },
      });
      if (!payment) return;
      refund = await tx.refund.create({
        data: {
          orderId: payment.orderId,
          providerRefundId: args.providerRefundId,
          amountPaise: args.amountPaise,
          reason: "Refund initiated at provider",
          initiatedById: "provider",
        },
      });
    }
    if (refund.status === "PROCESSED") return;
    const order = await lockOrder(tx, refund.orderId);
    if (!args.processed) {
      await tx.refund.update({ where: { id: refund.id }, data: { status: "FAILED" } });
      await audit({ actorId: null, action: "order.refund_failed", entityType: "Order", entityId: order.id }, tx);
      return;
    }
    await tx.refund.update({ where: { id: refund.id }, data: { status: "PROCESSED" } });
    await tx.order.update({ where: { id: order.id }, data: { status: "REFUNDED" } });
    await tx.payment.updateMany({ where: { orderId: order.id, status: "CAPTURED" }, data: { status: "REFUNDED" } });
    await tx.enrollment.updateMany({ where: { orderId: order.id }, data: { status: "REVOKED" } });
    await enqueueEmail(tx, {
      to: order.user.email,
      template: "refund-processed",
      payload: {
        name: order.user.name,
        productTitle: order.productTitle,
        amountPaise: refund.amountPaise,
        receiptNumber: order.receiptNumber,
      },
      dedupeKey: `refund-processed:${refund.id}`,
    });
    await audit({ actorId: null, action: "order.refunded", entityType: "Order", entityId: order.id }, tx);
  });
}

export async function listMyOrders(userId: string) {
  return prisma.order.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, include: { refunds: true } });
}

export async function getOrderForUser(
  user: SessionUser,
  orderId: string,
  allowStaff: boolean,
): Promise<
  Order & {
    user: { name: string; email: string };
    payments: { providerPaymentId: string; status: PaymentStatus; method: string | null; createdAt: Date }[];
    refunds: { amountPaise: number; status: string; createdAt: Date }[];
  }
> {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      user: { select: { name: true, email: true } },
      payments: { select: { providerPaymentId: true, status: true, method: true, createdAt: true } },
      refunds: { select: { amountPaise: true, status: true, createdAt: true } },
    },
  });
  if (!order || (order.userId !== user.id && !allowStaff)) throw notFound("Order not found.");
  return order;
}

/** Admin: grant or revoke access manually (e.g. support compensation). */
export async function setEnrollment(actor: SessionUser, userId: string, productId: string, active: boolean) {
  assertCan(actor, "enrollments.manage");
  await prisma.$transaction(async (tx) => {
    if (active) {
      await grantEnrollment(tx, { userId, productId, source: "ADMIN_GRANT" });
      await subscribeLinkedSchedules(tx, userId, productId);
    } else {
      await tx.enrollment.updateMany({ where: { userId, productId }, data: { status: "REVOKED" } });
    }
    await audit(
      {
        actorId: actor.id,
        action: active ? "enrollment.grant" : "enrollment.revoke",
        entityType: "User",
        entityId: userId,
        details: { productId },
      },
      tx,
    );
  });
}
