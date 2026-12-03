/**
 * Structured JSON logs (WI-002, ADR-0014): one JSON object per line on stdout/stderr, always scrubbed.
 * Alerts match on `event`, so treat event names as an interface: docs/DEPLOYMENT.md lists them.
 */
export type LogLevel = "info" | "warn" | "error";

const REDACTED = "[redacted]";
const MAX_STRING = 8_000;
const MAX_DEPTH = 5;
const MAX_ITEMS = 50;

const SENSITIVE_KEY =
  /pass(?:word|wd|phrase)|secret|token|signature|authorization|cookie|api[-_]?key|^(?:html|text|body|payload)$/i;

// Applied in order. Quantifiers are bounded so hostile input can't cause runaway backtracking.
const RULES: [RegExp, string][] = [
  [/\b((?:set-)?cookie["']?\s{0,5}[:=])[^\r\n]*/gi, `$1 ${REDACTED}`],
  [/\b(bearer|basic)\s+[A-Za-z0-9+/=._~-]{8,}/gi, `$1 ${REDACTED}`],
  [/\b([a-z][a-z0-9+.-]{1,20}:\/\/)[^\s/@]{1,500}@/gi, `$1${REDACTED}@`],
  [/\$argon2[^\s"'`,]+/g, REDACTED],
  // key: "value", key='value', key=value, including inside query strings and printed objects
  [
    /([\w-]{0,30}(?:password|passwd|secret|token|signature|authorization|api[-_]?key)[\w-]{0,30}["']?\s{0,5}[:=]\s{0,5})(?:"(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?|`(?:[^`\\]|\\.)*`?|[^\s,;&}]+)/gi,
    `$1${REDACTED}`,
  ],
  [/\b((?:html|text|body|payload)["']?\s{0,5}[:=]\s{0,5})(?:"(?:[^"\\]|\\.)*"?|'(?:[^'\\]|\\.)*'?)/gi, `$1${REDACTED}`],
  [/[A-Z0-9._%+-]{1,64}@[A-Z0-9-]{1,63}(?:\.[A-Z0-9-]{1,63}){0,5}\.[A-Z]{2,24}\b/gi, "[email]"],
  // Session/reset tokens (43 base64url chars), HMAC signatures and token hashes (hex)
  [/\b[0-9a-f]{32,}\b/gi, REDACTED],
  [/(?<![\w-])(?=[\w-]{0,200}\d)(?=[\w-]{0,200}[a-z])(?=[\w-]{0,200}[A-Z])[\w-]{40,200}(?![\w-])/g, REDACTED],
];

export function scrubString(value: string): string {
  const clipped = value.length > MAX_STRING ? `${value.slice(0, MAX_STRING)}…[truncated]` : value;
  return RULES.reduce((s, [re, to]) => s.replace(re, to), clipped);
}

/** Prisma validation errors print the whole query, values included. Keep only the closing explanation. */
function safeMessage(err: Error) {
  if (err.name !== "PrismaClientValidationError") return err.message;
  const call = /Invalid `[^`]{1,200}` invocation/.exec(err.message)?.[0] ?? "Invalid Prisma query";
  return `${call}: ${err.message
    .trim()
    .split(/\n\s*\n/)
    .at(-1)}`;
}

/** Copy a value with secrets and personal data removed. Never throws on cycles or odd values. */
export function scrub(value: unknown, depth = 0): unknown {
  if (typeof value === "string") return scrubString(value);
  if (value === null || value === undefined || typeof value === "number" || typeof value === "boolean") return value;
  if (typeof value !== "object") return scrubString(String(value));
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? "Invalid Date" : value.toISOString();
  if (depth >= MAX_DEPTH) return "[too deep]";
  if (value instanceof Error) {
    const { code, digest } = value as { code?: unknown; digest?: unknown };
    const message = safeMessage(value);
    return {
      name: value.name,
      message: scrubString(message),
      code: scrub(code, depth + 1),
      digest: scrub(digest, depth + 1),
      stack: value.stack && scrubString(value.stack.replace(value.message, () => message)),
      cause: value.cause === undefined ? undefined : scrub(value.cause, depth + 1),
    };
  }
  if (Array.isArray(value)) return value.slice(0, MAX_ITEMS).map((v) => scrub(v, depth + 1));
  return Object.fromEntries(
    Object.entries(value)
      .slice(0, MAX_ITEMS)
      .map(([k, v]) => [k, SENSITIVE_KEY.test(k) ? REDACTED : scrub(v, depth + 1)]),
  );
}

export function logEvent(level: LogLevel, event: string, fields: Record<string, unknown> = {}) {
  // Reserved keys come last so a field can't overwrite them.
  const line = JSON.stringify({ ...(scrub(fields) as object), time: new Date().toISOString(), level, event });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.info(line);
}
