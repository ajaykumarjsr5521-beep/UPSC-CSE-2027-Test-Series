import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { listNotifications } from "@/server/services/dashboard";
import { Badge, EmptyState, PageHeader } from "@/components/ui";
import { ActionForm, SubmitButton } from "@/components/form";
import { markNotificationsReadAction } from "@/app/actions/student";
import { formatDateTime } from "@/lib/time";

export const metadata: Metadata = { title: "Notifications" };

/** Only follow internal links stored on notifications. */
function safeLink(link: string | null) {
  return link && link.startsWith("/") && !link.startsWith("//") ? link : null;
}

export default async function NotificationsPage() {
  const user = await requirePageUser("/notifications");
  const items = await listNotifications(user.id);
  const unread = items.filter((n) => !n.readAt).length;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Notifications"
        subtitle={unread ? `${unread} unread` : "You're all caught up."}
        actions={
          unread > 0 ? (
            <ActionForm action={markNotificationsReadAction} className="space-y-2">
              <SubmitButton className="btn-secondary" pendingText="Marking…">
                Mark all read
              </SubmitButton>
            </ActionForm>
          ) : undefined
        }
      />
      {items.length === 0 ? (
        <EmptyState title="No notifications yet">
          Test reminders, results and support replies will appear here. Manage reminders on your{" "}
          <Link className="link" href="/profile">
            profile
          </Link>
          .
        </EmptyState>
      ) : (
        <ul className="space-y-2">
          {items.map((n) => {
            const href = safeLink(n.link);
            return (
              <li
                key={n.id}
                className={`card flex flex-col gap-1 p-4 ${n.readAt ? "" : "border-brand-100 bg-brand-50"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-slate-900">
                    {!n.readAt && (
                      <span className="mr-2">
                        <Badge color="blue">New</Badge>
                      </span>
                    )}
                    {href ? (
                      <Link className="hover:underline" href={href}>
                        {n.title}
                      </Link>
                    ) : (
                      n.title
                    )}
                  </h2>
                  <time className="text-xs text-slate-500" dateTime={n.createdAt.toISOString()}>
                    {formatDateTime(n.createdAt, user.timezone)}
                  </time>
                </div>
                <p className="text-sm text-slate-700">{n.body}</p>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-4 text-xs text-slate-500">Showing your 50 most recent notifications.</p>
    </div>
  );
}
