import type { SiteContent } from "@/content/types";
import { filled } from "@/components/ui";

const ICONS: Record<keyof SiteContent["social"], { label: string; path: string }> = {
  facebook: {
    label: "Facebook",
    path: "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z",
  },
  instagram: {
    label: "Instagram",
    path: "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6zm5.5-3a1.5 1.5 0 100 3 1.5 1.5 0 000-3z",
  },
  x: {
    label: "X (Twitter)",
    path: "M3 3h5l4.5 6L18 3h3l-7 8 7.5 10h-5L11.5 15 6 21H3l7.5-8.5z",
  },
  youtube: {
    label: "YouTube",
    path: "M22 8.2a3 3 0 00-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 002 8.2 31 31 0 001.6 12a31 31 0 00.4 3.8 3 3 0 002.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 002.1-2.1 31 31 0 00.4-3.8 31 31 0 00-.4-3.8zM10 15V9l5.2 3z",
  },
  linkedin: {
    label: "LinkedIn",
    path: "M4 3a2 2 0 110 4 2 2 0 010-4zM2 9h4v12H2zm7 0h4v1.7C13.6 9.7 15 9 16.6 9 20 9 22 11 22 15v6h-4v-5.5c0-1.8-.7-2.8-2.2-2.8S13 13.8 13 15.5V21H9z",
  },
  tiktok: {
    label: "TikTok",
    path: "M16 3c.3 2.3 1.8 4 4 4.3v3.3c-1.5 0-2.9-.4-4-1.2V16a6 6 0 11-6-6c.3 0 .7 0 1 .1v3.4a2.7 2.7 0 102 2.6V3z",
  },
  whatsapp: {
    label: "WhatsApp",
    path: "M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.8-1.1-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9S7 7.3 7.3 7c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.2.5.2.5.4.1.1.1.7-.2 1.3z",
  },
};

function href(key: keyof SiteContent["social"], value: string) {
  if (key === "whatsapp" && !/^https?:/.test(value)) {
    const d = value.replace(/\D/g, "");
    return `https://wa.me/${d.startsWith("0") ? "250" + d.slice(1) : d}`;
  }
  return value;
}

export function SocialLinks({
  social,
  className = "",
  variant = "light",
}: {
  social: SiteContent["social"];
  className?: string;
  /** light: on navy backgrounds; dark: on white backgrounds */
  variant?: "light" | "dark";
}) {
  const entries = (Object.keys(ICONS) as (keyof SiteContent["social"])[]).filter((k) => filled(social[k]));
  if (!entries.length) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {entries.map((k) => (
        <a
          key={k}
          href={href(k, social[k])}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ICONS[k].label}
          className={`grid h-9 w-9 place-items-center rounded-full transition ${
            variant === "dark"
              ? "bg-brand-50 text-brand-800 hover:bg-brand-900 hover:text-white"
              : "bg-white/10 text-white hover:bg-white hover:text-brand-900"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d={ICONS[k].path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
