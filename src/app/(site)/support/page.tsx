import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { listMySupport } from "@/server/services/admin";
import { EmptyState, PageHeader, StatusBadge } from "@/components/ui";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { createSupportRequestAction, replySupportAction } from "@/app/actions/student";
import { formatDateTime } from "@/lib/time";

export const metadata: Metadata = { title: "Help & support" };

const CATEGORIES = [
  { value: "GENERAL", label: "General question" },
  { value: "PAYMENT", label: "Payment or refund" },
  { value: "ACCOUNT", label: "Account or sign-in" },
  { value: "CONTENT_ERROR", label: "Error in a question or answer key" },
];
const CATEGORY_LABEL: Record<string, string> = {
  ...Object.fromEntries(CATEGORIES.map((c) => [c.value, c.label])),
  ACCOUNT_DELETION: "Account deletion",
};

export default async function SupportPage() {
  const user = await requirePageUser("/support");
  const requests = await listMySupport(user.id);
  const tz = user.timezone;

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-5">
        <PageHeader
          title="Help & support"
          subtitle="Send us a question or report a problem. Replies appear here and you'll get a notification."
        />
      </div>

      <section aria-labelledby="new-request" className="card h-fit lg:col-span-2">
        <h2 id="new-request" className="mb-3 text-lg font-semibold text-slate-900">
          New request
        </h2>
        <ActionForm action={createSupportRequestAction} resetOnSuccess>
          <Field as="select" name="category" label="Category" defaultValue="GENERAL" options={CATEGORIES} required />
          <Field name="subject" label="Subject" required placeholder="e.g. Question 14 answer key in Polity Test 3" />
          <Field
            as="textarea"
            name="message"
            label="Message"
            required
            rows={6}
            hint="For payments, include your receipt number (see Orders). For content errors, name the test and question number."
          />
          <SubmitButton pendingText="Sending…">Submit request</SubmitButton>
        </ActionForm>
        <p className="mt-4 text-xs text-slate-500">
          Looking for a receipt? See{" "}
          <Link className="link" href="/orders">
            Orders &amp; receipts
          </Link>
          . To delete your account, use your{" "}
          <Link className="link" href="/profile#delete">
            profile
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="my-requests" className="lg:col-span-3">
        <h2 id="my-requests" className="mb-3 text-lg font-semibold text-slate-900">
          My requests
        </h2>
        {requests.length === 0 ? (
          <EmptyState title="No requests yet">When you contact us, the conversation will appear here.</EmptyState>
        ) : (
          <ul className="space-y-4">
            {requests.map((r) => (
              <li key={r.id} className="card">
                <article aria-labelledby={`req-${r.id}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 id={`req-${r.id}`} className="font-semibold text-slate-900">
                      {r.subject}
                    </h3>
                    <StatusBadge status={r.status} />
                  </div>
                  <p className="text-xs text-slate-500">
                    {CATEGORY_LABEL[r.category] ?? r.category} · opened {formatDateTime(r.createdAt, tz)}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{r.message}</p>

                  {r.replies.length > 0 && (
                    <ol className="mt-4 space-y-3 border-l-2 border-slate-200 pl-4" aria-label="Conversation">
                      {r.replies.map((rep) => {
                        const mine = rep.authorId === user.id;
                        return (
                          <li key={rep.id} className={`rounded-md p-3 text-sm ${mine ? "bg-slate-50" : "bg-brand-50"}`}>
                            <p className="text-xs font-medium text-slate-600">
                              {mine ? "You" : `${rep.author.name} · Support team`} · {formatDateTime(rep.createdAt, tz)}
                            </p>
                            <p className="mt-1 whitespace-pre-line text-slate-800">{rep.body}</p>
                          </li>
                        );
                      })}
                    </ol>
                  )}

                  <details className="mt-4">
                    <summary className="cursor-pointer text-sm font-medium text-brand-700">
                      Reply{r.status === "RESOLVED" || r.status === "CLOSED" ? " (reopens this request)" : ""}
                    </summary>
                    <ActionForm action={replySupportAction} resetOnSuccess className="mt-2 space-y-3">
                      <input type="hidden" name="requestId" value={r.id} />
                      <Field as="textarea" name="body" label="Your reply" rows={3} required />
                      <SubmitButton className="btn-secondary btn-sm" pendingText="Sending…">
                        Send reply
                      </SubmitButton>
                    </ActionForm>
                  </details>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
