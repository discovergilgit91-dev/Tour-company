/**
 * Spam trap: a field people never see but simple bots fill in. A submission
 * that carries a value here is saved but marked as possible spam (see
 * app/actions/submissions.ts).
 *
 * The name and label are deliberately meaningless: browsers and password
 * managers autofill fields that sound like an address book entry ("company",
 * "fax", "website"), even hidden ones with autocomplete off.
 */
const FIELD_NAME = "vt_check";

export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[625rem] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input
          type="text"
          name={FIELD_NAME}
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore=""
          data-lpignore="true"
          defaultValue=""
        />
      </label>
    </div>
  );
}

export function readHoneypot(form: HTMLFormElement): string {
  return String(new FormData(form).get(FIELD_NAME) ?? "");
}
