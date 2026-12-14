import type { Metadata } from "next";
import { Award, Briefcase, CheckCircle2, Cpu, Layers, MonitorSmartphone, School, Wifi, Wrench } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Eyebrow, PageHero, Prose, ProgramIcon, SectionHeading, filled, tradeStyle } from "@/components/ui";
import { CallToAction } from "@/components/site/cta";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Programs & Academics",
  description: "Building Construction, Fashion Design and Automobile Technology at TVET Levels 3–5.",
};

const FACILITY_ICONS = [Wrench, Cpu, MonitorSmartphone, School, Wifi, Layers];

export default async function ProgramsPage() {
  const { academics, home } = await getContent();

  return (
    <>
      <PageHero title="Programs & Academics" text={academics.intro} crumbs={[{ label: "Programs" }]} />

      {/* Jump links */}
      <div className="sticky top-[67px] z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="container-x no-scrollbar flex items-center gap-2 overflow-x-auto py-3">
          {academics.programs.map((p, i) => (
            <a
              key={p.code}
              href={`#${p.code.toLowerCase()}`}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${tradeStyle(i).chip}`}
            >
              <ProgramIcon name={p.icon} className="h-4 w-4" /> {p.name}
            </a>
          ))}
          <span className="ml-auto hidden shrink-0 items-center gap-2 pl-4 text-sm text-slate-500 md:flex">
            <Award className="h-4 w-4 text-accent-600" aria-hidden /> {academics.levels.join(" · ")}
          </span>
        </div>
      </div>

      {/* Programs */}
      <section className="py-24 sm:py-28">
        <div className="container-x space-y-24 sm:space-y-32">
          {academics.programs.map((p, i) => {
            const t = tradeStyle(i);
            return (
              <article
                key={p.code}
                id={p.code.toLowerCase()}
                className="grid scroll-mt-40 items-center gap-10 lg:grid-cols-2 lg:gap-16"
              >
                <Reveal variant={i % 2 ? "right" : "left"} className={i % 2 ? "lg:order-2" : ""}>
                  {filled(p.image) ? (
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={`${p.name} workshop`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className={`relative overflow-hidden rounded-2xl ${t.soft} p-8 ring-1 ${t.ring} sm:p-10`}>
                      <div className="relative flex items-center justify-between">
                        <span className={`grid h-20 w-20 place-items-center rounded-2xl ${t.bg} text-white shadow-xl`}>
                          <ProgramIcon name={p.icon} className="h-10 w-10" />
                        </span>
                        <span className={`font-display text-7xl font-extrabold opacity-15 sm:text-8xl ${t.text}`}>
                          {p.code}
                        </span>
                      </div>
                      <p className="relative mt-8 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                        Career paths
                      </p>
                      <ul className="relative mt-3 grid gap-2 sm:grid-cols-2">
                        {p.careers.map((c) => (
                          <li
                            key={c}
                            className="flex items-center gap-2 rounded-xl bg-white/80 px-4 py-3 text-sm font-medium text-brand-950 shadow-sm"
                          >
                            <Briefcase className={`h-4 w-4 shrink-0 ${t.text}`} aria-hidden /> {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
                <Reveal delay={120}>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${t.chip}`}>
                    {p.code} · {p.levels}
                  </span>
                  <h2 className="mt-5 text-3xl font-bold text-brand-950 sm:text-4xl">{p.name}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-slate-600">{p.description}</p>
                  <div className="mt-7 border-l-4 border-accent-400 pl-5">
                    <p className="text-sm font-bold text-brand-900">The {p.name} department</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.departmentDescription}</p>
                  </div>
                  {filled(p.image) && p.careers.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.careers.map((c) => (
                        <li key={c} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-brand-800">
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      {/* Approach */}
      <section className="relative overflow-hidden bg-slate-50 py-24 text-brand-950 sm:py-28">
        <div className="container-x relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal variant="left">
            <Eyebrow>How we teach</Eyebrow>
            <h2 className="text-3xl font-bold text-brand-950 sm:text-4xl">Our academic approach</h2>
            <Prose text={academics.approach} className="mt-6 text-slate-600" />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {academics.approachPoints.map((a, i) => (
              <Reveal key={a} delay={i * 100}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-brand-700" aria-hidden />
                  <span className="font-semibold">{a}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Facilities" title="Where learning happens" center />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {academics.facilities.map((f, i) => {
              const Icon = FACILITY_ICONS[i % FACILITY_ICONS.length];
              return (
                <Reveal key={f.title} delay={(i % 3) * 100}>
                  <div className="group h-full rounded-2xl border border-slate-200 p-7 transition hover:border-slate-300">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-700 group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-brand-950">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-slate-600">{f.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="pb-24 sm:pb-28">
        <div className="container-x">
          <Reveal variant="zoom">
            <div className="flex flex-col gap-6 rounded-2xl bg-gradient-to-br from-accent-50 to-white p-8 ring-1 ring-accent-200 sm:p-12 md:flex-row md:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand-800 text-white">
                <Award className="h-8 w-8" aria-hidden />
              </span>
              <div>
                <h2 className="text-2xl font-bold text-brand-950">Academic achievements</h2>
                <p className="mt-2 leading-relaxed text-slate-700">{academics.achievements}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CallToAction title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
