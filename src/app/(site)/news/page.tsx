import type { Metadata } from "next";
import { getContent } from "@/lib/storage";
import { PageHero } from "@/components/ui";
import { NewsCard } from "@/components/site/news-card";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Latest news, events and activities at Kanyinya TSS.",
};

export default async function NewsPage() {
  const { news } = await getContent();
  const items = [...news].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero
        title="News & Events"
        text="Parents' meetings, club activities, cultural performances and visits from leaders: catch up on life at Kanyinya TSS."
        crumbs={[{ label: "News" }]}
      />
      <section className="py-24 sm:py-28">
        <div className="container-x">
          {items.length === 0 ? (
            <p className="text-center text-slate-600">No news has been published yet. Please check back soon.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((n, i) => (
                <Reveal key={n.slug} delay={(i % 3) * 100}>
                  <NewsCard item={n} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
