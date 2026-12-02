import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { getStudyPlan } from "@/server/services/study-plan";
import { isFollowingSchedule, orNotFound } from "@/server/queries/student-pages";
import { Badge, PageHeader, ProgressBar, Stat, StatusBadge } from "@/components/ui";
import { ActionForm, SubmitButton } from "@/components/form";
import { TopicStatusControl } from "@/components/student/TopicStatusControl";
import { setSubscriptionAction, setTopicProgressAction } from "@/app/actions/student";
import { formatDateOnly, formatDateTime } from "@/lib/time";

export const metadata: Metadata = { title: "Study plan" };

type Plan = Awaited<ReturnType<typeof getStudyPlan>>;
type Item = Plan["items"][number];

function monthKey(d: Date) {
  return d.toISOString().slice(0, 7);
}
function monthLabel(key: string) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", month: "long", year: "numeric" }).format(
    new Date(`${key}-01T00:00:00Z`),
  );
}

export default async function StudyPlanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requirePageUser(`/study-plan/${id}`);
  const plan = await orNotFound(getStudyPlan(user, id));
  const subscribed = await isFollowingSchedule(user.id, id);
  const tz = user.timezone;

  const groups = new Map<string, Item[]>();
  for (const item of plan.items) {
    const k = monthKey(item.studyStart);
    groups.set(k, [...(groups.get(k) ?? []), item]);
  }

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link className="link" href="/study-plan">
          Study plans
        </Link>{" "}
        <span aria-hidden="true">/</span> <span className="text-slate-600">{plan.schedule.title}</span>
      </nav>
      <PageHeader
        title={plan.schedule.title}
        subtitle={
          <>
            {formatDateOnly(plan.schedule.startDate)} – {formatDateOnly(plan.schedule.endDate)}
            {plan.schedule.series && (
              <>
                {" "}
                ·{" "}
                <Link className="link" href={`/series/${plan.schedule.series.slug}`}>
                  {plan.schedule.series.title}
                </Link>
              </>
            )}{" "}
            · test times shown in {tz}
          </>
        }
        actions={
          <ActionForm action={setSubscriptionAction} className="space-y-2">
            <input type="hidden" name="scheduleId" value={plan.schedule.id} />
            <input type="hidden" name="subscribe" value={subscribed ? "0" : "1"} />
            <SubmitButton className={subscribed ? "btn-secondary" : "btn-primary"} pendingText="Saving…">
              {subscribed ? "Unfollow plan" : "Follow plan"}
            </SubmitButton>
          </ActionForm>
        }
      />
      {plan.schedule.description && <p className="max-w-3xl text-sm text-slate-700">{plan.schedule.description}</p>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card sm:col-span-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Progress</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{plan.progress.percent}%</p>
          <p className="mb-2 text-xs text-slate-500">
            {plan.progress.completed} of {plan.progress.total} topics completed
          </p>
          <ProgressBar value={plan.progress.percent} label="Study plan progress" />
        </div>
        <Stat
          label="Overdue topics"
          value={plan.progress.overdue}
          hint="Past their study window and not yet completed"
        />
        <section aria-labelledby="next-up" className="card border-brand-100 bg-brand-50">
          <h2 id="next-up" className="text-xs font-medium uppercase tracking-wide text-brand-800">
            Next up
          </h2>
          {plan.next ? (
            <p className="mt-1 text-sm">
              <span className="font-semibold text-slate-900">{plan.next.title}</span>
              <span className="block text-xs text-slate-600">
                {plan.next.subject} · {formatDateOnly(plan.next.studyStart)} – {formatDateOnly(plan.next.studyEnd)}
              </span>
            </p>
          ) : (
            <p className="mt-1 text-sm text-slate-700">
              Every topic is complete. Keep revising with full-length mocks!
            </p>
          )}
          {plan.nextTest?.recommendedTest && (
            <p className="mt-2 text-sm">
              Next test:{" "}
              <Link className="link font-medium" href={`/tests/${plan.nextTest.recommendedTest.id}`}>
                {plan.nextTest.recommendedTest.title}
              </Link>
              {plan.nextTest.testAt && (
                <span className="block text-xs text-slate-600">{formatDateTime(plan.nextTest.testAt, tz)}</span>
              )}
            </p>
          )}
        </section>
      </div>

      <section aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="mb-3 text-lg font-semibold text-slate-900">
          Timeline
        </h2>
        <div className="space-y-6">
          {[...groups.entries()].map(([key, items]) => (
            <section key={key} aria-labelledby={`m-${key}`}>
              <h3 id={`m-${key}`} className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                {monthLabel(key)}
              </h3>
              <ol className="space-y-3">
                {items.map((item) => {
                  const highlight = item.overdue
                    ? "border-l-4 border-l-red-500"
                    : item.phase === "current"
                      ? "border-l-4 border-l-brand-600 bg-brand-50/40"
                      : item.status === "COMPLETED"
                        ? "border-l-4 border-l-emerald-500"
                        : "";
                  return (
                    <li
                      key={item.id}
                      className={`card ${highlight}`}
                      aria-current={item.phase === "current" ? "step" : undefined}
                    >
                      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-semibold text-slate-900">{item.title}</h4>
                            <StatusBadge status={item.status} />
                            {item.overdue && <Badge color="red">Overdue</Badge>}
                            {item.phase === "current" && <Badge color="blue">Current focus</Badge>}
                          </div>
                          <p className="mt-1 text-xs text-slate-600">
                            {item.subject} · {item.topic}
                          </p>
                          <dl className="mt-2 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                            <div>
                              <dt className="inline text-slate-500">Study window: </dt>
                              <dd className="inline">
                                {formatDateOnly(item.studyStart)} – {formatDateOnly(item.studyEnd)}
                              </dd>
                            </div>
                            {item.testAt && (
                              <div>
                                <dt className="inline text-slate-500">Test: </dt>
                                <dd className="inline">
                                  <time dateTime={item.testAt.toISOString()}>{formatDateTime(item.testAt, tz)}</time>
                                </dd>
                              </div>
                            )}
                          </dl>
                          {item.notes && <p className="mt-2 text-sm text-slate-700">{item.notes}</p>}
                          {item.recommendedTest && (
                            <p className="mt-2 text-sm">
                              Recommended test:{" "}
                              <Link className="link" href={`/tests/${item.recommendedTest.id}`}>
                                {item.recommendedTest.title}
                              </Link>{" "}
                              <span className="text-xs text-slate-500">
                                ({item.recommendedTest.durationMinutes} min)
                              </span>
                            </p>
                          )}
                        </div>
                        <div className="shrink-0">
                          <TopicStatusControl
                            action={setTopicProgressAction}
                            itemId={item.id}
                            scheduleId={plan.schedule.id}
                            status={item.status}
                            topic={item.title}
                          />
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
