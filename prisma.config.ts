import type { PrismaConfig } from "prisma";

/**
 * Prisma CLI configuration (ADR-0013). It deliberately has no runtime imports (the type import is erased), so the
 * production image can run `migrate deploy` with only the standalone Prisma CLI installed.
 *
 * Prisma 7's CLI no longer reads `.env` by itself. Load it when present; Node's loader never overrides variables
 * that are already set, so CI and the test setup (which point DATABASE_URL at upsc_test) always win.
 */
try {
  process.loadEnvFile(".env");
} catch {
  // No .env file (CI, containers): rely on the real environment.
}

export default {
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // `prisma generate` doesn't need a database, so don't fail when DATABASE_URL is unset (e.g. Docker build).
    url: process.env.DATABASE_URL ?? "",
  },
} satisfies PrismaConfig;
