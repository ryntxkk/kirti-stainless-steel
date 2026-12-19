# Kirti Stainless Steel — status
Updated 18 December 2026.

## 18 December 2026 — Facebook updates and media viewer
- Home shows at most three updates from the last 24 hours. The Updates page shows up to six recent posts, refreshes while visible and offers video and photo filters. In the absence of posts it shows three labelled shop gallery highlights without invented post dates.
- Facebook video targets, photo albums of up to ten distinct images, duplicate shares and unavailable previews are handled separately. Album images open within a single card. Older duplicate links still resolve when the source is available.
- The shared viewer loads media on demand. Visitors can navigate, zoom photos, reload failed media or open the original. The source selection stays stable while the feed refreshes.
- Local Chrome checks use the supplied shop clips and photos, with simulated social responses for the feed, slow or missing media, and iframe behavior. Actual Facebook playback and production deployment remain unverified during the hosting pause.

## 18 December 2026 — maintenance and outage
- The production domain, www and the Netlify hostname returned HTTP 503 with Netlify's usage-limit pause. A code change cannot lift this pause. DNS, hosting plan and billing were left unchanged. Verify deployment of this revision once the host resumes.
- Public Sanity counts were 76 categories, 3 FAQs and zero products, gallery items or updates. Supplied local photos and video previews remain available. Published product content still needs owner-provided details.
- The header closes on outside interaction and Escape. Search handles joined words, Hindi digits, local queries and an appropriate design link when there is no matching product. Photo galleries have previous/next and keyboard controls. Contact loads the confirmed Google Maps pin on request. Enquiry links omit query strings and fragments.
- Only pages using the social feed wait for Facebook. The Home sidebar requests up to three recent posts when the tab is visible. A failed refresh retains still-current cards. Local approved category pages and FAQs stay available during a Sanity read failure.
- Recheck Facebook posts and actual Quick Post publishing on production after recovery. Do not copy credentials into chat. No external enquiry, post or purchase was made.

Earlier entries are historical.


## 20 November 2026 — owner photos, videos and fresh updates
- Confirmed address: New Millat Colony, Tamtam, Phulwari Sharif, Patna, Bihar 800002. Address display enabled; Maps button is an address search, not a verified business pin.
- Fourteen supplied photos cropped/optimised to WebP, used in matching category galleries and Gallery. Three clearly identified shop photos are separated from design references. Source originals untouched. No products auto-seeded. Remaining categories retain previous reference imagery.
- Four supplied YouTube Shorts verified by oEmbed as Kirti Stainless Steel. Browser playback returned unavailable, so four supplied local MP4s were converted into 15-second H.264/AAC previews (0.96–1.42 MB each) and local posters. Video elements are mounted only after a tap; playback begins muted with native controls and original audio available on unmute. Full YouTube links retained. Large originals untouched; no new music. Selected real video frames also replace railing category illustrations.
- Home Recent: newest 3 only, preceding 24 hours, concise titles, relative time. Client checks expiry every 15 seconds and requests fresh content every 60 seconds while visible. Older Sanity records stay in Updates. Empty state never falls back to an unfiltered Facebook timeline.
- Optional read-only Facebook Page API adapter added (server env only). Needs owner's Page ID and Page access token with approved read access. NOT connected or live-verified. Reads latest 100 available Page posts; it is not a permanent archive. Quick Post remains the manual alternative; its timestamp is when shared to the website, unless corrected in Studio.
- WhatsApp form prepares a full enquiry link without requiring email setup; visitor must open WhatsApp and press Send. If Web3Forms is configured, email submit and optional WhatsApp send are separate actions. Real email delivery still pending.
- No domain, cloud account, social permission or live deployment created in this task. No paid services or new dependencies.

## Earlier status / history
Local premium industrial website, subtle CSS depth, 76 category routes, search, business pages, Sanity admin schemas and secured Quick Post backend. No actual products, business contacts or completed-work photos invented.

