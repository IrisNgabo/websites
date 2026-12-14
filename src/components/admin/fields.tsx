"use client";

import { useId, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, FileText, ImagePlus, Loader2, Plus, Trash2, Upload, X } from "lucide-react";
import { PROGRAM_ICON_NAMES } from "./icon-names";

export type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Obj = { [k: string]: Json };

/* ---------------- labels & hints ---------------- */

const LABELS: Record<string, string> = {
  x: "X (Twitter)",
  cellVillage: "Cell / village",
  altPhone: "Alternative phone",
  heroEyebrow: "Small text above the main title",
  heroTitle: "Main title",
  heroSubtitle: "Text under the title",
  heroImage: "Main photo",
  ctaTitle: "Bottom banner title",
  ctaText: "Bottom banner text",
  schoolType: "School type",
  departmentDescription: "Department description",
  approachPoints: "Approach highlights",
  feesDocument: "Fee structure document (PDF or image)",
  feesInfo: "Fees information",
  openDate: "Application opening date",
  closeDate: "Application closing date",
  applicationLink: "Online application link",
  mapsLink: "Google Maps link",
  slug: "Web address",
  different: "What makes us different",
  coreValues: "Core values",
  workingHours: "Working hours",
  contactPeople: "Contact people",
  registrationDocuments: "Documents needed for registration",
  entryRequirements: "Entry requirements",
  targetParticipants: "Who it's for",
  trainingMode: "Training mode",
  studentAchievements: "Student achievements",
  graduationYear: "Graduation year",
  headteacher: "Headteacher",
  team: "Leadership team",
  shortName: "Short name",
  joinText: "Join the network text",
  contactName: "Contact person",
  contactPhone: "Contact phone",
  faqs: "Questions",
  news: "Articles",
};

const HELP: Record<string, string> = {
  slug: "Leave empty and it will be created from the title.",
  link: "Page the 'Learn more' link opens, e.g. /admissions. Leave empty for no link.",
  enabled: "Show the yellow announcement bar at the top of every page.",
  heroImage: "Big photo beside the title on the homepage. Landscape photos work best.",
  logo: "Square logo with a transparent or white background works best.",
  icon: "Icon shown on the program cards when there is no photo.",
  latitude: "Used to place the map on the Contact page.",
  longitude: "Used to place the map on the Contact page.",
  whatsapp: "A WhatsApp number (e.g. 0788 000 000) or a wa.me link.",
  excerpt: "One or two sentences shown on the news cards.",
  body: "The full article. Leave an empty line between paragraphs.",
  applicationLink: "Leave empty if students cannot apply online.",
  facebook: "Full link, e.g. https://facebook.com/yourpage. Leave empty to hide.",
  stats: "The big numbers shown under the homepage banner.",
  code: "Short code such as BDC, FAD, AUT — also used in links.",
  feesDocument: "Visitors will see a 'Download fee structure' button.",
};

const SINGULAR: Record<string, string> = {
  news: "article",
  faqs: "question",
  stats: "number",
  highlights: "highlight",
  timeline: "milestone",
  objectives: "objective",
  coreValues: "value",
  team: "leader",
  programs: "program",
  facilities: "facility",
  steps: "step",
  documents: "document",
  methods: "method",
  courses: "course",
  clubs: "club",
  sports: "sport",
  events: "event",
  gallery: "photo",
  testimonials: "testimonial",
  workingHours: "row",
  contactPeople: "contact person",
  careers: "career",
  levels: "level",
  approachPoints: "highlight",
  registrationDocuments: "document",
};

/** Templates for lists that may start out empty. */
const TEMPLATES: Record<string, Json> = {
  gallery: { image: "", caption: "" },
  testimonials: {
    name: "",
    trade: "",
    graduationYear: "",
    quote: "",
    photo: "",
  },
  news: {
    title: "",
    slug: "",
    date: "",
    category: "",
    excerpt: "",
    body: "",
    image: "",
  },
};

const LONG =
  /description|intro|history|different|mission|vision|message|bio|body|answer|approach|requirements|overview|quote|achievements|feesInfo|scholarships|community|registration$|excerpt|subtitle|ctaText|joinText|^text$/i;

