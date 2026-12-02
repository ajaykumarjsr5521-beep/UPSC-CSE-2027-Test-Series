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
