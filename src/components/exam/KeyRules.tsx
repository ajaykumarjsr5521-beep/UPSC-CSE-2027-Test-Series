/** The three rules a student must know before a test, shown above the full policy (WI-032). */
const Icon = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d={d} />
  </svg>
);

export function KeyRules({ policy }: { policy: "TERMINATE" | "LOG_ONLY" }) {
  const rules = [
    {
      tone: "bg-slate-50 text-slate-800",
      icon: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
      title: "Opens in full screen",
      text: "Press Esc and the questions hide until you return. The timer keeps running.",
    },
    policy === "TERMINATE"
      ? {
          tone: "bg-red-50 text-red-900",
          icon: "M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
          title: "Don't switch away or minimise",
          text: "In a timed test, another tab, window or app, or minimising, ends the test at once.",
        }
      : {
          tone: "bg-amber-50 text-amber-900",
          icon: "M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z",
          title: "Leaving the page is recorded",
          text: "For this test it does not end your attempt.",
        },
    {
      tone: "bg-emerald-50 text-emerald-900",
      icon: "M20 6 9 17l-5-5",
      title: "Answers save automatically",
      text: "Every few seconds. If your connection drops, the timer keeps running on the server.",
    },
  ];
  return (
    <ul className="grid gap-2 sm:grid-cols-3">
      {rules.map((r) => (
        <li key={r.title} className={`flex gap-2 rounded-md p-3 text-sm ${r.tone}`}>
          <Icon d={r.icon} />
          <span>
            <span className="block font-semibold">{r.title}</span>
            <span className="text-xs opacity-90">{r.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