| Phase | State | Remaining |
| --- | --- | --- |
| 0 Setup/Git/env/docs | Complete locally | GitHub remote login |
| 1 Home/design/navigation | Complete locally | Real shop/category photos |
| 2 Catalog/search | Category routes tested; product flow implemented | Real published product acceptance test |
| 3 Sanity | Six models compile/validate; category-only seed ready | Project/dataset/token/CORS setup and remote seed |
| 3B Quick Post/PWA | Implemented; core security tests pass | Redis, real login/write and phone install test |
| 4 Updates/embeds | Implemented, paginated, iframe fallback | Actual public social links and embed verification |
| 5 Business pages | Implemented | Verified contacts/photos, real form delivery, privacy review |
| 6 SEO/performance | Metadata/schema/sitemap/robots/OG ready | Live indexing/Search Console and real-content audit |
| 7 Netlify/domain | Configuration and launch guide ready | Login/deploy/domain/DNS/HTTPS/CORS |
| 8 Interactive 3D | Deferred as agreed | Only after live baseline passes |

## Evidence
Production build passes (94 static outputs); TypeScript passes; 5 focused security/catalog tests pass; six Sanity models validate with no schema problems. Twelve production page routes and metadata/icon routes pass smoke checks. Unknown route returns 404; unauthorized/cross-origin posting is blocked.
Browser verified mobile menu, nested Wooden master-pillar route and “glass” search (five categories). Local mobile Lighthouse after optimization: Performance 94, Accessibility 100, Best Practices 100, SEO 66. SEO is intentionally limited by localhost noindex/robots disallow. Reports are in ../qa. Dependency audit: zero known vulnerabilities.

## External state / actual blockers
No cloud database created, seed transmitted, email sent, social post published, website deployed, DNS changed or paid service enabled.
Available GitHub and Netlify browser sessions require login. Credentials are pending. Domain will be decided later. Phone/WhatsApp and social URLs are now user-confirmed. No production secrets in source.
See VERIFICATION.md for real-service checks still outstanding.

## Next actions
1. Owner securely signs into Sanity; connect project, public production dataset, private write token and exact CORS origins.
2. Run category-only seed, publish confirmed settings and a genuine product; verify gallery/search/ISR.
3. Connect Web3Forms and shared rate limiting; verify real email delivery and Quick Post.
4. Secure GitHub/Netlify login, push repository, deploy, configure confirmed domain/HTTPS/CORS; run live acceptance checks.
5. Phase 8 only after live launch.

Confirmed by owner: phone/WhatsApp +91 8252499111; Instagram https://www.instagram.com/kirtistainlesssteel9 (corrected supplied protocol typo); Facebook https://www.facebook.com/kirti.stainless.steel. These are now the default settings; transfer them to Sanity Shop Settings on connection.
Still needed: email, full address/hours (if enabled), eventual domain/registrar, Maps/review URLs and real photos. Domain will be decided later, superseding the earlier purchased-domain assumption. Social profile ownership/accessibility has not been independently tested.
The user authorized unattended continuation. Continue independent work; secure logins and missing factual inputs are genuine dependencies.

## Design revision requested by owner
Owner approved a more colourful premium showroom look: navy/silver/copper-orange, sculptural steel hero illustration, tinted category cards and gentle CSS depth/hover. Full WebGL remains deferred until live launch.

Product hierarchy improved: numbered and coloured desktop menu groups, recursive expandable subcategories, mobile tree connectors and bullets, category-card previews. Production build and desktop/mobile nested Master Pillars browsing verified; no mobile horizontal overflow.

Added seven AI-generated root-category illustrations to Home and Products cards, with visible illustrative labels, descriptive alt text and Sanity-photo precedence. Optimised local WebP files via existing sharp dependency; no new library. Build passed; all seven images loaded in desktop browser and mobile card layout verified. Prompts/provenance in IMAGE-PROMPTS.md. No products seeded.

Search now supports common Hindi/Hinglish aliases and conservative spelling corrections from catalogue vocabulary, with clickable Did you mean suggestions and automatic ranked results. Grade numbers and category filters remain exact. Broad combined root names do not pull unrelated sibling families into results. Nine tests and production build passed; browser verified blaster -> Baluster (6 categories), Hindi glass railing -> 2 categories. Real product matching tested using isolated test fixtures; live catalogue still has no products. No new dependency.

