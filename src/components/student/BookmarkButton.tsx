import { setBookmarkAction } from "@/app/actions/notebook";
import { ActionForm, SubmitButton } from "@/components/form";

/** A clear on/off bookmark toggle (WI-035): ☆ Bookmark / ★ Bookmarked, with aria-pressed. */
export function BookmarkButton({ questionId, on, label }: { questionId: string; on: boolean; label: string }) {
  return (
    <ActionForm action={setBookmarkAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="questionId" value={questionId} />
      <input type="hidden" name="on" value={on ? "0" : "1"} />
      <SubmitButton
        className={`btn-sm btn ${on ? "border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100" : "btn-secondary"}`}
        pressed={on}
      >
        <span aria-hidden="true">{on ? "★" : "☆"}</span> {on ? "Bookmarked" : "Bookmark"}
        <span className="sr-only"> {label}</span>
      </SubmitButton>
    </ActionForm>
  );
}
