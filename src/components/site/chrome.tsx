import Link from "next/link";
import { Suspense } from "react";
import { ArrowUp, Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import type { SiteContent } from "@/content/types";
import { Logo, filled, telHref } from "@/components/ui";
import { NavBar } from "./nav-bar";
import { EXTRA_LINKS, NAV_LINKS } from "./nav-links";
import { SocialLinks } from "./social";

export function SiteHeader({ content }: { content: SiteContent }) {
  const { contact, general, home } = content;
  const announcement =
    home.announcement.enabled && filled(home.announcement.text)
      ? {
          text: home.announcement.text,
          link: filled(home.announcement.link) ? home.announcement.link : "",
        }
      : null;
  const props = {
    logoLight: <Logo src={general.logo} name={general.name} light />,
    logoDark: <Logo src={general.logo} name={general.name} />,
    announcement,
    phone: { label: contact.phone, href: telHref(contact.phone) },
    email: contact.email,
  };
  return (
    <Suspense
      fallback={
        <header className="fixed inset-x-0 top-0 z-40">
          <div className="container-x flex h-20 items-center">{props.logoLight}</div>
        </header>
      }
    >
      <NavBar {...props} />
    </Suspense>
  );
}

/** Merge consecutive days with the same hours: "Saturday" + "Sunday" (Closed) -> "Saturday – Sunday". */
function groupHours(hours: SiteContent["contact"]["workingHours"]) {
  const out: { day: string; hours: string }[] = [];
  let last: { first: string; lastDay: string; hours: string } | null = null;
  for (const h of hours.filter((x) => filled(x.day))) {
    if (last && last.hours.trim().toLowerCase() === h.hours.trim().toLowerCase() && !h.day.includes("–")) {
      last.lastDay = h.day;
    } else {
      last = { first: h.day, lastDay: h.day, hours: h.hours };
      out.push({ day: "", hours: "" });
    }
    out[out.length - 1] = {
      day: last.first === last.lastDay ? last.first : `${last.first} – ${last.lastDay}`,
      hours: last.hours,
    };
  }
  return out;
}

const footerLink = "text-[15px] text-brand-100/75 transition-colors hover:text-white";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">{children}</h3>;
}

export function SiteFooter({ content }: { content: SiteContent }) {
  const { contact, general, academics } = content;
  const hours = groupHours(contact.workingHours);
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="container-x grid gap-x-10 gap-y-12 py-16 grid-cols-2 lg:grid-cols-12 lg:py-20">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-4 lg:pr-6">
          <Logo src={general.logo} name={general.name} light />
          <p className="mt-6 max-w-sm text-[15px] leading-7 text-brand-100/75">
            A public TVET school in Kanyinya, Nyarugenge District, training skilled and disciplined young professionals
            for Rwanda.
          </p>
          {filled(general.motto) && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-brand-200">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden />
              Motto: <span className="font-semibold text-white">{general.motto}</span>
            </p>
          )}
          <SocialLinks social={content.social} className="mt-6" />
        </div>

        {/* Explore */}
        <nav aria-label="Footer" className="lg:col-span-2">
          <FooterHeading>Explore</FooterHeading>
          <ul className="space-y-3">
            {[...NAV_LINKS, ...EXTRA_LINKS].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={footerLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Trades */}
        <div className="lg:col-span-3">
          <FooterHeading>Our trades</FooterHeading>
          <ul className="space-y-3">
            {academics.programs.map((p) => (
              <li key={p.name}>
                <Link
                  href={`/programs#${p.code.toLowerCase()}`}
                  className={`group flex items-center gap-2.5 ${footerLink}`}
                >
                  <span className="w-9 shrink-0 rounded bg-white/5 py-0.5 text-center text-[10px] font-semibold tracking-wider text-brand-300 transition-colors group-hover:bg-white/10 group-hover:text-white">
                    {p.code}
                  </span>
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/short-courses" className={`group flex items-center gap-2.5 ${footerLink}`}>
                <span className="w-9 shrink-0 rounded bg-white/5 py-0.5 text-center text-[10px] font-semibold tracking-wider text-brand-300 transition-colors group-hover:bg-white/10 group-hover:text-white">
                  +
                </span>
                Short courses
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="col-span-2 lg:col-span-3">
          <FooterHeading>Get in touch</FooterHeading>
          <ul className="space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              <span className="leading-6 text-brand-100/75">
                {contact.cellVillage}, {contact.sector} Sector, {contact.district} District, {contact.province}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              <span className="flex flex-col gap-1">
                <a href={telHref(contact.phone)} className={footerLink}>
                  {contact.phone}
                </a>
                {filled(contact.altPhone) && (
                  <a href={telHref(contact.altPhone)} className={footerLink}>
                    {contact.altPhone}
                  </a>
                )}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
              <a href={`mailto:${contact.email}`} className={`break-all ${footerLink}`}>
                {contact.email}
              </a>
            </li>
          </ul>
          {hours.length > 0 && (
            <div className="mt-6 rounded-xl border border-white/10 p-4">
              <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
                <Clock className="h-3.5 w-3.5" aria-hidden /> Office hours
              </p>
              <dl className="space-y-1.5 text-sm">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt className="text-brand-100/75">{h.day}</dt>
                    <dd className={/closed/i.test(h.hours) ? "text-brand-300" : "font-medium text-white"}>{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-6 text-sm text-brand-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {general.name}
            {filled(general.established) && <> · Est. {general.established}</>}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/admin/login" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Lock className="h-3.5 w-3.5" aria-hidden /> Admin
            </Link>
            <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
