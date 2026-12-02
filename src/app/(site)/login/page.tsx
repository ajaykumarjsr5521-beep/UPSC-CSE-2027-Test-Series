import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { loginAction } from "@/app/actions/auth";
import { getCurrentUser } from "@/server/auth/current";
import { Alert } from "@/components/ui";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; reset?: string }>;
}) {
  const sp = await searchParams;
  if (await getCurrentUser()) redirect(sp.next?.startsWith("/") ? sp.next : "/dashboard");
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-1 text-2xl font-bold">Sign in</h1>
      <p className="mb-6 text-sm text-slate-600">Welcome back to UPSC Test Series 2027.</p>
      {sp.reset && (
        <div className="mb-4">
          <Alert kind="success">Your password was reset. Sign in with your new password.</Alert>
        </div>
      )}
      <div className="card">
        <ActionForm action={loginAction}>
          <input type="hidden" name="next" value={sp.next ?? ""} />
          <Field name="email" label="Email" type="email" autoComplete="email" required />
          <Field name="password" label="Password" type="password" autoComplete="current-password" required />
          <SubmitButton className="btn-primary w-full" pendingText="Signing in…">
            Sign in
          </SubmitButton>
        </ActionForm>
        <div className="mt-4 flex justify-between text-sm">
          <Link className="link" href="/forgot-password">
            Forgot password?
          </Link>
          <Link className="link" href="/register">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
