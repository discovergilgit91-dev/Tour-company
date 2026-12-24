"use client";

import { startTransition, useActionState } from "react";
import { signIn } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { FIELD_CLASS, LABEL_CLASS } from "./styles";

export default function LoginForm({ initialError }: { initialError: string | null }) {
  const [state, action, pending] = useActionState(signIn, { error: initialError });

  return (
    <form
      // Not action={action}: React would clear the email after a failed attempt.
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        startTransition(() => action(formData));
      }}
      method="post"
      className="mt-6 space-y-4"
    >
      <div>
        <label htmlFor="email" className={LABEL_CLASS}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className={FIELD_CLASS} />
      </div>
      <div>
        <label htmlFor="password" className={LABEL_CLASS}>
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={FIELD_CLASS}
        />
      </div>

      {state.error && !pending && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
