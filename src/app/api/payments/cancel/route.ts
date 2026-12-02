import { NextResponse } from "next/server";
import { z } from "@/lib/zod";
import { requireUser } from "@/server/auth/current";
import { cancelOrder } from "@/server/services/payments";
import { assertSameOrigin, errorResponse, noStore, readJson } from "@/server/http";
import { parseOrThrow } from "@/server/errors";

/** POST /api/payments/cancel { orderId } — student closed checkout; only unpaid CREATED orders are cancelled. */
export async function POST(req: Request) {
  try {
    assertSameOrigin(req);
    const user = await requireUser();
    const { orderId } = parseOrThrow(z.object({ orderId: z.string().min(1).max(40) }), await readJson(req));
    return NextResponse.json(await cancelOrder(user, orderId), noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
