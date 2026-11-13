import { readFile, writeFile } from "node:fs/promises";
import { randomBytes, randomInt } from "node:crypto";
let content;
try {
  content = await readFile(".env.local", "utf8");
} catch {
  content = await readFile(".env.example", "utf8");
}
let changed = 0;
for (const [key, make] of [
  ["QUICK_POST_PIN", () => String(randomInt(10000000, 100000000))],
  ["QUICK_POST_SESSION_SECRET", () => randomBytes(48).toString("base64url")],
  ["RATE_LIMIT_SALT", () => randomBytes(48).toString("base64url")],
]) {
  const regex = new RegExp("^" + key + "=(.*)$", "m");
  const match = content.match(regex);
  if (match && match[1].trim()) continue;
  const line = key + "=" + make();
  content = match ? content.replace(regex, line) : content + "\n" + line + "\n";
  changed++;
}
if (changed) await writeFile(".env.local", content, { mode: 0o600 });
console.log(
  changed
    ? "Missing local secrets generated in .env.local. Values were not displayed. View privately in your editor."
    : "Existing local secrets preserved; no changes made.",
);
