import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { PageHeader } from "@/components/ui";
import { SeriesForm } from "../_form";
import { createSeriesAction } from "../actions";

export const metadata: Metadata = { title: "New series — Admin" };

export default async function NewSeriesPage() {
  await requirePagePermission("content.edit");
  return (
    <div className="max-w-3xl">
      <PageHeader
        title="New test series"
        subtitle="New series start as drafts; publish them when tests are ready."
        actions={
          <Link href="/admin/series" className="btn-secondary btn-sm">
            Cancel
          </Link>
        }
      />
      <SeriesForm action={createSeriesAction} />
    </div>
  );
}
