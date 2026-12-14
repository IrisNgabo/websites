import type { Metadata } from "next";
import { Quote, UsersRound } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Avatar, ButtonLink, PageHero, filled } from "@/components/ui";

export const metadata: Metadata = {
  title: "Alumni",
  description: "Kanyinya TSS graduates and alumni network.",
};

export default async function AlumniPage() {
  const { alumni } = await getContent();
  return (
    <>
      <PageHero title="Our Alumni" text={alumni.intro} crumbs={[{ label: "Alumni" }]} />

      {alumni.testimonials.length > 0 && (
        <section className="py-24 sm:py-28">
          <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {alumni.testimonials.map((t, i) => (
              <figure key={i} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7">
                <Quote className="h-8 w-8 text-accent-500" aria-hidden />
                <blockquote className="mt-4 flex-1 leading-relaxed text-slate-700">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Avatar src={t.photo} name={t.name} className="h-12 w-12 text-sm" />
                  <span>
                    <span className="block font-bold text-brand-950">{t.name}</span>
                    <span className="text-sm text-slate-600">
                      {[t.trade, filled(t.graduationYear) && `Class of ${t.graduationYear}`]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className={alumni.testimonials.length ? "pb-20" : "py-20"}>
        <div className="container-x">
          <div className="mx-auto max-w-3xl rounded-2xl bg-brand-800 p-10 text-center text-white">
            <UsersRound className="mx-auto h-10 w-10 text-accent-400" aria-hidden />
            <h2 className="mt-4 text-3xl font-bold">Join the alumni network</h2>
            <p className="mt-3 text-brand-100">{alumni.joinText}</p>
            <div className="mt-7">
              <ButtonLink href="/contact" variant="light">
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
