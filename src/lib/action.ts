import "server-only";
import { unstable_rethrow } from "next/navigation";
import { AppError, logUnexpected } from "@/server/errors";

export type ActionResult =
  { ok: true; message?: string } | { ok: false; error: string; fieldErrors?: Record<string, string> };

export const initialActionState: ActionResult | null = null;

/**
 * Wrap a server action body: converts AppError into a user-safe result, hides unexpected
 * errors behind a generic message, and lets Next.js redirects/notFound propagate.
 */
export async function runAction(fn: () => Promise<string | void>): Promise<ActionResult> {
  try {
    const message = await fn();
    return { ok: true, message: message || undefined };
  } catch (err) {
    unstable_rethrow(err);
    if (err instanceof AppError) return { ok: false, error: err.message, fieldErrors: err.fieldErrors };
    logUnexpected("server-action", err);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

/** FormData → plain object; checkbox fields become booleans when listed. */
export function formToObject(fd: FormData, booleans: string[] = []) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of fd.entries()) {
    if (k.startsWith("$ACTION")) continue;
    if (typeof v !== "string") continue;
    if (k.endsWith("[]")) {
      const key = k.slice(0, -2);
      out[key] = (out[key] as string[] | undefined) ?? [];
      (out[key] as string[]).push(v);
    } else out[k] = v;
  }
  for (const b of booleans) out[b] = fd.get(b) === "on" || fd.get(b) === "true";
  return out;
}
