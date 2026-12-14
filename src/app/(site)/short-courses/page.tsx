import type { Metadata } from "next";
import { Award, Clock, FileText, GraduationCap, MapPin, Phone, Users } from "lucide-react";
import { getContent } from "@/lib/storage";
import { PageHero, SectionHeading, filled, telHref } from "@/components/ui";
import { CallToAction } from "@/components/site/cta";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Short Courses",
  description: "Automobile repair & maintenance, masonry and tailoring short courses at Kanyinya TSS.",
};

export default async function ShortCoursesPage() {
  const { shortCourses: sc, home } = await getContent();

  return (
    <>
      <PageHero title="Short Courses" text={sc.intro} crumbs={[{ label: "Short Courses" }]} />

      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {sc.courses.map((c, i) => (
            <Reveal key={c.name} delay={i * 120}>
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition">
                <h2 className="text-2xl font-bold text-brand-950">{c.name}</h2>
                <p className="mt-3 text-slate-600">{c.description}</p>
                <dl className="mt-6 space-y-4 border-t border-slate-100 pt-6 text-sm">
                  {[
                    [Clock, "Duration", c.duration],
                    [GraduationCap, "Entry requirements", c.entryRequirements],
                    [Users, "Who it's for", c.targetParticipants],
                    [MapPin, "Training mode", c.trainingMode],
                    [Award, "Certificate", c.certificate],
                  ]
                    .filter(([, , v]) => filled(v as string))
                    .map(([Icon, k, v]) => {
                      const I = Icon as typeof Clock;
                      return (
                        <div key={k as string} className="flex gap-3">
                          <I className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" aria-hidden />
                          <div>
                            <dt className="font-semibold text-brand-900">{k as string}</dt>
                            <dd className="text-slate-600">{v as string}</dd>
                          </div>
                        </div>
                      );
                    })}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-brand-50/60 py-24 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="How to register" title="Registration" text={sc.registration} />
            {filled(sc.contactPhone) && (
              <a
                href={telHref(sc.contactPhone)}
                className="inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200"
              >
                <Phone className="h-5 w-5 text-brand-600" aria-hidden />
                <span>
                  <span className="block text-xs text-slate-500">{sc.contactName}</span>
                  <span className="font-semibold text-brand-900">{sc.contactPhone}</span>
                </span>
              </a>
            )}
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h3 className="flex items-center gap-2 text-xl font-bold text-brand-950">
              <FileText className="h-5 w-5 text-accent-600" aria-hidden /> Documents to bring
            </h3>
            <ul className="mt-5 space-y-3">
              {sc.registrationDocuments.map((d) => (
                <li key={d} className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CallToAction title={home.ctaTitle} text={home.ctaText} />
    </>
  );
}
