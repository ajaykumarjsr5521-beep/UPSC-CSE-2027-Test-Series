import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listUsers } from "@/server/services/admin";
import { PageHeader, StatusBadge, EmptyState, Pagination, Badge } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { hrefWith, label, oneOf, ROLES, sp, spPage, USER_STATUSES, type SearchParams } from "../_lib/util";

export const metadata: Metadata = { title: "Users — Admin" };

export default async function UsersPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("users.read");
  const params = await searchParams;
  const q = sp(params, "q", 100);
  const role = oneOf(sp(params, "role"), ROLES);
  const status = oneOf(sp(params, "status"), USER_STATUSES);
  const page = spPage(params);
  const data = await listUsers({ q: q || undefined, role, status, page });

  return (
    <div>
      <PageHeader title="Users" subtitle={`${data.total.toLocaleString("en-IN")} matching accounts`} />
      <form
        method="get"
        className="card mb-4 grid gap-3 sm:grid-cols-4 sm:items-end"
        role="search"
        aria-label="Filter users"
      >
        <div className="sm:col-span-2">
          <label htmlFor="q" className="label">
            Search name or email
          </label>
          <input id="q" name="q" className="input" defaultValue={q} placeholder="e.g. priya@" />
        </div>
        <div>
          <label htmlFor="role" className="label">
            Role
          </label>
          <select id="role" name="role" className="input" defaultValue={role ?? ""}>
            <option value="">All roles</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {label(r)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status" className="label">
            Status
          </label>
          <select id="status" name="status" className="input" defaultValue={status ?? ""}>
            <option value="">All statuses</option>
            {USER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {label(s)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex gap-2 sm:col-span-4">
          <button className="btn-primary btn-sm" type="submit">
            Apply filters
          </button>
          <Link className="btn-ghost btn-sm" href="/admin/users">
            Reset
          </Link>
        </div>
      </form>

      {data.items.length === 0 ? (
        <EmptyState title="No users found">Try a different search or filter.</EmptyState>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Role</th>
                <th scope="col">Status</th>
                <th scope="col">Joined</th>
                <th scope="col">Last login</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => (
                <tr key={u.id}>
                  <td>
                    <Link className="link font-medium" href={`/admin/users/${u.id}`}>
                      {u.name}
                    </Link>
                  </td>
                  <td>
                    {u.email} {!u.emailVerifiedAt && <Badge color="amber">unverified</Badge>}
                  </td>
                  <td>
                    <Badge color={u.role === "STUDENT" ? "gray" : "blue"}>{u.role.toLowerCase()}</Badge>
                  </td>
                  <td>
                    <StatusBadge status={u.status} />
                  </td>
                  <td className="whitespace-nowrap">{formatDateTime(u.createdAt)}</td>
                  <td className="whitespace-nowrap">{u.lastLoginAt ? formatDateTime(u.lastLoginAt) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={data.page}
        pages={data.pages}
        hrefFor={(p) => hrefWith("/admin/users", { q, role, status, page: p })}
      />
    </div>
  );
}
