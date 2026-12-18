import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { privateId, verifySession } from "./security";
export const cookieName = "kirti_quick_session";
export function authConfig() {
  const pin = process.env.QUICK_POST_PIN || "",
    secret = process.env.QUICK_POST_SESSION_SECRET || "",
    salt = process.env.RATE_LIMIT_SALT || "";
  return /^\d{8,20}$/.test(pin) && secret.length >= 32 && salt.length >= 32
    ? { pin, secret, salt }
    : null;
}
export function postingConfigured() {
  const rateLimitReady = process.env.NODE_ENV === "development" ||
    (process.env.UPSTASH_REDIS_REST_URL?.startsWith("https://") &&
      process.env.UPSTASH_REDIS_REST_TOKEN);
  return !!(authConfig() && rateLimitReady && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.SANITY_WRITE_TOKEN);
}
export async function isAuthenticated() {
  const config = authConfig();
  if (!config) return false;
  return verifySession(
    (await cookies()).get(cookieName)?.value,
    config.secret,
    config.pin,
  );
}
export function reply(
  message: string,
  status = 200,
  extra: Record<string, unknown> = {},
) {
  return NextResponse.json(
    { message, ...extra },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const expected = process.env.NEXT_PUBLIC_SITE_URL;
  try {
    if (!origin) return false;
    if (process.env.NODE_ENV === "development")
      return ["http://localhost:3000", "http://127.0.0.1:3000"].includes(
        origin,
      );
    return (
      !!expected &&
      new URL(expected).origin === origin &&
      origin.startsWith("https://")
    );
  } catch {
    return false;
  }
}
export async function readBody(req: Request) {
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    throw Error("Invalid request");
  const reader = req.body?.getReader();
  if (!reader) throw Error("Missing request");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      throw Error("Request too large");
    }
    chunks.push(value);
  }
  const value: unknown = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw Error("Expected a JSON object");
  return value as Record<string, unknown>;
}
const buckets = new Map<string, { count: number; expires: number }>();
export async function rateLimit(req: Request, action: "login" | "post") {
  const config = authConfig();
  if (!config) throw Error("Setup incomplete");
  const ip =
    process.env.NETLIFY === "true"
      ? req.headers.get("x-nf-client-connection-ip") || "unknown"
      : "shared";
  const now = Date.now(),
    windowSeconds = action === "login" ? 900 : 3600;
  const keys = [
    "kirti:" + action + ":global",
    "kirti:" + action + ":" + privateId(ip, config.salt),
  ];
  const limits = action === "login" ? [50, 8] : [60, 30];
  const url = process.env.UPSTASH_REDIS_REST_URL,
    token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    if (!url.startsWith("https://")) throw Error("Invalid rate limiter");
    const script =
      "local a=redis.call('INCR',KEYS[1]); if a==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; local b=redis.call('INCR',KEYS[2]); if b==1 then redis.call('EXPIRE',KEYS[2],ARGV[1]) end; return {a,b}";
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        script,
        "2",
        ...keys,
        String(windowSeconds),
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw Error("Rate limiter unavailable");
    const data = await res.json();
    if (!Array.isArray(data.result) || data.result.length !== 2)
      throw Error("Rate limiter unavailable");
    return data.result.every(
      (n: unknown, i: number) => typeof n === "number" && n <= limits[i],
    );
  }
  if (process.env.NODE_ENV !== "development")
    throw Error("Production rate limiter not configured");
  for (const [key, b] of buckets) if (b.expires <= now) buckets.delete(key);
  return keys
    .map((key, i) => {
      const b = buckets.get(key) || {
        count: 0,
        expires: now + windowSeconds * 1000,
      };
      b.count++;
      buckets.set(key, b);
      return b.count <= limits[i];
    })
    .every(Boolean);
}
