"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { logoutAction } from "@/app/actions/auth";
import { PRODUCT_NAME } from "@/lib/format";
import { activeSection, type NavKey } from "./active";
import { AnalysisIcon, BellIcon, ChevronDownIcon, HomeIcon, NotebookIcon, PlanIcon, TestsIcon } from "./icons";

export type NavUser = { name: string; unread: number; isStaff: boolean };

const SECTIONS: {
  key: NavKey;
  href: string;
  label: string;
  short: string;
  Icon: (p: { className?: string }) => ReactNode;
}[] = [
  { key: "dashboard", href: "/dashboard", label: "Dashboard", short: "Home", Icon: HomeIcon },
  { key: "tests", href: "/series", label: "Test series", short: "Tests", Icon: TestsIcon },
  { key: "plan", href: "/study-plan", label: "Study plan", short: "Plan", Icon: PlanIcon },
  { key: "notebook", href: "/notebook", label: "Notebook", short: "Notebook", Icon: NotebookIcon },
  { key: "analysis", href: "/analytics", label: "Analysis", short: "Analysis", Icon: AnalysisIcon },
];

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "?") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/**
 * Site navigation (WI-032). Desktop: section links in the header, with the current one highlighted.
 * Phones: a bottom tab bar for the five sections, so the header stays one row.
 * Alerts and account links (profile, orders, support, admin, sign out) sit behind a bell and an account menu.
 */
export function SiteNav({ user, brand }: { user: NavUser | null; brand: ReactNode }) {
  const pathname = usePathname();
  const active = activeSection(pathname);

  return (
    <>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label={`${PRODUCT_NAME} home`} className="shrink-0">
          {brand}
        </Link>

        {user ? (
          <div className="flex items-center gap-1">
            <nav aria-label="Main" className="hidden items-center gap-1 text-sm md:flex">
              {SECTIONS.map((s) => (
                <Link
                  key={s.key}
                  href={s.href}
                  aria-current={active === s.key ? "page" : undefined}
                  className={`btn px-3 ${active === s.key ? "bg-brand-50 text-brand-800" : "text-slate-700 hover:bg-slate-100"}`}
                >
                  {s.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/notifications"
              className={`relative rounded-md p-2 hover:bg-slate-100 ${pathname === "/notifications" ? "bg-brand-50 text-brand-800" : "text-slate-700"}`}
              aria-label={`Notifications${user.unread ? ` (${user.unread} unread)` : ""}`}
              aria-current={pathname === "/notifications" ? "page" : undefined}
            >
              <BellIcon className="h-5 w-5" />
              {user.unread > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-4 rounded-full bg-red-600 px-1 text-center text-[10px] leading-4 font-semibold text-white">
                  {user.unread > 9 ? "9+" : user.unread}
                </span>
              )}
            </Link>
            <AccountMenu user={user} pathname={pathname} />
          </div>
        ) : (
          // WI-036: on phones the signed-out header keeps only Sign in and Join free, so neither is cut off.
          <nav aria-label="Main" className="flex items-center gap-1 text-sm whitespace-nowrap">
            <Link
              className={`btn hidden px-3 sm:inline-flex ${active === "tests" ? "bg-brand-50 text-brand-800" : "text-slate-700 hover:bg-slate-100"}`}
              href="/series"
              aria-current={active === "tests" ? "page" : undefined}
            >
              Test series
            </Link>
            <Link className="btn-ghost px-3" href="/login">
              Sign in
            </Link>
            <Link className="btn-primary px-3" href="/register">
              <span className="sm:hidden">Join free</span>
              <span className="hidden sm:inline">Create free account</span>
            </Link>
          </nav>
        )}
      </div>

      {user && (
        <nav
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        >
          <ul className="mx-auto grid max-w-lg grid-cols-5">
            {SECTIONS.map(({ key, href, short, Icon }) => (
              <li key={key}>
                <Link
                  href={href}
                  aria-current={active === key ? "page" : undefined}
                  className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${active === key ? "text-brand-700" : "text-slate-500"}`}
                >
                  <Icon className="h-6 w-6" />
                  {short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}

function AccountMenu({ user, pathname }: { user: NavUser; pathname: string | null }) {
  // Remember which page the menu was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn !== null && openOn === pathname;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const item = "block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-100";
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="flex items-center gap-1 rounded-md p-1 hover:bg-slate-100"
        aria-expanded={open}
        aria-controls="account-menu"
        aria-label="Account menu"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 text-xs font-semibold text-white">
          {initials(user.name)}
        </span>
        <ChevronDownIcon className="hidden h-4 w-4 text-slate-500 sm:block" />
      </button>
      {open && (
        <div
          id="account-menu"
          className="absolute right-0 z-30 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
        >
          <p className="truncate px-3 pt-2 pb-1 text-xs text-slate-500">Signed in as</p>
          <p className="truncate px-3 pb-2 text-sm font-semibold text-slate-900">{user.name}</p>
          <div className="border-t border-slate-100 pt-1">
            <Link className={item} href="/profile">
              Profile
            </Link>
            <Link className={item} href="/my-tests">
              My tests
            </Link>
            <Link className={item} href="/orders">
              Orders &amp; receipts
            </Link>
            <Link className={item} href="/support">
              Help &amp; support
            </Link>
            {user.isStaff && (
              <Link className={`${item} font-medium text-brand-700`} href="/admin">
                Admin
              </Link>
            )}
          </div>
          <form action={logoutAction} className="mt-1 border-t border-slate-100 pt-1">
            <button type="submit" className={`${item} w-full text-left`}>
              Sign out
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
