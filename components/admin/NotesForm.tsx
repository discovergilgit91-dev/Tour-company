"use client";

import { startTransition, useActionState, useState } from "react";
import { updateRecord, type SaveState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { NOTES_MAX_LENGTH, STATUSES, type Status } from "@/lib/admin/status";
import { FIELD_CLASS, LABEL_CLASS } from "./styles";

const INITIAL: SaveState = { error: null, saved: false };

/** Status and private notes. Chats have no status, so theirs leaves it out. */
export default function NotesForm({
  table,
  id,
  status,
  notes,
}: {
  table: "bookings" | "trip_requests" | "chat_conversations";
  id: string;
  status?: Status;
  notes: string;
}) {
  const [state, action, pending] = useActionState(updateRecord, INITIAL);
  const [draftStatus, setDraftStatus] = useState(status);
  const [draftNotes, setDraftNotes] = useState(notes);
  const unsaved = draftStatus !== status || draftNotes.trim() !== notes;

  return (
    <form
      // Not action={action}: React resets such a form after saving, which would
      // put the dropdown back to the old status.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => action(formData));
      }}
      className="mt-4 space-y-4"
    >
      <input type="hidden" name="table" value={table} />
      <input type="hidden" name="id" value={id} />
      {draftStatus && (
        <div>
          <label htmlFor="status" className={LABEL_CLASS}>
            Status
          </label>
          <select
            id="status"
            name="status"
            value={draftStatus}
            onChange={(event) => setDraftStatus(event.target.value as Status)}
            className={`${FIELD_CLASS} cursor-pointer`}
          >
            {STATUSES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label htmlFor="notes" className={LABEL_CLASS}>
          Private notes (only staff can see these)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={6}
          maxLength={NOTES_MAX_LENGTH}
          value={draftNotes}
          onChange={(event) => setDraftNotes(event.target.value)}
          className={FIELD_CLASS}
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Saving…" : "Save"}
      </Button>
      <p role="status" className={`min-h-5 text-sm ${state.error ? "text-red-700" : "text-green"}`}>
        {pending ? "" : state.error ?? (state.saved && !unsaved ? "Saved" : "")}
      </p>
    </form>
  );
}
