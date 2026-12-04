import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Liveness probe that does NOT touch the database (WI-029). Use it for the host's health check and keep-awake
 * pings, so a scale-to-zero database (Neon free) can sleep between real requests. `/api/health` still checks the DB.
 */
export function GET() {
  return NextResponse.json({ status: "ok", time: new Date().toISOString() });
}
