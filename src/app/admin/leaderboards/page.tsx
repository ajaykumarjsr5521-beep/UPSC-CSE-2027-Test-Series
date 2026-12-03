import type { Metadata } from "next";
import type { LeaderboardSetting } from "@/generated/prisma/client";
import { requirePagePermission } from "@/server/auth/current";
import { listLeaderboardSettings } from "@/server/queries/admin-ops";
import { listSeriesOptions, listTestOptions } from "@/server/queries/admin-content";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import { PageHeader, EmptyState, Badge } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { label } from "../_lib/util";
import {
  deleteLeaderboardOverrideAction,
  saveDefaultLeaderboardAction,
  saveLeaderboardOverrideAction,
} from "./actions";

export const metadata: Metadata = { title: "Leaderboards — Admin" };

const RULES = [
  { value: "SCORE_THEN_TIME", label: "Score, then less time taken" },
  { value: "SCORE_THEN_ACCURACY", label: "Score, then accuracy" },
  { value: "SCORE_ONLY", label: "Score only" },
];
const TIES = [
  { value: "STANDARD", label: "Standard (1, 2, 2, 4)" },
  { value: "DENSE", label: "Dense (1, 2, 2, 3)" },
];

function SettingFields({
  s,
}: {
  s?: Pick<LeaderboardSetting, "enabled" | "rankingRule" | "tieHandling" | "minTestsForSeries" | "topN"> | null;
}) {
  return (
    <>
      <Checkbox name="enabled" label="Leaderboard enabled" defaultChecked={s?.enabled ?? true} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="rankingRule"
          label="Ranking rule"
          as="select"
          defaultValue={s?.rankingRule ?? "SCORE_THEN_TIME"}
          options={RULES}
        />
        <Field
          name="tieHandling"
          label="Tie handling"
          as="select"
          defaultValue={s?.tieHandling ?? "STANDARD"}
          options={TIES}
        />
        <Field
          name="minTestsForSeries"
          label="Min. tests for series board"
          type="number"
          min={1}
          max={100}
          defaultValue={s?.minTestsForSeries ?? 1}
        />
        <Field name="topN" label="Show top N" type="number" min={10} max={1000} defaultValue={s?.topN ?? 100} />
      </div>
    </>
  );
}

export default async function LeaderboardsPage() {
  await requirePagePermission("leaderboard.manage");
  const [settings, series, tests] = await Promise.all([
    listLeaderboardSettings(),
    listSeriesOptions(),
    listTestOptions(),
  ]);
  const def = settings.find((s) => s.isDefault) ?? null;
  const overrides = settings.filter((s) => !s.isDefault);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leaderboards"
        subtitle="Rankings use only each student's first timed attempt. Students appear only if they opted in to the leaderboard."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <section aria-labelledby="default">
          <h2 id="default" className="mb-2 font-semibold">
            Default settings
          </h2>
          <ActionForm action={saveDefaultLeaderboardAction} className="card space-y-4">
            <SettingFields s={def} />
            <SubmitButton>Save default</SubmitButton>
          </ActionForm>
        </section>
        <section aria-labelledby="add">
          <h2 id="add" className="mb-2 font-semibold">
            Add or replace an override
          </h2>
          <ActionForm action={saveLeaderboardOverrideAction} resetOnSuccess className="card space-y-4">
            <div>
              <label htmlFor="scope" className="label">
                Applies to<span className="text-red-600"> *</span>
              </label>
              <select id="scope" name="scope" className="input" defaultValue="" required>
                <option value="">Choose a series or test…</option>
                <optgroup label="Series">
                  {series.map((s) => (
                    <option key={s.id} value={`series:${s.id}`}>
                      {s.title}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Tests">
                  {tests.map((t) => (
                    <option key={t.id} value={`test:${t.id}`}>
                      {t.series.title} — {t.title}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>
            <SettingFields />
            <SubmitButton>Save override</SubmitButton>
          </ActionForm>
        </section>
      </div>
      <section aria-labelledby="overrides">
        <h2 id="overrides" className="mb-2 font-semibold">
          Overrides
        </h2>
        {overrides.length === 0 ? (
          <EmptyState title="No overrides">All series and tests use the default settings.</EmptyState>
        ) : (
          <div className="card overflow-x-auto p-0">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Scope</th>
                  <th scope="col">Enabled</th>
                  <th scope="col">Rule</th>
                  <th scope="col">Ties</th>
                  <th scope="col" className="text-right">
                    Min tests
                  </th>
                  <th scope="col" className="text-right">
                    Top N
                  </th>
                  <th scope="col">Updated</th>
                  <th scope="col">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {overrides.map((o) => (
                  <tr key={o.id}>
                    <td>
                      {o.series ? (
                        <>
                          <Badge color="purple">series</Badge> {o.series.title}
                        </>
                      ) : o.test ? (
                        <>
                          <Badge color="blue">test</Badge> {o.test.title}
                        </>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>{o.enabled ? <Badge color="green">on</Badge> : <Badge color="red">off</Badge>}</td>
                    <td>{label(o.rankingRule)}</td>
                    <td>{label(o.tieHandling)}</td>
                    <td className="text-right">{o.minTestsForSeries}</td>
                    <td className="text-right">{o.topN}</td>
                    <td className="whitespace-nowrap">{formatDateTime(o.updatedAt)}</td>
                    <td>
                      <ActionForm
                        action={deleteLeaderboardOverrideAction.bind(null, o.id)}
                        confirm="Remove this override?"
                        className="space-y-2"
                      >
                        <SubmitButton className="btn-ghost btn-sm text-red-700">Delete</SubmitButton>
                      </ActionForm>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
