import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Media, PageHero, Prose, filled, formatDate } from "@/components/ui";

export async function generateStaticParams() {
  const { news } = await getContent();
  // At least one entry is required for build-time validation; unknown slugs 404.
  return news.length ? news.map((n) => ({ slug: n.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = (await getContent()).news.find((n) => n.slug === slug);
  return item ? { title: item.title, description: item.excerpt } : { title: "News" };
}

export default function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  return (
    <Suspense fallback={<div className="container-x min-h-[60vh] py-24 sm:py-28 text-slate-500">Loading article…</div>}>
      <Article params={params} />
    </Suspense>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { news } = await getContent();
  const item = news.find((n) => n.slug === slug);
  if (!item) notFound();

  const others = news
    .filter((n) => n.slug !== slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  return (
    <>
      <PageHero title={item.title} crumbs={[{ label: "News", href: "/news" }, { label: formatDate(item.date) }]} />
      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px]">
          <article>
            <p className="mb-6 flex items-center gap-2 text-sm font-semibold text-brand-600">
              <CalendarDays className="h-4 w-4" aria-hidden /> {formatDate(item.date)}
              {filled(item.category) && (
                <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-accent-700">{item.category}</span>
              )}
            </p>
            {filled(item.image) && (
              <div className="mb-8 aspect-[16/9] overflow-hidden rounded-2xl">
                <Media src={item.image} alt={item.title} />
              </div>
            )}
            <p className="mb-6 text-xl leading-relaxed text-slate-700">{item.excerpt}</p>
            <Prose text={item.body} className="text-lg text-slate-700" />
            <Link href="/news" className="mt-10 inline-flex items-center gap-2 font-semibold text-brand-700">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back to all news
            </Link>
          </article>
          {others.length > 0 && (
            <aside>
              <h2 className="mb-4 font-display text-lg font-bold text-brand-950">More news</h2>
              <ul className="space-y-4">
                {others.map((n) => (
                  <li key={n.slug}>
                    <Link
                      href={`/news/${n.slug}`}
                      className="block rounded-2xl border border-slate-200 p-4 hover:border-brand-300"
                    >
                      <p className="text-xs font-semibold text-brand-600">{formatDate(n.date)}</p>
                      <p className="mt-1 font-semibold text-brand-950">{n.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>
    </>
  );
}
