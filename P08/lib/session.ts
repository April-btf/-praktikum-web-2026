import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "praktikum_session";
export const SESSION_DURATION = 60 * 60 * 24;

type SessionData = {
  id: number;
  name: string;
  email: string;
  nim: string | null;
  role: string;
  loginAt: string;
};

function sign(payload: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("Isi SESSION_SECRET di .env dengan minimal 32 karakter.");
  }
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function encodeSession(user: SessionData) {
  const payload = Buffer.from(JSON.stringify(user)).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function decodeSession(value?: string): SessionData | null {
  if (!value) return null;

  const [payload, signature, extra] = value.split(".");
  if (!payload || !signature || extra !== undefined) return null;

  const actual = Buffer.from(signature);
  const expected = Buffer.from(sign(payload));
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionData;
    const expiresAt = Date.parse(data.loginAt) + SESSION_DURATION * 1000;
    return Number.isFinite(expiresAt) && expiresAt > Date.now() ? data : null;
  } catch {
    return null;
  }
}
