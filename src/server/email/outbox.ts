import type { Prisma } from "@/generated/prisma/client";
import { prisma, type Tx } from "../db";
import { logUnexpected } from "../errors";
import { logEvent } from "../log";
import { EMAIL_LOG_DAYS } from "@/lib/legal";
import { renderEmail, type EmailTemplates, type TemplateName } from "./templates";
import { getEmailTransport } from "./transport";

const MAX_ATTEMPTS = 6;
const FORGOTTEN = "removed@invalid.local";

/**
 * Queue an email in the same transaction as the business change (transactional outbox).
 * `dedupeKey` makes enqueueing idempotent (e.g. duplicate payment callbacks send one email).
 */
export async function enqueueEmail<T extends TemplateName>(
  tx: Tx,
  args: { to: string; template: T; payload: EmailTemplates[T]; dedupeKey?: string; sendAfter?: Date },
) {
  if (args.dedupeKey) {
    const exists = await tx.emailOutbox.findUnique({ where: { dedupeKey: args.dedupeKey }, select: { id: true } });
    if (exists) return;
  }
  await tx.emailOutbox.create({
    data: {
      to: args.to,
      template: args.template,
      payload: args.payload as unknown as Prisma.InputJsonValue,
      dedupeKey: args.dedupeKey,
      sendAfter: args.sendAfter ?? new Date(),
    },
  });
}

/**
 * Remove a person's address and message data from the log, and stop emails still waiting. Rows are kept, not deleted:
 * a concurrent worker may be updating one, and `dedupeKey` must keep working.
 */
export async function forgetRecipient(tx: Tx, to: string) {
  await tx.emailOutbox.updateMany({ where: { to, status: "PENDING" }, data: { status: "FAILED" } });
  await tx.emailOutbox.updateMany({ where: { to }, data: { to: FORGOTTEN, payload: {}, lastError: null } });
}

/** Remove addresses from finished emails older than EMAIL_LOG_DAYS (privacy policy). */
export async function pruneEmailLog(now = new Date()) {
  const { count } = await prisma.emailOutbox.updateMany({
    where: {
      status: { in: ["SENT", "FAILED"] },
      to: { not: FORGOTTEN },
      createdAt: { lt: new Date(now.getTime() - EMAIL_LOG_DAYS * 86400_000) },
    },
    data: { to: FORGOTTEN, payload: {}, lastError: null },
  });
  return count;
}

/** Deliver due emails. Safe to run concurrently: rows are claimed with a conditional update. */
export async function processOutbox(limit = 50) {
  const due = await prisma.emailOutbox.findMany({
    where: { status: "PENDING", sendAfter: { lte: new Date() } },
    orderBy: { createdAt: "asc" },
    take: limit,
  });
  let sent = 0;
  let failed = 0;
  for (const row of due) {
    // Claim: push sendAfter forward so a concurrent worker skips it.
    const claim = await prisma.emailOutbox.updateMany({
      where: { id: row.id, status: "PENDING", sendAfter: row.sendAfter },
      data: { sendAfter: new Date(Date.now() + 5 * 60 * 1000), attempts: { increment: 1 } },
    });
    if (claim.count === 0) continue;
    try {
      const msg = renderEmail(row.template as TemplateName, row.payload as never);
      await getEmailTransport().send({ to: row.to, ...msg });
      // Payload is cleared after delivery so single-use links are not retained.
      await prisma.emailOutbox.update({
        where: { id: row.id },
        data: { status: "SENT", sentAt: new Date(), payload: {} },
      });
      sent++;
    } catch (err) {
      failed++;
      const attempts = row.attempts + 1;
      const backoffMin = Math.min(60, 2 ** attempts);
      await prisma.emailOutbox.update({
        where: { id: row.id },
        data: {
          status: attempts >= MAX_ATTEMPTS ? "FAILED" : "PENDING",
          lastError: err instanceof Error ? err.message.slice(0, 500) : "send failed",
          sendAfter: new Date(Date.now() + backoffMin * 60 * 1000),
        },
      });
      logUnexpected("email.outbox", err);
      if (attempts >= MAX_ATTEMPTS)
        logEvent("error", "email.outbox_failed", { outboxId: row.id, template: row.template, attempts });
    }
  }
  return { sent, failed, scanned: due.length };
}

/** Fire-and-forget delivery after a request, so emails don't wait for the cron job. */
export function kickOutbox() {
  if (process.env.NODE_ENV === "test") return;
  setTimeout(() => {
    processOutbox(20).catch((e) => logUnexpected("email.kick", e));
  }, 0);
}
