"use server";

import type { ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { entityExists, getUserStatus } from "@/server/queries/admin-lookups";
import { setUserRole, setUserStatus } from "@/server/services/admin";
import { setEnrollment } from "@/server/services/payments";
import { processAccountDeletion } from "@/server/services/auth";
import { adminAction, assertId, oneOf, ROLES } from "../_lib/util";

const paths = (userId: string) => ["/admin/users", `/admin/users/${userId}`];

export async function setRoleAction(userId: string, _prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "users.manage",
    async (actor) => {
      const role = oneOf(fd.get("role"), ROLES);
      if (!role) throw new AppError("VALIDATION", "Choose a role.", { role: "Choose a role." });
      await setUserRole(actor, assertId(userId), role);
      return `Role changed to ${role.toLowerCase()}. The user's sessions were signed out.`;
    },
    paths(userId),
  );
}

export async function setStatusAction(
  userId: string,
  status: "ACTIVE" | "SUSPENDED",
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "users.manage",
    async (actor) => {
      const s = oneOf(status, ["ACTIVE", "SUSPENDED"] as const);
      if (!s) throw new AppError("BAD_REQUEST", "Invalid status.");
      await setUserStatus(actor, assertId(userId), s);
      return s === "SUSPENDED" ? "Account suspended and signed out." : "Account reactivated.";
    },
    paths(userId),
  );
}

export async function processDeletionAction(
  userId: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "users.manage",
    async (actor) => {
      const id = assertId(userId);
      const status = await getUserStatus(id);
      if (!status) throw new AppError("NOT_FOUND", "User not found.");
      if (status !== "DELETION_REQUESTED") throw new AppError("CONFLICT", "This account has not requested deletion.");
      await processAccountDeletion(actor.id, id);
      return "Account deleted and personal data anonymised.";
    },
    [...paths(userId), "/admin/support"],
  );
}

export async function setEnrollmentAction(
  userId: string,
  productId: string,
  active: boolean,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "enrollments.manage",
    async (actor) => {
      const uid = assertId(userId);
      const pid = assertId(productId, "product");
      const [status, productExists] = await Promise.all([getUserStatus(uid), entityExists("product", pid)]);
      if (!status || !productExists) throw new AppError("NOT_FOUND", "User or product not found.");
      if (active && status === "DELETED") throw new AppError("CONFLICT", "Cannot grant access to a deleted account.");
      await setEnrollment(actor, uid, pid, active === true);
      return active ? "Access granted." : "Access revoked.";
    },
    paths(userId),
  );
}
