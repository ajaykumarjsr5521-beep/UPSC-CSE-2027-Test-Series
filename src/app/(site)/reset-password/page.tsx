import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Field, SubmitButton } from "@/components/form";
import { resetPasswordAction } from "@/app/actions/auth";
import { Alert } from "@/components/ui";

export const metadata: Metadata = { title: "Choose a new password" };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-2xl font-bold">Choose a new password</h1>
      {!token ? (
        <Alert kind="error">
          This reset link is incomplete.{" "}
          <Link className="link" href="/forgot-password">
            Request a new link
          </Link>
          .
        </Alert>
      ) : (
        <div className="card">
          <ActionForm action={resetPasswordAction}>
            <input type="hidden" name="token" value={token} />
            <Field
              name="password"
              label="New password"
              type="password"
              autoComplete="new-password"
              required
              hint="At least 10 characters, with letters and numbers. You will be signed out on all devices."
            />
            <SubmitButton className="btn-primary w-full" pendingText="Saving…">
              Update password
            </SubmitButton>
          </ActionForm>
        </div>
      )}
    </div>
  );
}
