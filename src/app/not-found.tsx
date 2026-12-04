import { NotFoundMessage } from "@/components/NotFoundMessage";

/** Unknown URLs render here with only the root layout, so this page supplies the `main` landmark. */
export default function NotFound() {
  return (
    <main id="main" className="px-4">
      <NotFoundMessage />
    </main>
  );
}
