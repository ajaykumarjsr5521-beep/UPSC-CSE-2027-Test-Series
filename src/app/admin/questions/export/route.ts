import { NextResponse, type NextRequest } from "next/server";
import { requirePermission } from "@/server/auth/current";
import { AppError, logUnexpected } from "@/server/errors";
import { exportQuestionsCsv } from "@/server/services/content";
import { localDateKey } from "@/lib/time";

export const dynamic = "force-dynamic";

const STATUSES = ["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"] as const;

export async function GET(req: NextRequest) {
  try {
    await requirePermission("content.edit");
    const subjectRaw = req.nextUrl.searchParams.get("subjectId") ?? "";
    const statusRaw = req.nextUrl.searchParams.get("status") ?? "";
    const subjectId = /^[A-Za-z0-9_-]{1,64}$/.test(subjectRaw) ? subjectRaw : undefined;
    const status = (STATUSES as readonly string[]).includes(statusRaw)
      ? (statusRaw as (typeof STATUSES)[number])
      : undefined;
    const csv = await exportQuestionsCsv({ subjectId, status });
    const name = `questions-${localDateKey(new Date(), "Asia/Kolkata")}${status ? `-${status.toLowerCase()}` : ""}.csv`;
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${name}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    if (err instanceof AppError)
      return NextResponse.json(
        { error: err.message },
        { status: err.status === 401 ? 401 : 403, headers: { "Cache-Control": "no-store" } },
      );
    logUnexpected("admin.export-questions", err);
    return NextResponse.json({ error: "Export failed." }, { status: 500 });
  }
}
