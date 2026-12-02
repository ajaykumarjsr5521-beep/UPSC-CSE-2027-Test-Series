import { NextResponse } from "next/server";
import { requireUser } from "@/server/auth/current";
import { getAttemptState } from "@/server/services/attempts";
import { errorResponse, noStore } from "@/server/http";

/** GET /api/attempts/:id — exam state for the owner (no answer keys). */
export async function GET(_req: Request, { params }: { params: Promise<{ attemptId: string }> }) {
  try {
    const user = await requireUser();
    const { attemptId } = await params;
    return NextResponse.json(await getAttemptState(user, attemptId), noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
