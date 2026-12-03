"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import type { Permission } from "@/server/auth/permissions";
import {
  addQuestionsToTest,
  assignQuestionSection,
  removeQuestionFromTest,
  saveSection,
  saveTest,
  transitionTest,
} from "@/server/services/content";
import { adminAction, assertId, istLocalToIso, oneOf } from "../_lib/util";

const paths = (testId: string) => ["/admin/tests", `/admin/tests/${testId}`, `/admin/tests/${testId}/preview`];

function testInput(fd: FormData) {
  const o = formToObject(fd, ["allowPractice"]);
  return { ...o, availableUntil: istLocalToIso(o.availableUntil, "availableUntil") };
}

export async function createTestAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let createdId: string | null = null;
  const res = await adminAction("content.edit", async (actor) => {
    const t = await saveTest(actor, null, testInput(fd));
    createdId = t.id;
  });
  if (res.ok && createdId) {
    revalidatePath("/admin/tests");
    revalidatePath("/admin/series", "layout");
    redirect(`/admin/tests/${createdId}?created=1`);
  }
  return res;
}

export async function updateTestAction(
  testId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.edit",
    async (actor) => {
      await saveTest(actor, assertId(testId), testInput(fd));
      return "Test saved. Publish again to release the changes to students.";
    },
    paths(testId),
  );
}

export async function addSectionAction(
  testId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.edit",
    async (actor) => {
      await saveSection(actor, assertId(testId), formToObject(fd));
      return "Section added.";
    },
    paths(testId),
  );
}

export async function assignSectionAction(
  testId: string,
  questionId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.edit",
    async (actor) => {
      const raw = fd.get("sectionId");
      const sectionId = typeof raw === "string" && raw ? assertId(raw, "section") : null;
      await assignQuestionSection(actor, assertId(testId), assertId(questionId, "question"), sectionId);
      return "Section updated.";
    },
    paths(testId),
  );
}

export async function removeQuestionAction(
  testId: string,
  questionId: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.edit",
    async (actor) => {
      await removeQuestionFromTest(actor, assertId(testId), assertId(questionId, "question"));
      return "Question removed.";
    },
    paths(testId),
  );
}

export async function addQuestionsAction(
  testId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  return adminAction(
    "content.edit",
    async (actor) => {
      const ids = fd
        .getAll("questionIds[]")
        .filter((v): v is string => typeof v === "string")
        .map((v) => assertId(v, "question"));
      if (ids.length === 0) throw new AppError("VALIDATION", "Select at least one question.");
      if (ids.length > 200) throw new AppError("VALIDATION", "Add at most 200 questions at a time.");
      const raw = fd.get("sectionId");
      const sectionId = typeof raw === "string" && raw ? assertId(raw, "section") : null;
      await addQuestionsToTest(actor, assertId(testId), [...new Set(ids)], sectionId);
      return `${ids.length} question${ids.length === 1 ? "" : "s"} added (archived questions are skipped).`;
    },
    paths(testId),
  );
}

const WORKFLOW = ["submit", "reject", "publish", "schedule", "unpublish", "archive", "restore"] as const;
const WORKFLOW_PERM: Record<(typeof WORKFLOW)[number], Permission> = {
  submit: "content.edit",
  reject: "content.review",
  publish: "content.publish",
  schedule: "content.publish",
  unpublish: "content.publish",
  archive: "content.publish",
  restore: "content.publish",
};
const DONE: Record<(typeof WORKFLOW)[number], string> = {
  submit: "Submitted for review.",
  reject: "Sent back to draft.",
  publish: "Published. A new immutable version was created.",
  schedule: "Publish scheduled.",
  unpublish: "Unpublished (moved to draft).",
  archive: "Test archived.",
  restore: "Test restored to draft.",
};

export async function testWorkflowAction(
  testId: string,
  action: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  const a = oneOf(action, WORKFLOW);
  if (!a) return { ok: false, error: "Unknown action." };
  return adminAction(
    WORKFLOW_PERM[a],
    async (actor) => {
      const id = assertId(testId);
      if (a === "schedule") {
        const iso = istLocalToIso(fd.get("publishAt"), "publishAt");
        if (!iso)
          throw new AppError("VALIDATION", "Choose a release date and time.", {
            publishAt: "Choose a release date and time.",
          });
        const publishAt = new Date(iso);
        if (publishAt.getTime() <= Date.now() + 60_000)
          throw new AppError("VALIDATION", "Choose a time in the future.", {
            publishAt: "Choose a time in the future.",
          });
        await transitionTest(actor, id, "publish", { publishAt });
      } else {
        await transitionTest(actor, id, a, a === "publish" ? { publishAt: null } : {});
      }
      if (a !== "submit" && a !== "reject") revalidatePath("/", "layout");
      return DONE[a];
    },
    paths(testId),
  );
}
