import { hmacSha256Hex, safeEqualHex } from "../auth/crypto";
import type { PaymentProvider, ProviderPayment, ProviderPaymentStatus, WebhookEventParsed } from "./provider";

/**
 * Razorpay integration (Orders API + Checkout + Webhooks), implemented with fetch.
 * Docs: https://razorpay.com/docs/payments/server-integration/
 * Requires RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET / RAZORPAY_WEBHOOK_SECRET.
 */
type RzpPayment = {
  id: string;
  order_id: string;
  status: string;
  amount: number;
  currency: string;
  method?: string;
  error_code?: string | null;
  error_description?: string | null;
};

const STATUS: Record<string, ProviderPaymentStatus> = {
  created: "created",
  authorized: "authorized",
  captured: "captured",
  failed: "failed",
  refunded: "refunded",
};

function mapPayment(p: RzpPayment): ProviderPayment {
  return {
    id: p.id,
    orderId: p.order_id,
    status: STATUS[p.status] ?? "created",
    amountPaise: p.amount,
    currency: p.currency,
    method: p.method ?? null,
    errorCode: p.error_code ?? null,
    errorDescription: p.error_description ?? null,
  };
}

export class RazorpayProvider implements PaymentProvider {
  readonly name = "razorpay" as const;
  private readonly base = "https://api.razorpay.com/v1";

  constructor(
    private readonly keyId: string,
    private readonly keySecret: string,
    private readonly webhookSecret: string,
  ) {
    if (!keyId || !keySecret || !webhookSecret)
      throw new Error("RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET and RAZORPAY_WEBHOOK_SECRET are required");
  }

  private async api<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> {
    const res = await fetch(`${this.base}${path}`, {
      method,
      headers: {
        Authorization: `Basic ${Buffer.from(`${this.keyId}:${this.keySecret}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      // Do not include response bodies in errors: they can echo customer data.
      throw new Error(`Razorpay API ${method} ${path.split("/")[1]} failed with HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  }

  async createOrder(args: { amountPaise: number; currency: string; receipt: string; notes?: Record<string, string> }) {
    const o = await this.api<{ id: string }>("POST", "/orders", {
      amount: args.amountPaise,
      currency: args.currency,
      receipt: args.receipt,
      notes: args.notes,
      payment_capture: 1,
    });
    return { providerOrderId: o.id };
  }

  checkoutConfig(args: { providerOrderId: string; amountPaise: number; currency: string }) {
    return {
      provider: "razorpay",
      key: this.keyId,
      orderId: args.providerOrderId,
      amount: args.amountPaise,
      currency: args.currency,
    };
  }

  verifyCheckoutSignature(args: { providerOrderId: string; providerPaymentId: string; signature: string }) {
    const expected = hmacSha256Hex(this.keySecret, `${args.providerOrderId}|${args.providerPaymentId}`);
    return safeEqualHex(expected, args.signature);
  }

  async fetchPayment(providerPaymentId: string) {
    if (!/^pay_[A-Za-z0-9]+$/.test(providerPaymentId)) throw new Error("Invalid payment id");
    return mapPayment(await this.api<RzpPayment>("GET", `/payments/${providerPaymentId}`));
  }

  async fetchOrderPayments(providerOrderId: string) {
    if (!/^order_[A-Za-z0-9]+$/.test(providerOrderId)) throw new Error("Invalid order id");
    const r = await this.api<{ items: RzpPayment[] }>("GET", `/orders/${providerOrderId}/payments`);
    return r.items.map(mapPayment);
  }

  parseWebhook(rawBody: string, headers: Headers): WebhookEventParsed | null {
    const sig = headers.get("x-razorpay-signature") ?? "";
    if (!safeEqualHex(hmacSha256Hex(this.webhookSecret, rawBody), sig)) return null;
    const body = JSON.parse(rawBody) as {
      event: string;
      created_at: number;
      payload: {
        payment?: { entity: RzpPayment };
        refund?: { entity: { id: string; payment_id: string; amount: number } };
      };
    };
    // Razorpay sends a unique id per event in this header; fall back to a stable derived key.
    const eventId =
      headers.get("x-razorpay-event-id") ??
      `${body.event}:${body.payload.payment?.entity.id ?? body.payload.refund?.entity.id}:${body.created_at}`;
    switch (body.event) {
      case "payment.captured":
      case "payment.authorized":
      case "payment.failed":
        return { kind: body.event, eventId, payment: mapPayment(body.payload.payment!.entity) };
      case "refund.processed":
      case "refund.failed": {
        const r = body.payload.refund!.entity;
        return { kind: body.event, eventId, refundId: r.id, paymentId: r.payment_id, amountPaise: r.amount };
      }
      default:
        return { kind: "ignored", eventId, type: body.event };
    }
  }

  async refund(args: { providerPaymentId: string; amountPaise: number; notes?: Record<string, string> }) {
    const r = await this.api<{ id: string; status: string }>("POST", `/payments/${args.providerPaymentId}/refund`, {
      amount: args.amountPaise,
      notes: args.notes,
    });
    return { providerRefundId: r.id, status: r.status === "processed" ? ("processed" as const) : ("pending" as const) };
  }
}
