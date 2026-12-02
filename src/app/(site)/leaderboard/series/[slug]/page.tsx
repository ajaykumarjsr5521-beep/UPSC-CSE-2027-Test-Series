import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageUser } from "@/server/auth/current";
import { getSeriesLeaderboard } from "@/server/services/leaderboard";
import { getLeaderboardSeries } from "@/server/queries/student-pages";
import { PageHeader } from "@/components/ui";
import { LeaderboardView } from "@/components/student/LeaderboardView";

export const metadata: Metadata = { title: "Series leaderboard" };

export default async function SeriesLeaderboardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await requirePageUser(`/leaderboard/series/${slug}`);
  const series = await getLeaderboardSeries(slug);
  if (!series) notFound();
  const data = await getSeriesLeaderboard(series.id, user.id);

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mb-2 text-sm">
        <Link className="link" href={`/series/${series.slug}`}>
          {series.title}
        </Link>
      </nav>
      <PageHeader
        title={`Series leaderboard: ${series.title}`}
        subtitle="Combined ranking across all published tests in this series."
      />
      <LeaderboardView kind="series" data={data} />
    </div>
  );
}
