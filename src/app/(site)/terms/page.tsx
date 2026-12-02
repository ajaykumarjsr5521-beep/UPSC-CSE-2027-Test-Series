import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Terms & refund policy" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Terms of use & refund policy"
        subtitle="Template — have it reviewed by your legal counsel before launch."
      />
      <div className="card space-y-3 text-sm text-slate-700">
        <h2 className="text-base font-semibold text-slate-900">Use of content</h2>
        <p>
          Test content is licensed for your personal preparation only. Copying, recording or redistributing questions or
          explanations is prohibited.
        </p>
        <h2 className="text-base font-semibold text-slate-900">Enrollment and access</h2>
        <p>
          Paid access is granted only after your payment is verified by our server with the payment provider. Pending
          payments are confirmed automatically.
        </p>
        <h2 className="text-base font-semibold text-slate-900">Refunds</h2>
        <p>
          Refund requests can be raised from the Support page. Approved refunds are returned to the original payment
          method; access to the series is revoked when a refund is initiated.
        </p>
        <h2 className="text-base font-semibold text-slate-900">Exam integrity</h2>
        <p>
          Timed attempts follow the exam integrity policy, including automatic termination when you leave the exam page.
        </p>
        <h2 className="text-base font-semibold text-slate-900">Affiliation</h2>
        <p>
          UPSC Test Series is an independent practice platform and is not affiliated with the Union Public Service
          Commission.
        </p>
      </div>
    </div>
  );
}
