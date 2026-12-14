import type { Metadata } from "next";
import { CalendarHeart, Check, HeartHandshake, Medal, Trophy } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Eyebrow, PageHero, SectionHeading, filled } from "@/components/ui";
import { CallToAction } from "@/components/site/cta";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "School Life",
  description: "Clubs, sports, events, community engagement and facilities at Kanyinya TSS.",
};

const ACCENTS = ["bg-brand-600", "bg-accent-500", "bg-sky-rw", "bg-brand-800", "bg-accent-600", "bg-sky-rw-dark"];

export default async function SchoolLifePage() {
  const { schoolLife: sl, home } = await getContent();

  return (
    <>
      <PageHero title="School Life" text={sl.intro} crumbs={[{ label: "School Life" }]} />

      {/* Clubs */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Clubs"
              title="Find your club"
              text="Clubs help students discover talents, build leadership and serve the community."
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sl.clubs.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 100}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white transition">
                  {filled(c.image) && (
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.image}
                        alt={c.title}
                        className="h-full w-full object-cover transition"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-7">
                    <div className="flex items-center justify-between">
                      <span
                        className={`h-2.5 w-10 rounded-full ${ACCENTS[i % ACCENTS.length]} transition-all group-hover:w-16`}
                        aria-hidden
                      />
                      <span className="font-display text-3xl font-extrabold text-slate-100">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-brand-950">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Sports + events */}
      <section className="relative overflow-hidden bg-slate-50 py-24 text-brand-950 sm:py-28">
        <div className="container-x relative grid gap-16 lg:grid-cols-2">
          <Reveal variant="left">
            <Eyebrow>Sports</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-950 sm:text-4xl">Play, compete, grow</h2>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {sl.sports.map((s) => (
                <div
                  key={s}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 text-center transition hover:border-brand-300"
                >
                  <Trophy className="mx-auto h-7 w-7 text-brand-700 transition" aria-hidden />
                  <p className="mt-3 font-display text-sm font-semibold sm:text-base">{s}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal variant="right">
            <Eyebrow>Events</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-950 sm:text-4xl">Our yearly highlights</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {sl.events.map((e) => (
                <li
                  key={e}
                  className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 ring-1 ring-slate-200 transition hover:border-brand-300"
                >
                  <CalendarHeart className="h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                  <span className="font-medium">{e}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Community + achievements */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl bg-brand-50 p-8 sm:p-10">
              <HeartHandshake className="h-9 w-9 text-brand-600" aria-hidden />
              <h2 className="mt-5 text-2xl font-bold text-brand-950">Community engagement</h2>
              <p className="mt-3 leading-relaxed text-slate-700">{sl.community}</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-2xl bg-accent-50 p-8 ring-1 ring-accent-200 sm:p-10">
              <Medal className="h-9 w-9 text-accent-600" aria-hidden />
              <h2 className="mt-5 text-2xl font-bold text-brand-950">Student achievements</h2>
              <p className="mt-3 leading-relaxed text-slate-700">{sl.studentAchievements}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="container-x mt-16">
          <h2 className="text-center font-display text-sm font-bold uppercase tracking-[0.2em] text-slate-500">
            Campus facilities
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {sl.facilities.map((f) => (
              <span
                key={f}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm text-slate-700 transition hover:border-brand-300 hover:bg-brand-50"
              >
                <Check className="h-4 w-4 text-brand-600" aria-hidden /> {f}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Gallery */}
      {sl.gallery.length > 0 && (
        <section className="pb-24 sm:pb-28">
          <div className="container-x">
            <Reveal>
              <SectionHeading eyebrow="Gallery" title="Moments from school" />
            </Reveal>
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {sl.gallery.map((g, i) => (
                <Reveal key={i} delay={(i % 3) * 80} className="mb-4 break-inside-avoid">
                  <figure className="group overflow-hidden rounded-2xl bg-slate-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.image} alt={g.caption || "School photo"} className="w-full transition" loading="lazy" />
                    {filled(g.caption) && (
                      <figcaption className="px-4 py-3 text-sm text-slate-600">{g.caption}</figcaption>
                    )}
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <CallToAction title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
