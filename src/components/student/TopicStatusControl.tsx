"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { ActionResult } from "@/lib/action";

type Status = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
type FormAction = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;

const OPTIONS: { value: Status; label: string }[] = [
  { value: "NOT_STARTED", label: "Not started" },
  { value: "IN_PROGRESS", label: "In progress" },
  { value: "COMPLETED", label: "Completed" },
];

function Buttons({ current }: { current: Status }) {
  const { pending } = useFormStatus();
  return (
    <>
      {OPTIONS.map((o) => {
        const active = o.value === current;
        return (
          <button
            key={o.value}
            type="submit"
            name="status"
            value={o.value}
            disabled={pending || active}
            aria-pressed={active}
            className={`btn-sm rounded-md border px-2.5 py-1 text-xs font-medium transition disabled:cursor-default ${
              active
                ? o.value === "COMPLETED"
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : o.value === "IN_PROGRESS"
                    ? "border-amber-500 bg-amber-500 text-white"
                    : "border-slate-500 bg-slate-500 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </>
  );
}

/** Three-way status toggle for a study-plan topic. */
export function TopicStatusControl({
  action,
  itemId,
  scheduleId,
  status,
  topic,
}: {
  action: FormAction;
  itemId: string;
  scheduleId: string;
  status: Status;
  topic: string;
}) {
  const [state, formAction] = useActionState(action, null);
  return (
    <form action={formAction}>
      <input type="hidden" name="itemId" value={itemId} />
      <input type="hidden" name="scheduleId" value={scheduleId} />
      <div role="group" aria-label={`Status for ${topic}`} className="flex flex-wrap gap-1">
        <Buttons current={status} />
      </div>
      <p aria-live="polite" className={`mt-1 text-xs ${state && !state.ok ? "text-red-700" : "sr-only"}`}>
        {state ? (state.ok ? (state.message ?? "Saved.") : state.error) : ""}
      </p>
    </form>
  );
}
