"use client";

import { useActionState } from "react";
import { updateRecordAction, type UpdateState } from "@/app/admin/actions";
import { STATUSES, STATUS_LABEL, type RecordKind, type Status } from "@/lib/admin/records";

export default function RecordStatusForm({
  kind,
  id,
  status,
  notes,
}: {
  kind: RecordKind;
  id: string;
  status: Status;
  notes: string;
}) {
  const [state, formAction, pending] = useActionState<UpdateState, FormData>(updateRecordAction, {
    ok: true,
    message: null,
    savedAt: 0,
  });

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />

      <div>
        <label htmlFor="status" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={status}
          className="min-h-11 w-full cursor-pointer rounded-xl border border-forest/15 bg-white px-3.5 text-base text-forest outline-none focus:border-green/60 focus:ring-4 focus:ring-green/10 sm:text-sm"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
          Private notes <span className="normal-case tracking-normal text-muted/70">(staff only)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={6}
          maxLength={5000}
          defaultValue={notes}
          placeholder="Calls made, quotes sent, anything the team should know…"
          className="w-full resize-y rounded-xl border border-forest/15 bg-white px-3.5 py-3 text-base text-forest outline-none placeholder:text-muted/50 focus:border-green/60 focus:ring-4 focus:ring-green/10 sm:text-sm"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-full bg-green px-6 text-sm font-semibold text-white transition-colors hover:bg-green-dark disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Saving…" : "Save changes"}
        </button>
        {state.message && !pending && (
          <p key={state.savedAt} role="status" className={`text-sm font-medium ${state.ok ? "text-green" : "text-red-600"}`}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
