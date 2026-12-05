import { Marcellus } from "next/font/google";
import { TAGLINE } from "@/lib/format";

const marcellus = Marcellus({ subsets: ["latin"], weight: "400", display: "swap" });

const SAFFRON = "#ef8a1f";

/**
 * The Arjuna mark: a bow and its reflection in the pool form an eye; one arrow rises
 * through the pupil into the fish. Static on purpose (no animation). Decorative by
 * default, because the product name always sits beside it.
 */
export function ArjunaMark({
  className = "",
  // currentColor by default, so the mark follows text-brand-800 and turns light in the dark theme (WI-037).
  ink = "currentColor",
  accent = SAFFRON,
  eye = "#ffffff",
}: {
  className?: string;
  ink?: string;
  accent?: string;
  eye?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={`text-brand-800 ${className}`} aria-hidden="true" focusable="false">
      <g opacity=".42">
        <path
          d="M12 62 Q60 110 108 62"
          fill="none"
          stroke={ink}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeDasharray="7 4"
        />
        <path d="M46 62 A14 14 0 0 0 74 62Z" fill={accent} />
        <path d="M60 62 L60 103" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
        <path
          d="M60 103 l-6 -6 M60 97 l-6 -6 M60 103 l6 -6 M60 97 l6 -6"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
      <path d="M46 62 A14 14 0 0 1 74 62Z" fill={accent} />
      <path d="M12 62 Q60 14 108 62" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M12 62 l-5 -4 M108 62 l5 -4" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <line x1="6" y1="62" x2="114" y2="62" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="60" cy="62" r="5.5" fill={ink} />
      <path
        d="M54.5 15.8 Q62.5 8.8 73.5 13.8 L82 9.3 L80 15.8 L82 22.3 L73.5 17.8 Q62.5 22.8 54.5 15.8Z"
        fill={accent}
      />
      <circle cx="60" cy="15" r="1.7" fill={eye} />
      <line x1="60" y1="62" x2="60" y2="18" stroke={ink} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M60 3 L54.5 14 L65.5 14Z" fill={ink} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Mark + "ARJUNA" wordmark + sub-line, as used in the site header. */
export function BrandLockup({ sub = `Test Series · ${TAGLINE}` }: { sub?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <ArjunaMark className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-tight">
        <span className={`${marcellus.className} text-xl tracking-[0.08em] text-brand-800`}>ARJUNA</span>
        <span className="text-xs font-medium text-slate-500">{sub}</span>
      </span>
    </span>
  );
}