Expanded search vocabulary: reviewed all 76 category titles, added 82 canonical groups with 395 curated Hindi/Hinglish/spelling alternatives. Normalise both catalogue terms and queries (fixes Jhula Chain); support spaced SS/MS and plural variants. Conservative fuzzy fallback remains; ambiguous corrections are not guessed. Exact numeric grades protected from prefix matching. All 76 titles and all curated variants validated against real category data; 12 test groups passed, production build passed, four production HTTP searches passed. No new libraries.

Owner clarified search UX: search page now shows products only, with no category dropdown, category counts or category cards (including empty query). Replaced decorative correction panel with a simple Google-style clickable Did you mean line immediately below the search box. Existing correction engine retained. Production build and browser preview verified. With no real products configured, show an honest empty-product message.

## Owner priority — 15 November 2026
- [ ] SEO follow-up deferred until the site is live on its final domain: verify Search Console, submit sitemap, link the existing Google Business Profile, check Kirti/Kriti consistency, and review local product search performance. Domain purchase stays at the end.
- Catalogue reference images now cover all 76 entries. The native mobile menu passed simulated touch navigation; owner's phone check pending.

## Verified 20 November 2026
- Final production build passed (94 generated outputs); 17 tests passed, including Recent sorting/expiry/invalid dates, Hindi hashtag cleanup and video URL handling. Six Sanity schemas validate with no errors.
- Full geometry audit: 89 routes/states x 9 viewport widths = 801 checks, zero page overflow. After local-video fallback, 17 affected/main routes x 9 widths = 153 further checks, zero issues. Swipe-gallery offscreen slides are intentionally excluded from page-overflow detection. Widths: 320, 360, 390, 430, 600, 768, 844 landscape, 1024, 1440. This is Chromium emulation, not every physical phone.
- Mobile browser verified navigation, photo zoom open/close, WhatsApp recipient/encoded enquiry, and stale prepared-link reset after form edits. No enquiry was sent.
- All four compressed local video previews loaded and played after tapping, initially muted, with native controls and working pause. No video files were requested before interaction. No application JS errors in tested flows. Full YouTube embed returned unavailable, prompting this local fallback.
- Production smoke checks passed for pages, metadata, icons, manifest, 404 and unauthorized API behavior. Live Facebook sync, Sanity editing/Quick Post and email delivery are NOT connected or end-to-end verified. No updated Lighthouse score claimed.
- Local preview: http://localhost:3106 ; Wi-Fi URL at verification: http://10.236.24.42:3106 (HTTP 200). IP can change.

## 20 November 2026 — separate business pages and compact media
- Our Work is now a visual portfolio: compact video grid (260px media height desktop), mobile swipe cards (230px media height), grouped photo thumbnails (200px desktop / 150px mobile), full-size photo zoom, section jump links and design-specific WhatsApp enquiry links. Shop-front photo is retained on About only.
- Native video onPlay pauses all other native videos on the page, including when resuming a previously loaded clip. Files still load only after a tap. Responsive image sizes added for gallery thumbnails. No new dependencies.
- About now explains confirmed business activities, profile facts, fabrication/trading/wholesale enquiries, dynamic catalogue range and steps for confirming a requirement. No invented years, owners, certifications, customers or project totals.
- Contact now focuses on calls, WhatsApp, address/Maps, visit planning, required enquiry details and the enquiry form. Repeated showcase photo and decorative headline removed.
- Structure research: https://sunrailings.com/about-us/ ; https://sunrailings.com/projects/ ; https://www.asiansteel.co.in/about-us.html . These were references for page roles, not sources of Kirti business claims or copied wording.
- Final build passed. Chromium: 36 viewport checks across the three pages and a category with videos (320–1440px), no page overflow; video switching/resuming pauses the other clip in both directions; no app JS errors. Desktop and mobile screenshots visually inspected.

