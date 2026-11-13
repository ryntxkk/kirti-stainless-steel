# Kirti Stainless Steel — launch guide
Updated 13 November 2026. Ye guide reference ke liye hai. Aapko sab akela nahi karna: login/OTP aur confirmed shop details aap denge; remaining setup agent karega. Secrets chat mein kabhi paste mat karein.

## Pehla step, jab aap wapas aayein
1. Local preview kholein: http://127.0.0.1:3000 (server running hona chahiye).
2. Design dekhein. Actual photos ki jagah abhi clearly labelled illustrations hain.
3. Apna purchased domain, registrar name aur confirmed public shop details batayein. Ye public details hain; password/API token mat bhejein.
4. Agent ke saath pehle Sanity login connect karein. Neeche sab steps reference hain, ek saath karne ki zaroorat nahi.

## What is ready / what is not
Website code, 76 category definitions, private posting backend, Studio schemas, SEO routes and Netlify configuration are local. No remote database/project has been created, no products seeded, no email delivered, no post published, no domain changed. Account setup and real-data acceptance testing remain.

## Accounts and expected free limits
Recheck the signup/dashboard before activating any service. Do not enable paid upgrades or auto recharge. The Student Pack is not required.

| Service | Purpose | Published free allowance checked today |
| --- | --- | --- |
| Netlify | Website, Next.js runtime, HTTPS | 300 credits/month shared across deploys/compute/traffic |
| Sanity | Content database, photos and admin | 10,000 documents, 250,000 API requests/month, 1 million CDN API requests/month, 100GB assets and 100GB monthly bandwidth |
| Web3Forms | Deliver enquiry emails | 250 submissions/month |
| Upstash Redis | Shared, atomic Quick Post abuse protection across server instances | 500,000 commands/month, 250MB data, 10GB bandwidth |

This site deliberately uses no paid AI API, analytics, social SDK or video hosting. Upstash is one extra free account because an in-memory rate limit does not reliably protect a serverless PIN login. Its production configuration is mandatory; the endpoint fails closed if unavailable. Confirm the applicable service terms at signup, including commercial use.

