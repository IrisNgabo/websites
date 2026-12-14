import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { STORAGE_DIR } from "./storage";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, createToken, verifyToken } from "./session";

const scrypt = promisify(scryptCb) as (pw: string, salt: string, len: number) => Promise<Buffer>;
const AUTH_FILE = path.join(STORAGE_DIR, "admin.json");

export const DEFAULT_USERNAME = "admin";
export const DEFAULT_PASSWORD = "Kanyinya@2026";

type StoredCredentials = { username: string; salt: string; hash: string };

async function readStored(): Promise<StoredCredentials | null> {
  try {
    return JSON.parse(await fs.readFile(AUTH_FILE, "utf8")) as StoredCredentials;
  } catch {
    return null;
  }
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

/** True while the site still uses the built-in default password. */
export async function usingDefaultPassword() {
  return !(await readStored()) && !process.env.ADMIN_PASSWORD;
}

export async function checkCredentials(username: string, password: string): Promise<boolean> {
  const stored = await readStored();
  if (stored) {
    const hash = (await scrypt(password, stored.salt, 64)).toString("hex");
    return safeEqual(username, stored.username) && safeEqual(hash, stored.hash);
  }
  const envUser = process.env.ADMIN_USERNAME || DEFAULT_USERNAME;
  const envPass = process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD;
  return safeEqual(username, envUser) && safeEqual(password, envPass);
}

export async function setCredentials(username: string, password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = (await scrypt(password, salt, 64)).toString("hex");
  await fs.mkdir(STORAGE_DIR, { recursive: true });
  await fs.writeFile(AUTH_FILE, JSON.stringify({ username, salt, hash }), {
    mode: 0o600,
  });
}

export async function startSession(username: string) {
  const store = await cookies();
  store.set(SESSION_COOKIE, await createToken(username), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && process.env.INSECURE_COOKIES !== "true",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getSession() {
  await connection(); // session checks depend on the current time: always request-time
  return verifyToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Throws if the request is not from a logged-in admin. Call at the top of every admin action. */
export async function requireAdmin() {
  const session = await getSession();
  if (!session) throw new Error("Not authorised");
  return session;
}
