import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requirePageUser } from "@/server/auth/current";
import { getTestLeaderboard } from "@/server/services/leaderboard";
import { getLeaderboardTest } from "@/server/queries/student-pages";
import { PageHeader } from "@/components/ui";
import { LeaderboardView } from "@/components/student/LeaderboardView";
import { FORMAT_LABEL } from "@/lib/format";

export const metadata: Metadata = { title: "Test leaderboard" };

export default async function TestLeaderboardPage({ params }: { params: Promise<{ testId: string }> }) {
  const { testId } = await params;
  const user = await requirePageUser(`/leaderboard/test/${testId}`);
  const test = await getLeaderboardTest(testId);
  if (!test) notFound();
  const data = await getTestLeaderboard(test.id, user.id);

  return (
    <div>
      <nav aria-label="Breadcrumb" className="mb-2 text-sm">
        <Link className="link" href={`/series/${test.series.slug}`}>
          {test.series.title}
        </Link>{" "}
        <span aria-hidden="true">/</span>{" "}
        <Link className="link" href={`/tests/${test.id}`}>
          {test.title}
        </Link>
      </nav>
      <PageHeader
        title={`Leaderboard: ${test.title}`}
        subtitle={FORMAT_LABEL[test.format] ?? test.format}
        actions={
          <Link className="btn-secondary" href={`/leaderboard/series/${test.series.slug}`}>
            Series leaderboard
          </Link>
        }
      />
      <LeaderboardView kind="test" data={data} />
    </div>
  );
}
