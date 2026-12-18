# Verification record
Date: 13 November 2026. Environment: Windows, Node 24.21.0, Next.js 16.4.6, React 19.3.1.

## Passed so far
- Production compilation and TypeScript.
- 94 generated static outputs; 76 unique seeded category routes.
- Mobile browser at 390px: hamburger opens, nested category accordion expands, Wooden master-pillar route navigates, menu closes.
- Desktop browser at 1440px: hero, category cards and sticky right sidebar render. No horizontal overflow at tested desktop/mobile widths.
- Browser search for "glass": five matching categories, zero invented products.
- Core automated tests: forbidden social hosts/protocols/credentialed URLs; embed URL construction; signature tampering, expiry and secret/PIN rotation; category route uniqueness/exclusions; WhatsApp encoding.
- Production HTTP smoke checks: 12 page routes return 200 and one H1, icons/manifest/sitemap/robots/OG image return 200, unknown page returns 404, cross-origin Quick Post rejected, unsupported login method rejected, private routes excluded from sitemap.
- Required local icons generated (192/512 and maskable), favicon and social share PNG endpoint.
- Dependency audit after overrides: zero known vulnerabilities.

## Not yet verified against real services
- Sanity project creation, schema publication, authenticated Studio, published product/photo rendering and 60-second refresh.
- Web3Forms real email receipt and real submission error behavior.
- Upstash production rate counters and authenticated Quick Post write to Sanity.
- Live Facebook/Instagram embeds with the father's actual public links.
- Phone PWA install, 90-day persistence in an actual phone session, offline handling.
- Netlify adapter deployment, HTTPS, exact domain records, apex/www redirects, live sitemap.
- Live Google structured-data/search-console results and real-content mobile Lighthouse.
- Full interactive 3D remains intentionally unimplemented until the site is live.

Local CSS steel visuals are labelled illustrations; they are not photographs or claims of completed shop work. Privacy text is a draft requiring owner review before launch.

## Local mobile Lighthouse
Initial: Performance 78, Accessibility 100, Best Practices 100, SEO 66. After disabling automatic link prefetch and deferring off-screen card layout: Performance 94, Accessibility 100, Best Practices 100, SEO 66. LCP 1.2s, CLS 0, TBT 290ms. This is local simulated-mobile testing with illustrations and empty real-data sections, not a live guarantee. Local noindex/robots disallow intentionally lowers SEO; rerun on the real domain. Reports: ../qa/lighthouse-home-optimized.report.html and .json. Headless audit succeeded with approved execution after sandbox connection failures.

## Premium visual revision — 2026-11-13
Production build passed. Desktop 1440px and mobile 390px visually checked with no horizontal overflow. New local simulated-mobile Lighthouse: Performance 96, Accessibility 100, Best Practices 100, SEO 66 (intentional localhost noindex). LCP 1.3s, CLS 0, TBT 210ms. Reports: ../qa/lighthouse-premium.report.html and .json. Lightweight SVG/CSS artwork; no new dependencies. Preview screenshot: ../premium-preview.png.

## Verified 20 November 2026
- Final production build passed (94 generated outputs); 17 tests passed, including Recent sorting/expiry/invalid dates, Hindi hashtag cleanup and video URL handling. Six Sanity schemas validate with no errors.
- Full geometry audit: 89 routes/states x 9 viewport widths = 801 checks, zero page overflow. After local-video fallback, 17 affected/main routes x 9 widths = 153 further checks, zero issues. Swipe-gallery offscreen slides are intentionally excluded from page-overflow detection. Widths: 320, 360, 390, 430, 600, 768, 844 landscape, 1024, 1440. This is Chromium emulation, not every physical phone.
- Mobile browser verified navigation, photo zoom open/close, WhatsApp recipient/encoded enquiry, and stale prepared-link reset after form edits. No enquiry was sent.
- All four compressed local video previews loaded and played after tapping, initially muted, with native controls and working pause. No video files were requested before interaction. No application JS errors in tested flows. Full YouTube embed returned unavailable, prompting this local fallback.
- Production smoke checks passed for pages, metadata, icons, manifest, 404 and unauthorized API behavior. Live Facebook sync, Sanity editing/Quick Post and email delivery are NOT connected or end-to-end verified. No updated Lighthouse score claimed.
- Local preview: http://localhost:3106 ; Wi-Fi URL at verification: http://10.236.24.42:3106 (HTTP 200). IP can change.

Business-page refinement: production build passed; 36 viewport checks passed across Gallery, About, Contact and glass-railing category; checked compact media bounds and one-H1 per page. Browser verified exclusive video playback in both directions, including resuming the first video. No JS errors. Reference screenshots: work/*-refined.png.

Catalogue fit refinement: build passed; 267 layout checks covering all 76 categories and base pages at 320/390/1440px showed zero document overflow. Eight offscreen-button flags were intentional video swipe rows; corrected carousel-aware follow-up passed 48 checks. Desktop/mobile screenshots verified heading/body spacing, three step cards, contained photos and working zoom open/close.

## 21 November 2026 — mobile video tap fix
The previous player mounted a new video after a tap and relied on autoplay. It now keeps the player mounted without a source and sets src plus calls play() synchronously inside the tap handler. Controls appear after tapping; blocked playback shows a Retry action, and errors have a clear fallback. Other native videos pause on play. No MP4 is requested before interaction. Guidance: https://webkit.org/blog/6784/ and https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play .
Build passed. Chromium mobile emulation with touchscreen taps and strict user-gesture autoplay policy: all four previews played, play() ran within active user gestures, exclusive playback passed, and simulated NotAllowedError recovered on Retry. MP4 Range request returned 206 and video/mp4. Physical Android/iPhone verification remains owner-side. Local http://localhost:3106/gallery and current Wi-Fi http://172.23.250.41:3106/gallery both returned HTTP 200; preview listens on 0.0.0.0.

## 18 December 2026 — local release checks
- Production build passed with the public .com canonical URL. TypeScript, 27 unit tests, six Sanity schema models, npm ci dry run and npm audit passed. The audit reported zero known vulnerabilities.
- The local smoke check covered routes, metadata, manifests, recent-feed shape, the obsolete updates page redirect and unauthenticated requests. The sitemap audit checked all 84 URLs against the local production build using TEST_BASE_URL and TEST_CANONICAL_URL. No metadata failures. Checked internal destinations and fragment targets for these URLs and confirmed 78 referenced local image paths.
- Headless Chrome checked 17 routes at 10 widths from 320 through 1440px, including a short landscape viewport. No horizontal overflow or broken loaded images were observed in these checks. Mobile and desktop menu dismissal, search corrections and design links, gallery zoom and photo controls, touch video playback and automatic pause, enquiry validation, WhatsApp message preparation and the on-demand Google Maps pin passed.
- A simulated feed in a local browser verified tap-to-load video, original Facebook link, closing the player, retaining posts after a failed refresh, and expiry after 24 hours. Live Facebook video playback, Quick Post writes, actual message delivery and physical device testing were outside these checks. The public site was paused by the hosting provider.
