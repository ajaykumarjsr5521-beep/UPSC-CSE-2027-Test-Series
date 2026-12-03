import Link from "next/link";

export default function AdminNotFound() {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
      <h1 className="text-lg font-semibold text-slate-900">Not found</h1>
      <p className="mt-1 text-sm text-slate-600">The record you are looking for does not exist or was removed.</p>
      <Link href="/admin" className="btn-secondary mt-4">
        Back to admin overview
      </Link>
    </div>
  );
}
