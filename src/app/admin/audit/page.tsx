import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { listAudit } from "@/server/services/admin";
import { auditEntityTypes } from "@/server/queries/admin-ops";
import { PageHeader, EmptyState, Pagination } from "@/components/ui";
import { formatDateTime } from "@/lib/time";
import { hrefWith, sp, spPage, type SearchParams } from "../_lib/util";

export const metadata: Metadata = { title: "Audit log — Admin" };

function pretty(details: unknown): string | null {
  if (details === null || details === undefined) return null;
  const s = JSON.stringify(details, null, 2);
  return s.length > 1200 ? `${s.slice(0, 1200)}\n…` : s;
}

export default async function AuditPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  await requirePagePermission("audit.read");
  const params = await searchParams;
  const types = await auditEntityTypes();
  const entityType = types.includes(sp(params, "entityType")) ? sp(params, "entityType") : "";
  const action = sp(params, "action", 80).replace(/[^A-Za-z0-9._-]/g, "");
  const page = spPage(params);
  const data = await listAudit({ entityType: entityType || undefined, action: action || undefined, page });

  return (
    <div>
      <PageHeader
        title="Audit log"
        subtitle={`${data.total.toLocaleString("en-IN")} entries. Details are redacted; secrets are never logged.`}
      />
      <form
        method="get"
        className="card mb-4 grid gap-3 sm:grid-cols-3 sm:items-end"
        role="search"
        aria-label="Filter audit log"
      >
        <div>
          <label htmlFor="entityType" className="label">
            Entity type
          </label>
          <select id="entityType" name="entityType" className="input" defaultValue={entityType}>
            <option value="">All</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="action" className="label">
            Action starts with
          </label>
          <input
            id="action"
            name="action"
            className="input"
            defaultValue={action}
            placeholder="e.g. order. or user.role"
          />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="btn-primary btn-sm">
            Apply filters
          </button>
          <Link href="/admin/audit" className="btn-ghost btn-sm">
            Reset
          </Link>
        </div>
      </form>
      {data.items.length === 0 ? (
        <EmptyState title="No audit entries match" />
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Time</th>
                <th scope="col">Actor</th>
                <th scope="col">Action</th>
                <th scope="col">Entity</th>
                <th scope="col">Details</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((e) => {
                const d = pretty(e.details);
                return (
                  <tr key={e.id}>
                    <td className="whitespace-nowrap">{formatDateTime(e.createdAt)}</td>
                    <td className="text-xs">{e.actor?.email ?? (e.actorId ? e.actorId : "system")}</td>
                    <td className="font-mono text-xs">{e.action}</td>
                    <td className="text-xs">
                      {e.entityType}
                      {e.entityId && <div className="font-mono text-slate-500">{e.entityId}</div>}
                    </td>
                    <td className="max-w-md">
                      {d ? (
                        <pre className="max-h-40 overflow-auto whitespace-pre-wrap break-all rounded bg-slate-50 p-2 text-xs">
                          {d}
                        </pre>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pagination
        page={data.page}
        pages={data.pages}
        hrefFor={(p) => hrefWith("/admin/audit", { entityType, action, page: p })}
      />
    </div>
  );
}
