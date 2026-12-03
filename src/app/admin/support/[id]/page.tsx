import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { getSupportRequest } from "@/server/services/admin";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, Alert, Badge } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { label, orNotFound, SUPPORT_STATUSES } from "../../_lib/util";
import { staffReplyAction } from "../actions";

export const metadata: Metadata = { title: "Support request — Admin" };

export default async function SupportThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requirePagePermission("support.manage");
  const { id } = await params;
  const r = await orNotFound(getSupportRequest(id));
  const canUsers = can(user.role, "users.read");
  const nextStatus = r.status === "OPEN" ? "IN_PROGRESS" : r.status;

  return (
    <div className="space-y-6">
      <PageHeader
        title={r.subject}
        subtitle={
          <>
            <StatusBadge status={r.status} /> · {label(r.category)} · opened {formatDateTime(r.createdAt)}
          </>
        }
        actions={
          <Link href="/admin/support" className="btn-secondary btn-sm">
            Back to queue
          </Link>
        }
      />
      {r.category === "ACCOUNT_DELETION" && (
        <Alert kind="warn" title="Account deletion request">
          Account status: <StatusBadge status={r.user.status} />.{" "}
          {canUsers ? (
            <Link href={`/admin/users/${r.user.id}`} className="link">
              Open the user page to process the deletion
            </Link>
          ) : (
            "An administrator with user-management rights must process the deletion."
          )}
        </Alert>
      )}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <article className="card">
            <header className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-medium">
                {canUsers ? (
                  <Link href={`/admin/users/${r.user.id}`} className="link">
                    {r.user.name}
                  </Link>
                ) : (
                  r.user.name
                )}{" "}
                <span className="font-normal text-slate-500">({r.user.email})</span>
              </span>
              <time className="text-xs text-slate-500" dateTime={r.createdAt.toISOString()}>
                {formatDateTime(r.createdAt)}
              </time>
            </header>
            <p className="whitespace-pre-wrap text-sm text-slate-800">{r.message}</p>
          </article>
          <ol className="space-y-3" aria-label="Replies">
            {r.replies.map((rep) => {
              const staff = rep.author.role !== "STUDENT";
              return (
                <li
                  key={rep.id}
                  className={`rounded-lg border p-4 ${rep.internal ? "border-amber-200 bg-amber-50" : staff ? "border-brand-100 bg-brand-50" : "border-slate-200 bg-white"}`}
                >
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-medium">
                      {rep.author.name} {staff && <Badge color="blue">{rep.author.role.toLowerCase()}</Badge>}{" "}
                      {rep.internal && <Badge color="amber">internal note</Badge>}
                    </span>
                    <time className="text-xs text-slate-500" dateTime={rep.createdAt.toISOString()}>
                      {formatDateTime(rep.createdAt)}
                    </time>
                  </div>
                  <p className="whitespace-pre-wrap text-sm text-slate-800">{rep.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
        <section aria-labelledby="reply">
          <h2 id="reply" className="mb-2 font-semibold">
            Reply
          </h2>
          <ActionForm action={staffReplyAction.bind(null, r.id)} resetOnSuccess className="card space-y-4">
            <Field name="body" label="Message" as="textarea" rows={6} required />
            <Checkbox name="internal" label="Internal note (not visible to the student)" />
            <Field
              name="status"
              label="Set status"
              as="select"
              defaultValue={nextStatus}
              options={SUPPORT_STATUSES.map((s) => ({ value: s, label: label(s) }))}
            />
            <SubmitButton>Send</SubmitButton>
          </ActionForm>
        </section>
      </div>
    </div>
  );
}
