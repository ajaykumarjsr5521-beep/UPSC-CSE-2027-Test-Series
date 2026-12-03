import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { getUserDetail } from "@/server/services/admin";
import { listProducts } from "@/server/queries/admin-ops";
import { ActionForm, SubmitButton } from "@/components/form";
import { PageHeader, StatusBadge, EmptyState, Alert, Badge } from "@/components/ui";
import { formatPaise } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { label, orNotFound, ROLES } from "../../_lib/util";
import { processDeletionAction, setEnrollmentAction, setRoleAction, setStatusAction } from "../actions";

export const metadata: Metadata = { title: "User — Admin" };

export default async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const viewer = await requirePagePermission("users.read");
  const { id } = await params;
  const [u, products] = await Promise.all([orNotFound(getUserDetail(id)), listProducts()]);
  const canManage = can(viewer.role, "users.manage");
  const canEnroll = can(viewer.role, "enrollments.manage");
  const canOrders = can(viewer.role, "orders.read");
  const canContent = can(viewer.role, "content.edit");
  const isSelf = viewer.id === u.id;
  const deleted = u.status === "DELETED";
  const enrollmentByProduct = new Map(u.enrollments.map((e) => [e.productId, e]));

  return (
    <div className="space-y-6">
      <PageHeader
        title={u.name}
        subtitle={
          <>
            {u.email} · <StatusBadge status={u.status} /> ·{" "}
            <Badge color={u.role === "STUDENT" ? "gray" : "blue"}>{u.role.toLowerCase()}</Badge>
          </>
        }
        actions={
          <Link href="/admin/users" className="btn-secondary btn-sm">
            All users
          </Link>
        }
      />

      {u.status === "DELETION_REQUESTED" && (
        <Alert kind="warn" title="Account deletion requested">
          Requested {u.deletionRequestedAt ? formatDateTime(u.deletionRequestedAt) : "—"}.{" "}
          {canManage
            ? "Process the deletion below once any open payment or support issues are settled."
            : "An administrator with user-management rights must process it."}
        </Alert>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card lg:col-span-2" aria-labelledby="details">
          <h2 id="details" className="mb-3 font-semibold">
            Details
          </h2>
          <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Display name</dt>
              <dd>{u.displayName ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Timezone</dt>
              <dd>{u.timezone}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Email verified</dt>
              <dd>{u.emailVerifiedAt ? formatDateTime(u.emailVerifiedAt) : "Not verified"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Joined</dt>
              <dd>{formatDateTime(u.createdAt)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Last login</dt>
              <dd>{u.lastLoginAt ? formatDateTime(u.lastLoginAt) : "—"}</dd>
            </div>
            <div>
              <dt className="text-slate-500">User ID</dt>
              <dd className="font-mono text-xs">{u.id}</dd>
            </div>
          </dl>
        </section>

        <section className="card space-y-4" aria-labelledby="manage">
          <h2 id="manage" className="font-semibold">
            Account controls
          </h2>
          {!canManage ? (
            <p className="text-sm text-slate-600">You can view this account but not change it.</p>
          ) : isSelf ? (
            <p className="text-sm text-slate-600">You cannot change your own role or status.</p>
          ) : deleted ? (
            <p className="text-sm text-slate-600">This account has been deleted and anonymised.</p>
          ) : (
            <>
              <ActionForm
                action={setRoleAction.bind(null, u.id)}
                confirm="Changing the role changes this person's access and signs them out everywhere."
                className="space-y-2"
              >
                <label htmlFor="role" className="label">
                  Role
                </label>
                <div className="flex gap-2">
                  <select id="role" name="role" className="input" defaultValue={u.role}>
                    {ROLES.map((r) => (
                      <option key={r} value={r}>
                        {label(r)}
                      </option>
                    ))}
                  </select>
                  <SubmitButton className="btn-secondary">Change</SubmitButton>
                </div>
              </ActionForm>
              {u.status === "SUSPENDED" ? (
                <ActionForm action={setStatusAction.bind(null, u.id, "ACTIVE")} className="space-y-2">
                  <SubmitButton className="btn-secondary w-full">Reactivate account</SubmitButton>
                </ActionForm>
              ) : (
                <ActionForm
                  action={setStatusAction.bind(null, u.id, "SUSPENDED")}
                  confirm="Suspending signs the user out and blocks sign-in."
                  className="space-y-2"
                >
                  <SubmitButton className="btn-danger w-full">Suspend account</SubmitButton>
                </ActionForm>
              )}
              {u.status === "DELETION_REQUESTED" && (
                <ActionForm
                  action={processDeletionAction.bind(null, u.id)}
                  confirm="This permanently anonymises the account. It cannot be undone."
                  className="space-y-2"
                >
                  <SubmitButton className="btn-danger w-full" pendingText="Deleting…">
                    Process account deletion
                  </SubmitButton>
                </ActionForm>
              )}
            </>
          )}
        </section>
      </div>

      <section className="card" aria-labelledby="enrollments">
        <h2 id="enrollments" className="mb-3 font-semibold">
          Enrollments
        </h2>
        {products.length === 0 ? (
          <EmptyState title="No products exist yet" />
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Access</th>
                  <th scope="col">Source</th>
                  <th scope="col">Since</th>
                  {canEnroll && <th scope="col">Action</th>}
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const e = enrollmentByProduct.get(p.id);
                  const active = e?.status === "ACTIVE";
                  return (
                    <tr key={p.id}>
                      <td>
                        {p.title} {!p.isActive && <Badge>inactive</Badge>}
                      </td>
                      <td>{formatPaise(p.pricePaise, p.currency)}</td>
                      <td>{e ? <StatusBadge status={e.status} /> : <span className="text-slate-500">None</span>}</td>
                      <td>{e ? label(e.source) : "—"}</td>
                      <td className="whitespace-nowrap">{e ? formatDateTime(e.createdAt) : "—"}</td>
                      {canEnroll && (
                        <td>
                          {deleted ? (
                            "—"
                          ) : active ? (
                            <ActionForm
                              action={setEnrollmentAction.bind(null, u.id, p.id, false)}
                              confirm={`Revoke access to “${p.title}”? Paid orders are not refunded automatically.`}
                              className="space-y-2"
                            >
                              <SubmitButton className="btn-danger btn-sm">Revoke</SubmitButton>
                            </ActionForm>
                          ) : (
                            <ActionForm action={setEnrollmentAction.bind(null, u.id, p.id, true)} className="space-y-2">
                              <SubmitButton className="btn-secondary btn-sm">Grant access</SubmitButton>
                            </ActionForm>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card" aria-labelledby="orders">
          <h2 id="orders" className="mb-3 font-semibold">
            Recent orders
          </h2>
          {u.orders.length === 0 ? (
            <EmptyState title="No orders" />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Receipt</th>
                    <th scope="col">Product</th>
                    <th scope="col">Amount</th>
                    <th scope="col">Status</th>
                    <th scope="col">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {u.orders.map((o) => (
                    <tr key={o.id}>
                      <td className="font-mono text-xs">
                        {canOrders ? (
                          <Link className="link" href={`/admin/orders/${o.id}`}>
                            {o.receiptNumber}
                          </Link>
                        ) : (
                          o.receiptNumber
                        )}
                      </td>
                      <td>{o.productTitle}</td>
                      <td>{formatPaise(o.amountPaise, o.currency)}</td>
                      <td>
                        <StatusBadge status={o.status} />
                      </td>
                      <td className="whitespace-nowrap">{formatDateTime(o.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
        <section className="card" aria-labelledby="attempts">
          <h2 id="attempts" className="mb-3 font-semibold">
            Recent attempts
          </h2>
          {u.attempts.length === 0 ? (
            <EmptyState title="No attempts" />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Test</th>
                    <th scope="col">Mode</th>
                    <th scope="col">Status</th>
                    <th scope="col">Score</th>
                    <th scope="col">Started</th>
                  </tr>
                </thead>
                <tbody>
                  {u.attempts.map((a) => (
                    <tr key={a.id}>
                      <td>
                        {canContent ? (
                          <Link className="link" href={`/admin/tests/${a.testId}`}>
                            {a.test.title}
                          </Link>
                        ) : (
                          a.test.title
                        )}
                      </td>
                      <td>{label(a.mode)}</td>
                      <td>
                        <StatusBadge status={a.status} />
                        {a.submitReason === "TAB_SWITCH" && (
                          <span className="ml-1">
                            <Badge color="red">tab switch</Badge>
                          </span>
                        )}
                      </td>
                      <td>{a.score !== null ? `${a.score.toString()} / ${a.maxScore?.toString() ?? "—"}` : "—"}</td>
                      <td className="whitespace-nowrap">{formatDateTime(a.startedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
