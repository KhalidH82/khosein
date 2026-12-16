# Implementation notes

## Structure

The root application replaces the Vue and Nuxt routes. The prior uncommitted implementation and its public assets were moved intact into an ignored local archive. Legacy client galleries, stale PDFs and draft project routes are absent from the Next.js app. The prior resume URL permanently redirects to /resume.

The App Router renders /, /work, seven /work/[slug] pages, /about, /resume and /contact. Unlisted slugs return 404. The page components compose server-rendered project previews, skill groups, timelines, contact links and diagrams. Only the header and print control need application-side client code. The theme bootstrap runs before paint, leaving system preference to CSS until a visitor makes a choice.

The original indigo palette, portrait, Inter and Outfit inform the new design. CSS variables cover both themes. Print styles remove navigation and decoration, display full professional URLs and begin skills on a fresh page. Exact pagination depends on paper, margins and browser settings.

## Content decisions

Anonymous technical titles replace client labels. The first study separates product families from approximately 15,000 SKUs and records personal responsibility for the commerce selection. The other major studies address reusable editorial blocks, identity and search services, multilingual PIM, and variant ordering with safety documents. The two supporting summaries cover industrial publishing and migration contributions. No unconfirmed migration count or production language count was added.

Reviewed architecture tuples drive native SVGs. Wide diagrams group adjacent outgoing edges, while compact diagrams repeat their source to preserve legibility. Every SVG has a title, description and unique markers. No diagram engine or raw technical evidence ships. The seventh project has no reliable diagram source.

Contact uses verified mail, telephone and professional profile links. The previous hosted form depended on a provider submission pipeline. No submission or tracking integration is active. Direct contact avoids collecting messages on this site.

## Search and deployment

Page metadata includes anonymous canonical URLs and social cards. Person, WebSite, ProfilePage, BreadcrumbList and CreativeWork structured data complement the generated sitemap and robots rules. The Next.js runtime handles the image endpoint and redirects while serving prerendered pages. netlify.toml removes duplicate sitemap generation. The application needs no secrets.

## Phase 1 validation

- Node 24.24.0, Next.js 16.5.1. Biome lint, strict type checking, production build and production route tests passed. All 12 sitemap pages were prerendered. The route test also checked asset responses, anchors, metadata, seven figures, project categories, the resume redirect and 404 responses for unknown and private paths.
- Browser checks covered the 12 pages and a missing URL at 375, 390, 768, 1024 and 1440 CSS pixels. No horizontal page overflow or SVG node width failures across 65 layouts. The final 26 axe scans (light desktop and dark mobile, selected WCAG A/AA tags) reported no violations. These automated checks do not establish WCAG conformance.
- Manually checked theme selection and persistence, mobile keyboard activation, Escape and focus return, navigation to the resume, in-page links and compact and wide SVG layouts. The only motion is a small button hover movement under the no-preference motion query. No OS-level reduced-motion test was performed.
- A browser fixture applied the print rules at Letter content width. The two sections measured 796 and 771 CSS pixels against about 950 available per page. Navigation and the print button were hidden. The native print action timed out during browser automation. No PDF was saved or print job sent.
- GitHub returned 200. LinkedIn returned 999 for an automated request. Its existing URL was retained. Phone and email links were checked without calling or sending a message.
- The private publication check passed against local patterns. The portrait, social graphic and favicon were reviewed. npm audit reported zero known vulnerabilities at installation. No hosted deployment, field performance data or Lighthouse measurements were collected.

- Development startup was checked under Node 24 with Watchpack polling after the native watcher reached its file limit. The homepage returned HTTP 200 without watcher errors.

## Phase 2 implementation and verification

The seven original work URLs stay stable. Each study connects a problem to a decision and its benefit. The Lab links related studies to independent examples. The CMS highlight remains qualitative because the migration count was unverified.

Static Lab pages load separate interactive React components. The catalog and identifier search share fictional records keyed by family and SKU. Filtering intersects constraints on each variant before grouping by family. Lookup ranks matches per SKU so shared references remain visible. The builder validates local drafts and renders typed blocks without executing user markup. Exported JSON is a snapshot. No remote storage or publishing service is involved.

The local production review covered 16 pages plus a missing route at 375, 390, 768, 1024 and 1440 CSS pixels in light and dark themes. No overflow was reported across 170 layouts and no violations were reported by 68 axe runs at the smallest and largest widths. Manual checks included keyboard filter reset, ambiguous and normalized lookup, theme persistence, editing and moving duplicate blocks, reload recovery and JSON download.

The print control invoked the test substitute for window.print. With print rules applied at Letter content width, navigation and print controls disappeared and the sections measured 745 and 812 px against 950 px available per page. Native PDF pagination remains unverified.

One local proxy run measured DOMContentLoaded at 356 ms for home, 34 ms for the catalog, 46 ms for the builder and 49 ms for lookup. Cache state and local hardware affect these samples. Field performance and assistive technology testing remain separate checks.