export function humanize(key: string) {
  if (LABELS[key]) return LABELS[key];
  const s = key.replace(/([A-Z])/g, " $1").toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const isImageKey = (k: string) => /(image|photo|logo)$/i.test(k);
const isDocKey = (k: string) => /document$/i.test(k);
const isDateKey = (k: string) => k === "date" || /Date$/.test(k);
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

function blank(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  return null;
}

function itemTitle(item: Json, i: number, k: string) {
  if (isObj(item)) {
    const t = item.title || item.name || item.question || item.caption || item.day || item.value || item.year;
    if (typeof t === "string" && t.trim()) return t;
  }
  return `${humanize(SINGULAR[k] ?? "item")} ${i + 1}`;
}

/* ---------------- styles ---------------- */

export const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

const smallBtn =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-400 hover:text-brand-800 disabled:opacity-40";

/* ---------------- generic field ---------------- */

export function Field({
  name,
  value,
  onChange,
  template,
}: {
  name: string;
  value: Json;
  onChange: (v: Json) => void;
  template?: Json;
}) {
  if (typeof value === "boolean") {
    return (
      <label className="inline-flex cursor-pointer items-center gap-3">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <span className="relative h-6 w-11 rounded-full bg-slate-300 transition after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:bg-brand-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-4 peer-focus-visible:ring-brand-100" />
        <span className="text-sm text-slate-700">{value ? "Shown" : "Hidden"}</span>
      </label>
    );
  }
  if (typeof value === "number") {
    return (
      <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} className={inputCls} />
    );
  }
  if (typeof value === "string") return <StringField name={name} value={value} onChange={onChange} />;
  if (Array.isArray(value)) {
    const tmplArr = Array.isArray(template) ? template : [];
    const sample = value[0] ?? tmplArr[0] ?? TEMPLATES[name];
    if (sample === undefined || typeof sample === "string") {
      return <StringList name={name} value={value as string[]} onChange={onChange} />;
    }
    return <ObjectList name={name} value={value} onChange={onChange} sample={sample} />;
  }
  if (isObj(value)) {
    return <ObjectFields value={value} onChange={onChange} template={isObj(template) ? template : undefined} />;
  }
  return null;
}

export function ObjectFields({
  value,
  onChange,
  template,
}: {
  value: Obj;
  onChange: (v: Json) => void;
  template?: Obj;
}) {
  return (
    <div className="space-y-5">
      {Object.entries(value).map(([k, v]) => {
        const nested = isObj(v) || (Array.isArray(v) && (v.length === 0 || typeof v[0] !== "string"));
        return (
          <FieldRow key={k} name={k} nested={nested}>
            <Field name={k} value={v} template={template?.[k]} onChange={(nv) => onChange({ ...value, [k]: nv })} />
          </FieldRow>
        );
      })}
    </div>
  );
}

function FieldRow({ name, nested, children }: { name: string; nested: boolean; children: React.ReactNode }) {
  const id = useId();
  if (nested) {
    return (
      <fieldset className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
        <legend className="px-1 text-sm font-semibold text-brand-950">{humanize(name)}</legend>
        {HELP[name] && <p className="-mt-1 mb-3 text-xs text-slate-500">{HELP[name]}</p>}
        {children}
      </fieldset>
    );
  }
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-1.5 text-sm font-semibold text-brand-950">
        {humanize(name)}
      </p>
      {children}
      {HELP[name] && <p className="mt-1 text-xs text-slate-500">{HELP[name]}</p>}
    </div>
  );
}

/* ---------------- strings ---------------- */

function StringField({ name, value, onChange }: { name: string; value: string; onChange: (v: Json) => void }) {
  if (isImageKey(name)) return <UploadField kind="image" name={name} value={value} onChange={onChange} />;
  if (isDocKey(name)) return <UploadField kind="document" name={name} value={value} onChange={onChange} />;
  if (name === "icon") {
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
        {PROGRAM_ICON_NAMES.map((n) => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    );
  }
  if (isDateKey(name)) {
    return (
      <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={`${inputCls} max-w-xs`} />
    );
  }
  if (LONG.test(name) || value.length > 140) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={name === "body" || value.length > 400 ? 8 : 3}
        className={`${inputCls} field-sizing-content min-h-20 leading-relaxed`}
      />
    );
  }
  return <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} />;
}

function StringList({ name, value, onChange }: { name: string; value: string[]; onChange: (v: Json) => void }) {
  const set = (i: number, v: string) => onChange(value.map((x, j) => (j === i ? v : x)));
  const move = (i: number, d: number) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex items-start gap-2">
          {v.length > 80 ? (
            <textarea
              value={v}
              onChange={(e) => set(i, e.target.value)}
              className={`${inputCls} field-sizing-content`}
              rows={2}
            />
          ) : (
            <input value={v} onChange={(e) => set(i, e.target.value)} className={inputCls} />
          )}
          <div className="flex shrink-0 gap-1">
            <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
              <ArrowUp className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Move down" disabled={i === value.length - 1} onClick={() => move(i, 1)}>
              <ArrowDown className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Remove" danger onClick={() => onChange(value.filter((_, j) => j !== i))}>
              <X className="h-4 w-4" />
            </IconBtn>
          </div>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, ""])} className={smallBtn}>
        <Plus className="h-3.5 w-3.5" /> Add {SINGULAR[name] ?? "item"}
      </button>
    </div>
  );
}

