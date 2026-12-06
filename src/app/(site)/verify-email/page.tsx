import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { verifyEmail } from "@/server/services/auth";
import { AppError } from "@/server/errors";
import { getCurrentUser } from "@/server/auth/current";
import { ActionForm, SubmitButton } from "@/components/form";
import { resendVerificationAction } from "@/app/actions/auth";
import { Alert } from "@/components/ui";
import { RefreshLayoutOnce } from "@/components/RefreshLayoutOnce";

export const metadata: Metadata = { title: "Verify email" };
export const dynamic = "force-dynamic";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; verified?: string }>;
}) {
  const { token, verified } = await searchParams;

  let error: string | null = null;
  if (token) {
    let ok = false;
    try {
      await verifyEmail(token);
      ok = true;
    } catch (e) {
      error = e instanceof AppError ? e.message : "Verification failed.";
    }
    // WI-038: redirect after verifying, so the layout (and its "verify your email" banner) renders again
    // from fresh data, and the one-time token leaves the address bar and history.
    if (ok) redirect("/verify-email?verified=1");
  }

  const user = await getCurrentUser();
  const justVerified = verified === "1";
  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Email verification</h1>
      {error && <Alert kind="error">{error}</Alert>}
      {user?.emailVerified || (justVerified && !user) ? (
        <>
          {/* An open tab may still show the banner from before verifying in another tab. */}
          {user && <RefreshLayoutOnce />}
          <Alert kind="success">
            {justVerified
              ? "Your email is verified. You can now enroll and attempt tests."
              : "Your email is already verified."}
          </Alert>
          {user ? (
            <Link className="btn-primary" href="/dashboard">
              Go to dashboard
            </Link>
          ) : (
            <Link className="btn-primary" href="/login">
              Sign in
            </Link>
          )}
        </>
      ) : user ? (
        <div className="card">
          <p className="mb-3 text-sm text-slate-700">
            We sent a verification link to <b>{user.email}</b>. Links expire after 5 minutes.
          </p>
          <ActionForm action={resendVerificationAction}>
            <SubmitButton pendingText="Sending…">Resend verification email</SubmitButton>
          </ActionForm>
        </div>
      ) : (
        <p className="text-sm">
          <Link className="link" href="/login?next=/verify-email">
            Sign in
          </Link>{" "}
          to request a new verification link.
        </p>
      )}
    </div>
  );
}
