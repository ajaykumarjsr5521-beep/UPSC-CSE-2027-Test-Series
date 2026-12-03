import "server-only";
import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { AppError } from "@/server/errors";
import { requirePermission } from "@/server/auth/current";
import type { Permission } from "@/server/auth/permissions";
import type { SessionUser } from "@/server/auth/session";
import { runAction, type ActionResult } from "@/lib/action";

export type SearchParams = Record<string, string | string[] | undefined>;

/** First value of a search param, trimmed and length-capped. */
export function sp(params: SearchParams, key: string, max = 200): string {
  const v = params[key];
  const s = Array.isArray(v) ? v[0] : v;
  return (s ?? "").trim().slice(0, max);
}

export function spPage(params: SearchParams, key = "page"): number {
  const n = Number.parseInt(sp(params, key, 6), 10);
  return Number.isFinite(n) && n > 0 ? Math.min(n, 10000) : 1;
}

/** Return the value only if it is one of the allowed literals. */
export function oneOf<T extends string>(v: unknown, list: readonly T[]): T | undefined {
  return typeof v === "string" && (list as readonly string[]).includes(v) ? (v as T) : undefined;
}

/** Build `base?k=v&…`, dropping empty values. */
export function hrefWith(base: string, params: Record<string, string | number | undefined | null>): string {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "") q.set(k, String(v));
  const s = q.toString();
  return s ? `${base}?${s}` : base;
}

const IST_OFFSET_MS = 330 * 60 * 1000;

/**
 * `<input type="datetime-local">` sends "YYYY-MM-DDTHH:mm" without a timezone. All admin
 * date/times are interpreted as IST (Asia/Kolkata): returns an ISO string with +05:30,
 * "" for empty input, or throws a field validation error.
 */
export function istLocalToIso(value: unknown, field: string): string {
  if (typeof value !== "string" || value.trim() === "") return "";
  const v = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(v) || Number.isNaN(new Date(`${v}+05:30`).getTime())) {
    throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
      [field]: "Enter a valid date and time.",
    });
  }
  return `${v.length === 16 ? `${v}:00` : v}+05:30`;
}

/** Date → "YYYY-MM-DDTHH:mm" in IST for a datetime-local default value. */
export function toIstInput(d: Date | string | null | undefined): string {
  if (!d) return "";
  const t = new Date(d).getTime();
  if (Number.isNaN(t)) return "";
  return new Date(t + IST_OFFSET_MS).toISOString().slice(0, 16);
}

/** Convert a service NOT_FOUND AppError into the Next.js 404 page. */
export async function orNotFound<T>(p: Promise<T>): Promise<T> {
  try {
    return await p;
  } catch (e) {
    if (e instanceof AppError && e.code === "NOT_FOUND") notFound();
    if ((e as { code?: string }).code === "P2025") notFound();
    throw e;
  }
}

/**
 * Standard admin server-action body: checks the permission (least privilege), runs the
 * mutation, then revalidates the given paths. Errors become user-safe ActionResults.
 */
export async function adminAction(
  perm: Permission,
  fn: (actor: SessionUser) => Promise<string | void>,
  paths: string[] = [],
): Promise<ActionResult> {
  return runAction(async () => {
    const actor = await requirePermission(perm);
    const msg = await fn(actor);
    for (const p of paths) revalidatePath(p);
    return msg;
  });
}

/** Validate an id-like value received from the client (cuid or similar). */
export function assertId(v: unknown, what = "id"): string {
  if (typeof v !== "string" || !/^[A-Za-z0-9_-]{1,64}$/.test(v)) throw new AppError("BAD_REQUEST", `Invalid ${what}.`);
  return v;
}

export const CONTENT_STATUSES = ["DRAFT", "IN_REVIEW", "PUBLISHED", "ARCHIVED"] as const;
export const TEST_FORMATS = ["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH"] as const;
export const ROLES = ["STUDENT", "SUPPORT", "EDITOR", "ADMIN"] as const;
export const USER_STATUSES = ["ACTIVE", "SUSPENDED", "DELETION_REQUESTED", "DELETED"] as const;
export const ORDER_STATUSES = [
  "CREATED",
  "PENDING",
  "PAID",
  "FAILED",
  "CANCELLED",
  "REFUND_PENDING",
  "REFUNDED",
] as const;
export const SUPPORT_STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"] as const;

export const label = (s: string) =>
  s
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/^\w/, (c) => c.toUpperCase());
export const opts = (list: readonly string[], blank?: string) => [
  ...(blank !== undefined ? [{ value: "", label: blank }] : []),
  ...list.map((v) => ({ value: v, label: label(v) })),
];
