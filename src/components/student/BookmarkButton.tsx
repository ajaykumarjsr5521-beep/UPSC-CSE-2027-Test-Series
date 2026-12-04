import { setBookmarkAction } from "@/app/actions/notebook";
import { ActionForm, SubmitButton } from "@/components/form";

export function BookmarkButton({ questionId, on, label }: { questionId: string; on: boolean; label: string }) {
  return (
    <ActionForm action={setBookmarkAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="questionId" value={questionId} />
      <input type="hidden" name="on" value={on ? "0" : "1"} />
      <SubmitButton className="btn-secondary btn-sm">
        {on ? "Remove bookmark" : "Bookmark"}
        <span className="sr-only"> {label}</span>
      </SubmitButton>
    </ActionForm>
  );
}
