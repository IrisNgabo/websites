"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Mail, MailOpen, Phone, Trash2, Inbox } from "lucide-react";
import type { ContactMessage } from "@/lib/storage";
import { deleteMessage, setMessageRead } from "@/lib/admin-actions";

export function MessageList({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [openId, setOpenId] = useState<string | null>(null);

  const run = (fn: () => Promise<void>) =>
    startTransition(async () => {
      await fn();
      router.refresh();
    });

  if (!messages.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
        <Inbox className="mx-auto mb-3 h-10 w-10 text-slate-300" aria-hidden />
        No messages yet.
      </div>
    );
  }

  return (
    <ul className={`space-y-3 ${pending ? "opacity-60" : ""}`}>
      {messages.map((m) => {
        const open = openId === m.id;
        return (
          <li
            key={m.id}
            className={`rounded-2xl border bg-white ${m.read ? "border-slate-200" : "border-brand-300 shadow-sm"}`}
          >
            <button
              type="button"
              className="flex w-full items-start gap-3 p-4 text-left"
              aria-expanded={open}
              onClick={() => {
                setOpenId(open ? null : m.id);
                if (!m.read) run(() => setMessageRead(m.id, true));
              }}
            >
              <span
                className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${m.read ? "bg-transparent" : "bg-accent-500"}`}
                aria-hidden
              />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className={`text-brand-950 ${m.read ? "font-medium" : "font-bold"}`}>{m.name}</span>
                  <span className="text-xs text-slate-500">{new Date(m.createdAt).toLocaleString("en-GB")}</span>
                </span>
                <span className="block text-sm font-medium text-brand-700">{m.subject}</span>
                {!open && <span className="block truncate text-sm text-slate-600">{m.message}</span>}
              </span>
            </button>
            {open && (
              <div className="border-t border-slate-100 px-4 pb-4 pl-10 pt-3">
                <p className="whitespace-pre-line text-slate-700">{m.message}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-sm">
                  {m.email && (
                    <a
                      href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject)}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-3 py-2 font-medium text-white hover:bg-brand-800"
                    >
                      <Mail className="h-4 w-4" aria-hidden /> Reply to {m.email}
                    </a>
                  )}
                  {m.phone && (
                    <a
                      href={`tel:${m.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 font-medium text-brand-800 hover:bg-slate-50"
                    >
                      <Phone className="h-4 w-4" aria-hidden /> {m.phone}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => run(() => setMessageRead(m.id, false))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-slate-700 hover:bg-slate-50"
                  >
                    <MailOpen className="h-4 w-4" aria-hidden /> Mark unread
                  </button>
                  <button
                    type="button"
                    onClick={() => confirm("Delete this message permanently?") && run(() => deleteMessage(m.id))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-slate-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden /> Delete
                  </button>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