## Catalogue photo fitting and enquiry-step layout
All category/product card images now use centred contain fitting with consistent bounded responsive frames, including future admin images. Category reference images now use the swipe/zoom gallery; detail photo frames are bounded at 380px desktop / 280px mobile. Original images are unchanged. About enquiry section now has a short heading, explanatory line, explicit 01–03 steps, aligned cards and separate heading/body spacing. Build and desktop/mobile spacing/zoom checks passed.

## 21 November 2026 — mobile video tap fix
The previous player mounted a new video after a tap and relied on autoplay. It now keeps the player mounted without a source and sets src plus calls play() synchronously inside the tap handler. Controls appear after tapping; blocked playback shows a Retry action, and errors have a clear fallback. Other native videos pause on play. No MP4 is requested before interaction. Guidance: https://webkit.org/blog/6784/ and https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play .
Build passed. Chromium mobile emulation with touchscreen taps and strict user-gesture autoplay policy: all four previews played, play() ran within active user gestures, exclusive playback passed, and simulated NotAllowedError recovered on Retry. MP4 Range request returned 206 and video/mp4. Physical Android/iPhone verification remains owner-side. Local http://localhost:3106/gallery and current Wi-Fi http://172.23.250.41:3106/gallery both returned HTTP 200; preview listens on 0.0.0.0.

## 21 November 2026 — connected Sanity project
- Connected owner project w8twbs2g / production using a token stored only in ignored .env.local. Public API verification: 76 categories, 3 FAQs, 0 products; confirmed shop settings saved. Existing documents are preserved by createIfNotExists.
- Shared default settings now live in src/data/site-settings.json. Contact uses the owner's exact Maps place link; email and Monday–Saturday 9 AM–7 PM / Sunday closed hours saved. Added optional mapUrl to Studio.
- Settings/FAQ initializer: node --env-file=.env.local scripts/seed-site-settings.mjs . It does not create products or overwrite existing documents.
- Type check, six-schema validation, production build (94 outputs) and route/metadata/unauthenticated API smoke checks passed against the updated preview. Studio HTTP route works; authenticated Studio editing and CORS are not yet verified.
- Pending launch dependencies: Web3Forms key; Quick Post PIN/session secret/salt and shared Redis credentials; Facebook Page ID/token; private GitHub remote, Netlify deployment and production env; domain purchase/connection. Desired domain is kirtistainlesssteel.com, not yet confirmed purchased. No automatic Facebook sync or email delivery claimed.

## 21 November 2026 — first public Netlify deployment
- Private GitHub remote: https://github.com/ryntxkk/kirti-stainless-steel ; main uploaded successfully.
- Netlify: https://kirti-stainless-steel.netlify.app . Owner made production public; homepage and all checked routes/assets respond 200. Confirmed live canonical, sitemap and business email.
- Route/metadata/404/unauthorized API checks passed up to the service-worker header assertion. Netlify static asset delivery omitted Next.js Service-Worker-Allowed; added explicit netlify.toml rule, awaiting redeploy verification.
- Authenticated local Sanity Studio and shop settings verified; owner saved localhost:3106 credentialed CORS. Live Studio origin still needs adding in Sanity.
- Domain remains unpurchased/unconfirmed. Email delivery, Quick Post credentials/shared limiter and automatic Facebook sync remain incomplete. Meta developer registration succeeded but app creation was not verified (app list showed No apps yet).

## 22 November 2026 — Facebook setup milestone
- Meta app created and dashboard verified: Kirti Stainless Steel Website, app ID 1513024427335228, business portfolio 138391079185086.
- Owner confirmed Graph Explorer /me name Kirti Stainless Steel with Page ID 1136152055936575 and saved FACEBOOK_PAGE_ID, FACEBOOK_PAGE_ACCESS_TOKEN and v27.0 in Netlify. Token values were not requested or copied into source.
- Deploy this revision to load hosting environment changes; live sync and token expiry still require verification.
- Live Studio login verified on the Netlify origin. All public smoke checks passed after service-worker header fix; 15 gallery asset URLs and MP4 range response 206 verified.

