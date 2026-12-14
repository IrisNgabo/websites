"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import type { SiteContent, SectionKey } from "@/content/types";
import { checkCredentials, endSession, requireAdmin, setCredentials, startSession } from "@/lib/auth";
import { CONTENT_TAG, resetSection, saveSection, updateMessages } from "@/lib/storage";
import { isSectionKey } from "@/lib/admin-sections";

/* ---------------- login / logout ---------------- */

const failures = new Map<string, { count: number; first: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;

export type LoginState = { error?: string; username?: string } | null;

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const now = Date.now();
  const record = failures.get(ip);
  if (record && now - record.first < WINDOW_MS && record.count >= MAX_FAILURES) {
    return {
      error: "Too many failed attempts. Please wait 15 minutes and try again.",
      username: String(form.get("username") ?? ""),
    };
  }

  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!(await checkCredentials(username, password))) {
    const r = record && now - record.first < WINDOW_MS ? record : { count: 0, first: now };
    r.count += 1;
    failures.set(ip, r);
    await new Promise((res) => setTimeout(res, 800));
    return { error: "Wrong username or password.", username };
  }

  failures.delete(ip);
  await startSession(username);
  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("/admin/login") ? next : "/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------------- content ---------------- */

function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "article"
  );
}

function prepareNews(items: SiteContent["news"]): SiteContent["news"] {
  const used = new Set<string>();
  const today = new Date().toISOString().slice(0, 10);
  return items
    .filter((n) => n.title.trim())
    .map((n) => {
      let slug = slugify(n.slug.trim() || n.title);
      const base = slug;
      for (let i = 2; used.has(slug); i++) slug = `${base}-${i}`;
      used.add(slug);
      return { ...n, slug, date: n.date || today };
    });
}

export type SaveResult = { ok: true; value: unknown } | { ok: false; error: string };

export async function saveSectionAction(key: string, value: unknown): Promise<SaveResult> {
  await requireAdmin();
  if (!isSectionKey(key)) return { ok: false, error: "Unknown section" };
  if (value === null || typeof value !== "object") return { ok: false, error: "Invalid data" };

  let data = value as SiteContent[SectionKey];
  if (key === "news") {
    if (!Array.isArray(data)) return { ok: false, error: "Invalid data" };
    data = prepareNews(data as SiteContent["news"]);
  }
  await saveSection(key, data);
  updateTag(CONTENT_TAG);
  return { ok: true, value: data };
}

export async function resetSectionAction(key: string): Promise<{ ok: boolean }> {
  await requireAdmin();
  if (!isSectionKey(key)) return { ok: false };
  await resetSection(key);
  updateTag(CONTENT_TAG);
  return { ok: true };
}

/* ---------------- account ---------------- */

export type PasswordState = { ok?: boolean; error?: string } | null;

export async function changePassword(_prev: PasswordState, form: FormData): Promise<PasswordState> {
  const session = await requireAdmin();
  const current = String(form.get("current") ?? "");
  const username = String(form.get("username") ?? "").trim() || session.username;
  const next = String(form.get("password") ?? "");
  const confirm = String(form.get("confirm") ?? "");

  if (!(await checkCredentials(session.username, current))) return { error: "Your current password is not correct." };
  if (next.length < 8) return { error: "The new password must be at least 8 characters." };
  if (next !== confirm) return { error: "The new passwords do not match." };
  if (!/^[a-zA-Z0-9._@-]{3,40}$/.test(username))
    return {
      error: "Username may use letters, numbers and . _ @ - (3–40 characters).",
    };

  await setCredentials(username, next);
  await startSession(username);
  return { ok: true };
}

/* ---------------- messages ---------------- */

export async function setMessageRead(id: string, read: boolean) {
  await requireAdmin();
  await updateMessages((all) => all.map((m) => (m.id === id ? { ...m, read } : m)));
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await updateMessages((all) => all.filter((m) => m.id !== id));
}
