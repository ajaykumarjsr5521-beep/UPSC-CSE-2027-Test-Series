"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { formToObject, type ActionResult } from "@/lib/action";
import { AppError } from "@/server/errors";
import type { Permission } from "@/server/auth/permissions";
import {
  createQuestion,
  importQuestionsCsv,
  transitionQuestion,
  updateQuestion,
  type ImportRowError,
} from "@/server/services/content";
import { requirePermission } from "@/server/auth/current";
import { logUnexpected } from "@/server/errors";
import { adminAction, assertId, oneOf } from "../_lib/util";

const FIELD_NAMES: Record<string, string> = {
  subjectId: "Subject",
  topicId: "Topic",
  correctIndex: "Correct answer",
  choices: "Choices",
};

/** Turn per-field errors for inputs that are not rendered with <Field> into a readable message. */
function explain(res: ActionResult): ActionResult {
  if (res.ok || !res.fieldErrors) return res;
  const extra = Object.entries(res.fieldErrors)
    .filter(([k]) => k === "subjectId" || k === "topicId" || k === "correctIndex" || k.startsWith("choices"))
    .map(([k, v]) => {
      const m = /^choices\.(\d+)$/.exec(k);
      return `${m ? `Choice ${String.fromCharCode(65 + Number(m[1]))}` : (FIELD_NAMES[k] ?? k)}: ${v}`;
    });
  return extra.length ? { ...res, error: `${res.error} ${extra.join(" ")}` } : res;
}

/** Normalise the choice inputs: drop empty optional choices and remap the correct index. */
function questionInput(fd: FormData) {
  const o = formToObject(fd);
  const raw = Array.isArray(o.choices) ? (o.choices as string[]).slice(0, 6) : [];
  const picked = typeof o.correctIndex === "string" && /^\d$/.test(o.correctIndex) ? Number(o.correctIndex) : -1;
  const choices: string[] = [];
  let correctIndex = -1;
  raw.forEach((text, i) => {
    if (text.trim() === "") return;
    if (i === picked) correctIndex = choices.length;
    choices.push(text);
  });
  if (correctIndex < 0)
    throw new AppError("VALIDATION", "Please correct the highlighted fields.", {
      correctIndex: "Mark one non-empty choice as the correct answer.",
    });
  return { ...o, choices, correctIndex };
}

export async function createQuestionAction(_prev: ActionResult | null, fd: FormData): Promise<ActionResult> {
  let createdId: string | null = null;
  const res = await adminAction("content.edit", async (actor) => {
    const q = await createQuestion(actor, questionInput(fd));
    createdId = q.id;
  });
  if (res.ok && createdId) {
    revalidatePath("/admin/questions");
    redirect(`/admin/questions/${createdId}?created=1`);
  }
  return explain(res);
}

export async function updateQuestionAction(
  questionId: string,
  _prev: ActionResult | null,
  fd: FormData,
): Promise<ActionResult> {
  const res = await adminAction(
    "content.edit",
    async (actor) => {
      const q = await updateQuestion(actor, assertId(questionId, "question"), questionInput(fd));
      return `Saved as version ${q.version}.${q.status === "DRAFT" ? " The question is a draft and must be reviewed and approved before it can be published in tests." : ""}`;
    },
    ["/admin/questions", `/admin/questions/${questionId}`],
  );
  return explain(res);
}

const Q_WORKFLOW = ["submit", "approve", "reject", "archive", "restore"] as const;
const Q_PERM: Record<(typeof Q_WORKFLOW)[number], Permission> = {
  submit: "content.edit",
  approve: "content.review",
  reject: "content.review",
  archive: "content.publish",
  restore: "content.publish",
};
const Q_DONE: Record<(typeof Q_WORKFLOW)[number], string> = {
  submit: "Submitted for review.",
  approve: "Approved. The question can now be published in tests.",
  reject: "Sent back to draft.",
  archive: "Question archived.",
  restore: "Question restored to draft.",
};

export async function questionWorkflowAction(
  questionId: string,
  action: string,
  _prev: ActionResult | null,
  _fd: FormData,
): Promise<ActionResult> {
  const a = oneOf(action, Q_WORKFLOW);
  if (!a) return { ok: false, error: "Unknown action." };
  return adminAction(
    Q_PERM[a],
    async (actor) => {
      await transitionQuestion(actor, assertId(questionId, "question"), a);
      return Q_DONE[a];
    },
    ["/admin/questions", `/admin/questions/${questionId}`],
  );
}

// ───────────── CSV import ─────────────

export type ImportState = {
  ok: boolean;
  message: string;
  committed: boolean;
  created: number;
  updated: number;
  total: number;
  errors: ImportRowError[];
};

const MAX_BYTES = 5_000_000;

export async function importQuestionsAction(_prev: ImportState | null, fd: FormData): Promise<ImportState> {
  const empty = { committed: false, created: 0, updated: 0, total: 0, errors: [] as ImportRowError[] };
  try {
    const actor = await requirePermission("content.edit");
    const commit = fd.get("intent") === "import";
    let text = "";
    const file = fd.get("file");
    if (file && typeof file !== "string" && file.size > 0) {
      if (file.size > MAX_BYTES) return { ok: false, message: "File is too large (max 5 MB).", ...empty };
      if (!/\.(csv|txt)$/i.test(file.name) && !/csv|text\/plain/.test(file.type))
        return { ok: false, message: "Upload a .csv file.", ...empty };
      text = await file.text();
    } else {
      const raw = fd.get("csv");
      text = typeof raw === "string" ? raw : "";
    }
    if (text.length > MAX_BYTES) return { ok: false, message: "CSV is too large (max 5 MB).", ...empty };
    if (!text.trim()) return { ok: false, message: "Choose a CSV file or paste CSV text.", ...empty };
    text = text.replace(/^﻿/, "");
    const r = await importQuestionsCsv(actor, text, { commit });
    const committed = "committed" in r && r.committed === true;
    if (committed) revalidatePath("/admin/questions");
    const message = committed
      ? `Imported ${r.created} new and ${r.updated} updated questions (as drafts / new versions).`
      : r.errors.length
        ? `Found ${r.errors.length} problem${r.errors.length === 1 ? "" : "s"}. Nothing was imported.`
        : `Dry run passed: ${r.created} would be created and ${r.updated} updated. Click Import to commit.`;
    return {
      ok: r.errors.length === 0,
      message,
      committed,
      created: r.created,
      updated: r.updated,
      total: r.total,
      errors: r.errors,
    };
  } catch (err) {
    if (err instanceof AppError) return { ok: false, message: err.message, ...empty };
    logUnexpected("admin.import-questions", err);
    return { ok: false, message: "Something went wrong. Please try again.", ...empty };
  }
}
