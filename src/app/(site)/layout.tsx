import Link from "next/link";
import { getCurrentUser } from "@/server/auth/current";
import { can } from "@/server/auth/permissions";
import { PRODUCT_NAME, TAGLINE } from "@/lib/format";
import { logoutAction } from "@/app/actions/auth";
import { countUnreadNotifications } from "@/server/queries/student-pages";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  const unread = user ? await countUnreadNotifications(user.id) : 0;
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-brand-800">{PRODUCT_NAME}</span>
            <span className="text-xs font-medium text-slate-500">{TAGLINE}</span>
          </Link>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-1 text-sm">
            <Link className="btn-ghost" href="/series">
              Test series
            </Link>
            {user ? (
              <>
                <Link className="btn-ghost" href="/dashboard">
                  Dashboard
                </Link>
                <Link className="btn-ghost" href="/study-plan">
                  Study plan
                </Link>
                <Link className="btn-ghost" href="/notebook">
                  Notebook
                </Link>
                <Link className="btn-ghost" href="/analytics">
                  Analysis
                </Link>
                <Link
                  className="btn-ghost"
                  href="/notifications"
                  aria-label={`Notifications${unread ? ` (${unread} unread)` : ""}`}
                >
                  Alerts
                  {unread > 0 && <span className="rounded-full bg-red-600 px-1.5 text-xs text-white">{unread}</span>}
                </Link>
                <Link className="btn-ghost" href="/profile">
                  Profile
                </Link>
                {can(user.role, "admin.access") && (
                  <Link className="btn-secondary btn-sm" href="/admin">
                    Admin
                  </Link>
                )}
                <form action={logoutAction}>
                  <button className="btn-ghost" type="submit">
                    Sign out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link className="btn-ghost" href="/login">
                  Sign in
                </Link>
                <Link className="btn-primary" href="/register">
                  Create free account
                </Link>
              </>
            )}
          </nav>
        </div>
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
          <p>
            © {new Date().getFullYear()} {PRODUCT_NAME} · {TAGLINE} · UPSC CSE Prelims
          </p>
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
