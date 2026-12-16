# Khalid Hosein’s engineering portfolio

Next.js App Router, React, strict TypeScript, semantic CSS, local variable fonts and authored SVGs. The application generates the public pages at build time. It has no CMS credentials, analytics, tracking cookies or form backend.

## Run locally

Use Node 24 and npm from the repository root.

```sh
nvm use
npm ci
npm run dev
```

Open http://localhost:3000. For a clean production review stop development and run the following.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run privacy
npm start -- -H 127.0.0.1 -p 4231
```

The test suite starts its own loopback server against the build. With the preview running, run `node scripts/review.mjs` in another terminal and open http://127.0.0.1:4232/review. This local fixture permits same-origin frames on its own port, serves axe locally and checks the sitemap pages plus a missing URL. Wait for “Complete” and review any issues listed. Never deploy the review server. Test navigation with Tab, Enter and Escape, reload after changing theme, and check the resume using Print / Save as PDF with browser headers off.

## Edit content

- `src/content/projects.ts` defines project order and categories. Copy a record, set a unique anonymous slug, write a summary, role, challenge, model, decisions, implementation, technology list and outcome, then set related slugs. Keep collaborators’ work distinct. Change the portfolio count checks, home link label and tests if adding to the current seven. Static params, links, sitemap, metadata and resume references derive from the records.
- `src/content/diagrams.ts` stores reviewed source, verb and target tuples. Keep each source’s edges together, flag inferred links with a fourth boolean and add an explanatory caption. Register its key in a project’s figures. Check compact and wide labels in both themes. Never copy a raw schema or private source into the site.
- `src/content/profile.ts` holds employment, skills and contact links. Keep date overlaps intact. Edit education and the professional summary in `src/app/resume/page.tsx`. The browser prints the live resume. No separate PDF is needed.
- `src/content/about.md` accepts level-two headings and blank-line-separated paragraphs. Text is escaped by React. HTML and inline Markdown are deliberately unsupported.
- `src/app/globals.css` holds light, explicit dark and system dark variables, layout, focus, motion and print styles. Update both dark declarations together. The header saves light, dark or system under the local storage key `theme`. Choose System to follow OS changes.
- Place only approved, metadata-reviewed images in `public`. Review filenames, alt text and visible pixels. Update the social image and favicon when branding changes. The portrait uses Next Image. Local font packages supply Latin variable files.

## Confidentiality and release

Keep original project evidence, mappings, previous site backups and the private pattern file outside all application imports. The local archive and audit directory are ignored. A Git ignore rule does not erase history. Never publish the working directory or repository history as a site.

Provide one case-insensitive regular expression per line in the ignored file `.private/terms.txt` or a protected multiline CI variable named `PRIVATE_PATTERNS`. Include client spellings, domains, repository aliases and internal identifiers. Never prefix this setting with NEXT_PUBLIC. The separate publication check fails if no patterns are supplied. Run it after the build and before any release. It checks paths and text in source, public assets, documentation, browser bundles, server pages, static payloads and manifests. Inspect binary images, rendered pages, downloadable material and any provider-generated output manually. Pattern matching cannot determine publication rights.

For future approval record the exact permission privately, change only the approved copy and assets, and narrow the corresponding check only for that permission. Keep technical details and all other identities excluded. Repeat the build, tests and review. Do not publish without authorization.

## Deployment

The canonical origin in `src/lib/seo.tsx` is https://www.khalidhosein.com. Update it before changing domains. No environment variables are required to serve the app. Use the existing Netlify project with Next.js support, Node 24, repository root, `npm run build` and `.next` as configured in netlify.toml. Point CI at the checks above before authorizing release. Alternatively run `npm start` behind HTTPS on a Node host. Retain Next’s runtime for image optimization, redirects and response headers. Do not upload .next as a plain static folder.

See [implementation notes](docs/implementation.md) for verification and design decisions.

The development command uses one-second Watchpack polling to avoid native file-watcher limits on macOS. The production build does not use polling.
