import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Avatar, ButtonLink, Media, ProgramIcon, filled } from "@/components/ui";
import { CallToAction } from "@/components/site/cta";
import { Reveal } from "@/components/motion/reveal";
import { NewsCard } from "@/components/site/news-card";

export default async function HomePage() {
  const { home, about, academics, leadership, news, general } = await getContent();
  const latest = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const ht = leadership.headteacher;
  const introParagraph = about.intro.split(/\n\s*\n/)[0];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[640px] items-end overflow-hidden bg-brand-950 text-white lg:min-h-[86vh]">
        {filled(home.heroImage) && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={home.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/80 to-brand-950/40"
              aria-hidden
            />
          </>
        )}
        <div className="container-x relative pb-20 pt-40 sm:pb-24 lg:pb-28">
          <div className="max-w-3xl">
            <p className="animate-fade-up text-sm font-medium tracking-wide text-brand-200">{home.heroEyebrow}</p>
            <h1 className="mt-4 animate-fade-up text-4xl font-bold leading-[1.08] [animation-delay:100ms] sm:text-6xl lg:text-7xl">
              {home.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-brand-100/90 [animation-delay:200ms] sm:text-lg">
              {home.heroSubtitle}
            </p>
            <div className="mt-10 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
              <ButtonLink href="/admissions" variant="light">
                Apply for admission <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/programs" variant="ghost-light">
                Explore programs
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section className="border-b border-slate-100">
        <div className="container-x">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {home.stats.map((s, i) => (
              <div
                key={s.label}
                className={`py-8 sm:py-10 ${i % 2 ? "pl-6 sm:pl-10" : ""} ${i > 0 ? "lg:border-l lg:border-slate-100 lg:pl-10" : ""} ${i % 2 ? "border-l border-slate-100" : ""} ${i > 1 ? "border-t border-slate-100 lg:border-t-0" : ""}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-extrabold tracking-[-0.02em] text-brand-900 sm:text-4xl">
                  {s.value}
                </dd>
                <dd className="mt-1.5 text-sm text-slate-500">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">Our programs</p>
              <h2 className="mt-3 text-3xl font-bold text-brand-950 sm:text-4xl">Three technical trades</h2>
              <p className="mt-3 text-slate-600">{academics.qualification}</p>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-accent-600"
            >
              View all programs <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 md:grid-cols-3">
            {academics.programs.map((p, i) => (
              <Reveal key={p.code} delay={i * 100} className="bg-white">
                <Link
                  href={`/programs#${p.code.toLowerCase()}`}
                  className="group flex h-full flex-col p-8 transition hover:bg-slate-50"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-800 transition-colors group-hover:bg-brand-900 group-hover:text-white">
                    <ProgramIcon name={p.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold text-brand-950">{p.name}</h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-slate-600">{p.description}</p>
                  <p className="mt-6 flex items-center justify-between text-sm">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                      {p.levels}
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand-700 transition group-hover:translate-x-1" aria-hidden />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <Media src={about.image} alt={`${general.name}`} icon="building" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">About us</p>
            <h2 className="mt-3 text-3xl font-bold text-brand-950 sm:text-4xl">
              Practical skills for the world of work
            </h2>
            <p className="mt-6 leading-relaxed text-slate-600">{introParagraph}</p>
            <dl className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-semibold text-brand-950">Motto</dt>
                <dd className="mt-1 text-slate-600">{general.motto}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-brand-950">Core values</dt>
                <dd className="mt-1 text-slate-600">{about.coreValues.map((v) => v.title).join(", ")}</dd>
              </div>
            </dl>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-accent-600"
            >
              More about the school <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Headteacher */}
      <section className="py-20 sm:py-28">
        <Reveal className="container-x max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">From the Headteacher</p>
          <blockquote className="mt-6 font-display text-2xl leading-snug text-brand-950 sm:text-3xl">
            &ldquo;{ht.message}&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Avatar src={ht.photo} name={ht.name} className="h-12 w-12 text-sm" />
            <div className="text-left">
              <p className="font-semibold text-brand-950">{ht.name}</p>
              <p className="text-sm text-slate-500">{ht.position}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* News */}
      {latest.length > 0 && (
        <section className="border-t border-slate-100 py-20 sm:py-28">
          <div className="container-x">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">News & events</p>
                <h2 className="mt-3 text-3xl font-bold text-brand-950 sm:text-4xl">Latest from the school</h2>
              </div>
              <Link
                href="/news"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:text-accent-600"
              >
                All news <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latest.map((n, i) => (
                <Reveal key={n.slug} delay={i * 100}>
                  <NewsCard item={n} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {home.partners.length > 0 && (
        <section className="border-t border-slate-100 py-14">
          <div className="container-x">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">Working with</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
              {home.partners.map((p) => (
                <li key={p} className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CallToAction title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
