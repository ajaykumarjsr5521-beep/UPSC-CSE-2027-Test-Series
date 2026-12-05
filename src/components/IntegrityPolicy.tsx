/** Single source of the exam integrity policy wording (shown before every exam and on /integrity-policy). */
export function IntegrityPolicyText({ policy = "TERMINATE" }: { policy?: "TERMINATE" | "LOG_ONLY" }) {
  return (
    <div className="space-y-2 text-sm text-slate-700">
      {policy === "TERMINATE" ? (
        <p className="rounded-md bg-red-50 p-3 font-medium text-red-900">
          In timed mode, if the exam page becomes hidden or you switch to another browser tab, window or application
          (including clicking outside the browser window), your attempt is{" "}
          <b>terminated immediately and auto-submitted</b> with the answers saved so far. This cannot be undone, and the
          event is recorded.
        </p>
      ) : (
        <p className="rounded-md bg-amber-50 p-3 text-amber-900">
          For this test, leaving the exam page is recorded but does not end your attempt.
        </p>
      )}
      <ul className="list-disc space-y-1 pl-5">
        <li>
          The test opens in full screen. If you leave full screen (for example with Esc), the questions are hidden until
          you return; the timer keeps running.
        </li>
        <li>Selecting, copying, printing and right-clicking question content are disabled during the exam.</li>
        <li>
          We record exam-session events only: start, submit, time-up, leaving the page, and blocked
          copy/print/screenshot shortcuts, with timestamps and the question number. We do <b>not</b> use your camera,
          microphone, screen recording, location or device fingerprinting.
        </li>
        <li>
          <b>Limitation:</b> browsers cannot reliably prevent screenshots, screen recording or photos taken with another
          device. These measures are deterrents only. Sharing test content violates the terms of use.
        </li>
        <li>
          Keep a stable connection. Answers are saved automatically every few seconds; if your connection drops, the
          timer keeps running on the server.
        </li>
        <li>Close notifications, other apps and browser extensions that may steal focus before you begin.</li>
      </ul>
    </div>
  );
}
