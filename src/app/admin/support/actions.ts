"use server";

import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { entityExists } from "@/server/queries/admin-lookups";
import { staffReply } from "@/server/services/admin";
import { adminAction, assertId } from "../_lib/util";

export async function staffReplyAction(
  requestId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "support.manage",
    async (actor) => {
      const id = assertId(requestId, "request");
      if (!(await entityExists("supportRequest", id))) throw new AppError("NOT_FOUND", "Support request not found.");
      const input = formToObject(fd, ["internal"]);
      await staffReply(actor, id, input);
      return input.internal ? "Internal note added." : "Reply sent. The student has been notified.";
    },
    ["/admin/support", `/admin/support/${requestId}`],
  );
}
