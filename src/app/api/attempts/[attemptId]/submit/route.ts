import { NextResponse } from "next/server";
import { requireUser } from "@/server/auth/current";
import { saveAnswers, submitAttempt } from "@/server/services/attempts";
import { assertSameOrigin, errorResponse, noStore, readJson } from "@/server/http";

/** POST /api/attempts/:id/submit — optional final { answers } then idempotent submit. */
export async function POST(req: Request, { params }: { params: Promise<{ attemptId: string }> }) {
  try {
    assertSameOrigin(req);
    const user = await requireUser();
    const { attemptId } = await params;
    const body = (await readJson(req)) as { answers?: unknown };
    if (Array.isArray(body.answers) && body.answers.length)
      await saveAnswers(user, attemptId, { answers: body.answers });
    return NextResponse.json(await submitAttempt(user, attemptId), noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
