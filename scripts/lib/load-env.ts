/**
 * Side-effect import for tsx entry points (seed, job runner): load `.env` when present (ADR-0013).
 *
 * Prisma 6's client used to load `.env` implicitly; Prisma 7 doesn't. Import this FIRST in an entry script so the
 * variables exist before `src/server/db.ts` creates the client. Variables already set in the environment win.
 */
try {
  process.loadEnvFile(".env");
} catch {
  // No .env file: use the real environment.
}

export {};
