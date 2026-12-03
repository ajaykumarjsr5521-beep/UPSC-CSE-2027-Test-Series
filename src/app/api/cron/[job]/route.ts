import { NextResponse } from "next/server";
import { JOBS, type JobName } from "@/server/jobs";
import { assertCron, errorResponse } from "@/server/http";
import { AppError, notFound } from "@/server/errors";
import { logEvent } from "@/server/log";

/** POST /api/cron/:job with `Authorization: Bearer $CRON_SECRET`. Jobs: reminders, outbox, reconcile-payments, finalize-attempts, cleanup. */
export async function POST(req: Request, { params }: { params: Promise<{ job: string }> }) {
  const { job } = await params;
  try {
    assertCron(req);
    if (!(job in JOBS)) throw notFound("Unknown job.");
    const startedAt = Date.now();
    const result = await JOBS[job as JobName]();
    logEvent("info", "cron.completed", { job, durationMs: Date.now() - startedAt, result });
    return NextResponse.json({ ok: true, job, result });
  } catch (e) {
    if (e instanceof AppError) logEvent("warn", "cron.rejected", { job, code: e.code });
    else logEvent("error", "cron.failed", { job });
    return errorResponse(e, `cron.${job}`);
  }
}
