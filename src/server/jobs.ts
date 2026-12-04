import { processOutbox, pruneEmailLog } from "./email/outbox";
import { sendDueReminders } from "./services/study-plan";
import { reconcilePendingOrders } from "./services/payments";
import { finalizeExpiredAttempts } from "./services/attempts";
import { syncPendingAttempts } from "./services/notebook-sync";
import { pruneRateLimits } from "./rate-limit";
import { prisma } from "./db";

/** Background jobs; run via `POST /api/cron/:job` (scheduler) or `npm run jobs:*`. */
export const JOBS = {
  reminders: () => sendDueReminders(),
  outbox: () => processOutbox(100),
  "reconcile-payments": () => reconcilePendingOrders(),
  "finalize-attempts": () => finalizeExpiredAttempts(),
  "notebook-sync": () => syncPendingAttempts(),
  cleanup: async () => {
    await pruneRateLimits();
    const s = await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
    const t = await prisma.authToken.deleteMany({ where: { expiresAt: { lt: new Date(Date.now() - 7 * 86400_000) } } });
    return { sessions: s.count, tokens: t.count, emails: await pruneEmailLog() };
  },
} as const;
export type JobName = keyof typeof JOBS;
