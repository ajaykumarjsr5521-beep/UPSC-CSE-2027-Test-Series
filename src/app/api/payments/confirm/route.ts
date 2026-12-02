import { NextResponse } from "next/server";
import { requireUser } from "@/server/auth/current";
import { confirmCheckout } from "@/server/services/payments";
import { assertSameOrigin, errorResponse, noStore, readJson } from "@/server/http";

/**
 * POST /api/payments/confirm — checkout callback { orderId, providerPaymentId, signature }.
 * The server verifies the signature AND fetches the payment from the provider before granting access.
 */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req);
    const user = await requireUser();
    return NextResponse.json(await confirmCheckout(user, await readJson(req)), noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
