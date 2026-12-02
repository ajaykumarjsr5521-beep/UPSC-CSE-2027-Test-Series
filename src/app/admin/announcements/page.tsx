import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listAnnouncementsAdmin, listProducts } from "@/server/queries/admin-ops";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import { PageHeader, EmptyState, Badge } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { createAnnouncementAction, deleteAnnouncementAction, setAnnouncementPublishedAction } from "./actions";

export const metadata: Metadata = { title: "Announcements — Admin" };

export default async function AnnouncementsPage() {
  await requirePagePermission("announcements.manage");
  const [items, products] = await Promise.all([listAnnouncementsAdmin(), listProducts()]);
  const now = new Date();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        subtitle="Published announcements appear on students' dashboards. Target a product to reach only its enrolled students."
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <section className="xl:col-span-1" aria-labelledby="new">
          <h2 id="new" className="mb-2 font-semibold">
            New announcement
          </h2>
          <ActionForm action={createAnnouncementAction} resetOnSuccess className="card space-y-4">
            <Field name="title" label="Title" required />
            <Field name="body" label="Message" as="textarea" rows={5} required />
            <Field
              name="productId"
              label="Audience"
              as="select"
              defaultValue=""
              options={[
                { value: "", label: "All students" },
                ...products.map((p) => ({ value: p.id, label: `Enrolled in: ${p.title}` })),
              ]}
            />
            <Field
              name="expiresAt"
              label="Expires (IST)"
              type="datetime-local"
              hint="Optional. Hidden from students after this time."
            />
            <Checkbox name="publish" label="Publish now" defaultChecked />
            <SubmitButton>Save announcement</SubmitButton>
          </ActionForm>
        </section>
        <section className="xl:col-span-2" aria-labelledby="list">
          <h2 id="list" className="mb-2 font-semibold">
            All announcements
          </h2>
          {items.length === 0 ? (
            <EmptyState title="No announcements yet" />
          ) : (
            <ul className="space-y-3">
              {items.map((a) => {
                const expired = a.expiresAt && a.expiresAt <= now;
                return (
                  <li key={a.id} className="card">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-medium">{a.title}</h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          {a.publishedAt ? (
                            <Badge color="green">published {formatDateTime(a.publishedAt)}</Badge>
                          ) : (
                            <Badge>draft</Badge>
                          )}
                          {expired && <Badge color="red">expired</Badge>}
                          <span>{a.productTitle ? `Audience: ${a.productTitle}` : "Audience: all students"}</span>
                          {a.expiresAt && <span>· expires {formatDateTime(a.expiresAt)}</span>}
                          {a.createdByEmail && <span>· by {a.createdByEmail}</span>}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <ActionForm
                          action={setAnnouncementPublishedAction.bind(null, a.id, !a.publishedAt)}
                          className="space-y-2"
                        >
                          <SubmitButton className="btn-secondary btn-sm">
                            {a.publishedAt ? "Unpublish" : "Publish"}
                          </SubmitButton>
                        </ActionForm>
                        <ActionForm
                          action={deleteAnnouncementAction.bind(null, a.id)}
                          confirm="Delete this announcement permanently?"
                          className="space-y-2"
                        >
                          <SubmitButton className="btn-danger btn-sm">Delete</SubmitButton>
                        </ActionForm>
                      </div>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{a.body}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
