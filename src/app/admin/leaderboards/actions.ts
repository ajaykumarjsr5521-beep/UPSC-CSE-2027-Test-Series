"use server";

import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { entityExists } from "@/server/queries/admin-lookups";
import { deleteLeaderboardOverride, saveLeaderboardSetting } from "@/server/services/admin";
import { adminAction, assertId } from "../_lib/util";

const PATHS = ["/admin/leaderboards"];

export async function saveDefaultLeaderboardAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "leaderboard.manage",
    async (actor) => {
      await saveLeaderboardSetting(actor, { kind: "default" }, formToObject(fd, ["enabled"]));
      revalidatePath("/", "layout");
      return "Default leaderboard settings saved.";
    },
    PATHS,
  );
}

export async function saveLeaderboardOverrideAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "leaderboard.manage",
    async (actor) => {
      const scope = String(fd.get("scope") ?? "");
      const m = /^(series|test):([A-Za-z0-9_-]{1,64})$/.exec(scope);
      if (!m)
        throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
          scope: "Choose a series or a test.",
        });
      const kind = m[1] as "series" | "test";
      const id = assertId(m[2]);
      if (!(await entityExists(kind === "series" ? "testSeries" : "test", id)))
        throw new AppError("VALIDATION", "Please correct the highlighted fields.", { scope: `Unknown ${kind}.` });
      await saveLeaderboardSetting(actor, { kind, id }, formToObject(fd, ["enabled"]));
      revalidatePath("/", "layout");
      return "Override saved.";
    },
    PATHS,
  );
}

export async function deleteLeaderboardOverrideAction(
  id: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "leaderboard.manage",
    async (actor) => {
      await deleteLeaderboardOverride(actor, assertId(id));
      revalidatePath("/", "layout");
      return "Override removed; the default applies again.";
    },
    PATHS,
  );
}
