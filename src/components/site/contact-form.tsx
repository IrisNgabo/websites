"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/lib/public-actions";

const input =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, null);

  if (state?.ok) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-brand-50 p-10 text-center" role="status">
        <CheckCircle2 className="h-12 w-12 text-brand-600" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold text-brand-950">Thank you!</h3>
        <p className="mt-2 text-slate-600">
          Your message has been sent. The school administration will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div className="hidden" aria-hidden>
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Full name *</span>
        <input name="name" required className={input} autoComplete="name" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Phone</span>
        <input name="phone" type="tel" className={input} autoComplete="tel" />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span>
        <input name="email" type="email" className={input} autoComplete="email" />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Subject</span>
        <select name="subject" className={input} defaultValue="Admissions">
          <option>Admissions</option>
          <option>Short courses</option>
          <option>School fees</option>
          <option>Alumni</option>
          <option>General enquiry</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Message *</span>
        <textarea name="message" required rows={5} className={input} />
      </label>
      {state?.error && (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2" role="alert">
          {state.error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-7 py-3.5 font-semibold text-white transition hover:bg-brand-800 disabled:opacity-60"
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Send className="h-4 w-4" aria-hidden />
          )}
          Send message
        </button>
      </div>
    </form>
  );
}
