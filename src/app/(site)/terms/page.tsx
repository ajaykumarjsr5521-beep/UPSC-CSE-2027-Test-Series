import type { Metadata } from "next";
import Link from "next/link";
import { LegalContact } from "@/components/LegalContact";
import { PageHeader } from "@/components/ui";
import { MIN_AGE, REFUND_WINDOW_DAYS, TERMS_VERSION } from "@/lib/legal";

export const metadata: Metadata = { title: "Terms & refund policy" };

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-base font-semibold text-slate-900">{children}</h2>
);

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Terms of use & refund policy" subtitle={`Last updated: ${TERMS_VERSION}`} />
      <div className="card space-y-3 text-sm text-slate-700">
        <H>Who can use this service</H>
        <p>
          You must be {MIN_AGE} or older to create an account. Keep your password private; you are responsible for
          activity on your account.
        </p>
        <H>What we provide</H>
        <p>
          Online practice tests for the UPSC Civil Services Preliminary Examination. They are for practice only. We do
          not promise any score, rank or selection. Tests in a series may share some questions.
        </p>
        <H>Mistakes in questions</H>
        <p>
          We can make mistakes. Report a wrong question or answer key from the Support page. We will check it and
          correct it if needed.
        </p>
        <H>Use of content</H>
        <p>
          Test content is licensed for your personal preparation only. Copying, recording or redistributing questions or
          explanations is not allowed.
        </p>
        <H>Payment and access</H>
        <p>
          The price is shown before you pay. Paid access is granted only after our server verifies your payment with the
          payment provider. Pending payments are confirmed automatically.
        </p>
        <H>Refunds</H>
        <p>
          You can ask for a full refund within {REFUND_WINDOW_DAYS} days of payment, for any reason, even if you have
          started a test. Ask from the Support page with your receipt number. The refund goes to your original payment
          method, and access to the series ends when the refund is started. How long it takes to reach you depends on
          the payment provider and your bank.
        </p>
        <p>
          After {REFUND_WINDOW_DAYS} days, contact us if you were charged twice or could not get the access you paid
          for. Nothing here limits your rights under consumer law.
        </p>
        <H>Timed tests</H>
        <p>
          Timed attempts follow the{" "}
          <Link className="link" href="/integrity-policy">
            exam integrity policy
          </Link>
          . If you leave the exam page, the attempt ends and is submitted, even if it was an accident. You can take the
          test again at no extra cost while it is open and you have access, but only your first timed attempt counts for
          rankings.
        </p>
        <H>Suspension</H>
        <p>We may suspend accounts that share content, attack the service or break these terms.</p>
        <H>Changes</H>
        <p>
          If we change these terms, we will update the date above. A change does not reduce the refund period of a
          purchase you have already made.
        </p>
        <H>Law</H>
        <p>These terms are governed by the laws of India.</p>
        <H>Affiliation</H>
        <p>
          UPSC Test Series is an independent practice platform and is not affiliated with, or endorsed by, the Union
          Public Service Commission.
        </p>
        <H>Contact and complaints</H>
        <LegalContact />
      </div>
    </div>
  );
}
