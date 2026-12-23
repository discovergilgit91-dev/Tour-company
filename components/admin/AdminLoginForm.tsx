"use client";

import { useActionState } from "react";
import { adminSignIn, type LoginState } from "@/app/admin/login/actions";

const FIELD =
  "w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-base text-forest outline-none transition-colors placeholder:text-muted/50 focus:border-green/60 focus:ring-4 focus:ring-green/10 sm:text-sm";

export default function AdminLoginForm({
  next,
  notice,
}: {
  next: string;
  notice: { tone: "error" | "info"; text: string } | null;
}) {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(adminSignIn, { error: null });
  const message = state.error ? { tone: "error" as const, text: state.error } : notice;

  return (
    <form action={formAction} className="mt-6 space-y-4">
      <input type="hidden" name="next" value={next} />

      {message && (
        <p
          role={message.tone === "error" ? "alert" : "status"}
          className={`rounded-xl px-4 py-3 text-sm leading-snug ${
            message.tone === "error" ? "border border-red-200 bg-red-50 text-red-700" : "border border-green/20 bg-green/5 text-green-dark"
          }`}
        >
          {message.text}
        </p>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="username" className={FIELD} />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-muted">
          Password
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className={FIELD} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex min-h-12 w-full items-center justify-center rounded-full bg-green px-6 text-sm font-semibold text-white transition-colors hover:bg-green-dark disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
