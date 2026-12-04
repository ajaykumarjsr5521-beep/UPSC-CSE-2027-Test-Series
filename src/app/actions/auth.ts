"use server";

import { redirect } from "next/navigation";
import { formToObject, runAction, type ActionResult } from "@/lib/action";
import * as auth from "@/server/services/auth";
import {
  clearSessionCookie,
  clientIp,
  getCurrentUser,
  requireUser,
  setSessionCookie,
  userAgent,
} from "@/server/auth/current";
import { revokeSession } from "@/server/auth/session";

function safeNext(next: unknown) {
  return typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";
}

export async function registerAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let ok = false;
  const res = await runAction(async () => {
    const { session } = await auth.register(formToObject(fd, ["acceptTerms", "confirmAge"]), {
      ip: await clientIp(),
      userAgent: await userAgent(),
    });
    await setSessionCookie(session.token);
    ok = true;
  });
  if (ok) redirect("/dashboard?welcome=1");
  return res;
}

export async function loginAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let ok = false;
  const res = await runAction(async () => {
    const { session } = await auth.login(formToObject(fd), { ip: await clientIp(), userAgent: await userAgent() });
    await setSessionCookie(session.token);
    ok = true;
  });
  if (ok) redirect(safeNext(fd.get("next")));
  return res;
}

export async function logoutAction() {
  const user = await getCurrentUser();
  if (user) await revokeSession(user.sessionId);
  await clearSessionCookie();
  redirect("/");
}

export async function forgotPasswordAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    await auth.requestPasswordReset(formToObject(fd), { ip: await clientIp() });
    return "If an account exists for that email, a reset link is on its way. Check your inbox.";
  });
}

export async function resetPasswordAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let ok = false;
  const res = await runAction(async () => {
    await auth.resetPassword(formToObject(fd));
    ok = true;
  });
  if (ok) redirect("/login?reset=1");
  return res;
}

export async function resendVerificationAction(_: ActionResult | null, _fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    if (user.emailVerified) return "Your email is already verified.";
    await auth.resendVerification(user.id);
    return "Verification email sent. Check your inbox (and spam folder).";
  });
}
