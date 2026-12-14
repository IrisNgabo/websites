import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";
import { defaultContent } from "@/content/defaults";
import type { SiteContent } from "@/content/types";

export const STORAGE_DIR = process.env.STORAGE_DIR || path.join(process.cwd(), "storage");
export const UPLOAD_DIR = path.join(STORAGE_DIR, "uploads");
const CONTENT_FILE = path.join(STORAGE_DIR, "content.json");
const MESSAGES_FILE = path.join(STORAGE_DIR, "messages.json");

export const CONTENT_TAG = "site-content";

async function readJson<T>(file: string): Promise<T | null> {
  try {
    return JSON.parse(await fs.readFile(file, "utf8")) as T;
  } catch {
    return null;
  }
}

async function writeJson(file: string, data: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, file);
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Saved values win, but any field added to the defaults later still shows up. */
function mergeWithDefaults<T>(defaults: T, saved: unknown): T {
  if (isPlainObject(defaults) && isPlainObject(saved)) {
    const out: Record<string, unknown> = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (key in saved) out[key] = mergeWithDefaults((defaults as Record<string, unknown>)[key], saved[key]);
    }
    return out as T;
  }
  if (Array.isArray(defaults)) {
    if (!Array.isArray(saved)) return defaults;
    const template = defaults[0];
    return (
      template !== undefined && isPlainObject(template) ? saved.map((item) => mergeWithDefaults(template, item)) : saved
    ) as T;
  }
  if (saved === undefined || saved === null || typeof saved !== typeof defaults) return defaults;
  return saved as T;
}

export async function readContent(): Promise<SiteContent> {
  const saved = await readJson<unknown>(CONTENT_FILE);
  return saved ? mergeWithDefaults(defaultContent, saved) : defaultContent;
}

/** Cached read used by every public page; invalidated when the admin saves. */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  return readContent();
}

export async function saveSection<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
  const current = await readContent();
  const next = {
    ...current,
    [key]: mergeWithDefaults(defaultContent[key], value),
  };
  await writeJson(CONTENT_FILE, next);
}

export async function resetSection(key: keyof SiteContent) {
  const current = await readContent();
  await writeJson(CONTENT_FILE, { ...current, [key]: defaultContent[key] });
}

/* ---------------- Contact messages ---------------- */

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
};

export async function readMessages(): Promise<ContactMessage[]> {
  return (await readJson<ContactMessage[]>(MESSAGES_FILE)) ?? [];
}

export async function addMessage(msg: Omit<ContactMessage, "id" | "createdAt" | "read">) {
  const all = await readMessages();
  all.unshift({
    ...msg,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    read: false,
  });
  await writeJson(MESSAGES_FILE, all.slice(0, 1000));
}

export async function updateMessages(update: (all: ContactMessage[]) => ContactMessage[]) {
  await writeJson(MESSAGES_FILE, update(await readMessages()));
}
