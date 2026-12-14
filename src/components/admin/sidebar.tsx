"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Inbox, KeyRound, LayoutDashboard, LogOut, Menu, PencilLine, X } from "lucide-react";
import { SECTIONS } from "@/lib/admin-sections";
import { logout } from "@/lib/admin-actions";
import { Logo } from "@/components/ui";

export function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const item = (href: string, label: string, Icon: typeof Inbox, exact = false) => {
    const active = exact ? pathname === href : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
          active ? "bg-white/15 font-semibold text-white" : "text-brand-100 hover:bg-white/10 hover:text-white"
        }`}
      >
        <Icon className="h-4 w-4 shrink-0" aria-hidden /> {label}
      </Link>
    );
  };

  const nav = (
    <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-6">
      <div className="space-y-1">{item("/admin", "Dashboard", LayoutDashboard, true)}</div>
      <div>
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-brand-300">Website content</p>
        <div className="space-y-0.5">{SECTIONS.map((s) => item(`/admin/edit/${s.key}`, s.label, PencilLine))}</div>
      </div>
      <div>
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-brand-300">Other</p>
        <div className="space-y-0.5">
          {item("/admin/messages", "Messages", Inbox)}
          {item("/admin/account", "Account & password", KeyRound)}
          <a
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-brand-100 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" aria-hidden /> View website
          </a>
        </div>
      </div>
      <form action={logout} className="mt-auto">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-brand-100 hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden /> Sign out
        </button>
      </form>
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between bg-brand-950 px-4 py-3 lg:hidden">
        <Logo name="Kanyinya TSS" light />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="grid h-10 w-10 place-items-center rounded-lg text-white hover:bg-white/10"
          aria-label="Open admin menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
          <div className="flex w-72 flex-col bg-brand-950">
            <div className="flex items-center justify-between px-4 py-4">
              <Logo name="Kanyinya TSS" light />
              <button type="button" onClick={() => setOpen(false)} className="text-white" aria-label="Close admin menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            {nav}
          </div>
          <button
            type="button"
            className="flex-1 bg-black/40"
            onClick={() => setOpen(false)}
            aria-label="Close admin menu"
          />
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-brand-950 lg:flex">
        <div className="px-5 pt-5">
          <Logo name="Kanyinya TSS" light />
        </div>
        {nav}
      </aside>
    </>
  );
}
