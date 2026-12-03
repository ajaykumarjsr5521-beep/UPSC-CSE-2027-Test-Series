import "server-only";
import { prisma } from "@/server/db";

/**
 * Small read-only lookups used by admin server actions to validate form input before
 * calling a service. Callers must already have passed the action's permission check.
 */

export type LookupEntity = "product" | "testSeries" | "test" | "topic" | "supportRequest";

/** Whether a row with this id exists. */
export async function entityExists(entity: LookupEntity, id: string): Promise<boolean> {
  const args = { where: { id }, select: { id: true } } as const;
  switch (entity) {
    case "product":
      return !!(await prisma.product.findUnique(args));
    case "testSeries":
      return !!(await prisma.testSeries.findUnique(args));
    case "test":
      return !!(await prisma.test.findUnique(args));
    case "topic":
      return !!(await prisma.topic.findUnique(args));
    case "supportRequest":
      return !!(await prisma.supportRequest.findUnique(args));
  }
}

/** Order total in paise, or null if the order does not exist. */
export async function getOrderAmountPaise(orderId: string): Promise<number | null> {
  const order = await prisma.order.findUnique({ where: { id: orderId }, select: { amountPaise: true } });
  return order?.amountPaise ?? null;
}

/** Account status, or null if the user does not exist. */
export async function getUserStatus(userId: string) {
  const u = await prisma.user.findUnique({ where: { id: userId }, select: { status: true } });
  return u?.status ?? null;
}
