import type { Metadata } from "next";
import { Navigation, Phone } from "lucide-react";
import { getContent } from "@/lib/storage";
import { Avatar, PageHero, filled, telHref } from "@/components/ui";
import { ContactForm } from "@/components/site/contact-form";
import { SocialLinks } from "@/components/site/social";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Phone, email, location and office hours of Kanyinya TSS, Kanyinya Sector, Nyarugenge, Kigali.",
};

export default async function ContactPage() {
  const { contact, social, general } = await getContent();
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${contact.latitude},${contact.longitude}`)}&z=16&output=embed`;

  return (
    <>
      <PageHero
        title="Contact Us"
        text="We'd love to hear from you. Call, email, visit us, or send a message below."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-24 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          {/* Address, phones, email and hours are in the footer on every page: only the people are listed here. */}
          <div>
            <h2 className="text-2xl font-bold text-brand-950">Who to contact</h2>
            <p className="mt-2 text-slate-600">Call the right person directly, or send us a message.</p>
            {contact.contactPeople.length > 0 && (
              <ul className="mt-8 divide-y divide-slate-100 border-y border-slate-100">
                {contact.contactPeople.map((p) => (
                  <li key={p.name} className="flex items-center gap-4 py-5">
                    <Avatar name={p.name} className="h-11 w-11 shrink-0 text-xs" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-brand-950">{p.name}</p>
                      <p className="text-sm text-slate-500">{p.position}</p>
                      {filled(p.email) && (
                        <a
                          href={`mailto:${p.email}`}
                          className="block break-all text-sm text-brand-700 hover:underline"
                        >
                          {p.email}
                        </a>
                      )}
                    </div>
                    {filled(p.phone) && (
                      <a
                        href={telHref(p.phone)}
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-brand-900 transition-colors hover:border-brand-900 hover:bg-brand-900 hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden />
                        <span className="hidden sm:inline">{p.phone}</span>
                        <span className="sm:hidden">Call</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <SocialLinks social={social} variant="dark" className="mt-8" />
          </div>

          <div className="rounded-2xl border border-slate-200 p-6 sm:p-10">
            <h2 className="text-2xl font-bold text-brand-950">Send us a message</h2>
            <p className="mb-6 mt-2 text-slate-600">
              Questions about admissions, short courses or anything else? Write to us.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-28">
        <div className="container-x">
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <iframe
              title={`Map showing ${general.name}`}
              src={mapSrc}
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-col items-start justify-between gap-3 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-600">{contact.address}</p>
              <a
                href={contact.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                <Navigation className="h-4 w-4" aria-hidden /> Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
