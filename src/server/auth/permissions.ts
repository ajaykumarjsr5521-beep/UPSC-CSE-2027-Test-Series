import type { Role } from "@/generated/prisma/client";
import { AppError } from "../errors";

/**
 * Least-privilege permission matrix. Every protected page and backend operation
 * checks one of these permissions (never a bare role comparison).
 */
export const PERMISSIONS = [
  "admin.access",
  "content.edit", // create/edit tests, sections, questions, choices, answer keys, topics
  "content.review", // move content through review
  "content.publish", // publish/schedule/unpublish/archive
  "schedule.manage",
  "announcements.manage",
  "users.read",
  "users.manage", // roles, status, deletion processing
  "enrollments.manage",
  "orders.read",
  "orders.refund",
  "support.manage",
  "leaderboard.manage",
  "settings.manage",
  "reports.read",
  "audit.read",
] as const;
export type Permission = (typeof PERMISSIONS)[number];

const MATRIX: Record<Role, readonly Permission[]> = {
  STUDENT: [],
  SUPPORT: ["admin.access", "users.read", "orders.read", "support.manage"],
  EDITOR: [
    "admin.access",
    "content.edit",
    "content.review",
    "content.publish",
    "schedule.manage",
    "announcements.manage",
  ],
  ADMIN: PERMISSIONS,
};

export function can(role: Role | undefined | null, permission: Permission): boolean {
  if (!role) return false;
  return MATRIX[role].includes(permission);
}

export function permissionsFor(role: Role): readonly Permission[] {
  return MATRIX[role];
}

export const isStaff = (role: Role) => role !== "STUDENT";

/** Defence in depth: services re-check the permission even when the caller already did. */
export function assertCan(actor: { role: Role } | null | undefined, permission: Permission) {
  if (!actor || !can(actor.role, permission)) throw new AppError("FORBIDDEN", "You do not have permission to do that.");
}
