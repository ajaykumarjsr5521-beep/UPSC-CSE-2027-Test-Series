"use server";

import { redirect } from "next/navigation";
import { formToObject, runAction, type ActionResult } from "@/lib/action";
import { requireUser } from "@/server/auth/current";
import { startAttempt } from "@/server/services/attempts";
import { beginEnrollment } from "@/server/services/payments";
import { revalidatePath } from "next/cache";

export async function startAttemptAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let attemptId: string | null = null;
  const res = await runAction(async () => {
    const user = await requireUser();
    const data = formToObject(fd, ["consent"]);
    const r = await startAttempt(user, String(fd.get("testId") ?? ""), {
      mode: data.mode,
      consent: data.consent === true ? true : undefined,
    });
    attemptId = r.attemptId;
  });
  if (attemptId) redirect(`/attempts/${attemptId}`);
  return res;
}

export async function enrollAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let target: string | null = null;
  const res = await runAction(async () => {
    const user = await requireUser();
    const r = await beginEnrollment(user, String(fd.get("seriesId") ?? ""));
    if (r.kind === "checkout") target = `/checkout/${r.orderId}`;
    else {
      revalidatePath("/series");
      revalidatePath("/dashboard");
      return r.kind === "enrolled"
        ? "You're enrolled! All tests in this series are now available."
        : "You're already enrolled.";
    }
  });
  if (target) redirect(target);
  return res;
}
