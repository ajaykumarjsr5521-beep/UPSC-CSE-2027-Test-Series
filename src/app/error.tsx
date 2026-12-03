"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="mx-auto max-w-md p-12 text-center" role="alert">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-slate-600">An unexpected error occurred. Your saved work is safe. Please try again.</p>
      <button className="btn-primary mt-6" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
