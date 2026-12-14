"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { changePassword, type PasswordState } from "@/lib/admin-actions";
import { inputCls } from "./fields";

export function PasswordForm() {
  const [state, action, pending] = useActionState<PasswordState, FormData>(changePassword, null);

  return (
    <form action={action} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-brand-950">Current password</span>
        <input name="current" type="password" required autoComplete="current-password" className={inputCls} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-brand-950">Username</span>
        <input
          name="username"
          placeholder="Leave empty to keep the current username"
          autoComplete="username"
          className={inputCls}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-brand-950">New password</span>
        <input
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className={inputCls}
        />
        <span className="mt-1 block text-xs text-slate-500">At least 8 characters.</span>
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-brand-950">Confirm new password</span>
        <input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={inputCls} />
      </label>
      {state?.error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {state.error}
        </p>
      )}
      {state?.ok && (
        <p className="flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-800" role="status">
          <CheckCircle2 className="h-4 w-4" aria-hidden /> Password changed. Use the new password next time you sign in.
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
      >
        {pending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />} Update password
      </button>
    </form>
  );
}
