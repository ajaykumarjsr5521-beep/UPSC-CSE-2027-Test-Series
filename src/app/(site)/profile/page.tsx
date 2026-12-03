import type { Metadata } from "next";
import Link from "next/link";
import { requirePageUser } from "@/server/auth/current";
import { getStudentProfile } from "@/server/queries/student-pages";
import { Alert, PageHeader, StatusBadge } from "@/components/ui";
import { ActionForm, Checkbox, Field, SubmitButton } from "@/components/form";
import {
  cancelAccountDeletionAction,
  changePasswordAction,
  requestAccountDeletionAction,
  updateProfileAction,
} from "@/app/actions/student";
import { formatDate, formatDateTime } from "@/lib/time";

export const metadata: Metadata = { title: "Profile & settings" };

const COMMON_TIMEZONES = [
  "Asia/Kolkata",
  "Asia/Kathmandu",
  "Asia/Dhaka",
  "Asia/Colombo",
  "Asia/Dubai",
  "Asia/Riyadh",
  "Asia/Qatar",
  "Asia/Singapore",
  "Asia/Kuala_Lumpur",
  "Asia/Bangkok",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Europe/London",
  "Europe/Berlin",
  "Europe/Paris",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "America/Toronto",
  "UTC",
];

function Section({
  id,
  title,
  description,
  children,
  danger,
}: {
  id: string;
  title: string;
  description?: React.ReactNode;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`card scroll-mt-6 ${danger ? "border-red-200" : ""}`}>
      <h2 id={`${id}-heading`} className={`text-lg font-semibold ${danger ? "text-red-800" : "text-slate-900"}`}>
        {title}
      </h2>
      {description && <div className="mb-4 mt-1 text-sm text-slate-600">{description}</div>}
      {children}
    </section>
  );
}

export default async function ProfilePage() {
  const session = await requirePageUser("/profile");
  const p = await getStudentProfile(session.id);
  const zones = COMMON_TIMEZONES.includes(p.timezone) ? COMMON_TIMEZONES : [p.timezone, ...COMMON_TIMEZONES];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Profile & settings"
        subtitle={
          <>
            Signed in as <strong>{p.email}</strong> · member since {formatDate(p.createdAt, p.timezone)}
            {!p.emailVerifiedAt && <span className="ml-1 text-amber-800">(email not verified)</span>}
          </>
        }
      />

      <Section id="profile" title="Profile">
        <ActionForm action={updateProfileAction}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Full name" defaultValue={p.name} required autoComplete="name" />
            <Field
              name="displayName"
              label="Display name (optional)"
              defaultValue={p.displayName}
              hint="Shown on leaderboards if you opt in. Max 40 characters."
              autoComplete="nickname"
            />
          </div>
          <Checkbox
            name="showOnLeaderboard"
            defaultChecked={p.showOnLeaderboard}
            label="Show my name on leaderboards"
            hint="Off by default. When off, other students see you as an anonymous “Aspirant #XXXXX”. You always see your own rank."
          />
          <Field
            as="select"
            name="timezone"
            label="Timezone"
            defaultValue={p.timezone}
            options={zones.map((z) => ({ value: z, label: z.replace(/_/g, " ") }))}
            hint="Used for test times, reminders and streak days."
          />
          <fieldset className="space-y-3 rounded-md border border-slate-200 p-3">
            <legend className="px-1 text-sm font-medium text-slate-700">Reminders</legend>
            <Checkbox
              name="emailReminders"
              defaultChecked={p.emailReminders}
              label="Email me before scheduled tests in plans I follow"
              hint="In-app notifications are always sent."
            />
            <Field
              name="reminderLeadHours"
              label="Remind me this many hours before"
              type="number"
              min={1}
              max={168}
              step={1}
              defaultValue={p.reminderLeadHours}
              hint="Between 1 and 168 hours (7 days)."
            />
          </fieldset>
          <SubmitButton pendingText="Saving…">Save profile</SubmitButton>
        </ActionForm>
      </Section>

      <Section
        id="password"
        title="Change password"
        description="Changing your password signs you out on all other devices."
      >
        <ActionForm action={changePasswordAction} resetOnSuccess>
          <input type="text" name="username" autoComplete="username" defaultValue={p.email} hidden readOnly />
          <Field
            name="currentPassword"
            label="Current password"
            type="password"
            required
            autoComplete="current-password"
          />
          <Field
            name="newPassword"
            label="New password"
            type="password"
            required
            autoComplete="new-password"
            hint="Use a long passphrase you don't use elsewhere."
          />
          <SubmitButton pendingText="Updating…">Change password</SubmitButton>
        </ActionForm>
      </Section>

      <Section id="privacy" title="Data & privacy">
        <p className="text-sm text-slate-700">We collect only what is needed to run your test series:</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>
            <strong>Account:</strong> name, optional display name, email, password (stored only as a secure hash),
            timezone and reminder preferences.
          </li>
          <li>
            <strong>Test activity:</strong> your answers, time spent, scores and the exam-integrity events (such as
            leaving the test window) recorded during attempts. No webcam, microphone or device fingerprinting.
          </li>
          <li>
            <strong>Study progress:</strong> plans you follow, topic status and daily activity used for streaks.
          </li>
          <li>
            <strong>Payments:</strong> order and receipt details and payment-provider references. Card and bank details
            are handled by the payment provider and never stored by us.
          </li>
          <li>
            <strong>Support:</strong> messages you send us.
          </li>
        </ul>
        <p className="mt-3 text-sm text-slate-600">
          Read the full{" "}
          <Link className="link" href="/privacy">
            privacy policy
          </Link>
          . For a copy of your data,{" "}
          <Link className="link" href="/support">
            contact support
          </Link>
          .
        </p>
      </Section>

      <Section
        id="delete"
        title="Delete account"
        danger
        description={
          <>
            Deletion removes your personal data and anonymises your attempts. Order and payment records are kept in
            minimal form where the law requires it. Requests are processed by our team; you can cancel until then.
          </>
        }
      >
        {p.status === "DELETION_REQUESTED" ? (
          <div className="space-y-3">
            <Alert kind="warn" title="Deletion requested">
              <p>
                <StatusBadge status={p.status} />{" "}
                {p.deletionRequestedAt ? `since ${formatDateTime(p.deletionRequestedAt, p.timezone)}` : ""}. You can
                keep using your account until the request is processed.
              </p>
            </Alert>
            <ActionForm action={cancelAccountDeletionAction}>
              <SubmitButton className="btn-primary" pendingText="Cancelling…">
                Cancel deletion request
              </SubmitButton>
            </ActionForm>
          </div>
        ) : (
          <ActionForm
            action={requestAccountDeletionAction}
            confirm="I understand my account and personal data will be permanently deleted."
            resetOnSuccess
          >
            <input type="text" name="username" autoComplete="username" defaultValue={p.email} hidden readOnly />
            <Field
              name="password"
              label="Confirm with your password"
              type="password"
              required
              autoComplete="current-password"
            />
            <Field
              name="reason"
              label="Reason (optional)"
              as="textarea"
              rows={3}
              hint="Helps us improve. Max 500 characters."
            />
            <SubmitButton className="btn-danger" pendingText="Submitting…">
              Request account deletion
            </SubmitButton>
          </ActionForm>
        )}
      </Section>
    </div>
  );
}
