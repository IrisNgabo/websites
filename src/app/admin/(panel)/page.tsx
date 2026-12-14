import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, ExternalLink, Inbox, Newspaper } from "lucide-react";
import { SECTIONS } from "@/lib/admin-sections";
import { getContent, readMessages } from "@/lib/storage";

async function UnreadCount() {
  const unread = (await readMessages()).filter((m) => !m.read).length;
  return <>{unread}</>;
}

export default async function AdminDashboard() {
  const content = await getContent();

  return (
    <>
      <h1 className="text-3xl font-bold text-brand-950">Welcome back 👋</h1>
      <p className="mt-1 text-slate-600">
        Choose what you want to update. Changes appear on the website as soon as you save.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/messages"
          className="flex items-center gap-4 rounded-2xl bg-brand-800 p-5 text-white hover:bg-brand-700"
        >
          <Inbox className="h-8 w-8 text-accent-300" aria-hidden />
          <span>
            <span className="block font-display text-2xl font-bold">
              <Suspense fallback="–">
                <UnreadCount />
              </Suspense>
            </span>
            <span className="text-sm text-brand-100">Unread messages from the contact form</span>
          </span>
        </Link>
        <Link
          href="/admin/edit/news"
          className="flex items-center gap-4 rounded-2xl bg-brand-100 p-5 text-brand-950 hover:bg-brand-200"
        >
          <Newspaper className="h-8 w-8" aria-hidden />
          <span>
            <span className="block font-display text-2xl font-bold">{content.news.length}</span>
            <span className="text-sm">News articles · add a new one</span>
          </span>
        </Link>
      </div>

      <h2 className="mb-4 mt-10 text-lg font-bold text-brand-950">Website content</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <div
            key={s.key}
            className="group relative rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-sm"
          >
            <Link href={`/admin/edit/${s.key}`} className="after:absolute after:inset-0">
              <span className="flex items-center justify-between font-semibold text-brand-950">
                {s.label}
                <ArrowRight className="h-4 w-4 text-brand-600 transition group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
            <p className="mt-1 text-sm text-slate-600">{s.description}</p>
            <a
              href={s.page}
              target="_blank"
              className="relative z-10 mt-3 inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-brand-700"
            >
              View page <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
