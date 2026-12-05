"use client";

import { createContext, useActionState, useContext, useEffect, useId, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { ActionResult } from "@/lib/action";

type FormAction = (prev: ActionResult | null, fd: FormData) => Promise<ActionResult>;

const ErrorsCtx = createContext<Record<string, string> | undefined>(undefined);

/**
 * Accessible form bound to a server action. Shows a live status message and
 * per-field validation errors (fields read them via <Field name="...">).
 */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess,
  confirm,
}: {
  action: FormAction;
  children: ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
  /** If set, the form asks for confirmation (in-page; no window.confirm). */
  confirm?: string;
}) {
  const [state, formAction] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok && resetOnSuccess) ref.current?.reset();
  }, [state, resetOnSuccess]);
  return (
    <ErrorsCtx.Provider value={state && !state.ok ? state.fieldErrors : undefined}>
      <form
        ref={ref}
        action={formAction}
        className={className ?? "space-y-4"}
        noValidate
        onSubmit={(e) => {
          if (confirm) {
            const ok = (e.currentTarget.elements.namedItem("__confirm") as HTMLInputElement | null)?.checked;
            if (!ok) {
              e.preventDefault();
              const box = e.currentTarget.querySelector<HTMLElement>("[data-confirm]");
              box?.classList.remove("hidden");
              box?.querySelector("input")?.focus();
            }
          }
        }}
      >
        {children}
        {confirm && (
          <label
            data-confirm
            className="hidden flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900"
          >
            <input type="checkbox" name="__confirm" className="mt-0.5" />{" "}
            <span>{confirm} Tick to confirm, then submit again.</span>
          </label>
        )}
        <FormStatus state={state} />
      </form>
    </ErrorsCtx.Provider>
  );
}

function FormStatus({ state }: { state: ActionResult | null }) {
  if (!state) return <div aria-live="polite" className="sr-only" />;
  return (
    <div
      role={state.ok ? "status" : "alert"}
      aria-live="polite"
      className={`rounded-md px-3 py-2 text-sm ${state.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}
    >
      {state.ok ? (state.message ?? "Saved.") : state.error}
    </div>
  );
}

export function SubmitButton({
  children,
  className,
  pendingText,
  pressed,
}: {
  children: ReactNode;
  className?: string;
  pendingText?: string;
  /** For toggle buttons: exposes the on/off state as aria-pressed. */
  pressed?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className={className ?? "btn-primary"}
      disabled={pending}
      aria-busy={pending}
      aria-pressed={pressed}
    >
      {pending ? (pendingText ?? "Working…") : children}
    </button>
  );
}

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  defaultValue?: string | number | null;
  required?: boolean;
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
  as?: "input" | "textarea" | "select";
  rows?: number;
  options?: { value: string; label: string }[];
  min?: number | string;
  max?: number | string;
  step?: number | string;
};

/** Labelled input with hint and error message wired via aria-describedby. */
export function Field({
  name,
  label,
  type = "text",
  defaultValue,
  required,
  placeholder,
  hint,
  autoComplete,
  as = "input",
  rows = 4,
  options,
  min,
  max,
  step,
}: FieldProps) {
  const errors = useContext(ErrorsCtx);
  const error = errors?.[name];
  const id = useId();
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-err` : null].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name,
    required,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: "input",
  } as const;
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {as === "textarea" ? (
        <textarea {...common} rows={rows} defaultValue={defaultValue ?? undefined} placeholder={placeholder} />
      ) : as === "select" ? (
        <select {...common} defaultValue={defaultValue ?? undefined}>
          {options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={type}
          defaultValue={defaultValue ?? undefined}
          placeholder={placeholder}
          autoComplete={autoComplete}
          min={min}
          max={max}
          step={step}
        />
      )}
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Checkbox({
  name,
  label,
  defaultChecked,
  hint,
}: {
  name: string;
  label: ReactNode;
  defaultChecked?: boolean;
  hint?: string;
}) {
  const errors = useContext(ErrorsCtx);
  const error = errors?.[name];
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="flex items-start gap-2 text-sm text-slate-700">
        <input
          id={id}
          type="checkbox"
          name={name}
          defaultChecked={defaultChecked}
          className="mt-0.5 h-4 w-4"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <span>{label}</span>
      </label>
      {hint && <p className="ml-6 text-xs text-slate-500">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="ml-6 mt-1 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
