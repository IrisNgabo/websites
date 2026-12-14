import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { NewsItem } from "@/content/types";
import { filled, formatDate } from "@/components/ui";

export function NewsCard({ item }: { item: NewsItem }) {
  const d = new Date(item.date);
  const valid = !Number.isNaN(d.getTime());
  return (
    <Link
      href={`/news/${item.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition"
    >
      {filled(item.image) ? (
        <div className="aspect-[16/10] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.image} alt={item.title} className="h-full w-full object-cover transition" loading="lazy" />
        </div>
      ) : (
        valid && (
          <div className="flex items-end gap-3 px-7 pt-7">
            <span className="font-display text-5xl font-extrabold leading-none text-brand-700">{d.getDate()}</span>
            <span className="pb-1 text-sm font-semibold uppercase tracking-wider text-slate-500">
              {d.toLocaleDateString("en-GB", {
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        )
      )}
      <div className="flex flex-1 flex-col p-7">
        <p className="flex items-center gap-2 text-xs font-semibold text-brand-600">
          {filled(item.category) && (
            <span className="rounded-full bg-accent-100 px-2.5 py-1 text-accent-700">{item.category}</span>
          )}
          {filled(item.image) && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden /> {formatDate(item.date)}
            </span>
          )}
        </p>
        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-brand-950 transition group-hover:text-brand-700">
          {item.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-600">{item.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
          Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
