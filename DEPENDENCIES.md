# Dependency decisions
- Next.js / React / React DOM: requested App Router framework and rendering.
- TypeScript and React/Node types: requested type safety and server APIs.
- Tailwind / PostCSS: requested styling stack. Most design rules are intentionally readable component CSS.
- Sanity: embedded content administration and schemas.
- next-sanity: officially supported NextStudio integration.
- sharp is supplied by Next.js and used once to generate local app icons; no runtime image generation service.
- No icons, animation, 3D, rate-limit SDK or paid API libraries added.
- Prettier was run as a temporary development tool to format readable source. Lighthouse was run as a temporary audit tool; neither is a website runtime dependency.

## Security overrides
The project uses scoped overrides for js-yaml 3.x, smol-toml and minimatch. On 18 December 2026, updated the packages used by the Sanity tools and raised the existing minimatch override to 11.0.18 to resolve npm audit findings. The full audit reported zero known vulnerabilities after installation. No new direct dependencies were added.
Recheck compatibility when upgrading Sanity's CLI or deploying schema tooling. Embedded Studio login still requires real-account acceptance testing.
