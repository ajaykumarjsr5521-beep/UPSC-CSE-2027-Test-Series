import Link from "next/link";
import type { Metadata } from "next";
import { requirePagePermission } from "@/server/auth/current";
import { can, type Permission } from "@/server/auth/permissions";
import { PRODUCT_NAME } from "@/lib/format";
import { ArjunaMark } from "@/components/Brand";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { NavLinks, type NavItem } from "./_components/nav-links";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

const NAV: (NavItem & { perm: Permission })[] = [
  { href: "/admin", label: "Overview", perm: "admin.access" },
  { href: "/admin/users", label: "Users", perm: "users.read" },
  { href: "/admin/series", label: "Series & pricing", perm: "content.edit" },
  { href: "/admin/tests", label: "Tests", perm: "content.edit" },
  { href: "/admin/questions", label: "Question bank", perm: "content.edit" },
  { href: "/admin/orders", label: "Orders", perm: "orders.read" },
  { href: "/admin/announcements", label: "Announcements", perm: "announcements.manage" },
  { href: "/admin/support", label: "Support", perm: "support.manage" },
  { href: "/admin/schedules", label: "Study schedules", perm: "schedule.manage" },
  { href: "/admin/leaderboards", label: "Leaderboards", perm: "leaderboard.manage" },
  { href: "/admin/settings", label: "Settings", perm: "settings.manage" },
  { href: "/admin/audit", label: "Audit log", perm: "audit.read" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePagePermission("admin.access");
  const items = NAV.filter((n) => can(user.role, n.perm)).map(({ href, label }) => ({ href, label }));
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/admin" className="flex items-center gap-2 text-lg font-bold text-brand-800">
            <ArjunaMark className="h-8 w-8 shrink-0" />
            {PRODUCT_NAME} — Admin
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <ThemeSwitch />
            <span className="text-slate-600">
              {user.name}{" "}
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-700">
                {user.role.toLowerCase()}
              </span>
            </span>
            <Link className="btn-secondary btn-sm" href="/dashboard">
              Back to site
            </Link>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col gap-6 px-4 py-6 md:flex-row">
        <nav aria-label="Admin" className="md:w-56 md:shrink-0">
          <NavLinks items={items} />
        </nav>
        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
