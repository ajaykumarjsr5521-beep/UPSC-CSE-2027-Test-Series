import type { StudySchedule } from "@/generated/prisma/client";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import type { ActionResult } from "@/lib/action";
import { utcDateToKey } from "@/lib/time";

type Action = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;

export function ScheduleForm({
  action,
  schedule,
  series,
}: {
  action: Action;
  schedule?: StudySchedule | null;
  series: { id: string; title: string }[];
}) {
  return (
    <ActionForm action={action} className="card space-y-4">
      <Field name="title" label="Title" required defaultValue={schedule?.title} />
      <Field name="description" label="Description" as="textarea" rows={3} defaultValue={schedule?.description} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="startDate"
          label="Start date"
          type="date"
          required
          defaultValue={schedule ? utcDateToKey(schedule.startDate) : ""}
        />
        <Field
          name="endDate"
          label="End date"
          type="date"
          required
          defaultValue={schedule ? utcDateToKey(schedule.endDate) : ""}
        />
      </div>
      <Field
        name="seriesId"
        label="Linked test series"
        as="select"
        defaultValue={schedule?.seriesId ?? ""}
        options={[{ value: "", label: "None" }, ...series.map((s) => ({ value: s.id, label: s.title }))]}
        hint="Students who enroll in the linked series are subscribed automatically."
      />
      <SubmitButton>{schedule ? "Save schedule" : "Create schedule"}</SubmitButton>
    </ActionForm>
  );
}