## Facebook Page correction — 22 November 2026
Owner's Graph Explorer /me/accounts returned managed Page Kirti Stainless Steel Patna, ID 115935681430626. Its /posts endpoint returned post 115935681430626_1144626168565193 dated 2026-11-21T03:35:53Z. Earlier ID 1136152055936575 returned no posts and must not be used. Owner confirmed correcting hosting Page ID and token; redeploy to verify. A token was inadvertently pasted in chat: revocation/replacement remains pending, never copy it into source or logs. Token expiry remains unverified. Priorities: Facebook sync, domain, then email.

## 28 November 2026 — live Facebook diagnosis
- Deployed pending d766f0c and diagnostic fix 663a68d; Netlify confirms latest production build published successfully (94 outputs).
- Confirmed hosting Page ID 115935681430626 and Graph v27.0. Secret value was not opened.
- Build log confirms Facebook HTTP 401, code 190, subcode 463: saved access token expired. Live /updates remains empty. Renew Page access through Meta, save privately in Netlify, redeploy and re-test. No successful automatic sync claimed.
- TypeScript and all 17 tests passed. Safe diagnostics log numeric status/code only, never token, URL or Graph error message.
- Domain ownership/purchase still unconfirmed. Web3Forms and production Quick Post credentials remain missing; catalogue has categories but no actual product documents. These are not completed integrations.

## 29 November 2026 — Facebook live and WhatsApp enquiries
- Owner renewed the Page token and saved it privately in Netlify. Commit 1902a35 deployed with the renewed environment.
- Live /updates HTTP 200 with 9 actual Page posts on the first page and pagination (12 pages). Detail /updates/facebook-115935681430626_1151184987909311 returns 200.
- Browser loaded the Facebook reel iframe, played the video (Pause control visible, time advanced), then paused it. Original-platform fallback link remains available.
- Latest fetched post is 2026-11-27T14:29:09Z. On 29 November, Home correctly shows All caught up because it only includes the latest 24 hours, maximum 3. Filter boundary and ordering covered by existing tests. No fresh Facebook post was published just for testing.
- Facebook embed identifies the connected business Page as https://www.facebook.com/kirtistainless . Updated the local default and only siteSettings.facebookUrl in Sanity to that address (HTTP 200).
- Owner chose WhatsApp enquiries instead of email setup. Live Contact form prepared an encoded message containing name, phone, product, requirement and page URL for 918252499111. No test message was sent; form cleared. Web3Forms setup stopped without creating a form.
- Domain has NOT been purchased (owner confirmed). Next external step: owner buys kirtistainlesssteel.com and provides registrar name; then configure DNS, HTTPS, canonical site URL and Sanity CORS.
- Still pending: token lifetime verification / durable credential setup; actual product documents and confirmed specifications; Quick Post production secrets/shared limiter if needed; final custom-domain SEO and measured Lighthouse pass. Do not claim the entire original checklist complete.

## 29 November 2026 — pre-domain SEO pass
- Live homepage Lighthouse mobile simulation: Performance 90, Accessibility 100, SEO 100 (2026-11-29T05:24:27Z). Raw result: work/seo-live-nov29.json outside repo. This is a lab result for Home, not every page or a ranking guarantee.
- Audited 84 public non-update sitemap URLs for HTTP, unique title, description, one H1, canonical, share image, indexability and JSON-LD syntax. Found Home/category title collision and repeated branding in About; corrected both. Trailing slash canonical comparison normalized in audit tool.
- Shared LocalBusiness schema now uses a stable business @id with confirmed phone, email, social links, optional address/map consistently on Home and Contact. No invented prices, ratings or reviews.
- Production build passed for shared schema/title helper; subsequent title-only changes passed TypeScript. Commits 4a1caec and 1841a7d pushed. Final live audit pending deployment.
- Facebook long-term verification still pending: Meta docs confirm long-lived USER token -> PAGE token flow. Do not claim a short-lived Explorer Page token is permanent. Reference https://developers.facebook.com/documentation/facebook-login/guides/access-tokens/get-long-lived . Need owner to enter token privately in Meta debugger, inspect expiry, extend user token if necessary, then derive Page token and save privately in Netlify. Account/permission changes can invalidate even a Page token without scheduled expiry.
- Custom domain purchase, DNS/HTTPS, final canonical/CORS and Search Console submission remain deferred until ownership.
- Final live re-audit after deployment: 84 pages checked, zero failures. Confirmed Home/About updated titles and Home/Contact stable business schema on production.

