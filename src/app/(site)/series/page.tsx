import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/server/auth/current";
import { listCatalog, listSubjectsWithTopics, type CatalogFilters } from "@/server/services/catalog";
import { MainsComingSoonCard } from "@/components/MainsComingSoonCard";
import { NotesComingSoonCard } from "@/components/NotesComingSoonCard";
import { SeriesCard } from "@/components/SeriesCard";
import { EmptyState, PageHeader } from "@/components/ui";
import { TAGLINE } from "@/lib/format";

export const metadata: Metadata = { title: "Test series" };
export const dynamic = "force-dynamic";

const pickEnum = <T extends string>(v: string | undefined, allowed: readonly T[]) =>
  v && (allowed as readonly string[]).includes(v) ? (v as T) : "";

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const filters: CatalogFilters = {
    q: sp.q?.slice(0, 100),
    subject: sp.subject,
    topic: sp.topic,
    format: pickEnum(sp.format, ["SECTIONAL", "HALF_LENGTH", "FULL_LENGTH"] as const),
    difficulty: pickEnum(sp.difficulty, ["EASY", "MEDIUM", "HARD", "MIXED"] as const),
    price: pickEnum(sp.price, ["free", "paid"] as const),
    availability: pickEnum(sp.availability, ["AVAILABLE", "UPCOMING", "CLOSED"] as const),
  };
  const user = await getCurrentUser();
  const [series, subjects] = await Promise.all([listCatalog(filters, user), listSubjectsWithTopics()]);
  const active = Object.values(filters).some(Boolean);

  return (
    <div>
      <PageHeader title="Test series" subtitle={`${TAGLINE} · UPSC CSE Prelims — GS Paper I and CSAT`} />
      <form
        method="get"
        className="card mb-6 grid gap-3 md:grid-cols-4 lg:grid-cols-7"
        role="search"
        aria-label="Search and filter test series"
      >
        <div className="md:col-span-4 lg:col-span-7">
          <label htmlFor="q" className="label">
            Search
          </label>
          <input
            id="q"
            name="q"
            defaultValue={filters.q}
            className="input"
            placeholder="Search series or tests, e.g. polity, full-length, CSAT"
          />
        </div>
        <div>
          <label htmlFor="subject" className="label">
            Subject
          </label>
          <select id="subject" name="subject" defaultValue={filters.subject ?? ""} className="input">
            <option value="">All subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label htmlFor="topic" className="label">
            Topic
          </label>
          <select id="topic" name="topic" defaultValue={filters.topic ?? ""} className="input">
            <option value="">All topics</option>
            {subjects.map((s) => (
              <optgroup key={s.id} label={s.name}>
                {s.topics.map((t) => (
                  <option key={t.id} value={t.slug}>
                    {t.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="format" className="label">
            Test format
          </label>
          <select id="format" name="format" defaultValue={filters.format} className="input">
            <option value="">All formats</option>
            <option value="SECTIONAL">Section-wise</option>
            <option value="HALF_LENGTH">Half-length</option>
            <option value="FULL_LENGTH">Full-length</option>
          </select>
        </div>
        <div>
          <label htmlFor="difficulty" className="label">
            Difficulty
          </label>
          <select id="difficulty" name="difficulty" defaultValue={filters.difficulty} className="input">
            <option value="">Any</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Moderate</option>
            <option value="HARD">Hard</option>
            <option value="MIXED">Mixed</option>
          </select>
        </div>
        <div>
          <label htmlFor="price" className="label">
            Price
          </label>
          <select id="price" name="price" defaultValue={filters.price} className="input">
            <option value="">Free & paid</option>
            <option value="free">Free / has free tests</option>
            <option value="paid">Paid</option>
          </select>
        </div>
        <div>
          <label htmlFor="availability" className="label">
            Availability
          </label>
          <select id="availability" name="availability" defaultValue={filters.availability} className="input">
            <option value="">Any</option>
            <option value="AVAILABLE">Available now</option>
            <option value="UPCOMING">Upcoming</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>
        <div className="flex items-end gap-2 md:col-span-4 lg:col-span-7">
          <button className="btn-primary" type="submit">
            Apply filters
          </button>
          {active && (
            <Link className="btn-ghost" href="/series">
              Clear
            </Link>
          )}
          <p className="ml-auto text-sm text-slate-600" aria-live="polite">
            {series.length} series found
          </p>
        </div>
      </form>
      {series.length === 0 ? (
        <EmptyState
          title="No series match these filters"
          action={
            <Link className="btn-secondary" href="/series">
              Clear filters
            </Link>
          }
        >
          Try a different subject, format or availability.
        </EmptyState>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {series.map((s) => (
            <SeriesCard key={s.id} s={s} />
          ))}
        </div>
      )}
      {!active && (
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
          <MainsComingSoonCard />
          <NotesComingSoonCard />
        </div>
      )}
    </div>
  );
}
