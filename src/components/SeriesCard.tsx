import Link from "next/link";
import { Badge } from "./ui";
import { Price } from "./Price";
import { DIFFICULTY_LABEL, FORMAT_LABEL } from "@/lib/format";
import { formatDate } from "@/lib/time";

export type SeriesCardData = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  format: string;
  paper: string;
  difficulty: string;
  features: string[];
  availability: "AVAILABLE" | "UPCOMING" | "CLOSED";
  availableFrom: Date | null;
  pricePaise: number;
  compareAtPricePaise?: number | null;
  currency: string;
  testCount: number;
  liveTestCount: number;
  freeTestCount: number;
  minDuration: number;
  maxDuration: number;
  subjects: string[];
  topics: string[];
  enrolled: boolean;
  isFree: boolean;
};

export function SeriesCard({ s }: { s: SeriesCardData }) {
  const duration =
    s.minDuration === s.maxDuration
      ? `${s.minDuration} min per test`
      : `${s.minDuration}–${s.maxDuration} min per test`;
  return (
    <article className="card flex flex-col" aria-labelledby={`s-${s.id}`}>
      <div className="mb-2 flex flex-wrap gap-1.5">
        <Badge color="blue">{FORMAT_LABEL[s.format]}</Badge>
        <Badge>{s.paper === "CSAT" ? "CSAT · Paper II" : "GS · Paper I"}</Badge>
        <Badge color={s.difficulty === "HARD" ? "red" : s.difficulty === "EASY" ? "green" : "amber"}>
          {DIFFICULTY_LABEL[s.difficulty]}
        </Badge>
        {s.availability === "AVAILABLE" && <Badge color="green">Available now</Badge>}
        {s.availability === "UPCOMING" && (
          <Badge color="purple">Opens {s.availableFrom ? formatDate(s.availableFrom) : "soon"}</Badge>
        )}
        {s.availability === "CLOSED" && <Badge color="red">Closed</Badge>}
      </div>
      <h3 id={`s-${s.id}`} className="text-lg font-semibold text-slate-900">
        {s.title}
      </h3>
      <p className="mt-1 text-sm text-slate-600">{s.summary}</p>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-slate-500">Tests</dt>
          <dd className="font-medium">
            {s.testCount}
            {s.liveTestCount < s.testCount && (
              <span className="text-xs text-slate-500"> ({s.testCount - s.liveTestCount} scheduled)</span>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">Duration</dt>
          <dd className="font-medium">{s.testCount ? duration : "—"}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500">Subjects / topics</dt>
          <dd className="font-medium">
            {s.subjects.join(", ") || "—"}
            {s.topics.length > 0 && s.topics.length <= 6 && (
              <span className="block text-xs font-normal text-slate-500">{s.topics.join(" · ")}</span>
            )}
            {s.topics.length > 6 && (
              <span className="block text-xs font-normal text-slate-500">{s.topics.length} topics covered</span>
            )}
          </dd>
        </div>
      </dl>
      <ul className="mt-3 flex-1 list-disc space-y-0.5 pl-5 text-sm text-slate-700">
        {s.features.slice(0, 4).map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <div>
          <p>
            <Price pricePaise={s.pricePaise} compareAtPricePaise={s.compareAtPricePaise} currency={s.currency} />
          </p>
          {!s.isFree && s.freeTestCount > 0 && (
            <p className="text-xs text-emerald-700">
              {s.freeTestCount} free test{s.freeTestCount > 1 ? "s" : ""} included
            </p>
          )}
        </div>
        <Link href={`/series/${s.slug}`} className={s.enrolled ? "btn-secondary" : "btn-primary"}>
          {s.enrolled
            ? "Go to tests"
            : s.isFree
              ? "Enroll free"
              : s.availability === "UPCOMING"
                ? "View details"
                : "Enroll now"}
        </Link>
      </div>
    </article>
  );
}
