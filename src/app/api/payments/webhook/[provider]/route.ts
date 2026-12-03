import { NextResponse } from "next/server";
import { handleWebhook } from "@/server/services/payments";
import { errorResponse } from "@/server/http";

/**
 * POST /api/payments/webhook/:provider — provider webhooks (HMAC-verified over the raw body,
 * de-duplicated by event id). Returns 2xx only after successful processing so providers retry failures.
 */
export async function POST(req: Request, { params }: { params: Promise<{ provider: string }> }) {
  try {
    const { provider } = await params;
    const raw = await req.text();
    if (raw.length > 1_000_000) return NextResponse.json({ error: "Too large" }, { status: 413 });
    const r = await handleWebhook(provider, raw, req.headers);
    return NextResponse.json({ ok: true, duplicate: r.duplicate });
  } catch (e) {
    return errorResponse(e, "api.payments.webhook");
  }
}
