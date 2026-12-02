import type { Prisma } from "@/generated/prisma/client";
import { prisma, type Tx } from "./db";

const REDACT = /password|secret|token|hash|signature|card/i;

export function redact(value: unknown, depth = 0): unknown {
  if (depth > 4 || value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.slice(0, 50).map((v) => redact(v, depth + 1));
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = REDACT.test(k) ? "[redacted]" : redact(v, depth + 1);
    }
    return out;
  }
  if (typeof value === "string" && value.length > 500) return value.slice(0, 500) + "…";
  return value;
}

/** Append an audit entry for an important or sensitive change. */
export async function audit(
  entry: { actorId: string | null; action: string; entityType: string; entityId?: string | null; details?: unknown },
  tx: Tx = prisma,
) {
  await tx.auditLog.create({
    data: {
      actorId: entry.actorId,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId ?? null,
      details: (redact(entry.details) ?? undefined) as Prisma.InputJsonValue | undefined,
    },
  });
}
