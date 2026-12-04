import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import { registerAction } from "@/app/actions/auth";
import { getCurrentUser } from "@/server/auth/current";
import { MIN_AGE } from "@/lib/legal";
import TimezoneInput from "@/components/TimezoneInput";

export const metadata: Metadata = { title: "Create account" };

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect("/dashboard");
  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-1 text-2xl font-bold">Create your free account</h1>
      <p className="mb-6 text-sm text-slate-600">
        Start with free tests from every series. We only ask for what we need: your name, email and password.
      </p>
      <div className="card">
        <ActionForm action={registerAction}>
          <Field name="name" label="Full name" autoComplete="name" required />
          <Field
            name="email"
            label="Email"
            type="email"
            autoComplete="email"
            required
            hint="We'll send a verification link."
          />
          <Field
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            required
            hint="At least 10 characters, with letters and numbers."
          />
          <TimezoneInput />
          <Checkbox
            name="acceptTerms"
            label={
              <>
                I agree to the{" "}
                <Link className="link" href="/terms" target="_blank">
                  terms
                </Link>
                ,{" "}
                <Link className="link" href="/privacy" target="_blank">
                  privacy policy
                </Link>{" "}
                and{" "}
                <Link className="link" href="/integrity-policy" target="_blank">
                  exam integrity policy
                </Link>
                .
              </>
            }
          />
          <Checkbox name="confirmAge" label={`I am ${MIN_AGE} or older.`} />
          <SubmitButton className="btn-primary w-full" pendingText="Creating account…">
            Create account
          </SubmitButton>
        </ActionForm>
        <p className="mt-4 text-sm">
          Already registered?{" "}
          <Link className="link" href="/login">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
