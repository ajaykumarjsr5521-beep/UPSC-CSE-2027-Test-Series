import Link from "next/link";

/**
 * Body of the "Page not found" screen. It renders no landmark: each not-found page
 * wraps it to fit its layout, so a page never has two `main` elements or two `#main` IDs.
 */
export function NotFoundMessage() {
  return (
    <div className="mx-auto max-w-md py-12 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-600">
        The page you are looking for does not exist or you do not have access to it.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  );
}
