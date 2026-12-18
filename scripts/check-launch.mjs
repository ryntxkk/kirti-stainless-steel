const required = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  "NEXT_PUBLIC_SANITY_DATASET",
  "SANITY_WRITE_TOKEN",
  "QUICK_POST_PIN",
  "QUICK_POST_SESSION_SECRET",
  "RATE_LIMIT_SALT",
  "UPSTASH_REDIS_REST_URL",
  "UPSTASH_REDIS_REST_TOKEN",
];
let errors = 0;
// WhatsApp enquiries work without an email form key.
console.log(process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  ? "Optional email enquiries configured."
  : "WhatsApp enquiry mode. Email delivery is off.");
if (process.env.FACEBOOK_PAGE_ID || process.env.FACEBOOK_PAGE_ACCESS_TOKEN) {
  required.push("FACEBOOK_PAGE_ID", "FACEBOOK_PAGE_ACCESS_TOKEN");
} else {
  console.log("Automatic Facebook updates are off in this environment.");
}
for (const name of required) {
  const value = process.env[name];
  if (!value) {
    console.log(name + ": MISSING");
    errors++;
  } else console.log(name + ": set");
}
if (
  process.env.NEXT_PUBLIC_SITE_URL &&
  !/^https:\/\//.test(process.env.NEXT_PUBLIC_SITE_URL)
) {
  console.log("Live site URL must use HTTPS.");
  errors++;
}
if (
  process.env.QUICK_POST_PIN &&
  !/^\d{8,20}$/.test(process.env.QUICK_POST_PIN)
) {
  console.log("PIN must be 8–20 digits.");
  errors++;
}
for (const name of ["QUICK_POST_SESSION_SECRET", "RATE_LIMIT_SALT"])
  if (process.env[name] && process.env[name].length < 32) {
    console.log(name + " must be at least 32 characters.");
    errors++;
  }
console.log(
  errors
    ? "Launch configuration is incomplete. No secret values were displayed."
    : "Environment checks passed. Verify accounts, content, forms, deployment and DNS before launch.",
);
process.exitCode = errors ? 1 : 0;
