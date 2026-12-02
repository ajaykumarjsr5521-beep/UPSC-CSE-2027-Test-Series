import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { listPublishedSchedules } from "@/server/services/study-plan";
import { Badge, EmptyState, PageHeader } from "@/components/ui";
import { ActionForm, SubmitButton } from "@/components/form";
import { setSubscriptionAction } from "@/app/actions/student";
import { formatDateOnly } from "@/lib/time";

export const metadata: Metadata = { title: "Study plans" };

export default async function StudyPlansPage() {
  const user = await requirePageUser("/study-plan");
  const schedules = await listPublishedSchedules(user.id);

  return (
    <div>
      <PageHeader
        title="Study plans"
        subtitle="Syllabus timelines that spread UPSC Prelims topics across weeks, with a recommended test after each block. Follow a plan to track progress and get reminders."
      />
      {schedules.length === 0 ? (
        <EmptyState
          title="No study plans are published yet"
          action={
            <Link className="btn-primary" href="/series">
              Browse test series
            </Link>
          }
        >
          Check back soon — plans are added alongside each test series.
        </EmptyState>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {schedules.map((s) => (
            <li key={s.id} className="card flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-semibold text-slate-900">
                  <Link className="hover:underline" href={`/study-plan/${s.id}`}>
                    {s.title}
                  </Link>
                </h2>
                {s.subscribed && <Badge color="green">Following</Badge>}
              </div>
              <p className="mt-1 text-xs text-slate-500">
                {formatDateOnly(s.startDate)} – {formatDateOnly(s.endDate)} · {s._count.items} topics
                {s.series && (
                  <>
                    {" "}
                    · linked to{" "}
                    <Link className="link" href={`/series/${s.series.slug}`}>
                      {s.series.title}
                    </Link>
                  </>
                )}
              </p>
              {s.description && <p className="mt-2 flex-1 text-sm text-slate-700">{s.description}</p>}
              <div className="mt-4 flex flex-wrap items-start gap-2">
                <Link className="btn-secondary btn-sm" href={`/study-plan/${s.id}`}>
                  View timeline<span className="sr-only">: {s.title}</span>
                </Link>
                <ActionForm action={setSubscriptionAction} className="space-y-2">
                  <input type="hidden" name="scheduleId" value={s.id} />
                  <input type="hidden" name="subscribe" value={s.subscribed ? "0" : "1"} />
                  <SubmitButton
                    className={s.subscribed ? "btn-ghost btn-sm" : "btn-primary btn-sm"}
                    pendingText="Saving…"
                  >
                    {s.subscribed ? "Unfollow" : "Follow plan"}
                    <span className="sr-only">: {s.title}</span>
                  </SubmitButton>
                </ActionForm>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
