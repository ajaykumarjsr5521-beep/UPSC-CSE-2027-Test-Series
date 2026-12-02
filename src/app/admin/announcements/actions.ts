"use server";

import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import { entityExists } from "@/server/queries/admin-lookups";
import { createAnnouncement, deleteAnnouncement, setAnnouncementPublished } from "@/server/services/admin";
import { adminAction, assertId, istLocalToIso } from "../_lib/util";

const PATHS = ["/admin/announcements"];

export async function createAnnouncementAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  return adminAction(
    "announcements.manage",
    async (actor) => {
      const o = formToObject(fd, ["publish"]);
      const expiresAt = istLocalToIso(o.expiresAt, "expiresAt");
      if (expiresAt && new Date(expiresAt).getTime() <= Date.now())
        throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
          expiresAt: "Expiry must be in the future.",
        });
      if (typeof o.productId === "string" && o.productId) {
        if (!(await entityExists("product", assertId(o.productId, "product"))))
          throw new AppError("VALIDATION", "Please correct the highlighted fields.", { productId: "Unknown product." });
      }
      const a = await createAnnouncement(actor, { ...o, expiresAt });
      revalidatePath("/", "layout");
      return a.publishedAt ? "Announcement published." : "Announcement saved as a draft.";
    },
    PATHS,
  );
}

export async function setAnnouncementPublishedAction(
  id: string,
  publish: boolean,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "announcements.manage",
    async (actor) => {
      await setAnnouncementPublished(actor, assertId(id), publish === true);
      revalidatePath("/", "layout");
      return publish ? "Published." : "Unpublished.";
    },
    PATHS,
  );
}

export async function deleteAnnouncementAction(
  id: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "announcements.manage",
    async (actor) => {
      await deleteAnnouncement(actor, assertId(id));
      revalidatePath("/", "layout");
      return "Deleted.";
    },
    PATHS,
  );
}
