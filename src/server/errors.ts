export type ErrorCode =
  | "UNAUTHENTICATED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "VALIDATION"
  | "CONFLICT"
  | "RATE_LIMITED"
  | "PAYMENT"
  | "BAD_REQUEST";

const STATUS: Record<ErrorCode, number> = {
  UNAUTHENTICATED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  VALIDATION: 422,
  CONFLICT: 409,
  RATE_LIMITED: 429,
  PAYMENT: 402,
  BAD_REQUEST: 400,
};

/** Expected, user-safe error. Its message may be shown to the user. */
export class AppError extends Error {
  readonly code: ErrorCode;
  readonly fieldErrors?: Record<string, string>;
  constructor(code: ErrorCode, message: string, fieldErrors?: Record<string, string>) {
    super(message);
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
  get status() {
    return STATUS[this.code];
  }
}

export const forbidden = (msg = "You do not have permission to do that.") => new AppError("FORBIDDEN", msg);
export const notFound = (msg = "Not found.") => new AppError("NOT_FOUND", msg);
export const badRequest = (msg: string) => new AppError("BAD_REQUEST", msg);
export const conflict = (msg: string) => new AppError("CONFLICT", msg);

/** Convert zod issues into a field → message map. */
export function zodFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {};
  for (const i of issues) {
    const k = i.path.map(String).join(".") || "_";
    if (!out[k]) out[k] = i.message;
  }
  return out;
}

/** Parse with zod, throwing a VALIDATION AppError with field messages. */
export function parseOrThrow<T>(
  schema: {
    safeParse: (
      v: unknown,
    ) => { success: true; data: T } | { success: false; error: { issues: { path: PropertyKey[]; message: string }[] } };
  },
  value: unknown,
): T {
  const r = schema.safeParse(value);
  if (!r.success)
    throw new AppError("VALIDATION", "Please correct the highlighted fields.", zodFieldErrors(r.error.issues));
  return r.data;
}

/** Log unexpected errors as structured JSON without leaking details to users. */
export function logUnexpected(context: string, err: unknown) {
  const e = err instanceof Error ? { name: err.name, message: err.message, stack: err.stack } : { value: String(err) };
  console.error(JSON.stringify({ level: "error", context, ...e }));
}
