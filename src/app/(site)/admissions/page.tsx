import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Download, ExternalLink, FileCheck2, HandCoins, Wallet } from "lucide-react";
import { getContent } from "@/lib/storage";
import { ButtonLink, PageHero, Prose, SectionHeading, filled, formatDate, telHref } from "@/components/ui";
import { FaqList } from "@/components/site/faq-list";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Admissions",
  description: "How to join Kanyinya TSS: requirements, application steps, documents, fees and scholarships.",
};

export default async function AdmissionsPage() {
  const { admissions: a, contact, faqs } = await getContent();
  const hasDates = filled(a.openDate) || filled(a.closeDate);

  return (
    <>
      <PageHero title="Admissions" text={a.overview} crumbs={[{ label: "Admissions" }]} />

      {/* Steps */}
      <section className="py-24 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="How to apply" title="Your path to Kanyinya TSS" center />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {a.steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 120}
                className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-700 font-display text-lg font-bold text-white transition group-hover:bg-accent-400 group-hover:text-brand-950">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-950">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{s.description}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {filled(a.applicationLink) && (
              <ButtonLink href={a.applicationLink} variant="light">
                Apply online <ExternalLink className="h-4 w-4" aria-hidden />
              </ButtonLink>
            )}
            <ButtonLink href="/contact">Contact admissions</ButtonLink>
            <a
              href={telHref(contact.phone)}
              className="text-sm font-semibold text-brand-700 underline underline-offset-4"
            >
              or call {contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Requirements + documents */}
      <section className="bg-brand-50/60 py-24 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Requirements" title="Admission requirements" />
            <Prose text={a.requirements} className="text-slate-700" />
            {a.methods.length > 0 && (
              <p className="mt-6 text-sm text-slate-600">
                <strong className="text-brand-900">How to apply:</strong> {a.methods.join(" · ")}
              </p>
            )}
            {hasDates && (
              <div className="mt-6 flex flex-wrap gap-3">
                {filled(a.openDate) && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-slate-200">
                    <CalendarDays className="h-4 w-4 text-brand-600" aria-hidden /> Opens:{" "}
                    <strong>{formatDate(a.openDate)}</strong>
                  </span>
                )}
                {filled(a.closeDate) && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-slate-200">
                    <CalendarDays className="h-4 w-4 text-accent-600" aria-hidden /> Closes:{" "}
                    <strong>{formatDate(a.closeDate)}</strong>
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h3 className="flex items-center gap-2 text-xl font-bold text-brand-950">
              <FileCheck2 className="h-5 w-5 text-accent-600" aria-hidden /> Required documents
            </h3>
            <ul className="mt-5 space-y-3">
              {a.documents.map((d) => (
                <li key={d} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fees + scholarships */}
      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-8">
            <Wallet className="h-8 w-8 text-brand-600" aria-hidden />
            <h2 className="mt-4 text-2xl font-bold text-brand-950">School fees</h2>
            <p className="mt-3 text-slate-700">{a.feesInfo}</p>
            {filled(a.feesDocument) && (
              <a
                href={a.feesDocument}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                <Download className="h-4 w-4" aria-hidden /> Download fee structure
              </a>
            )}
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <HandCoins className="h-8 w-8 text-accent-600" aria-hidden />
            <h2 className="mt-4 text-2xl font-bold text-brand-950">Scholarships & support</h2>
            <p className="mt-3 text-slate-700">{a.scholarships}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-24 sm:py-28">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="Questions" title="Admissions FAQ" center />
          <FaqList faqs={faqs.slice(0, 5)} />
          <p className="mt-8 text-center">
            <Link href="/faq" className="font-semibold text-brand-700 underline underline-offset-4">
              See all frequently asked questions
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
