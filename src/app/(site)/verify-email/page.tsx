import type { Metadata } from "next";
import Link from "next/link";
import { verifyEmail } from "@/server/services/auth";
import { AppError } from "@/server/errors";
import { getCurrentUser } from "@/server/auth/current";
import { ActionForm, SubmitButton } from "@/components/form";
import { resendVerificationAction } from "@/app/actions/auth";
import { Alert } from "@/components/ui";

export const metadata: Metadata = { title: "Verify email" };
export const dynamic = "force-dynamic";

export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  let result: { ok: boolean; message: string } | null = null;
  if (token) {
    try {
      await verifyEmail(token);
      result = { ok: true, message: "Your email is verified. You can now enroll and attempt tests." };
    } catch (e) {
      result = { ok: false, message: e instanceof AppError ? e.message : "Verification failed." };
    }
  }
  const user = await getCurrentUser();
  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-bold">Email verification</h1>
      {result && <Alert kind={result.ok ? "success" : "error"}>{result.message}</Alert>}
      {result?.ok ? (
        <Link className="btn-primary" href="/dashboard">
          Go to dashboard
        </Link>
      ) : user && !user.emailVerified ? (
        <div className="card">
          <p className="mb-3 text-sm text-slate-700">
            We sent a verification link to <b>{user.email}</b>. Links expire after 24 hours.
          </p>
          <ActionForm action={resendVerificationAction}>
            <SubmitButton pendingText="Sending…">Resend verification email</SubmitButton>
          </ActionForm>
        </div>
      ) : !user ? (
        <p className="text-sm">
          <Link className="link" href="/login?next=/verify-email">
            Sign in
          </Link>{" "}
          to request a new verification link.
        </p>
      ) : (
        !result && <Alert kind="success">Your email is already verified.</Alert>
      )}
    </div>
  );
}
