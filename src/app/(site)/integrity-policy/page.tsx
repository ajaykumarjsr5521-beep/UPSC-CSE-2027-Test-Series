import type { Metadata } from "next";
import { IntegrityPolicyText } from "@/components/IntegrityPolicy";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Exam integrity policy" };

export default function IntegrityPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Exam integrity policy"
        subtitle="How timed tests are kept fair — and what we deliberately do not do."
      />
      <div className="card space-y-4">
        <IntegrityPolicyText />
        <h2 className="text-lg font-semibold">Consent</h2>
        <p className="text-sm text-slate-700">
          Before every test you are shown this policy and must confirm that you accept it. Practice mode records events
          but never terminates an attempt. If a timed attempt ends by accident, you can take the test again at no extra
          cost while it is open and you have access. Only your first timed attempt is ranked.
        </p>
        <h2 className="text-lg font-semibold">Scoring and rankings</h2>
        <p className="text-sm text-slate-700">
          Answers are scored on our servers against a frozen version of the test. Answer keys and explanations are only
          released after you submit. Leaderboards use only your first timed attempt of each test.
        </p>
      </div>
    </div>
  );
}
