import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * The single Prisma client (ADR-0013). Prisma 7 connects through the node-postgres driver adapter:
 * - pool size: DATABASE_POOL_MAX (default 10). Size instances × pool below the database's connection limit.
 *   The old `?connection_limit=` URL parameter no longer applies.
 * - connect timeout: 5 s, matching Prisma 6 (node-postgres defaults to no timeout).
 * - TLS: node-postgres verifies certificates for sslmode=require; see docs/DEPLOYMENT.md.
 */
function createClient() {
  const poolMax = Number(process.env.DATABASE_POOL_MAX ?? 10);
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    max: Number.isInteger(poolMax) && poolMax > 0 ? poolMax : 10,
    connectionTimeoutMillis: 5_000,
  });
  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma: PrismaClient = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

/** Either the root client or an interactive-transaction client. */
export type Tx = Omit<PrismaClient, "$connect" | "$disconnect" | "$on" | "$transaction" | "$extends">;
