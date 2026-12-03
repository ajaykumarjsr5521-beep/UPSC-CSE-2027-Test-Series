"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { entityExists } from "@/server/queries/admin-lookups";
import { deleteScheduleItem, saveSchedule, saveScheduleItem, setScheduleStatus } from "@/server/services/study-plan";
import { adminAction, assertId, istLocalToIso, oneOf } from "../_lib/util";

const paths = (id: string) => ["/admin/schedules", `/admin/schedules/${id}`];

export async function createScheduleAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let createdId: string | null = null;
  const res = await adminAction("schedule.manage", async (actor) => {
    const s = await saveSchedule(actor, null, formToObject(fd));
    createdId = s.id;
  });
  if (res.ok && createdId) {
    revalidatePath("/admin/schedules");
    redirect(`/admin/schedules/${createdId}?created=1`);
  }
  return res;
}

export async function updateScheduleAction(
  scheduleId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "schedule.manage",
    async (actor) => {
      await saveSchedule(actor, assertId(scheduleId), formToObject(fd));
      revalidatePath("/", "layout");
      return "Schedule saved.";
    },
    paths(scheduleId),
  );
}

export async function setScheduleStatusAction(
  scheduleId: string,
  status: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "schedule.manage",
    async (actor) => {
      const s = oneOf(status, ["DRAFT", "PUBLISHED", "ARCHIVED"] as const);
      if (!s) throw new AppError("BAD_REQUEST", "Invalid status.");
      await setScheduleStatus(actor, assertId(scheduleId), s);
      revalidatePath("/", "layout");
      return s === "PUBLISHED"
        ? "Schedule published."
        : s === "ARCHIVED"
          ? "Schedule archived."
          : "Schedule moved to draft.";
    },
    paths(scheduleId),
  );
}

export async function saveScheduleItemAction(
  scheduleId: string,
  itemId: string | null,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  let saved = false;
  const res = await adminAction(
    "schedule.manage",
    async (actor) => {
      const sid = assertId(scheduleId);
      const iid = itemId ? assertId(itemId, "item") : null;
      const o = formToObject(fd);
      const testAt = istLocalToIso(o.testAt, "testAt");
      if (typeof o.topicId === "string" && o.topicId) {
        if (!(await entityExists("topic", assertId(o.topicId, "topic"))))
          throw new AppError("VALIDATION", "Please correct the highlighted fields.", { topicId: "Unknown topic." });
      }
      if (typeof o.recommendedTestId === "string" && o.recommendedTestId) {
        if (!(await entityExists("test", assertId(o.recommendedTestId, "test"))))
          throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
            recommendedTestId: "Unknown test.",
          });
      }
      await saveScheduleItem(actor, sid, iid, { ...o, testAt });
      revalidatePath("/", "layout");
      saved = true;
      return iid ? "Item updated." : "Item added.";
    },
    paths(scheduleId),
  );
  // After editing, return to "add" mode.
  if (saved && itemId) redirect(`/admin/schedules/${scheduleId}#items`);
  return res;
}

export async function deleteScheduleItemAction(
  scheduleId: string,
  itemId: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "schedule.manage",
    async (actor) => {
      await deleteScheduleItem(actor, assertId(scheduleId), assertId(itemId, "item"));
      revalidatePath("/", "layout");
      return "Item deleted.";
    },
    paths(scheduleId),
  );
}
