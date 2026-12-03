import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Privacy policy" subtitle="Template — have it reviewed by your legal counsel before launch." />
      <div className="card space-y-3 text-sm text-slate-700">
        <h2 className="text-base font-semibold text-slate-900">What we collect</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Account: name, email, optional display name, timezone, hashed password (argon2id).</li>
          <li>Learning data: test attempts, answers, scores, study-plan progress, activity days for streaks.</li>
          <li>
            Exam-session events: start/submit/time-up, leaving the page, blocked copy/print shortcuts — with timestamps
            and question number.
          </li>
          <li>
            Orders: product, amount, status and payment-provider references. We never receive or store card, UPI or bank
            credentials.
          </li>
          <li>Sessions: a random session identifier (stored hashed) and a truncated browser user-agent string.</li>
        </ul>
        <h2 className="text-base font-semibold text-slate-900">What we do not collect</h2>
        <p>No camera, microphone, screen recording, location, contacts or device fingerprinting.</p>
        <h2 className="text-base font-semibold text-slate-900">Leaderboards</h2>
        <p>
          Your name appears on public leaderboards only if you opt in from your profile. Otherwise you are shown as an
          anonymous aspirant ID.
        </p>
        <h2 className="text-base font-semibold text-slate-900">Your rights</h2>
        <p>
          You can update your profile at any time and request account deletion from your profile. On deletion we
          anonymise your personal data; order and invoice records are retained only as required by tax law.
        </p>
      </div>
    </div>
  );
}
