import type { Metadata } from "next";
import { LegalContact } from "@/components/LegalContact";
import { PageHeader } from "@/components/ui";
import { DELETION_DAYS, EMAIL_LOG_DAYS, MIN_AGE, TERMS_VERSION } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy policy" };

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-base font-semibold text-slate-900">{children}</h2>
);

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Privacy policy" subtitle={`Last updated: ${TERMS_VERSION}`} />
      <div className="card space-y-3 text-sm text-slate-700">
        <H>What we collect, and why</H>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Account, to sign you in and contact you: name, email, optional display name, timezone, hashed password, and
            when you accepted our terms and confirmed your age.
          </li>
          <li>
            Learning data, to show results, rankings and progress: test attempts, answers, scores, bookmarks, study-plan
            progress and activity days.
          </li>
          <li>
            Exam-session events, to keep timed tests fair: start, submit, time-up, leaving the page, and blocked
            copy/print/screenshot shortcuts, with timestamps and question number.
          </li>
          <li>
            Orders, to give access and keep accounts: product, amount, status and payment-provider references. We never
            receive or store card, UPI or bank credentials.
          </li>
          <li>Support messages, to answer you.</li>
          <li>
            Security data, to keep you signed in and limit abuse: a random session identifier (stored hashed), shortened
            browser details, and your IP address for short-lived rate limits.
          </li>
        </ul>
        <H>What we do not collect</H>
        <p>No camera, microphone, screen recording, location, contacts or device fingerprinting.</p>
        <H>Cookies</H>
        <p>We set one cookie to keep you signed in. The payment provider may set its own during checkout.</p>
        <H>Who receives your data</H>
        <p>
          Companies that help us run the service: our payment provider (Razorpay for real payments), our hosting
          provider and our email provider. We do not sell your data. We may share data when the law requires it.
        </p>
        <H>Leaderboards</H>
        <p>
          Your name appears on public leaderboards only if you opt in from your profile. Otherwise you are shown as an
          anonymous aspirant ID.
        </p>
        <H>How long we keep it</H>
        <ul className="list-disc space-y-1 pl-5">
          <li>Account, learning and support data: until your account is deleted.</li>
          <li>Email addresses in our sent-email log: about {EMAIL_LOG_DAYS} days.</li>
          <li>Orders and payments: kept after deletion for tax and accounting records.</li>
        </ul>
        <H>Your choices</H>
        <p>
          You can correct your profile, turn off reminder emails and request account deletion from your profile. To get
          a copy of your data, withdraw consent or complain, use the contact below. Withdrawing consent may mean we have
          to close your account.
        </p>
        <p>
          We process deletion requests within {DELETION_DAYS} days. We replace your name and email, remove the text of
          your support messages, and delete your sessions, notifications and mistake notebook. Past attempts and orders
          stay, linked only to the anonymised account.
        </p>
        <H>Age</H>
        <p>
          This service is for people aged {MIN_AGE} or older. If you think someone younger has an account, tell us and
          we will remove it.
        </p>
        <H>Security</H>
        <p>
          We limit staff access and store passwords only in hashed form. No system is perfectly secure. If a breach
          affects your data, we will tell you and the authorities as the law requires.
        </p>
        <H>Contact and complaints</H>
        <LegalContact />
      </div>
    </div>
  );
}
