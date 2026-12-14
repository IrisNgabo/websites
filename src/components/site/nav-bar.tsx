"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowRight, Mail, Megaphone, Menu, Phone, X } from "lucide-react";
import { EXTRA_LINKS, NAV_LINKS } from "./nav-links";

type Props = {
  logoLight: React.ReactNode;
  logoDark: React.ReactNode;
  announcement: { text: string; link: string } | null;
  phone: { label: string; href: string };
  email: string;
};

const DISMISS_KEY = "ktss-announcement-dismissed";

export function NavBar({ logoLight, logoDark, announcement, phone, email }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [closedNow, setClosedNow] = useState(false);
  const storedDismissal = useSyncExternalStore(
    () => () => {},
    () => sessionStorage.getItem(DISMISS_KEY),
    () => null,
  );
  const showNotice = !!announcement && !closedNow && storedDismissal !== announcement.text;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const solid = scrolled;

  const dismiss = () => {
    setClosedNow(true);
    if (announcement) sessionStorage.setItem(DISMISS_KEY, announcement.text);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        {announcement && (
          <div
            className={`grid bg-brand-900 text-brand-50 transition-[grid-template-rows] duration-500 ${
              showNotice && !scrolled ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <div className="container-x flex h-9 items-center justify-center gap-2 text-xs font-medium sm:text-sm">
                <Megaphone className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden />
                <span className="truncate">{announcement.text}</span>
                {announcement.link && (
                  <Link
                    href={announcement.link}
                    className="hidden shrink-0 items-center gap-1 font-semibold underline underline-offset-2 sm:inline-flex"
                  >
                    Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={dismiss}
                  className="ml-1 grid h-6 w-6 shrink-0 place-items-center rounded-full transition hover:bg-brand-950/10"
                  aria-label="Close announcement"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div
          className={`transition-all duration-500 ${
            solid ? "border-b border-slate-200 bg-white/95 backdrop-blur" : "bg-transparent"
          }`}
        >
          <div
            className={`container-x flex items-center justify-between gap-4 transition-all duration-500 ${solid ? "h-16" : "h-20"}`}
          >
            <Link href="/" aria-label="Kanyinya TSS home" className="shrink-0">
              {solid ? logoDark : logoLight}
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
              {NAV_LINKS.map((l) => {
                const active = isActive(l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition ${
                      solid
                        ? active
                          ? "text-brand-800"
                          : "text-slate-600 hover:text-brand-800"
                        : active
                          ? "text-white"
                          : "text-white/75 hover:text-white"
                    }`}
                  >
                    {l.label}
                    <span
                      className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full ${solid ? "bg-brand-900" : "bg-white"} transition-transform duration-300 ${
                        active ? "scale-x-100" : "scale-x-0"
                      }`}
                      aria-hidden
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href="/admissions"
                className={`hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition sm:inline-flex ${solid ? "bg-brand-900 text-white hover:bg-brand-800" : "bg-white text-brand-900 hover:bg-brand-50"}`}
              >
                Apply now <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className={`grid h-11 w-11 place-items-center rounded-full transition xl:hidden ${
                  solid ? "text-brand-900 hover:bg-brand-50" : "text-white hover:bg-white/10"
                }`}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex animate-fade-in flex-col overflow-y-auto bg-brand-950 text-white [animation-duration:0.25s] xl:hidden"
        >
          <div className="container-x relative flex h-20 shrink-0 items-center justify-between">
            {logoLight}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col py-4">
            {[{ href: "/", label: "Home" }, ...NAV_LINKS, ...EXTRA_LINKS].map((l, i) => {
              const active = l.href === "/" ? pathname === "/" : isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{ animationDelay: `${60 + i * 35}ms` }}
                  className={`flex animate-menu-in items-center justify-between border-b border-white/10 py-3.5 font-display text-xl font-medium transition ${
                    active ? "text-white underline underline-offset-8" : "text-white/75 hover:text-white"
                  }`}
                >
                  {l.label}
                  <ArrowRight className={`h-5 w-5 ${active ? "opacity-100" : "opacity-30"}`} aria-hidden />
                </Link>
              );
            })}
            <Link
              href="/admissions"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex animate-menu-in items-center justify-center gap-2 rounded-full bg-white px-5 py-4 font-semibold text-brand-900 [animation-delay:450ms]"
            >
              Apply now <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <div className="mt-auto flex animate-menu-in flex-col gap-3 pt-10 text-sm text-brand-200 [animation-delay:500ms]">
              <a href={phone.href} className="flex items-center gap-2 hover:text-white">
                <Phone className="h-4 w-4 text-accent-300" aria-hidden /> {phone.label}
              </a>
              <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-accent-300" aria-hidden /> {email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
