"use server";

import { addMessage } from "@/lib/storage";

export type ContactState = { ok: boolean; error?: string } | null;

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "")
    .trim()
    .slice(0, max);

export async function submitContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real visitors never fill this hidden field.
  if (clean(form.get("website"), 200)) return { ok: true };

  const name = clean(form.get("name"), 120);
  const email = clean(form.get("email"), 200);
  const phone = clean(form.get("phone"), 40);
  const subject = clean(form.get("subject"), 200);
  const message = clean(form.get("message"), 5000);

  if (!name || !message) return { ok: false, error: "Please enter your name and a message." };
  if (!email && !phone)
    return {
      ok: false,
      error: "Please give an email address or phone number so we can reply.",
    };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { ok: false, error: "Please enter a valid email address." };

  await addMessage({ name, email, phone, subject, message });
  return { ok: true };
}
