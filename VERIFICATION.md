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
