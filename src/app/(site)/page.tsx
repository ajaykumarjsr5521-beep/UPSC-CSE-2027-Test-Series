import Link from "next/link";
import { getCurrentUser } from "@/server/auth/current";
import { listCatalog } from "@/server/services/catalog";
import { countPublishedTests } from "@/server/queries/student-pages";
import { MainsComingSoonCard } from "@/components/MainsComingSoonCard";
import { NotesComingSoonCard } from "@/components/NotesComingSoonCard";
import { SeriesCard } from "@/components/SeriesCard";
import { FreeTestsCard } from "@/components/FreeTestsCard";
import { PRODUCT_NAME } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getCurrentUser();
  const [series, testCount] = await Promise.all([listCatalog({}, user), countPublishedTests()]);
  const featured = series.filter((s) => s.availability === "AVAILABLE").slice(0, 2);
  // Free tests that can be taken now, full-length mocks first, for the free card in the popular row.
  const freeNow = series
    .flatMap((s) =>
      s.tests
        .filter((t) => (t.free || s.isFree) && t.live)
        .map((t) => ({ ...t, seriesTitle: s.title, full: s.format === "FULL_LENGTH" })),
    )
    .sort((a, b) => Number(b.full) - Number(a.full));
  const freeTests = series.reduce((n, s) => n + (s.isFree ? s.testCount : s.freeTestCount), 0);

  return (
    <div className="space-y-16">
      <section className="rounded-2xl bg-gradient-to-br from-brand-900 to-brand-700 px-6 py-14 text-white sm:px-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-100">UPSC CSE Prelims 2027</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{PRODUCT_NAME}</h1>
        <p className="mt-4 max-w-2xl text-lg text-brand-100">
          Section-wise tests, half-length and full-length mocks on the Prelims pattern — with negative marking, detailed
          explanations, rankings, streaks and a syllabus-based study plan.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/series" className="btn bg-white text-brand-800 hover:bg-brand-50">
            Explore test series
          </Link>
          {user ? (
            <Link href="/dashboard" className="btn border border-white/40 text-white hover:bg-white/10">
              Go to dashboard
            </Link>
          ) : (
            <Link href="/register" className="btn border border-white/40 text-white hover:bg-white/10">
              Start free — {freeTests} free tests
            </Link>
          )}
        </div>
        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6">
          <div>
            <dt className="text-sm text-brand-100">Tests</dt>
            <dd className="text-3xl font-bold">{testCount}</dd>
          </div>
          <div>
            <dt className="text-sm text-brand-100">Series</dt>
            <dd className="text-3xl font-bold">{series.length}</dd>
          </div>
          <div>
            <dt className="text-sm text-brand-100">Free tests</dt>
            <dd className="text-3xl font-bold">{freeTests}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="text-2xl font-bold">
          How {PRODUCT_NAME} works
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[
            [
              "Follow the study plan",
              "A syllabus-based timeline with recommended study dates, topic status and test dates.",
            ],
            [
              "Test section by section",
              "Topic-wise tests for every Prelims subject, then cumulative and half-length mocks.",
            ],
            [
              "Take full-length mocks",
              "Timed mocks on the Prelims pattern with configurable marking and negative marking.",
            ],
            ["Analyse & improve", "Score and rank trends, accuracy, time management and topic-wise revision areas."],
          ].map(([t, d], i) => (
            <div key={t} className="card">
              <p className="text-sm font-bold text-brand-700">Step {i + 1}</p>
              <h3 className="mt-1 font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured">
        <div className="flex items-end justify-between">
          <h2 id="featured" className="text-2xl font-bold">
            Popular series
          </h2>
          <Link className="link text-sm" href="/series">
            View all {series.length} series →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {freeNow.length > 0 && <FreeTestsCard tests={freeNow.slice(0, 4)} total={freeNow.length} />}
          {featured.map((s) => (
            <SeriesCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <MainsComingSoonCard />
        <NotesComingSoonCard />
      </div>

      <section className="card" aria-labelledby="integrity-h">
        <h2 id="integrity-h" className="text-lg font-semibold">
          Fair, exam-like conditions
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Timed tests end automatically if you leave the exam page, copying is disabled, and all scores and rankings are
          computed on our servers. We use deterrents only — no camera, microphone or device monitoring.{" "}
          <Link className="link" href="/integrity-policy">
            Read the exam integrity policy
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
