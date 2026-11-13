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
Initial npm audit identified vulnerable transitive CLI parsers under Sanity. Scoped overrides update js-yaml 3.x to 3.15.2, smol-toml to 1.9.1, and affected minimatch >=7 to 11.0.8. This avoids the audit tool's suggested Sanity downgrade. Production build/typecheck passed with these versions; npm audit reports zero known vulnerabilities as of 13 November 2026.
Recheck compatibility when upgrading Sanity's CLI or deploying schema tooling. Embedded Studio login still requires real-account acceptance testing.
