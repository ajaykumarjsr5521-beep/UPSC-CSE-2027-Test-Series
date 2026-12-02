import { hmacSha256Hex, randomToken, safeEqualHex } from "../auth/crypto";
import type { PaymentProvider, ProviderPayment, ProviderPaymentStatus, WebhookEventParsed } from "./provider";

/**
 * Local-development payment simulator that mirrors Razorpay's verification model:
 *  - checkout returns (order_id, payment_id, signature = HMAC(order_id|payment_id))
 *  - webhooks are HMAC-signed over the raw body
 * Payment ids are self-describing signed tokens so verification is stateless.
 * Refused in production by env validation.
 */
export class SandboxProvider implements PaymentProvider {
  readonly name = "sandbox" as const;
  constructor(private readonly secret: string) {
    if (!secret) throw new Error("SANDBOX_PAYMENT_SECRET is required for the sandbox payment provider");
  }

  async createOrder() {
    return { providerOrderId: `sbx_order_${randomToken(10)}` };
  }

  checkoutConfig(args: { providerOrderId: string; amountPaise: number; currency: string }) {
    return { provider: "sandbox", orderId: args.providerOrderId, amount: args.amountPaise, currency: args.currency };
  }

  /** Simulate the gateway: mint a signed payment for an order with the chosen outcome. */
  simulatePayment(providerOrderId: string, amountPaise: number, status: ProviderPaymentStatus) {
    const body = Buffer.from(
      JSON.stringify({ o: providerOrderId, a: amountPaise, s: status, n: randomToken(6) }),
    ).toString("base64url");
    const paymentId = `sbx_pay_${body}.${hmacSha256Hex(this.secret, body).slice(0, 32)}`;
    const signature = hmacSha256Hex(this.secret, `${providerOrderId}|${paymentId}`);
    return { paymentId, signature };
  }

  verifyCheckoutSignature(args: { providerOrderId: string; providerPaymentId: string; signature: string }) {
    const expected = hmacSha256Hex(this.secret, `${args.providerOrderId}|${args.providerPaymentId}`);
    return safeEqualHex(expected, args.signature);
  }

  private decode(paymentId: string): ProviderPayment {
    const m = /^sbx_pay_([A-Za-z0-9_-]+)\.([a-f0-9]{32})$/.exec(paymentId);
    if (!m || !safeEqualHex(hmacSha256Hex(this.secret, m[1]).slice(0, 32), m[2]))
      throw new Error("Unknown sandbox payment");
    const d = JSON.parse(Buffer.from(m[1], "base64url").toString()) as {
      o: string;
      a: number;
      s: ProviderPaymentStatus;
    };
    return {
      id: paymentId,
      orderId: d.o,
      status: d.s,
      amountPaise: d.a,
      currency: "INR",
      method: "sandbox",
      errorCode: d.s === "failed" ? "SANDBOX_DECLINED" : null,
      errorDescription: d.s === "failed" ? "Simulated decline" : null,
    };
  }

  async fetchPayment(providerPaymentId: string) {
    return this.decode(providerPaymentId);
  }

  async fetchOrderPayments() {
    return [];
  }

  signWebhook(rawBody: string) {
    return hmacSha256Hex(this.secret, rawBody);
  }

  parseWebhook(rawBody: string, headers: Headers): WebhookEventParsed | null {
    const sig = headers.get("x-sandbox-signature") ?? "";
    if (!safeEqualHex(this.signWebhook(rawBody), sig)) return null;
    const body = JSON.parse(rawBody) as {
      id: string;
      event: string;
      paymentId?: string;
      refundId?: string;
      amount?: number;
    };
    if (body.event.startsWith("payment.") && body.paymentId) {
      const payment = this.decode(body.paymentId);
      return { kind: body.event as "payment.captured", eventId: body.id, payment };
    }
    if (body.event.startsWith("refund.") && body.refundId && body.paymentId) {
      return {
        kind: body.event as "refund.processed",
        eventId: body.id,
        refundId: body.refundId,
        paymentId: body.paymentId,
        amountPaise: body.amount ?? 0,
      };
    }
    return { kind: "ignored", eventId: body.id, type: body.event };
  }

  async refund() {
    return { providerRefundId: `sbx_rfnd_${randomToken(10)}`, status: "processed" as const };
  }
}
