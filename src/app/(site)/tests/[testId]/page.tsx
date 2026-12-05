import Link from "next/link";
import { notFound } from "next/navigation";
import { getStudentTestAttempts, getTestInstructions } from "@/server/queries/student-pages";
import { getCurrentUser } from "@/server/auth/current";
import { checkTestAccess } from "@/server/services/catalog";
import { getSetting } from "@/server/services/settings";
import { ActionForm, Checkbox, SubmitButton } from "@/components/form";
import { startAttemptAction, enrollAction } from "@/app/actions/exam";
import { Alert, Badge, PageHeader } from "@/components/ui";
import { FORMAT_LABEL, DIFFICULTY_LABEL } from "@/lib/format";
import { formatDateTime } from "@/lib/time";
import { IntegrityPolicyText } from "@/components/IntegrityPolicy";
import { LeaveTestDemo } from "@/components/exam/LeaveTestDemo";
import { KeyRules } from "@/components/exam/KeyRules";
import { StartJumpBar } from "@/components/exam/StartJumpBar";

export const dynamic = "force-dynamic";

export default async function TestInstructionsPage({ params }: { params: Promise<{ testId: string }> }) {
  const { testId } = await params;
  const user = await getCurrentUser();
  const test = await getTestInstructions(testId);
  if (!test || test.status !== "PUBLISHED" || test.series.status !== "PUBLISHED") notFound();
  const access = await checkTestAccess(user, testId);
  const { inProgress, priorTimed } = user
    ? await getStudentTestAttempts(user.id, testId)
    : { inProgress: null, priorTimed: 0 };
  const rules = await getSetting("examRules");
  const marks = Number(test.marksPerCorrect);
  const neg = Number(test.negativeMarks);

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-sm">
        <Link className="link" href={`/series/${test.series.slug}`}>
          ← {test.series.title}
        </Link>
      </p>
      <PageHeader title={test.title} subtitle={test.description} />
      <div className="card mb-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
        <div>
          <p className="text-slate-500">Format</p>
          <p className="font-semibold">{FORMAT_LABEL[test.format]}</p>
        </div>
        <div>
          <p className="text-slate-500">Questions</p>
          <p className="font-semibold">{test._count.questions}</p>
        </div>
        <div>
          <p className="text-slate-500">Duration</p>
          <p className="font-semibold">{test.durationMinutes} minutes</p>
        </div>
        <div>
          <p className="text-slate-500">Marking</p>
          <p className="font-semibold">
            +{marks} / −{neg}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Difficulty</p>
          <p className="font-semibold">{DIFFICULTY_LABEL[test.difficulty]}</p>
        </div>
        <div>
          <p className="text-slate-500">Access</p>
          <p>
            {test.access === "FREE" ? <Badge color="green">Free</Badge> : <Badge color="blue">Enrolled students</Badge>}
          </p>
        </div>
      </div>

      <section className="card mb-6" aria-labelledby="instr">
        <h2 id="instr" className="mb-2 text-lg font-semibold">
          Instructions
        </h2>
        <p className="whitespace-pre-line text-sm text-slate-700">{test.instructions}</p>
      </section>

      <section className="card mb-6 border-red-200" aria-labelledby="integrity">
        <h2 id="integrity" className="mb-3 text-lg font-semibold">
          Exam rules at a glance
        </h2>
        <KeyRules policy={test.tabSwitchPolicy} />
        {test.tabSwitchPolicy === "TERMINATE" && <LeaveTestDemo />}
        <details className="group mt-2 rounded-md border border-slate-200">
          <summary className="cursor-pointer list-none px-3 py-2 text-sm font-medium text-brand-700 hover:bg-slate-50">
            <span className="group-open:hidden">Read the full exam integrity policy ▾</span>
            <span className="hidden group-open:inline">Hide the full policy ▴</span>
          </summary>
          <div className="border-t border-slate-200 p-3">
            <IntegrityPolicyText policy={test.tabSwitchPolicy} />
            {rules.integrityNotice && (
              <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{rules.integrityNotice}</p>
            )}
          </div>
        </details>
      </section>

      {!access.ok ? (
        <div className="space-y-3">
          {access.reason === "SIGN_IN" && (
            <Alert>
              <Link className="link" href={`/login?next=/tests/${test.id}`}>
                Sign in
              </Link>{" "}
              or{" "}
              <Link className="link" href="/register">
                create a free account
              </Link>{" "}
              to attempt this test.
            </Alert>
          )}
          {access.reason === "VERIFY_EMAIL" && (
            <Alert kind="warn">
              Verify your email address before attempting tests.{" "}
              <Link className="link" href="/verify-email">
                Resend verification email
              </Link>
            </Alert>
          )}
          {access.reason === "NOT_LIVE" && (
            <Alert kind="warn">
              {test.publishAt && test.publishAt > new Date()
                ? `This test opens on ${formatDateTime(test.publishAt, user?.timezone)}.`
                : "This test is not open for attempts right now."}
            </Alert>
          )}
          {access.reason === "ENROLL" && (
            <ActionForm action={enrollAction} className="space-y-3">
              <Alert>This test is part of “{test.series.title}”. Enroll to unlock it.</Alert>
              <input type="hidden" name="seriesId" value={test.seriesId} />
              <SubmitButton>Enroll in series</SubmitButton>
            </ActionForm>
          )}
          {access.reason === "ACCOUNT" && (
            <Alert kind="error">Your account cannot attempt tests right now. Please contact support.</Alert>
          )}
        </div>
      ) : inProgress ? (
        <div className="space-y-3">
          <Alert kind="warn">
            You have an attempt in progress
            {inProgress.deadlineAt ? ` (ends ${formatDateTime(inProgress.deadlineAt, user!.timezone)})` : ""}.
          </Alert>
          <Link className="btn-primary" href={`/attempts/${inProgress.id}`}>
            Resume attempt
          </Link>
        </div>
      ) : (
        <div id="start" className="scroll-mt-4">
          <ActionForm action={startAttemptAction} className="card space-y-4">
            <input type="hidden" name="testId" value={test.id} />
            <div className="rounded-md bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="font-semibold">Before you begin, take a breath</p>
              <p className="mt-1">
                Sit comfortably, keep water nearby, silence your phone and close other apps. You have prepared for this,
                so stay calm, read each question carefully and don&apos;t panic over a tough one. Just move on and come
                back to it.
              </p>
              <p className="mt-2 font-semibold">All the best! 🍀</p>
            </div>
            <fieldset>
              <legend className="label">Mode</legend>
              <div className="space-y-2 text-sm">
                <label className="flex items-start gap-2">
                  <input type="radio" name="mode" value="TIMED" defaultChecked className="mt-1" />
                  <span>
                    <b>Timed exam</b> — countdown timer, auto-submit at time-up, integrity rules enforced.{" "}
                    {priorTimed === 0
                      ? "Your first timed attempt counts for the leaderboard."
                      : "Leaderboards use only your first timed attempt."}
                  </span>
                </label>
                {test.allowPractice && (
                  <label className="flex items-start gap-2">
                    <input type="radio" name="mode" value="PRACTICE" className="mt-1" />
                    <span>
                      <b>Practice</b> — untimed, not ranked. Leaving the page is recorded but does not end the attempt.
                    </span>
                  </label>
                )}
              </div>
            </fieldset>
            <Checkbox
              name="consent"
              label="I have read the instructions and the exam integrity policy, and I agree to follow them. I understand that the test opens in full screen and that, in timed mode, switching to another tab, window or app, or minimising the browser, ends my attempt immediately."
            />
            <SubmitButton pendingText="Starting…">Start test</SubmitButton>
          </ActionForm>
        </div>
      )}
      {access.ok && !inProgress && <StartJumpBar targetId="start" />}
      {test.currentVersion && (
        <p className="mt-4 text-xs text-slate-400">
          Content version {test.currentVersion.version} · Original sample questions
        </p>
      )}
    </div>
  );
}