## 2 December 2026 — Search Console preparation
- Deployed b3dc3c2: public Google verification meta tag and focused Patna homepage title/description. Live homepage confirms both; TypeScript passed.
- Rechecked 84 public sitemap pages: zero SEO audit failures (before latest deployment).
- Search Console pending URL-prefix property is under mailtokartikmehra@gmail.com. HTML-tag proof matches deployed tag. Final ownership verification requires action-time confirmation under browser access policy; not clicked yet. Sitemap submission and indexing requests remain pending.
- Custom domain still not confirmed purchased. Current setup targets the existing Netlify URL; migrate SEO settings when domain is connected.

## 2 December 2026 — Search Console verified
- User explicitly approved verification for mailtokartikmehra@gmail.com. Google confirmed Ownership verified via HTML tag for https://kirti-stainless-steel.netlify.app/.
- Submitted sitemap.xml. Initial transient Could not fetch resolved in detail view: Sitemap processed successfully, last read 02/12/2026, 84 discovered pages, 0 videos.
- Homepage inspection: Discovered - currently not indexed, no crawl yet. Request indexing attempted; Google rejected it with Quota exceeded and instructed retry tomorrow. No successful indexing request or ranking claimed. Sitemap remains successfully submitted.
- Next: retry homepage indexing after daily quota resets and monitor indexing reports; final custom-domain setup after purchase.

## 2 December 2026 — focused local SEO content
- Updated homepage H1 and introduction to describe stainless steel and Patna rather than a generic slogan. Updated six priority category descriptions: staircase railing, balcony railing, glass railing, SS glass railing, balusters and master pillars.
- Applied only matching unchanged CMS fields with revision guards (7 documents); preserved independent edits. Local defaults match CMS. No invented products, stock, grades, prices or performance claims.
- TypeScript passed. Search Console indexing request remains quota-blocked; domain purchase and confirmed product specifications remain external prerequisites.

## 2 December 2026 — crawler directive correction
- Removed robots.txt disallows for search and public admin/login shells so crawlers can read their existing noindex directives. API routes remain disallowed; preview/local sites remain fully disallowed. Authentication unchanged.
- Confirmed live /search, /quick-post and /studio return noindex metadata. TypeScript passed. Source: https://developers.google.com/search/docs/crawling-indexing/block-indexing .

## 3 December 2026 — domain purchased and pending verification
- Owner purchased kirtistainlesssteel.com through Hostinger. Dashboard confirms expiry 3 December 2027 and pending registrant email verification. Nameserver changes unavailable until email verification; owner must follow Hostinger verification email before 9 December 2026. No DNS changes made.
- Pending error fixes: preserve identity query parameters when deduplicating Facebook updates; escape phone pattern for browser v-mode. 18 tests, TypeScript and 94-route production build passed. Live audit previously blocked by DNS; elevated retry could not run because automatic approval review hit usage limit. Fixes now committed; deployment still pending.

## 3 December 2026 — custom domain connected
- Hostinger authenticated by owner; updated only A @ from 2.57.91.91 to 75.2.60.5 (TTL 300) and CNAME www to kirti-stainless-steel.netlify.app (TTL 300). Verified saved values. Existing TXT/MX and nameservers unchanged.
- Netlify primary domain kirtistainlesssteel.com, www alias redirects to primary. Both show Points to Netlify. HTTPS Check DNS says DNS looks right, Netlify can issue certificate; certificate still pending, TLS probes return ERR_TLS_CERT_ALTNAME_INVALID. Never bypass TLS warnings.
- Netlify NEXT_PUBLIC_SITE_URL changed to https://kirtistainlesssteel.com for live/versions, confirmed saved. Pushed 13022b0 to trigger rebuild and deploy the tested phone validation/post deduplication fixes.
- Remaining: verify certificate issuance and live deploy/canonical/sitemap, enable HTTPS redirect if needed, add custom domain Sanity CORS and Search Console property/sitemap. Do not claim custom-domain HTTPS complete yet.

