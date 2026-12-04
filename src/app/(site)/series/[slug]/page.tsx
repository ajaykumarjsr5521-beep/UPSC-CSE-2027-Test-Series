import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/server/auth/current";
import { getSeriesDetail } from "@/server/services/catalog";
import { ActionForm, SubmitButton } from "@/components/form";
import { enrollAction } from "@/app/actions/exam";
import { Alert, Badge, PageHeader } from "@/components/ui";
import { DIFFICULTY_LABEL, FORMAT_LABEL, formatPaise } from "@/lib/format";
import { Price } from "@/components/Price";
import { formatDate, formatDateTime } from "@/lib/time";

export const dynamic = "force-dynamic";

export default async function SeriesDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const d = await getSeriesDetail(slug, user);
  if (!d) notFound();
  const { series, enrolled, availability } = d;
  const isFree = series.product.pricePaise === 0;

  return (
    <div>
      <p className="text-sm">
        <Link className="link" href="/series">
          ← All test series
        </Link>
      </p>
      <PageHeader
        title={series.title}
        subtitle={series.summary}
        actions={
          <Link className="btn-secondary" href={`/leaderboard/series/${series.slug}`}>
            Series leaderboard
          </Link>
        }
      />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="card">
            <p className="whitespace-pre-line text-sm text-slate-700">{series.description}</p>
            <ul className="mt-4 grid list-disc gap-1 pl-5 text-sm sm:grid-cols-2">
              {series.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="tests">
            <h2 id="tests" className="mb-3 text-lg font-semibold">
              Tests ({d.tests.length})
            </h2>
            <ul className="space-y-3">
              {d.tests.map((t) => {
                const last = t.attempts.find((a) => a.status === "SUBMITTED");
                const inProgress = t.attempts.find((a) => a.status === "IN_PROGRESS");
                return (
                  <li key={t.id} className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{t.title}</h3>
                        {t.access === "FREE" && <Badge color="green">Free</Badge>}
                        {t.upcoming && (
                          <Badge color="purple">Opens {formatDateTime(t.publishAt!, user?.timezone)}</Badge>
                        )}
                        {t.status !== "PUBLISHED" && <Badge color="amber">{t.status} (staff view)</Badge>}
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {FORMAT_LABEL[t.format]} · {t.questionCount} questions · {t.durationMinutes} min ·{" "}
                        {DIFFICULTY_LABEL[t.difficulty]} · +{Number(t.marksPerCorrect)}/−{Number(t.negativeMarks)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{t.topics.map((x) => x.topic.name).join(" · ")}</p>
                      {last && (
                        <p className="mt-1 text-xs text-slate-700">
                          Last score: {Number(last.score)} / {Number(last.maxScore)} ·{" "}
                          <Link className="link" href={`/results/${last.id}`}>
                            View result
                          </Link>
                        </p>
                      )}
                    </div>
                    <div className="shrink-0">
                      {inProgress ? (
                        <Link className="btn-primary" href={`/attempts/${inProgress.id}`}>
                          Resume
                        </Link>
                      ) : t.canAttempt ? (
                        <Link className="btn-primary" href={`/tests/${t.id}`}>
                          {last ? "Re-attempt" : "Start"}
                        </Link>
                      ) : t.upcoming ? (
                        <span className="text-sm text-slate-500">Scheduled</span>
                      ) : t.live ? (
                        <span className="text-sm text-slate-500">🔒 Enroll to unlock</span>
                      ) : (
                        <span className="text-sm text-slate-500">Not available</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
        <aside className="card h-fit space-y-4">
          <p>
            <Price
              size="xl"
              pricePaise={series.product.pricePaise}
              compareAtPricePaise={series.product.compareAtPricePaise}
              currency={series.product.currency}
            />
          </p>
          <p className="text-sm text-slate-600">
            {FORMAT_LABEL[series.format]} · {series.paper === "CSAT" ? "CSAT Paper II" : "GS Paper I"} ·{" "}
            {DIFFICULTY_LABEL[series.difficulty]}
          </p>
          {availability === "UPCOMING" && (
            <Alert kind="info">This series opens on {formatDate(series.availableFrom!)}. You can enroll now.</Alert>
          )}
          {availability === "CLOSED" && <Alert kind="warn">Enrollment for this series has closed.</Alert>}
          {enrolled ? (
            <Alert kind="success">You are enrolled in this series.</Alert>
          ) : !user ? (
            <Link className="btn-primary w-full" href={`/login?next=/series/${series.slug}`}>
              Sign in to enroll
            </Link>
          ) : availability !== "CLOSED" ? (
            <ActionForm action={enrollAction} className="space-y-3">
              <input type="hidden" name="seriesId" value={series.id} />
              <SubmitButton className="btn-primary w-full" pendingText="Please wait…">
                {isFree ? "Enroll for free" : `Buy for ${formatPaise(series.product.pricePaise)}`}
              </SubmitButton>
              {!isFree && (
                <p className="text-xs text-slate-500">
                  Secure payment. Access is granted only after the payment is verified by our server. See our refund
                  policy in the terms.
                </p>
              )}
            </ActionForm>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
