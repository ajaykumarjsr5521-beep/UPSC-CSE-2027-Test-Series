import { NextResponse } from "next/server";
import { z } from "@/lib/zod";
import { requireUser } from "@/server/auth/current";
import { getPaymentProvider } from "@/server/payments";
import { SandboxProvider } from "@/server/payments/sandbox";
import { getOrderForUser, handleWebhook } from "@/server/services/payments";
import { assertSameOrigin, errorResponse, noStore, readJson } from "@/server/http";
import { AppError, notFound, parseOrThrow } from "@/server/errors";
import { randomToken } from "@/server/auth/crypto";

/**
 * DEVELOPMENT ONLY — acts as the simulated payment gateway. Mints a signed payment for the
 * order (like a real gateway would) and returns callback params to the browser. Optionally also
 * delivers a signed webhook, so both verification paths are exercised locally.
 * Disabled unless PAYMENT_PROVIDER=sandbox (which env validation refuses in production).
 */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req);
    const provider = getPaymentProvider();
    if (!(provider instanceof SandboxProvider) || process.env.NODE_ENV === "production")
      throw new AppError("NOT_FOUND", "Not found.");
    const user = await requireUser();
    const { orderId, outcome, webhook } = parseOrThrow(
      z.object({
        orderId: z.string().min(1),
        outcome: z.enum(["captured", "failed", "authorized"]),
        webhook: z.boolean().default(false),
      }),
      await readJson(req),
    );
    const order = await getOrderForUser(user, orderId, false);
    if (!order.providerOrderId) throw notFound("Order not found.");
    const { paymentId, signature } = provider.simulatePayment(order.providerOrderId, order.amountPaise, outcome);
    if (webhook) {
      const body = JSON.stringify({ id: `evt_${randomToken(8)}`, event: `payment.${outcome}`, paymentId });
      await handleWebhook("sandbox", body, new Headers({ "x-sandbox-signature": provider.signWebhook(body) }));
    }
    return NextResponse.json({ orderId: order.id, providerPaymentId: paymentId, signature }, noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
