# Kirti Stainless Steel
Next.js App Router, TypeScript, Tailwind and Sanity. Intended hosting: Netlify Free.

## Preview
Run `npm ci` (first install), then `npm run dev`. Open http://127.0.0.1:3000.
On this computer you can double-click START-WEBSITE.cmd. Keep its terminal open while previewing.
Node 24 is recommended (minimum 22.12).
Without configuration the site shows the approved category tree and honest empty states. No sample products are seeded.
Copy .env.example to .env.local only when connecting services. Never paste secrets into chat.

## Checks
- `npm run build`: production compilation and types.
- `npm run typecheck`: types alone.
- `npm test`: social host validation, session tampering/expiry, category tree and WhatsApp links.
- `npm run test:schema`: local compilation/validation of all six Sanity models.
- `npm run start`, then `npm run test:smoke` in another terminal: default unconfigured/local production HTTP checks.
- `npm run check:launch`: environment presence checks; .env.local required, secret values never printed.

## Manage content
/studio: owner admin after Sanity login/configuration.
/quick-post: father's PIN-protected posting app.
`npm run seed:categories`: create missing categories only; private write token required.
Public data revalidates every 60 seconds. Web3Forms free uses a public browser form identifier. Production Quick Post requires shared Redis rate limiting. No paid AI API or heavy 3D library is used.

## Read next
STATUS.md — progress and blockers.
REQUIREMENTS.md — complete agreed scope.
LAUNCH-GUIDE.md — account setup, DNS, free-plan limits and SEO.
OWNER-GUIDE.md — exact everyday admin steps.
VERIFICATION.md — tests and measured results.
DEPENDENCIES.md — package purposes and security fixes.
AGENTS.md / CLAUDE.md — assistant working agreement.

Local Git milestone commits are included. No remote account, production secrets or deployment is bundled. Real details, photos and integrations must be verified before public launch.
