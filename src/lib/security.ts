import {
  createHash,
  createHmac,
  timingSafeEqual,
  randomBytes,
} from "node:crypto";
export const SESSION_SECONDS = 90 * 24 * 60 * 60;
export function secureEqual(a: string, b: string) {
  return timingSafeEqual(
    createHash("sha256").update(a).digest(),
    createHash("sha256").update(b).digest(),
  );
}
export function signSession(secret: string, pin: string, now = Date.now()) {
  const payload = Buffer.from(
    JSON.stringify({
      expires: now + SESSION_SECONDS * 1000,
      nonce: randomBytes(16).toString("hex"),
    }),
  ).toString("base64url");
  return (
    payload +
    "." +
    createHmac("sha256", secret + ":" + pin)
      .update(payload)
      .digest("base64url")
  );
}
export function verifySession(
  token: string | undefined,
  secret: string,
  pin: string,
  now = Date.now(),
) {
  if (!token || token.length > 1024) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return false;
    const expected = createHmac("sha256", secret + ":" + pin)
      .update(parts[0])
      .digest("base64url");
    if (!secureEqual(parts[1], expected)) return false;
    const body = JSON.parse(Buffer.from(parts[0], "base64url").toString());
    return (
      typeof body.expires === "number" &&
      body.expires > now &&
      body.expires <= now + SESSION_SECONDS * 1000 &&
      typeof body.nonce === "string"
    );
  } catch {
    return false;
  }
}
export function privateId(input: string, salt: string) {
  return createHmac("sha256", salt).update(input).digest("hex");
}
