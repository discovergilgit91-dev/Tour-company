/**
 * Spam trap: a field people never see but simple bots fill in. A submission
 * that carries a value here is dropped by app/actions/submissions.ts.
 */
const FIELD_NAME = "company_fax";

export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[625rem] h-px w-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name={FIELD_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function readHoneypot(form: HTMLFormElement): string {
  return String(new FormData(form).get(FIELD_NAME) ?? "");
}