## 3 December 2026 — custom domain launch verified
- Supersedes pending certificate/CORS/ownership notes above. Netlify reports Secure connection is on with Let's Encrypt and Force HTTPS/HSTS enabled. Public apex HTTPS returned 200; www returned 301 to https://kirtistainlesssteel.com/ without TLS bypass.
- Sanity CORS saved https://kirtistainlesssteel.com with credentials allowed, after explicit owner approval. Existing local and Netlify origins retained.
- Deployed b074c30 adding the new domain's public Google HTML verification tag while preserving the old property's tag; TypeScript passed.
- Google Search Console confirmed Ownership auto verified via HTML tag for https://kirtistainlesssteel.com/ under the approved account. Submitted sitemap.xml: Success, last read 3 December 2026, 84 discovered pages, 0 videos.
- Ran scripts/check-seo.mjs with TEST_BASE_URL=https://kirtistainlesssteel.com: 84 checked, zero failures.
- Remaining: monitor indexing (discovery is not indexing/ranking), verify Facebook long-term token status, add owner-confirmed actual product entries/specifications. No first-page ranking guarantee. Domain renews 3 December 2027; review renewal price before then.

## 4 December 2026 — Facebook credential renewal
- Diagnosed live server Facebook authentication failure: HTTP 401, code 190, subcode 463. All updates were empty, not merely hidden by the Home 24-hour filter.
- Owner extended the Page credential. Owner screenshot confirms Type Page, correct Page 115935681430626, Expires Never, Valid True. No scheduled expiry does not prevent later revocation or permission-related invalidation.
- Owner reports saving the renewed token in Netlify Live app and Versions. No credentials recorded here. Rebuilding production to apply environment changes; live verification pending.
- Post-rebuild verification succeeded on custom domain: /updates HTTP 200, nine Facebook cards on page 1 and pagination through 12 pages. Live browser confirms newest fetched posts dated 27 November 2026, including a railing reel thumbnail and Facebook fallback links.
- Home still correctly shows no posts in its 24-hour window: latest fetched post is older than 24 hours as of 4 December. Fresh-post arrival and embedded playback were not tested in this renewal check. No token values logged or committed.

## 4 December 2026 — primary domain consolidation
- Added forced 301 rules for HTTP/HTTPS kirti-stainless-steel.netlify.app to the matching path on https://kirtistainlesssteel.com. Preview deployment hostnames are not matched. Live redirect validation pending deployment.
- Netlify Manage UI confirms Powered by Netlify badge toggle is checked and disabled on current Free plan, with Upgrade to unlock. No paid upgrade or workaround applied; badge removal remains blocked by plan restriction.
- Facebook listings restored; Home intentionally retains maximum 3 posts from the last 24 hours. No new public Page post has been tested yet.

## 5 December 2026 - Updates cleanup
- Updates showcase limited to six media posts; automated follower and untitled Facebook imports hidden, originals preserved. Same filter now applies to Home (24 hours / max three unchanged).
- Photo enlargement and single active embed checked live; Facebook iframe remained blank in in-app browser. Direct fallback stays visible above player. Playback remains unverified; no claim of resolution.
- Removed preview overflow and duplicate social links. Click-triggered embeds request eagerly. Typecheck, 19 tests, production build pass.

## Updates player and launch follow-up
- Moved embeds into a responsive, click-to-open dialog and retained the original player links. Meta's public endpoint returned playback markup for both current reels; browser playback still needs verification after deployment.
- Retired old Updates pagination with permanent redirects. Hidden Facebook imports are omitted from the sitemap and their original details remain accessible with noindex.
- Typecheck, 19 tests and the production build passed. Prior live audit covered 84 primary routes without SEO validation errors.
