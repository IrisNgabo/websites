import Link from "next/link";
import {
  Building2,
  Car,
  ChevronRight,
  Cpu,
  GraduationCap,
  HardHat,
  Hammer,
  Paintbrush,
  Scissors,
  Shirt,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ---------- helpers ---------- */

export function filled(v: string | undefined | null): v is string {
  return !!v && v.trim() !== "" && v.trim().toUpperCase() !== "N/A";
}

export function telHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("0") ? "+250" + digits.slice(1) : digits}`;
}

export function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export const PROGRAM_ICONS: Record<string, LucideIcon> = {
  building: Building2,
  hardhat: HardHat,
  hammer: Hammer,
  scissors: Scissors,
  shirt: Shirt,
  car: Car,
  wrench: Wrench,
  cpu: Cpu,
  zap: Zap,
  paint: Paintbrush,
  graduation: GraduationCap,
};

export function ProgramIcon({ name, className }: { name: string; className?: string }) {
  const Icon = PROGRAM_ICONS[name] ?? GraduationCap;
  return <Icon className={className} aria-hidden />;
}

/* ---------- logo ---------- */

export const DEFAULT_LOGO = "/images/kanyinya-tss-logo.jpeg";

export function Logo({ src = DEFAULT_LOGO, name, light = false }: { src?: string; name: string; light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      {filled(src) ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${name} logo`}
          className="h-12 w-14 shrink-0 rounded-xl bg-white object-contain p-1 shadow-sm ring-1 ring-black/5"
        />
      ) : (
        <span
          aria-hidden
          className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-700 font-display text-sm font-extrabold text-white shadow-inner ring-2 ring-accent-400"
        >
          KT
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-6 -translate-x-1/2 rounded-full bg-accent-400" />
        </span>
      )}
      <span className="leading-tight">
        <span
          className={`block font-display text-base font-extrabold tracking-[-0.01em] sm:text-lg ${light ? "text-white" : "text-brand-900"}`}
        >
          Kanyinya <span className={light ? "text-brand-200" : "text-brand-500"}>TSS</span>
        </span>
        <span
          className={`block whitespace-nowrap text-[10.5px] font-semibold uppercase tracking-[0.12em] ${light ? "text-brand-200" : "text-brand-700/80"}`}
        >
          Technical Secondary School
        </span>
      </span>
    </span>
  );
}

/* ---------- layout pieces ---------- */

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-3 text-xs font-semibold uppercase tracking-[0.14em] ${light ? "text-accent-300" : "text-accent-600"}`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`text-3xl font-bold sm:text-4xl ${light ? "text-white" : "text-brand-950"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${light ? "text-brand-100" : "text-slate-600"}`}>{text}</p>}
    </div>
  );
}

export function PageHero({
  title,
  text,
  crumbs,
}: {
  title: string;
  text?: string;
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      <div className="container-x relative pb-14 pt-32 sm:pb-16 sm:pt-40">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex animate-fade-up flex-wrap items-center gap-1 text-sm text-brand-200"
        >
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-4 w-4 opacity-60" aria-hidden />
              {c.href ? (
                <Link href={c.href} className="transition hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="max-w-4xl animate-fade-up text-4xl font-bold leading-[1.1] [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-brand-100/90 [animation-delay:160ms] sm:text-lg">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}

export function Prose({ text, className = "" }: { text: string; className?: string }) {
  if (!filled(text)) return null;
  return (
    <div className={`space-y-4 leading-relaxed ${className}`}>
      {text
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i}>{p.trim()}</p>
        ))}
    </div>
  );
}

/** Shows an uploaded image, or a soft branded placeholder until the admin uploads one. */
export function Media({
  src,
  alt,
  icon = "graduation",
  label,
  className = "",
  tone = "light",
}: {
  src?: string;
  alt: string;
  icon?: string;
  label?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  if (filled(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  }
  const dark = tone === "dark";
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden ${
        dark ? "bg-brand-900 text-brand-100" : "bg-gradient-to-br from-brand-50 via-white to-accent-50 text-brand-700"
      } ${className}`}
    >
      <div className={`absolute inset-0 ${dark ? "" : ""}`} aria-hidden />
      <span
        className={`relative grid h-16 w-16 place-items-center rounded-2xl ${dark ? "bg-white/10" : "bg-white shadow-sm ring-1 ring-brand-100"}`}
      >
        <ProgramIcon name={icon} className={`h-8 w-8 ${dark ? "text-accent-300" : "text-brand-600"}`} />
      </span>
      {label && (
        <span className="relative px-4 text-center font-display text-sm font-semibold opacity-80">{label}</span>
      )}
    </div>
  );
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

/** A person's photo, or their initials in a coloured circle. */
export function Avatar({
  src,
  name,
  className = "h-16 w-16 text-lg",
}: {
  src?: string;
  name: string;
  className?: string;
}) {
  if (filled(src)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} className={`shrink-0 rounded-full object-cover ${className}`} loading="lazy" />;
  }
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-600 to-brand-800 font-display font-bold text-accent-300 ring-4 ring-white ${className}`}
    >
      {initials(name)}
    </span>
  );
}

/** Each trade gets its own accent so the three programs are easy to tell apart. */
export const TRADE_STYLES = [
  {
    bg: "bg-brand-700",
    soft: "bg-brand-50",
    text: "text-brand-700",
    ring: "ring-brand-200",
    chip: "bg-brand-100 text-brand-800",
    glow: "bg-brand-400/40",
  },
  {
    bg: "bg-accent-500",
    soft: "bg-accent-50",
    text: "text-accent-700",
    ring: "ring-accent-200",
    chip: "bg-accent-100 text-accent-700",
    glow: "bg-accent-400/40",
  },
  {
    bg: "bg-sky-rw",
    soft: "bg-sky-50",
    text: "text-sky-rw-dark",
    ring: "ring-sky-200",
    chip: "bg-sky-100 text-sky-rw-dark",
    glow: "bg-sky-rw/40",
  },
];
export const tradeStyle = (i: number) => TRADE_STYLES[i % TRADE_STYLES.length];

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "light" | "outline" | "ghost-light";
}) {
  const styles = {
    primary: "bg-brand-900 text-white hover:bg-brand-800",
    light: "bg-white text-brand-900 hover:bg-brand-50",
    outline: "border border-slate-300 text-brand-900 hover:border-brand-900",
    "ghost-light": "border border-white/40 text-white hover:bg-white/10",
  }[variant];
  const external = /^https?:/.test(href);
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group/btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${styles}`}
    >
      {children}
    </Link>
  );
}
