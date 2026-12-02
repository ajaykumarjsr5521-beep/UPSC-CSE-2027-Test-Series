import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { getScheduleAdmin } from "@/server/queries/admin-ops";
import { listSeriesOptions, listTestOptions } from "@/server/queries/admin-content";
import { listSubjectsWithTopics } from "@/server/services/catalog";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, EmptyState, Alert, Badge } from "@/components/ui";
import { formatDateOnly, formatDateTime, utcDateToKey } from "@/lib/time";
import { sp, toIstInput, type SearchParams } from "../../_lib/util";
import { ScheduleForm } from "../_form";
import {
  deleteScheduleItemAction,
  saveScheduleItemAction,
  setScheduleStatusAction,
  updateScheduleAction,
} from "../actions";

export const metadata: Metadata = { title: "Edit schedule — Admin" };

export default async function ScheduleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<SearchParams>;
}) {
  await requirePagePermission("schedule.manage");
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const [s, series, tests, subjects] = await Promise.all([
    getScheduleAdmin(id),
    listSeriesOptions(),
    listTestOptions(),
    listSubjectsWithTopics(),
  ]);
  if (!s) notFound();
  const editItem = s.items.find((i) => i.id === sp(query, "edit")) ?? null;
  const nextOrder = s.items.length ? Math.max(...s.items.map((i) => i.sortOrder)) + 1 : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title={s.title}
        subtitle={
          <>
            <StatusBadge status={s.status} /> · {formatDateOnly(s.startDate)} – {formatDateOnly(s.endDate)} ·{" "}
            {s.items.length} items · {s._count.subscriptions} subscribers
          </>
        }
        actions={
          <Link href="/admin/schedules" className="btn-secondary btn-sm">
            All schedules
          </Link>
        }
      />
      {sp(query, "created") && (
        <Alert kind="success">Schedule created as a draft. Add topics below, then publish.</Alert>
      )}

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ScheduleForm action={updateScheduleAction.bind(null, s.id)} schedule={s} series={series} />
        </div>
        <section className="card space-y-3" aria-labelledby="status">
          <h2 id="status" className="font-semibold">
            Status
          </h2>
          <p className="text-sm text-slate-600">
            Published schedules are visible to students; reminders are sent only for published schedules.
          </p>
          <div className="flex flex-wrap gap-2">
            {s.status !== "PUBLISHED" && (
              <ActionForm action={setScheduleStatusAction.bind(null, s.id, "PUBLISHED")} className="space-y-2">
                <SubmitButton className="btn-primary btn-sm">Publish</SubmitButton>
              </ActionForm>
            )}
            {s.status === "PUBLISHED" && (
              <ActionForm
                action={setScheduleStatusAction.bind(null, s.id, "DRAFT")}
                confirm="Students will no longer see this schedule."
                className="space-y-2"
              >
                <SubmitButton className="btn-secondary btn-sm">Unpublish</SubmitButton>
              </ActionForm>
            )}
            {s.status !== "ARCHIVED" && (
              <ActionForm
                action={setScheduleStatusAction.bind(null, s.id, "ARCHIVED")}
                confirm="Archive this schedule? Students will no longer see it."
                className="space-y-2"
              >
                <SubmitButton className="btn-danger btn-sm">Archive</SubmitButton>
              </ActionForm>
            )}
          </div>
        </section>
      </div>

      <section id="items" className="card" aria-labelledby="items-h">
        <h2 id="items-h" className="mb-3 font-semibold">
          Topics & scheduled tests
        </h2>
        {s.items.length === 0 ? (
          <EmptyState title="No items yet">Add the first topic below.</EmptyState>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Item</th>
                  <th scope="col">Study window</th>
                  <th scope="col">Recommended test</th>
                  <th scope="col">Test at (IST)</th>
                  <th scope="col">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {s.items.map((i) => (
                  <tr key={i.id} className={editItem?.id === i.id ? "bg-brand-50" : undefined}>
                    <td>{i.sortOrder}</td>
                    <td>
                      <span className="font-medium">{i.title}</span>
                      <div className="text-xs text-slate-500">
                        {i.topic.subject.name} · {i.topic.name}
                      </div>
                    </td>
                    <td className="whitespace-nowrap">
                      {formatDateOnly(i.studyStart)} – {formatDateOnly(i.studyEnd)}
                    </td>
                    <td>
                      {i.recommendedTest ? (
                        <>
                          <Link href={`/admin/tests/${i.recommendedTest.id}`} className="link">
                            {i.recommendedTest.title}
                          </Link>{" "}
                          {i.recommendedTest.status !== "PUBLISHED" && (
                            <Badge color="amber">{i.recommendedTest.status.toLowerCase()}</Badge>
                          )}
                        </>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="whitespace-nowrap">{i.testAt ? formatDateTime(i.testAt) : "—"}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        <Link href={`/admin/schedules/${s.id}?edit=${i.id}#item-form`} className="btn-secondary btn-sm">
                          Edit<span className="sr-only"> {i.title}</span>
                        </Link>
                        <ActionForm
                          action={deleteScheduleItemAction.bind(null, s.id, i.id)}
                          confirm="Delete this item? Student progress for it is removed."
                          className="space-y-2"
                        >
                          <SubmitButton className="btn-ghost btn-sm text-red-700">
                            Delete<span className="sr-only"> {i.title}</span>
                          </SubmitButton>
                        </ActionForm>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section id="item-form" aria-labelledby="item-form-h" className="max-w-3xl">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 id="item-form-h" className="font-semibold">
            {editItem ? `Edit item: ${editItem.title}` : "Add item"}
          </h2>
          {editItem && (
            <Link href={`/admin/schedules/${s.id}#items`} className="btn-ghost btn-sm">
              Cancel edit
            </Link>
          )}
        </div>
        <ActionForm
          key={editItem?.id ?? "new"}
          action={saveScheduleItemAction.bind(null, s.id, editItem?.id ?? null)}
          resetOnSuccess={!editItem}
          className="card space-y-4"
        >
          <div>
            <label htmlFor="topicId" className="label">
              Topic<span className="text-red-600"> *</span>
            </label>
            <select id="topicId" name="topicId" className="input" defaultValue={editItem?.topicId ?? ""} required>
              <option value="">Choose a topic…</option>
              {subjects.map((sub) => (
                <optgroup key={sub.id} label={sub.name}>
                  {sub.topics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <Field
            name="title"
            label="Title"
            required
            defaultValue={editItem?.title}
            placeholder="e.g. Fundamental Rights & DPSP"
          />
          <Field name="notes" label="Notes" as="textarea" rows={3} defaultValue={editItem?.notes} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              name="studyStart"
              label="Study from"
              type="date"
              required
              defaultValue={editItem ? utcDateToKey(editItem.studyStart) : ""}
            />
            <Field
              name="studyEnd"
              label="Study until"
              type="date"
              required
              defaultValue={editItem ? utcDateToKey(editItem.studyEnd) : ""}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="recommendedTestId" className="label">
                Recommended test
              </label>
              <select
                id="recommendedTestId"
                name="recommendedTestId"
                className="input"
                defaultValue={editItem?.recommendedTestId ?? ""}
              >
                <option value="">None</option>
                {tests.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.series.title} — {t.title}
                    {t.status !== "PUBLISHED" ? ` (${t.status.toLowerCase()})` : ""}
                  </option>
                ))}
              </select>
            </div>
            <Field
              name="testAt"
              label="Test date & time (IST)"
              type="datetime-local"
              defaultValue={toIstInput(editItem?.testAt)}
              hint="Used for dashboard 'upcoming' and reminders."
            />
          </div>
          <Field
            name="sortOrder"
            label="Sort order"
            type="number"
            min={0}
            max={10000}
            defaultValue={editItem?.sortOrder ?? nextOrder}
          />
          <SubmitButton>{editItem ? "Save item" : "Add item"}</SubmitButton>
        </ActionForm>
      </section>
    </div>
  );
}
