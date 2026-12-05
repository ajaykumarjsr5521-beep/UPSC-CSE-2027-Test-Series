/** Whole rupees show without decimals (₹499); amounts with paise keep two (₹249.50), e.g. partial refunds. */
export function formatPaise(paise: number, currency = "INR") {
  if (paise === 0) return "Free";
  const digits = paise % 100 === 0 ? 0 : 2;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(paise / 100);
}

export const TAGLINE = "UPSC CSE 2027";
export const PRODUCT_NAME = "Arjuna Test Series";

export const FORMAT_LABEL: Record<string, string> = {
  SECTIONAL: "Section-wise",
  HALF_LENGTH: "Half-length",
  FULL_LENGTH: "Full-length mock",
  MIXED: "Mixed formats",
};

export const DIFFICULTY_LABEL: Record<string, string> = {
  EASY: "Easy",
  MEDIUM: "Moderate",
  HARD: "Hard",
  MIXED: "Mixed",
};

export function pct(n: number, d: number) {
  return d > 0 ? Math.round((n / d) * 1000) / 10 : 0;
}

export function num(v: unknown): number {
  if (v === null || v === undefined) return 0;
  if (typeof v === "number") return v;
  return Number(String(v));
}
