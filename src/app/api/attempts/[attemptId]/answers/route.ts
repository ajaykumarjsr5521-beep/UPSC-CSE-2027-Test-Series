import { NextResponse } from "next/server";
import { requireUser } from "@/server/auth/current";
import { saveAnswers } from "@/server/services/attempts";
import { assertSameOrigin, errorResponse, noStore, readJson } from "@/server/http";

/** POST /api/attempts/:id/answers — autosave { answers: [{questionId, selectedChoiceId, markedForReview, timeSpentSec}] } */
export async function POST(req: Request, { params }: { params: Promise<{ attemptId: string }> }) {
  try {
    assertSameOrigin(req);
    const user = await requireUser();
    const { attemptId } = await params;
    return NextResponse.json(await saveAnswers(user, attemptId, await readJson(req)), noStore);
  } catch (e) {
    return errorResponse(e);
  }
}
