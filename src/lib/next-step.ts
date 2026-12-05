/**
 * The one thing the dashboard asks the student to do next (WI-035), in priority order:
 * 1. resume a test in progress, 2. the next scheduled test, 3. continue an enrolled series,
 * 4. start with a free test.
 */
export type NextStep = {
  kind: "resume" | "scheduled" | "series" | "free";
  eyebrow: string;
  title: string;
  detail?: string;
  href: string;
  cta: string;
  date?: Date | null;
};

type InProgress = { id: string; mode: string; deadlineAt: Date | null; test: { title: string } };
type Scheduled = { testAt: Date | null; recommendedTest: { id: string; title: string } | null };
type Series = { slug: string; title: string; completed: number; total: number };

export function pickNextStep(d: {
  inProgress: InProgress[];
  planNextTest?: Scheduled | null;
  upcoming: Scheduled[];
  series: Series[];
}): NextStep {
  const resume = d.inProgress[0];
  if (resume) {
    return {
      kind: "resume",
      eyebrow: resume.mode === "TIMED" ? "Timed test in progress" : "Practice in progress",
      title: resume.test.title,
      detail: d.inProgress.length > 1 ? `You have ${d.inProgress.length} tests in progress.` : undefined,
      href: `/attempts/${resume.id}`,
      cta: "Resume test",
      date: resume.deadlineAt,
    };
  }
  const scheduled = [d.planNextTest, ...d.upcoming].find((u) => u?.recommendedTest);
  if (scheduled?.recommendedTest) {
    return {
      kind: "scheduled",
      eyebrow: "Next scheduled test",
      title: scheduled.recommendedTest.title,
      href: `/tests/${scheduled.recommendedTest.id}`,
      cta: "View test",
      date: scheduled.testAt,
    };
  }
  const series = d.series.find((s) => s.completed < s.total);
  if (series) {
    return {
      kind: "series",
      eyebrow: "Continue your series",
      title: series.title,
      detail: `${series.completed} of ${series.total} tests done.`,
      href: `/series/${series.slug}`,
      cta: "Open series",
    };
  }
  return {
    kind: "free",
    eyebrow: "Get started",
    title: "Take a free test",
    detail: "Every series has a free test with full results, rank and explanations.",
    href: "/series",
    cta: "Browse free tests",
  };
}
