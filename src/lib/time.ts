/** Timezone-aware calendar helpers (no external dependency; uses Intl). */

export function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Local calendar date (YYYY-MM-DD) of an instant in the given IANA timezone. */
export function localDateKey(at: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(at);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** YYYY-MM-DD → Date at UTC midnight (how @db.Date columns are represented). */
export function dateKeyToUtcDate(key: string): Date {
  return new Date(`${key}T00:00:00.000Z`);
}

export function utcDateToKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDaysToKey(key: string, days: number): string {
  const d = dateKeyToUtcDate(key);
  d.setUTCDate(d.getUTCDate() + days);
  return utcDateToKey(d);
}

export function formatDateTime(d: Date | string, timeZone = "Asia/Kolkata") {
  return new Intl.DateTimeFormat("en-IN", { timeZone, dateStyle: "medium", timeStyle: "short" }).format(new Date(d));
}

export function formatDate(d: Date | string, timeZone = "Asia/Kolkata") {
  return new Intl.DateTimeFormat("en-IN", { timeZone, dateStyle: "medium" }).format(new Date(d));
}

/** Format a @db.Date value (UTC midnight) without shifting it into another timezone. */
export function formatDateOnly(d: Date | string) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", dateStyle: "medium" }).format(new Date(d));
}

export function formatDuration(totalSec: number) {
  const s = Math.max(0, Math.round(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h) return `${h}h ${m}m`;
  if (m) return `${m}m ${sec}s`;
  return `${sec}s`;
}

/**
 * Parse a date/time from a form. Strings without an explicit offset (e.g. datetime-local
 * "2027-01-10T10:00") are interpreted in IST, the platform's operating timezone.
 */
export function parseDateInput(v: string): Date {
  const s = v.trim();
  const hasOffset = /([zZ]|[+-]\d{2}:?\d{2})$/.test(s);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return new Date(`${s}T00:00:00+05:30`);
  return new Date(hasOffset ? s : `${s}${s.length === 16 ? ":00" : ""}+05:30`);
}
