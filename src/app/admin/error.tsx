"use client";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-6 text-red-900">
      <h1 className="text-lg font-semibold">Something went wrong</h1>
      <p className="mt-1 text-sm">
        This admin page could not be loaded. Please try again.{error.digest ? ` (Reference: ${error.digest})` : ""}
      </p>
      <button type="button" className="btn-secondary mt-4" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
