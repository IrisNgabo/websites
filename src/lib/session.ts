import { promises as fs } from "node:fs";
import path from "node:path";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Signed session tokens. Kept free of Next.js imports so the proxy can use it.
 */

export const SESSION_COOKIE = "ktss_admin";
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

const STORAGE_DIR = process.env.STORAGE_DIR || path.join(process.cwd(), "storage");
const SECRET_FILE = path.join(STORAGE_DIR, "session-secret.key");

let cachedSecret: string | null = null;

async function getSecret(): Promise<string> {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (cachedSecret) return cachedSecret;
  try {
    cachedSecret = (await fs.readFile(SECRET_FILE, "utf8")).trim();
  } catch {
    cachedSecret = randomBytes(32).toString("hex");
    await fs.mkdir(STORAGE_DIR, { recursive: true });
    await fs.writeFile(SECRET_FILE, cachedSecret, { mode: 0o600 });
  }
  return cachedSecret;
}

function sign(data: string, secret: string) {
  return createHmac("sha256", secret).update(data).digest("base64url");
}

export async function createToken(username: string): Promise<string> {
  const payload = Buffer.from(
    JSON.stringify({
      u: username,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    }),
  ).toString("base64url");
  return `${payload}.${sign(payload, await getSecret())}`;
}

export async function verifyToken(token: string | undefined | null): Promise<{ username: string } | null> {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload, await getSecret()));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { u: string; exp: number };
    if (typeof data.exp !== "number" || data.exp < Date.now() / 1000) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}
