import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listPatterns, listSeriesOptions } from "@/server/queries/admin-content";
import { getSetting } from "@/server/services/settings";
import { PageHeader, EmptyState } from "@/components/ui";
import { sp, type SearchParams } from "../../_lib/util";
import { TestForm, toPatternOptions } from "../_form";
import { createTestAction } from "../actions";

export const metadata: Metadata = { title: "New test — Admin" };

export default async function NewTestPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("content.edit");
  const params = await searchParams;
  const [series, patterns, rules] = await Promise.all([listSeriesOptions(), listPatterns(), getSetting("examRules")]);
  const seriesId = series.some((s) => s.id === sp(params, "seriesId")) ? sp(params, "seriesId") : undefined;
  return (
    <div className="max-w-4xl">
      <PageHeader
        title="New test"
        subtitle="Create the test, then add sections and questions from the bank."
        actions={
          <Link href="/admin/tests" className="btn-secondary btn-sm">
            Cancel
          </Link>
        }
      />
      {series.length === 0 ? (
        <EmptyState
          title="Create a series first"
          action={
            <Link href="/admin/series/new" className="btn-primary">
              New series
            </Link>
          }
        >
          Every test belongs to a test series.
        </EmptyState>
      ) : (
        <TestForm
          action={createTestAction}
          series={series}
          patterns={toPatternOptions(patterns)}
          defaultSeriesId={seriesId}
          defaultTabSwitchPolicy={rules.defaultTabSwitchPolicy}
        />
      )}
    </div>
  );
}
