import { NextResponse } from "next/server";
import { JOBS, type JobName } from "@/server/jobs";
import { assertCron, errorResponse } from "@/server/http";
import { notFound } from "@/server/errors";

/** POST /api/cron/:job with `Authorization: Bearer $CRON_SECRET`. Jobs: reminders, outbox, reconcile-payments, finalize-attempts, cleanup. */
export async function POST(req: Request, { params }: { params: Promise<{ job: string }> }) {
  try {
    assertCron(req);
    const { job } = await params;
    if (!(job in JOBS)) throw notFound("Unknown job.");
    const result = await JOBS[job as JobName]();
    return NextResponse.json({ ok: true, job, result });
  } catch (e) {
    return errorResponse(e);
  }
}
