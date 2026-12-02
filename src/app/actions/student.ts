"use server";

import { revalidatePath } from "next/cache";
import { formToObject, runAction, type ActionResult } from "@/lib/action";
import { requireUser } from "@/server/auth/current";
import { AppError } from "@/server/errors";
import * as auth from "@/server/services/auth";
import { setSubscription, setTopicProgress } from "@/server/services/study-plan";
import { cancelOrder } from "@/server/services/payments";
import { createSupportRequest, replyAsStudent } from "@/server/services/admin";
import { markNotificationsRead } from "@/server/services/dashboard";

function str(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
}

function requireId(fd: FormData, key: string): string {
  const v = str(fd, key);
  if (!v || v.length > 64) throw new AppError("BAD_REQUEST", "Invalid request.");
  return v;
}

// ─────────── Study plan ───────────

export async function setSubscriptionAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    const scheduleId = requireId(fd, "scheduleId");
    const subscribe = str(fd, "subscribe") === "1";
    await setSubscription(user, scheduleId, subscribe);
    revalidatePath("/study-plan");
    revalidatePath(`/study-plan/${scheduleId}`);
    revalidatePath("/dashboard");
    return subscribe ? "You are now following this study plan." : "You have unfollowed this study plan.";
  });
}

export async function setTopicProgressAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    const itemId = requireId(fd, "itemId");
    await setTopicProgress(user, itemId, { status: str(fd, "status") });
    const scheduleId = str(fd, "scheduleId");
    if (scheduleId) revalidatePath(`/study-plan/${scheduleId}`);
    revalidatePath("/study-plan");
    revalidatePath("/dashboard");
    revalidatePath("/analytics");
    return "Progress updated.";
  });
}

// ─────────── Orders ───────────

export async function cancelOrderAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    const orderId = requireId(fd, "orderId");
    const { cancelled } = await cancelOrder(user, orderId);
    if (!cancelled) throw new AppError("CONFLICT", "This order can no longer be cancelled.");
    revalidatePath("/orders");
    revalidatePath(`/orders/${orderId}`);
    return "Order cancelled.";
  });
}

// ─────────── Profile & account ───────────

export async function updateProfileAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    await auth.updateProfile(user.id, formToObject(fd, ["showOnLeaderboard", "emailReminders"]));
    revalidatePath("/", "layout");
    return "Profile saved.";
  });
}

export async function changePasswordAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    await auth.changePassword(user.id, user.sessionId, formToObject(fd));
    return "Password changed. Other devices have been signed out.";
  });
}

export async function requestAccountDeletionAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    const data = formToObject(fd);
    await auth.requestAccountDeletion(user.id, { password: data.password, reason: data.reason || undefined });
    revalidatePath("/", "layout");
    return "Deletion requested. You can cancel it from this page until it is processed.";
  });
}

export async function cancelAccountDeletionAction(_: ActionResult | null, _fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    await auth.cancelAccountDeletion(user.id);
    revalidatePath("/", "layout");
    return "Deletion request cancelled. Your account stays active.";
  });
}

// ─────────── Support ───────────

export async function createSupportRequestAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    await createSupportRequest(user, formToObject(fd));
    revalidatePath("/support");
    return "Request submitted. We usually reply within 1–2 working days.";
  });
}

export async function replySupportAction(_: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    const requestId = requireId(fd, "requestId");
    const body = str(fd, "body");
    if (!body.trim()) throw new AppError("VALIDATION", "Write a reply first.", { body: "Write a reply first." });
    await replyAsStudent(user, requestId, body);
    revalidatePath("/support");
    return "Reply sent.";
  });
}

// ─────────── Notifications ───────────

export async function markNotificationsReadAction(_: ActionResult | null, _fd: FormData): Promise<ActionResult> {
  return runAction(async () => {
    const user = await requireUser();
    await markNotificationsRead(user.id);
    revalidatePath("/", "layout");
    return "All notifications marked as read.";
  });
}
