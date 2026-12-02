"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { getOrderAmountPaise } from "@/server/queries/admin-lookups";
import { refundOrder } from "@/server/services/payments";
import { adminAction, assertId } from "../_lib/util";

export async function refundOrderAction(
  orderId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "orders.refund",
    async (actor) => {
      const id = assertId(orderId, "order");
      const reason = typeof fd.get("reason") === "string" ? String(fd.get("reason")) : "";
      const amountRaw = typeof fd.get("amountRupees") === "string" ? String(fd.get("amountRupees")).trim() : "";
      let amountPaise: number | undefined;
      if (amountRaw) {
        if (!/^\d+(\.\d{1,2})?$/.test(amountRaw))
          throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
            amountRupees: "Enter an amount in rupees with at most 2 decimals.",
          });
        amountPaise = Math.round(Number(amountRaw) * 100);
        if (amountPaise <= 0)
          throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
            amountRupees: "Amount must be more than zero.",
          });
        const orderTotal = await getOrderAmountPaise(id);
        if (orderTotal !== null && amountPaise > orderTotal)
          throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
            amountRupees: "Amount cannot exceed the order total.",
          });
      }
      await refundOrder(actor, id, { reason, amountPaise });
      revalidatePath("/admin/users", "layout");
      return "Refund initiated. Access to the product has been revoked.";
    },
    ["/admin/orders", `/admin/orders/${orderId}`, "/admin"],
  );
}
