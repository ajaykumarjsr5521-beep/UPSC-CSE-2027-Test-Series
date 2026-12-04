import { beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/server/db";
import { getPaymentProvider, setPaymentProvider } from "@/server/payments";
import { DisabledProvider } from "@/server/payments/disabled";
import { SandboxProvider } from "@/server/payments/sandbox";
import { beginEnrollment, confirmCheckout, handleWebhook, refundOrder, cancelOrder } from "@/server/services/payments";
import { checkTestAccess } from "@/server/services/catalog";
import { createPublishedTest, createUser, resetDb } from "../helpers";

const sandbox = () => getPaymentProvider() as SandboxProvider;

async function setup(pricePaise = 49900) {
  const fx = await createPublishedTest({ access: "ENROLLED", pricePaise });
  const user = await createUser();
  const r = await beginEnrollment(user, fx.series.id);
  if (r.kind !== "checkout") throw new Error("expected checkout");
  const order = await prisma.order.findUniqueOrThrow({ where: { id: r.orderId } });
  return { ...fx, user, order };
}

function webhook(event: string, paymentId: string, id = `evt_${Math.random()}`) {
  const body = JSON.stringify({ id, event, paymentId });
  return { body, headers: new Headers({ "x-sandbox-signature": sandbox().signWebhook(body) }) };
}

describe("payments", () => {
  beforeEach(resetDb);

  it("creates an order without granting access; reuses the open order on retry", async () => {
    const { user, order, test, series } = await setup();
    expect(order.status).toBe("CREATED");
    expect(order.providerOrderId).toMatch(/^sbx_order_/);
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
    const again = await beginEnrollment(user, series.id);
    expect(again).toEqual({ kind: "checkout", orderId: order.id });
  });

  it("rejects forged client success (bad signature) and grants nothing", async () => {
    const { user, order, test } = await setup();
    const { paymentId } = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    await expect(
      confirmCheckout(user, { orderId: order.id, providerPaymentId: paymentId, signature: "f".repeat(64) }),
    ).rejects.toMatchObject({ code: "PAYMENT" });
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe("CREATED");
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
  });

  it("verified capture grants access once despite duplicate callbacks and webhooks", async () => {
    const { user, order, test } = await setup();
    const { paymentId, signature } = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    const results = await Promise.all([
      confirmCheckout(user, { orderId: order.id, providerPaymentId: paymentId, signature }),
      confirmCheckout(user, { orderId: order.id, providerPaymentId: paymentId, signature }),
      handleWebhook(
        "sandbox",
        webhook("payment.captured", paymentId, "evt_1").body,
        webhook("payment.captured", paymentId, "evt_1").headers,
      ),
    ]);
    expect(results[0]).toEqual({ status: "PAID" });
    const w = webhook("payment.captured", paymentId, "evt_1");
    expect(await handleWebhook("sandbox", w.body, w.headers)).toEqual({ duplicate: true });
    expect(await prisma.payment.count({ where: { orderId: order.id } })).toBe(1);
    expect(await prisma.enrollment.count({ where: { userId: user.id } })).toBe(1);
    expect(await prisma.emailOutbox.count({ where: { template: "enrollment-confirmed" } })).toBe(1);
    expect(await prisma.notification.count({ where: { userId: user.id, type: "ENROLLMENT" } })).toBe(1);
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: true });
  });

  it("another user's payment cannot be applied to my order", async () => {
    const a = await setup();
    const b = await setup();
    const { paymentId, signature } = sandbox().simulatePayment(
      b.order.providerOrderId!,
      b.order.amountPaise,
      "captured",
    );
    await expect(
      confirmCheckout(a.user, { orderId: a.order.id, providerPaymentId: paymentId, signature }),
    ).rejects.toMatchObject({ code: "PAYMENT" });
    await expect(
      confirmCheckout(a.user, { orderId: b.order.id, providerPaymentId: paymentId, signature }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  it("failed payments mark the order FAILED without access; a later verified capture still grants access", async () => {
    const { user, order, test } = await setup();
    const failed = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "failed");
    expect(
      await confirmCheckout(user, {
        orderId: order.id,
        providerPaymentId: failed.paymentId,
        signature: failed.signature,
      }),
    ).toEqual({ status: "FAILED" });
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
    expect(await prisma.emailOutbox.count({ where: { template: "payment-failed" } })).toBe(1);
    const ok = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    const w = webhook("payment.captured", ok.paymentId);
    await handleWebhook("sandbox", w.body, w.headers);
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe("PAID");
  });

  it("pending (authorized) payments stay PENDING until the capture webhook arrives", async () => {
    const { user, order, test } = await setup();
    const auth = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "authorized");
    expect(
      await confirmCheckout(user, { orderId: order.id, providerPaymentId: auth.paymentId, signature: auth.signature }),
    ).toEqual({ status: "PENDING" });
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
    const cap = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    const w = webhook("payment.captured", cap.paymentId);
    await handleWebhook("sandbox", w.body, w.headers);
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: true });
  });

  it("cancelled checkout can still be paid if the provider later confirms capture", async () => {
    const { user, order } = await setup();
    expect(await cancelOrder(user, order.id)).toEqual({ cancelled: true });
    const cap = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    const w = webhook("payment.captured", cap.paymentId);
    await handleWebhook("sandbox", w.body, w.headers);
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe("PAID");
  });

  it("amount mismatch never grants access", async () => {
    const { user, order, test } = await setup();
    const cheap = sandbox().simulatePayment(order.providerOrderId!, 100, "captured");
    await confirmCheckout(user, { orderId: order.id, providerPaymentId: cheap.paymentId, signature: cheap.signature });
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe("CREATED");
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
    expect(await prisma.auditLog.count({ where: { action: "payment.amount_mismatch" } })).toBe(1);
  });

  it("rejects webhooks with invalid signatures", async () => {
    const { order } = await setup();
    const cap = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    const body = JSON.stringify({ id: "evt_x", event: "payment.captured", paymentId: cap.paymentId });
    await expect(
      handleWebhook("sandbox", body, new Headers({ "x-sandbox-signature": "0".repeat(64) })),
    ).rejects.toMatchObject({ code: "UNAUTHENTICATED" });
    await expect(handleWebhook("razorpay", body, new Headers())).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect((await prisma.order.findUniqueOrThrow({ where: { id: order.id } })).status).toBe("CREATED");
  });

  it("refund revokes access and is admin-only (orders.refund)", async () => {
    const { user, order, test } = await setup();
    const cap = sandbox().simulatePayment(order.providerOrderId!, order.amountPaise, "captured");
    await confirmCheckout(user, { orderId: order.id, providerPaymentId: cap.paymentId, signature: cap.signature });
    const admin = await createUser({ role: "ADMIN" });
    await expect(refundOrder(admin, order.id, { reason: "x" })).rejects.toMatchObject({ code: "VALIDATION" });
    await refundOrder(admin, order.id, { reason: "Student request within window" });
    const o = await prisma.order.findUniqueOrThrow({ where: { id: order.id }, include: { refunds: true } });
    expect(o.status).toBe("REFUNDED");
    expect(o.refunds[0].status).toBe("PROCESSED");
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
    await expect(refundOrder(admin, order.id, { reason: "again please" })).rejects.toMatchObject({ code: "CONFLICT" });
    // A replayed capture after refund must not re-grant access
    const w = webhook("payment.captured", cap.paymentId);
    await handleWebhook("sandbox", w.body, w.headers);
    expect(await checkTestAccess(user, test.id)).toEqual({ ok: false, reason: "ENROLL" });
  });

  it("free series enroll immediately without an order", async () => {
    const fx = await createPublishedTest({ access: "ENROLLED", pricePaise: 0 });
    const user = await createUser();
    expect(await beginEnrollment(user, fx.series.id)).toEqual({ kind: "enrolled" });
    expect(await prisma.order.count()).toBe(0);
    expect(await checkTestAccess(user, fx.test.id)).toEqual({ ok: true });
    expect(await beginEnrollment(user, fx.series.id)).toEqual({ kind: "already-enrolled" });
  });

  it("unverified users cannot start checkout", async () => {
    const fx = await createPublishedTest({});
    const user = await createUser({ verified: false });
    await expect(beginEnrollment(user, fx.series.id)).rejects.toMatchObject({ code: "FORBIDDEN" });
  });

  it("with payments switched off (PAYMENT_PROVIDER=none), paid series are refused without an order; free ones still enroll", async () => {
    setPaymentProvider(new DisabledProvider());
    try {
      const paid = await createPublishedTest({ access: "ENROLLED", pricePaise: 49900 });
      const user = await createUser();
      await expect(beginEnrollment(user, paid.series.id)).rejects.toMatchObject({
        code: "PAYMENT",
        message: expect.stringContaining("opens soon"),
      });
      expect(await prisma.order.count()).toBe(0);
      expect(await checkTestAccess(user, paid.test.id)).toEqual({ ok: false, reason: "ENROLL" });

      const free = await createPublishedTest({ access: "ENROLLED", pricePaise: 0 });
      expect(await beginEnrollment(user, free.series.id)).toEqual({ kind: "enrolled" });
    } finally {
      setPaymentProvider(null);
    }
  });
});
