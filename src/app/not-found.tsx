import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-md p-12 text-center">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-slate-600">
        The page you are looking for does not exist or you do not have access to it.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </main>
  );
}
