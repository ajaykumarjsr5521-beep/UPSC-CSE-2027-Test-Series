import Link from "next/link";
import { getCurrentUser } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { PRODUCT_NAME } from "@/lib/format";
import { BrandLockup } from "@/components/Brand";
import { SiteNav } from "@/components/nav/SiteNav";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { countUnreadNotifications } from "@/server/queries/student-pages";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const unread = user ? await countUnreadNotifications(user.id) : 0;
  return (
    <div className={`flex min-h-screen flex-col ${user ? "pb-16 md:pb-0" : ""}`}>
      <header className="border-b border-slate-200 bg-white">
        <SiteNav
          brand={<BrandLockup />}
          user={user ? { name: user.displayName || user.name, unread, isStaff: can(user.role, "admin.access") } : null}
        />
        {user && !user.emailVerified && (
          <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-900">
            Please verify your email to attempt tests and enroll.{" "}
            <Link className="link" href="/verify-email">
              Resend verification email
            </Link>
          </div>
        )}
        {user?.status === "DELETION_REQUESTED" && (
          <div className="bg-red-50 px-4 py-2 text-center text-sm text-red-900">
            Account deletion requested.{" "}
            <Link className="link" href="/profile#delete">
              Cancel request
            </Link>
          </div>
        )}
      </header>
      <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        {children}
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-4 py-6 text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              © {new Date().getFullYear()} {PRODUCT_NAME} · UPSC CSE Prelims 2027
            </p>
            <ThemeSwitch />
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-4">
            <Link className="link" href="/integrity-policy">
              Exam integrity policy
            </Link>
            <Link className="link" href="/privacy">
              Privacy
            </Link>
            <Link className="link" href="/terms">
              Terms & refunds
            </Link>
            <Link className="link" href="/support">
              Support
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