/* ---------------- object lists ---------------- */

function ObjectList({
  name,
  value,
  onChange,
  sample,
}: {
  name: string;
  value: Json[];
  onChange: (v: Json) => void;
  sample: Json;
}) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(value.length === 1 ? [0] : []));
  const addToTop = name === "news";
  const singular = SINGULAR[name] ?? "item";

  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  const add = () => {
    const item = blank(sample);
    if (addToTop) {
      onChange([item, ...value]);
      setOpen(new Set([0]));
    } else {
      onChange([...value, item]);
      setOpen((s) => new Set(s).add(value.length));
    }
  };

  const move = (i: number, d: number) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
    setOpen((s) => {
      const n = new Set<number>();
      s.forEach((x) => n.add(x === i ? i + d : x === i + d ? i : x));
      return n;
    });
  };

  const remove = (i: number) => {
    if (!confirm(`Remove “${itemTitle(value[i], i, name)}”? You can still cancel by not saving.`)) return;
    onChange(value.filter((_, j) => j !== i));
    setOpen((s) => {
      const n = new Set<number>();
      s.forEach((x) => x !== i && n.add(x > i ? x - 1 : x));
      return n;
    });
  };

  const addButton = (
    <button
      type="button"
      onClick={add}
      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-dashed border-brand-300 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:border-brand-500 hover:bg-brand-50"
    >
      <Plus className="h-4 w-4" /> Add {singular}
    </button>
  );

  return (
    <div className="space-y-3">
      {addToTop && addButton}
      {value.length === 0 && <p className="text-sm text-slate-500">Nothing here yet.</p>}
      {value.map((item, i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-2 px-3 py-2">
            <button
              type="button"
              onClick={() => toggle(i)}
              className="flex min-w-0 flex-1 items-center gap-2 py-1 text-left text-sm font-semibold text-brand-950"
              aria-expanded={open.has(i)}
            >
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition ${open.has(i) ? "rotate-180" : ""}`}
              />
              <span className="truncate">{itemTitle(item, i, name)}</span>
            </button>
            <IconBtn label="Move up" disabled={i === 0} onClick={() => move(i, -1)}>
              <ArrowUp className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Move down" disabled={i === value.length - 1} onClick={() => move(i, 1)}>
              <ArrowDown className="h-4 w-4" />
            </IconBtn>
            <IconBtn label="Remove" danger onClick={() => remove(i)}>
              <Trash2 className="h-4 w-4" />
            </IconBtn>
          </div>
          {open.has(i) && (
            <div className="border-t border-slate-100 p-4">
              <Field
                name={`${name}[]`}
                value={item}
                template={sample}
                onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))}
              />
            </div>
          )}
        </div>
      ))}
      {!addToTop && addButton}
    </div>
  );
}

function IconBtn({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-500 transition disabled:opacity-30 ${
        danger ? "hover:bg-red-50 hover:text-red-600" : "hover:bg-slate-100 hover:text-brand-800"
      }`}
    >
      {children}
    </button>
  );
}

/* ---------------- uploads ---------------- */

/** Shrinks big phone photos before upload so pages stay fast on mobile data. */
async function prepareImage(file: File, keepOriginal: boolean): Promise<File> {
  if (keepOriginal || !/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const max = 1920;
    const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 600_000) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/webp", 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", {
      type: "image/webp",
    });
  } catch {
    return file;
  }
}

function UploadField({
  kind,
  name,
  value,
  onChange,
}: {
  kind: "image" | "document";
  name: string;
  value: string;
  onChange: (v: Json) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File) => {
    setBusy(true);
    setError("");
    try {
      const prepared = kind === "image" ? await prepareImage(file, name === "logo") : file;
      const body = new FormData();
      body.append("file", prepared);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
      onChange(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      {kind === "image" ? (
        <div className="grid h-28 w-40 shrink-0 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-8 w-8 text-slate-400" aria-hidden />
          )}
        </div>
      ) : (
        value && (
          <a
            href={value}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-brand-700 underline"
          >
            <FileText className="h-4 w-4" aria-hidden /> Current file
          </a>
        )
      )}
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex flex-wrap gap-2">
          <input
            ref={ref}
            type="file"
            accept={kind === "image" ? "image/*" : ".pdf,image/*"}
            className="hidden"
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
          <button type="button" onClick={() => ref.current?.click()} disabled={busy} className={smallBtn}>
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
            {busy ? "Uploading…" : value ? "Replace" : kind === "image" ? "Upload photo" : "Upload file"}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className={`${smallBtn} hover:!border-red-300 hover:!text-red-600`}
            >
              <Trash2 className="h-3.5 w-3.5" /> Remove
            </button>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="…or paste a link"
          className={`${inputCls} text-xs`}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
      </div>
    </div>
  );
}
