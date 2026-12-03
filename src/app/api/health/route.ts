import { NextResponse } from "next/server";
import { prisma } from "@/server/db";
import { logEvent } from "@/server/log";

export const dynamic = "force-dynamic";

/** Liveness/readiness probe: checks database connectivity. */
export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ status: "ok", db: "ok", time: new Date().toISOString() });
  } catch (e) {
    logEvent("error", "health.db_unreachable", { error: e });
    return NextResponse.json({ status: "degraded", db: "unreachable" }, { status: 503 });
  }
}
