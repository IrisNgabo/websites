import type { SectionKey } from "@/content/types";

export type SectionInfo = {
  key: SectionKey;
  label: string;
  description: string;
  page: string;
};

/** The order and wording the admin dashboard uses for each editable section. */
export const SECTIONS: SectionInfo[] = [
  {
    key: "home",
    label: "Homepage",
    description: "Announcement bar, hero text & photo, key numbers, highlights",
    page: "/",
  },
  {
    key: "general",
    label: "School details",
    description: "Name, tagline, motto, logo, ownership",
    page: "/about",
  },
  {
    key: "about",
    label: "About & history",
    description: "Introduction, history, timeline, mission, vision, values, objectives",
    page: "/about",
  },
  {
    key: "leadership",
    label: "Leadership",
    description: "Headteacher message and photo, leadership team",
    page: "/about#leadership",
  },
  {
    key: "academics",
    label: "Programs & academics",
    description: "Trades, levels, approach, facilities, achievements",
    page: "/programs",
  },
  {
    key: "admissions",
    label: "Admissions",
    description: "Requirements, steps, documents, dates, fees, scholarships",
    page: "/admissions",
  },
  {
    key: "shortCourses",
    label: "Short courses",
    description: "Courses, durations, requirements, registration",
    page: "/short-courses",
  },
  {
    key: "schoolLife",
    label: "School life",
    description: "Clubs, sports, events, facilities, photo gallery",
    page: "/school-life",
  },
  {
    key: "news",
    label: "News & events",
    description: "Publish, edit or remove news articles",
    page: "/news",
  },
  {
    key: "faqs",
    label: "FAQs",
    description: "Frequently asked questions and answers",
    page: "/faq",
  },
  {
    key: "alumni",
    label: "Alumni",
    description: "Alumni intro and testimonials",
    page: "/alumni",
  },
  {
    key: "contact",
    label: "Contact & location",
    description: "Phones, email, address, map, working hours",
    page: "/contact",
  },
  {
    key: "social",
    label: "Social media",
    description: "Facebook, Instagram, X, YouTube, TikTok, WhatsApp…",
    page: "/contact",
  },
];

export const SECTION_KEYS = SECTIONS.map((s) => s.key);

export function isSectionKey(v: string): v is SectionKey {
  return (SECTION_KEYS as string[]).includes(v);
}