Sources: [Netlify pricing](https://www.netlify.com/pricing/), [Netlify commercial projects statement](https://www.netlify.com/blog/introducing-netlify-free-plan/), [Sanity pricing](https://www.sanity.io/pricing), [Web3Forms pricing](https://web3forms.com/pricing), [Upstash pricing](https://upstash.com/pricing/redis).
The older Netlify blog has legacy usage figures; use the current pricing page/dashboard for quotas. Free limits can pause service. Domain renewal remains a separate annual cost; note the registrar's actual renewal date and price before launch.

## Sanity — YOU DO THIS only for login / secrets
1. Open https://www.sanity.io/manage and sign in yourself.
2. Choose **Create project** → name **Kirti Stainless Steel** → Free plan. Create a **public** dataset named **production**. Public dataset is necessary for public catalogue reads; never store customer enquiries or private information there.
3. Project settings show **Project ID**. Put it in `.env.local` as `NEXT_PUBLIC_SANITY_PROJECT_ID`; dataset goes in `NEXT_PUBLIC_SANITY_DATASET`.
4. Project → **API** → **CORS origins** → **Add CORS origin**. Add `http://localhost:3000` and `http://127.0.0.1:3000` for local Studio, with credentials enabled. Add the exact HTTPS production origin after deployment; no wildcard.
5. Project → **API** → **Tokens** → **Add API token**. Choose the least built-in role that supports content writes (typically Editor), name it **Kirti Quick Post server**, and save privately as `SANITY_WRITE_TOKEN` in `.env.local`. Never put it in a NEXT_PUBLIC variable.
6. Agent runs `npm run seed:categories`. The script uses create-if-absent: existing documents are preserved, all 76 documents are categories, zero products.
7. Open http://127.0.0.1:3000/studio → sign in → **Shop Settings**. Add confirmed name, contact/social links, hero copy/image, About, four Why Choose Us points. **Publish**.
8. Keep **Show shop address, map and hours** OFF until the details are confirmed. Fields display only when switched ON and filled.
9. Publish a real category photo and one real product to verify the full data flow. Refresh after up to 60 seconds, and check mobile gallery, quote links, specifications, breadcrumbs and search.

## Web3Forms
1. Open https://web3forms.com → **Create your form / Get access key**.
2. Enter the shop's receiving email and complete email verification yourself.
3. Save the generated form access key in `.env.local` as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
4. This is intentionally a browser-visible form identifier, not a secret. Web3Forms free supports browser submission; server-side submission requires a paid plan. See [official API reference](https://docs.web3forms.com/getting-started/api-reference).
5. After rebuild, submit a genuine test enquiry with your own consent and confirm delivery to the correct inbox (including Spam). Do not claim working email delivery until received.
6. Built-in honeypot is enabled. Monitor spam and submission quota. File uploads and paid integrations are not enabled.

## Quick Post / Upstash
1. Open https://console.upstash.com → sign in → **Create database** → Redis → Free tier. Select an appropriate nearby available region. Do not enable pay-as-you-go/auto-upgrade.
2. Database → **REST API** section → privately copy REST URL and token into `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
3. Agent can run `node scripts/setup-local-secrets.mjs` to fill only missing local PIN/session/rate-limit secrets without displaying them. Existing values are preserved.
4. View the new PIN only in your private local editor; share it directly with Papa, not in this chat.
5. PIN is 8–20 digits. Use a random PIN. Login session is HttpOnly, SameSite=Strict, Secure in production, signed and expires after 90 days. Changing PIN/session secret invalidates existing sessions.
6. Quick Post accepts HTTPS Facebook/Instagram links only; no arbitrary link fetching. Identical normalized links use deterministic IDs to avoid duplicate posts.
7. Netlify live test: wrong PIN → error; correct PIN → post form; submit a real public Facebook/Instagram post → success → appears on /updates and Home within refresh window. Test logout and subsequent rejection.
8. Private/unavailable posts may not embed. The original-platform fallback is always available. fb.watch short links are shown via their safe external link rather than guessed embeds.
9. Phone install: Android Chrome → ⋮ → **Add to Home screen** → **Install**. iPhone Safari → Share → **Add to Home Screen** → **Add**.
10. Offline posting is not queued. An offline page explains that a connection is needed; private responses and form values are not cached by the service worker.

## GitHub
The local Git repository has milestone commits authored as Codex (local placeholder identity), not your personal Git identity. Remote push is pending login.
1. Open https://github.com/login and sign in yourself.
2. Agent creates a **private** repository named `kirti-stainless-steel` (or confirms an existing intended repository).
3. Agent connects the local origin and pushes the main branch. Local ignored files, node_modules and .next must not be uploaded.
4. Review `.env.example`, `.gitignore`, and the staged file list. No secrets should be present.
Do not drag the whole folder into GitHub: node_modules/build output are large and .env.local must remain private.

## Netlify
1. Open https://app.netlify.com → sign in yourself. Use the Free plan; no card or paid upgrades are required for this plan.
2. **Add new project** → **Import an existing project** → **GitHub** → select only the intended repository.
3. The repository root is the website folder. Build: `npm run build`. Publish directory: `.next`. Node: 24. netlify.toml already sets these.
4. **Project configuration** → **Environment variables** → **Add a variable**. Copy the entries from .env.local privately. Public variables need build access; server secrets need runtime/functions access. If the free UI provides only all-scopes, use that and never expose secrets in code.
5. Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS domain. Preview deployments should not be indexed: use an explicit preview noindex policy before sharing publicly.
6. Deploy → confirm successful Next.js adapter/runtime, functions and ISR. Do not use static export.
7. Open the temporary Netlify URL and test all forms/admin/Quick Post before connecting the purchased domain. Run `npm run check:launch` locally after configuration; it prints only presence checks.
8. Latest Next.js runtime compatibility must be verified on the actual Netlify build. Local production success alone is not deployment verification.

## Purchased domain / DNS
The actual domain, registrar and assigned Netlify site hostname are still unknown, so final account-specific DNS records cannot yet be supplied.

Typical standard-network records, to verify against Netlify's **Pending DNS verification** instructions:

| Type | Host | Value |
| --- | --- | --- |
| ALIAS / ANAME / flattened CNAME, if supported | @ | apex-loadbalancer.netlify.com |
| A, only if the provider does not support the above | @ | 75.2.60.5 |
| CNAME | www | YOUR-ACTUAL-SITE.netlify.app |

Use one apex method, not both. Preserve unrelated mail/MX/TXT records. Do not replace nameservers blindly.
1. Netlify → **Domain management** → **Add a domain you already own** → enter the confirmed domain.
2. Registrar → domain → **DNS / Manage DNS** → enter the records Netlify provides.
3. Netlify → choose the intended primary domain; ensure the other apex/www variant redirects to it.
4. **HTTPS** → verify DNS → provision/confirm the free certificate. Test HTTPS on both hostnames and redirects.
5. Set canonical `NEXT_PUBLIC_SITE_URL` to the primary domain, redeploy, then add that exact origin to Sanity CORS (credentials enabled for Studio).
6. DNS can take up to 48 hours. Confirm actual resolution and certificate status; don't mark finished just because records were entered.

Source: [Netlify domain setup](https://docs.netlify.com/manage/domains/get-started-with-domains/).

## SEO / final checks
1. Open Google Search Console → **Add property** → **Domain** → enter purchased domain → copy verification TXT record → registrar DNS **Add TXT** → save → return to **Verify**.
2. Search Console → **Sitemaps** → enter `sitemap.xml` → **Submit**.
3. Confirm live robots.txt allows public pages; localhost is intentionally noindex/disallowed. Studio, Quick Post, API and search stay unindexed.
4. Make Google Business Profile name/address/phone match verified website details. Add website URL and correct business hours.
5. Share the Google review link with real customers; do not manufacture reviews.
6. Update IndiaMART/JustDial profiles with consistent business details and the website URL.
7. Check one real product's title/description/canonical/breadcrumbs and WhatsApp URL. No prices or fake offers should appear in Product JSON-LD. Product/FAQ structured data does not guarantee rich results.
8. Run mobile Lighthouse on the real site, with real photos and representative loaded content. Targets: 90+ Performance/SEO/Accessibility; post-launch 3D >=85 Performance. No ranking guarantee.
9. Review Privacy Policy with the actual receiving email, providers, retention practice and contact information before launch. The supplied text is a draft of actual site behavior, not a legal compliance certification.
10. Confirm 404, enquiry success/error, external social fallbacks, phone taps, gallery zoom, reduced motion, menu keyboard access, 90-day login/logout, duplicate update protection and free-tier usage alerts.

## Optional 3D
Do not install heavy 3D libraries before the site is live and baseline performance passes. Current CSS steel illustrations/depth are lightweight. Phase 8 remains pending: procedural R3F hero, optional model-viewer GLB per product, poster fallback, reduced-motion/Save-Data/low-end disable rules, and a new mobile performance audit.
