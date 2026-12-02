import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { forgotPasswordAction } from "@/app/actions/auth";

export const metadata: Metadata = { title: "Forgot password" };

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-1 text-2xl font-bold">Reset your password</h1>
      <p className="mb-6 text-sm text-slate-600">
        Enter your account email and we&apos;ll send a reset link valid for 1 hour.
      </p>
      <div className="card">
        <ActionForm action={forgotPasswordAction} resetOnSuccess>
          <Field name="email" label="Email" type="email" autoComplete="email" required />
          <SubmitButton className="btn-primary w-full" pendingText="Sending…">
            Send reset link
          </SubmitButton>
        </ActionForm>
        <p className="mt-4 text-sm">
          <Link className="link" href="/login">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
