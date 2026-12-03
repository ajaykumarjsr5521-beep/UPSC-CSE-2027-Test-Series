import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listSeriesOptions } from "@/server/queries/admin-content";
import { PageHeader } from "@/components/ui";
import { ScheduleForm } from "../_form";
import { createScheduleAction } from "../actions";

export const metadata: Metadata = { title: "New schedule — Admin" };

export default async function NewSchedulePage() {
  await requirePagePermission("schedule.manage");
  const series = await listSeriesOptions();
  return (
    <div className="max-w-3xl">
      <PageHeader
        title="New study schedule"
        subtitle="Create the schedule, then add topics with study dates and scheduled tests."
        actions={
          <Link href="/admin/schedules" className="btn-secondary btn-sm">
            Cancel
          </Link>
        }
      />
      <ScheduleForm action={createScheduleAction} series={series} />
    </div>
  );
}
