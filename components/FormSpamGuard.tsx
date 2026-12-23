"use client";

/**
 * Pieces shared by the public request forms (Book, Plan Your Trip, Build
 * Your Own Trip).
 */

/**
 * Honeypot: a field real visitors never see or reach by keyboard, which
 * form-filling bots tend to complete. The server action silently drops any
 * submission where it isn't empty.
 */
export function HoneypotField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
    </div>
  );
}

/** The server's reason a submission didn't go through, shown above the submit button. */
export function SubmitErrorNotice({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[0.8125rem] leading-snug text-red-700">
      {message}
    </p>
  );
}
