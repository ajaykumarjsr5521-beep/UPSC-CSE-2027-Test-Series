"use server";

import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { updateSetting } from "@/server/services/settings";
import { savePattern } from "@/server/services/content";
import { adminAction, assertId } from "../_lib/util";

const PATHS = ["/admin/settings"];

export async function saveRemindersAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "settings.manage",
    async (actor) => {
      const o = formToObject(fd, ["enabled", "email"]);
      const hours = Number(o.defaultLeadHours);
      await updateSetting(actor.id, "reminders", {
        enabled: o.enabled,
        email: o.email,
        defaultLeadHours: Number.isFinite(hours) ? hours : o.defaultLeadHours,
      });
      return "Reminder settings saved.";
    },
    PATHS,
  );
}

export async function saveExamRulesAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "settings.manage",
    async (actor) => {
      const o = formToObject(fd);
      await updateSetting(actor.id, "examRules", {
        integrityNotice: typeof o.integrityNotice === "string" ? o.integrityNotice : "",
        defaultTabSwitchPolicy: o.defaultTabSwitchPolicy,
      });
      revalidatePath("/", "layout");
      return "Exam rules saved.";
    },
    PATHS,
  );
}

export async function saveCutoffsAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "settings.manage",
    async (actor) => {
      const o = formToObject(fd);
      const raw = typeof o.gs1Marks === "string" ? o.gs1Marks.trim() : "";
      const marks = raw === "" ? null : Number(raw);
      await updateSetting(actor.id, "cutoffs", {
        gs1Marks: marks !== null && Number.isFinite(marks) ? marks : raw === "" ? null : raw,
        gs1Label: o.gs1Label,
      });
      revalidatePath("/results", "layout");
      return marks === null ? "Cut-off cleared. Results no longer show a GS reference line." : "Cut-off saved.";
    },
    PATHS,
  );
}

export async function savePatternAction(
  patternId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "settings.manage",
    async (actor) => {
      await savePattern(actor, assertId(patternId, "pattern"), formToObject(fd));
      return "Pattern saved. Existing tests are not changed.";
    },
    PATHS,
  );
}
