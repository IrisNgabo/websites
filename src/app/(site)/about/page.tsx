import type { Metadata } from "next";
import { CheckCircle2, Eye, Target } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Avatar, Eyebrow, Media, PageHero, Prose, SectionHeading, filled } from "@/components/ui";
import { CallToAction } from "@/components/site/cta";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About Us",
  description: "History, mission, vision, core values and leadership of Kanyinya Technical Secondary School.",
};

export default async function AboutPage() {
  const { about, general, leadership, home } = await getContent();
  const ht = leadership.headteacher;
  const facts = [
    ["Established", general.established],
    ["Type", "TVET · TSS"],
    ["Students", general.gender],
    ["Motto", general.motto],
  ];

  return (
    <>
      <PageHero title={`About ${general.shortName}`} text={general.tagline} crumbs={[{ label: "About" }]} />

      {/* Intro */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.25fr_1fr]">
          <Reveal variant="left">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-950 sm:text-4xl">{general.name}</h2>
            <Prose text={about.intro} className="mt-6 text-lg text-slate-700" />
          </Reveal>
          <Reveal variant="right" className="space-y-4">
            {filled(about.image) && (
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <Media src={about.image} alt={`${general.name} campus`} />
              </div>
            )}
            <dl className="grid grid-cols-2 gap-3">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/70">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">{k}</dt>
                  <dd className="mt-1 font-display font-bold text-brand-950">{v}</dd>
                </div>
              ))}
              <div className="col-span-2 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/70">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-brand-600">Ownership</dt>
                <dd className="mt-1 text-sm text-brand-950">{general.ownership}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="bg-slate-50 py-24 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our mission",
              text: about.mission,
              tone: "bg-brand-100 text-brand-800",
            },
            {
              icon: Eye,
              title: "Our vision",
              text: about.vision,
              tone: "bg-brand-100 text-brand-800",
            },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 120}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200/70 transition sm:p-10">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl ${b.tone}`}>
                  <b.icon className="h-7 w-7" aria-hidden />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-brand-950">{b.title}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core values */}
      <section className="py-24 text-brand-950 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Core values" title="The values that guide us" />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 transition  ">
                  <span className="font-display text-5xl font-extrabold text-slate-200 transition group-hover:text-brand-700/60">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* History */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <Reveal variant="left">
            <Eyebrow>Our history</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-950 sm:text-4xl">How our story began</h2>
            <Prose text={about.history} className="mt-6 text-slate-700" />
          </Reveal>
          <ol className="relative space-y-10 border-l-2 border-dashed border-brand-200 pl-8 lg:mt-16">
            {about.timeline.map((t, i) => (
              <Reveal as="li" key={t.year + t.title} delay={i * 120} className="relative">
                <span
                  className="absolute -left-[42px] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent-400 ring-4 ring-accent-100"
                  aria-hidden
                />
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-600">{t.year}</p>
                <h3 className="mt-1 text-xl font-bold text-brand-950">{t.title}</h3>
                <p className="mt-1 text-slate-600">{t.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-slate-50 py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our objectives" title="What we work to achieve" center />
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            {about.objectives.map((o, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="flex h-full gap-4 rounded-2xl bg-white p-6 ring-1 ring-slate-200/70">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-brand-600" aria-hidden />
                  <p className="text-slate-700">{o}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="scroll-mt-24 py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Leadership" title="Meet our school leadership" center />
          </Reveal>
          <Reveal variant="zoom" className="mx-auto max-w-4xl">
            <div className="flex flex-col items-center gap-8 rounded-2xl bg-gradient-to-br from-accent-50 to-white p-8 ring-1 ring-accent-200 sm:flex-row sm:items-start sm:p-10">
              <Avatar src={ht.photo} name={ht.name} className="h-32 w-32 text-4xl shadow-xl" />
              <div className="text-center sm:text-left">
                <p className="text-xs font-bold uppercase tracking-wider text-accent-700">{ht.position}</p>
                <h3 className="mt-1 text-2xl font-bold text-brand-950">{ht.name}</h3>
                {filled(ht.bio) && <Prose text={ht.bio} className="mt-3 text-slate-700" />}
                <blockquote className="mt-4 text-lg italic leading-relaxed text-slate-700">
                  &ldquo;{ht.message}&rdquo;
                </blockquote>
              </div>
            </div>
          </Reveal>
          <div className="mx-auto mt-6 grid max-w-4xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.team.map((p, i) => (
              <Reveal key={p.name} delay={i * 100}>
                <div className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-7 text-center transition">
                  <Avatar src={p.photo} name={p.name} className="h-24 w-24 text-2xl shadow-lg" />
                  <h3 className="mt-5 text-lg font-bold text-brand-950">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-600">{p.position}</p>
                  {filled(p.bio) && <p className="mt-3 text-sm text-slate-600">{p.bio}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
