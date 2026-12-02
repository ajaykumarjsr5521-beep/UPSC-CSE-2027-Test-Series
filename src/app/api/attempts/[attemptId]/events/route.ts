import { NextResponse } from "next/server";
import { requireUser } from "@/server/auth/current";
import { recordAttemptEvent, saveAnswers } from "@/server/services/attempts";
import { assertSameOrigin, errorResponse, noStore, readJson } from "@/server/http";

/**
 * POST /api/attempts/:id/events — integrity event { type, meta?, answers? }.
 * Pending answers are saved first so a tab-switch termination keeps the student's latest work.
 */
export async function POST(req: Request, { params }: { params: Promise<{ attemptId: string }> }) {
  try {
    assertSameOrigin(req);
    const user = await requireUser();
    const { attemptId } = await params;
    const body = (await readJson(req)) as { type?: unknown; meta?: unknown; answers?: unknown };
    if (Array.isArray(body.answers) && body.answers.length)
      await saveAnswers(user, attemptId, { answers: body.answers });
    return NextResponse.json(await recordAttemptEvent(user, attemptId, { type: body.type, meta: body.meta }), noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
