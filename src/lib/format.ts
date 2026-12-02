export function formatPaise(paise: number, currency = "INR") {
  if (paise === 0) return "Free";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(paise / 100);
}

export const TAGLINE = "UPSC Test Series 2027";
export const PRODUCT_NAME = "UPSC Test Series";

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
