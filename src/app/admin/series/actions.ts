"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { saveSeries, setSeriesStatus } from "@/server/services/content";
import { adminAction, assertId, istLocalToIso, oneOf } from "../_lib/util";

function seriesInput(fd: FormData) {
  const o = formToObject(fd);
  return {
    ...o,
    availableFrom: istLocalToIso(o.availableFrom, "availableFrom"),
    availableUntil: istLocalToIso(o.availableUntil, "availableUntil"),
  };
}

export async function createSeriesAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let createdId: string | null = null;
  const res = await adminAction("content.edit", async (actor) => {
    const s = await saveSeries(actor, null, seriesInput(fd));
    createdId = s.id;
  });
  if (res.ok && createdId) {
    revalidatePath("/admin/series");
    redirect(`/admin/series/${createdId}?created=1`);
  }
  return res;
}

export async function updateSeriesAction(
  seriesId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.edit",
    async (actor) => {
      await saveSeries(actor, assertId(seriesId), seriesInput(fd));
      revalidatePath("/", "layout");
      return "Series saved.";
    },
    ["/admin/series", `/admin/series/${seriesId}`],
  );
}

export async function setSeriesStatusAction(
  seriesId: string,
  status: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.publish",
    async (actor) => {
      const s = oneOf(status, ["DRAFT", "PUBLISHED", "ARCHIVED"] as const);
      if (!s) throw new AppError("BAD_REQUEST", "Invalid status.");
      await setSeriesStatus(actor, assertId(seriesId), s);
      revalidatePath("/", "layout");
      return s === "PUBLISHED"
        ? "Series published."
        : s === "ARCHIVED"
          ? "Series archived."
          : "Series moved to draft (unpublished).";
    },
    ["/admin/series", `/admin/series/${seriesId}`],
  );
}
