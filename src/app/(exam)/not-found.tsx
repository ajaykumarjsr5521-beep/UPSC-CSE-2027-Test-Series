import { NotFoundMessage } from "@/components/NotFoundMessage";

/** The exam layout's wrapper already has `id="main"` (the skip-link target), so this `main` has no ID. */
export default function ExamNotFound() {
  return (
    <main className="px-4">
      <NotFoundMessage />
    </main>
  );
}
