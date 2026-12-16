import type { diagrams } from "./diagrams";
export type Decision = {
  title: string;
  detail: string;
  problem: string;
  benefit: string;
  discipline: string;
};
export type Section = { heading: string; body: string };
export type Metric = { value: string; label: string };
export type Project = {
  slug: string;
  title: string;
  category: "flagship" | "supporting";
  discipline: string;
  approach: string;
  scope: string;
  demo?: string;
  industry: string;
  summary: string;
  role: string;
  stack: string[];
  challenge: string;
  model: Section;
  decisions: Decision[];
  implementation: string[];
  outcome: string;
  figures: (keyof typeof diagrams)[];
  related: string[];
  metric?: Metric;
};
export const projects: Project[] = [
  {
    slug: "industrial-product-commerce-platform",
    title: "Enterprise PIM & Headless Commerce",
    discipline: "Catalog architecture",
    approach: "Headless PIM with independent search and checkout",
    scope: "CMS modeling, faceted filters, cart and validation",
    demo: "product-information-management",
    category: "flagship",
    industry: "Cable manufacturing",
    summary:
      "Engineers can filter cable families by specification, find a part number and order a short length from a catalog of approximately 15,000 SKUs.",
    role: "I designed the Directus content models and selected Snipcart for headless checkout. I implemented the cart integration and filter-aware caching with the development team.",
    stack: ["Directus", "Nuxt 3", "Vue.js", "Algolia", "Snipcart", "Netlify"],
    metric: { value: "≈15,000", label: "SKUs in one industrial PIM" },
    challenge:
      "An engineer starts with a requirement such as conductor size. A buyer needs an exact part number and a length. A series page can answer the first question, but it cannot tell checkout which item the buyer chose. The team needed both views to agree on product identity.",
    model: {
      heading: "Where a family ends and a SKU begins",
      body: "I modeled shared series information separately from individual cable parts in the product information management system (PIM). A part links back to its family and carries specifications, imagery and approvals. Editors can maintain technical content in Directus while the Nuxt application requests the fields needed for each view.",
    },
    decisions: [
      {
        discipline: "Relational modeling",
        problem: "One family can contain parts with different specifications.",
        benefit: "Family descriptions stay reusable while each order resolves to a specific SKU.",
        title: "Separate families from orderable parts",
        detail:
          "I designed the CMS models around shared series information and linked part records. The frontend follows that relationship from a broad filter to a specific part number.",
      },
      {
        discipline: "Composable commerce",
        problem: "The catalog and the cart have different responsibilities.",
        benefit: "The team can maintain product data independently of the checkout interface.",
        title: "Keep checkout independent of the catalog",
        detail:
          "I selected and implemented Snipcart because it fit the headless architecture. Directus remains the source for product details, Nuxt controls the buying interface, and Snipcart handles checkout for eligible short lengths. The storefront passes the selected part into the cart.",
      },
      {
        discipline: "Search correctness",
        problem: "A cached search can return stale results when the active filters change.",
        benefit: "Each selection retrieves results for its own combination of facets.",
        title: "Include filter choices in the cache key",
        detail:
          "Changing a multi-select filter changes the question being asked of Algolia. I included the active facets in the request cache key so a previously cached set of results would not be reused for a different selection.",
      },
      {
        discipline: "Serverless validation",
        problem: "Cart data can change outside the catalog.",
        benefit: "The order check uses an independent read of the product record.",
        title: "Check the part again on the server",
        detail:
          "A choice in a browser is insufficient evidence for an order. Netlify functions consult the catalog for SKU validation and shipping calculations during checkout. My work included shipping rates and the buy-online part pages.",
      },
    ],
    implementation: [
      "Built collection-specific data access around shared fetching logic, with explicit field lists for nested product information.",
      "Worked on multi-select facets, technical document filters and published-content filtering.",
      "Supported editorial preview redirects and wrote guidance for working with the CMS.",
    ],
    outcome:
      "Editors maintain families, parts and media centrally. Visitors can narrow a series by technical criteria, inspect its parts and purchase eligible lengths through a server-checked checkout flow.",
    figures: ["system", "model"],
    related: ["multilingual-product-information-platform", "product-information-commerce-platform"],
  },
  {
    slug: "search-and-identity-platform",
    title: "Search Infrastructure & Identity Integration",
    discipline: "Backend integration",
    approach: "Independent search, identity and access services",
    scope: "Server APIs, index synchronization, identity mapping and protected downloads",
    category: "flagship",
    industry: "Industrial automation",
    summary:
      "A manufacturer’s technical library combines full-site search, exact part lookup and controlled access to downloadable files.",
    role: "I built server routes for search synchronization, Clerk identity mapping and gated downloads within a team developing the Next.js application.",
    stack: ["Next.js", "Directus", "Meilisearch", "Clerk", "Vitest"],
    challenge:
      "A visitor may find a technical resource through a general query or a specific part number. A matching result says nothing about whether that visitor may download the file. The application needs to answer those two questions independently.",
    model: {
      heading: "Three services, three different records",
      body: "Directus stores the content. Synchronization routes retrieve structured records and rebuild separate Meilisearch indexes for site content and part numbers. Clerk supplies sign-in identity, which the application maps to a CMS record. These records serve different purposes even when one request touches all three systems.",
    },
    decisions: [
      {
        discipline: "Search infrastructure",
        problem: "General content and part numbers serve different search intents.",
        benefit: "The interface can query purpose-specific indexes through a server boundary.",
        title: "Separate lookup from index maintenance",
        detail:
          "The frontend sends a query through the Next.js search API. The server handles the connection to Meilisearch and keeps privileged indexing credentials out of the browser. A dedicated part-number index gives identifier searches their own retrieval path.",
      },
      {
        discipline: "Authorization",
        problem: "A search match does not establish download rights.",
        benefit: "Access depends on the requested resource and the user\u2019s permissions.",
        title: "Authorize the file request separately",
        detail:
          "Clerk authenticates the visitor. Webhook events keep the identity mapping in Directus up to date. When someone requests a file, the download route consults user and file information against access rules before delivering a protected resource. Signing in alone does not grant every download.",
      },
    ],
    implementation: [
      "Worked on API routes for content synchronization, part-number synchronization and search requests.",
      "Connected Clerk events to CMS user records and documented the identity integration.",
      "Worked on gated file delivery with explicit permission checks covered by tests.",
    ],
    outcome:
      "Visitors can search across structured content or look up a part directly. The platform coordinates identity across services while making a separate access decision for protected files.",
    figures: ["access"],
    related: ["industrial-product-commerce-platform", "product-data-selection-platform"],
  },
  {
    slug: "composable-content-platform",
    title: "Composable CMS & Dynamic Page Builder",
    discipline: "Content architecture",
    approach: "Typed CMS blocks rendered by React",
    scope: "Content models, rendering helpers, draft preview and editor guidance",
    demo: "composable-page-builder",
    category: "flagship",
    industry: "Recruitment",
    summary:
      "Recruitment editors assemble marketing and location pages from ordered blocks and preview drafts before publication.",
    role: "I designed the CMS models and built the typed Next.js rendering system, preview workflow and editor guide with collaborators on the data layer.",
    stack: ["Directus", "Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet"],
    challenge:
      "A recruitment team needs to rearrange a campaign page and publish branch information without asking a developer for a new template each time. Giving editors control over raw layout would also make them responsible for consistent markup, spacing and responsive behavior.",
    model: {
      heading: "A page is an ordered set of choices",
      body: "Each page relates to a sequence of typed blocks. A collection identifier tells a helper whether it is reading a hero, banner, gallery or branch section. The helper resolves the record and passes the expected fields to a React component. Editors own the sequence. The component owns the presentation.",
    },
    decisions: [
      {
        discipline: "Typed rendering",
        problem: "Editors need to change layouts without introducing inconsistent markup.",
        benefit: "Editors can rearrange blocks while developers maintain one renderer per type.",
        title: "Keep a contract between content and components",
        detail:
          "I maintained TypeScript definitions alongside the Directus helpers. A change to a block has a clear path through the record type, data reader and section component. The same gallery can appear in different positions without a new page template.",
      },
      {
        discipline: "Editorial workflow",
        problem: "Unpublished records need a controlled preview path.",
        benefit: "Editors can check supported drafts in context before publishing.",
        title: "Give drafts a narrow entry point",
        detail:
          "Preview is useful only when editors can see their changes in context. The draft route accepts pages and posts, rejects unknown collections before querying, and activates the preview path for supported content.",
      },
    ],
    implementation: [
      "Built reusable section components and data helpers for the App Router.",
      "Used branch records to generate location pages and support map-based discovery.",
      "Documented the editing workflow with a guide that connects CMS choices to the resulting page sections.",
    ],
    outcome:
      "The team can compose and preview page layouts while developers maintain a common set of components. A branch record can supply a location page without a separate hand-built layout for each office.",
    figures: ["blocks"],
    related: ["industrial-content-platform", "multilingual-product-information-platform"],
  },
  {
    slug: "multilingual-product-information-platform",
    title: "Multilingual PIM & Product Discovery",
    discipline: "Product discovery",
    approach: "Shared records with localized fields",
    scope: "CMS design, localized routes and alternative identifier lookup",
    demo: "part-number-lookup",
    category: "flagship",
    industry: "Electrical manufacturing",
    summary:
      "A multilingual PIM presents shared product records in localized pages and resolves alternative part numbers to catalog items.",
    role: "I designed the CMS content models and implemented localized Nuxt pages, part-number normalization and product search interfaces.",
    stack: ["Directus", "Nuxt 3", "Vue.js", "TypeScript", "Netlify"],
    challenge:
      "A product can have a stable identifier, different page addresses by language and several numbers that a buyer might type into search. Copying an entire product for each language would leave multiple places to update the same technical information.",
    model: {
      heading: "Localize fields without duplicating products",
      body: "A shared product record connects to page content, hero information, SEO fields and containers. Text and link blocks carry localized values alongside shared media. The application chooses the relevant slug and block fields together so the requested language carries through the page.",
    },
    decisions: [
      {
        discipline: "Localization",
        problem: "A translated route can still point to default-language content.",
        benefit: "Shared product identity survives changes to the language of the page.",
        title: "Treat the route and the content as one choice",
        detail:
          "I worked on Spanish routes and the queries behind localized pages. Resolving a translated URL is only the first step. The component also needs the matching heading, rich text and destination link.",
      },
      {
        discipline: "Identifier mapping",
        problem: "A buyer\u2019s reference may differ from the catalog number.",
        benefit: "Alternative numbers resolve to an existing SKU without creating duplicate products.",
        title: "Keep alternative numbers outside product identity",
        detail:
          "Buyers may arrive with a competitor’s number or a differently spaced identifier. I worked on a lookup that normalizes input and consults a local JSON crosswalk. An alternate number can lead to a product without becoming its canonical SKU.",
      },
    ],
    implementation: [
      "Used explicit API field lists for product pages and their related blocks.",
      "Built product index results and part search helpers around the normalized lookup.",
      "Connected localized routes to shared product data and language-specific presentation.",
    ],
    outcome:
      "The same technical record can supply localized catalog views. Visitors can use familiar identifiers to find a matching item while editors keep the underlying product identity consistent.",
    figures: ["locale"],
    related: ["industrial-product-commerce-platform", "composable-content-platform"],
  },
  {
    slug: "product-information-commerce-platform",
    title: "Variant-Based PIM & Order Management",
    discipline: "Product operations",
    approach: "Variant catalog with a serverless order handoff",
    scope: "Selector, cart, safety sheets and order notifications",
    category: "flagship",
    industry: "Specialty formulations",
    summary:
      "A variant-aware PIM connects a filterable catalog and order cart to a printable safety data sheet library.",
    role: "I built the Next.js catalog, product selector, document views and serverless order workflow as part of the development team.",
    stack: ["Next.js", "TypeScript", "Directus", "Netlify Forms", "Postmark"],
    challenge:
      "A formulation may be sold in several formats and package sizes. Price and SKU can change with the selection, while the buyer still needs the safety documentation for the underlying product. A cart that stores only the product name loses the distinction.",
    model: {
      heading: "Select a variant, keep the product context",
      body: "Directus supplies product attributes, associated safety sheets and a set of variants. Product-level information describes applications and benefits. The selected variant provides the SKU, package and price used by the cart. The same product context also feeds the document library.",
    },
    decisions: [
      {
        discipline: "Order management",
        problem: "Package size can change which item a buyer orders.",
        benefit: "The cart retains the selected variant through submission.",
        title: "Make selection explicit before ordering",
        detail:
          "I built the selector around variant status and package choices. This keeps the exact item visible as the buyer moves from comparison into the cart. The order handoff uses a Netlify form and notification functions, with no payment processing in the storefront.",
      },
      {
        discipline: "Document access",
        problem: "A product sheet needs to work on paper as well as on screen.",
        benefit: "Buyers can locate and print documentation independently of the order flow.",
        title: "Treat a safety sheet as a reading and printing task",
        detail:
          "A buyer looking for documentation should be able to start in the library. I used product categories to organize the sheets and built a detail view with a table of contents and print-specific page breaks.",
      },
    ],
    implementation: [
      "Implemented typed reads for product attributes, variants and safety documentation.",
      "Connected the cart to form submission, order references and Postmark notifications.",
      "Refined print layout for long safety documents across browsers.",
    ],
    outcome:
      "Visitors can filter the catalog, choose a specific variant, submit an order and retrieve a printable safety sheet from the same product information system.",
    figures: ["order"],
    related: ["industrial-product-commerce-platform", "multilingual-product-information-platform"],
  },
  {
    slug: "industrial-content-platform",
    title: "Industrial Content & Business Applications",
    discipline: "Business applications",
    approach: "Headless publishing",
    scope: "Interactive maps and registration",
    category: "supporting",
    industry: "Industrial water treatment",
    summary:
      "A structured publishing platform connects technical marketing pages to interactive maps and event registration.",
    role: "I built Nuxt components and data composables and collaborated on serverless functions.",
    stack: ["Nuxt 3", "Directus", "Mapbox", "Netlify", "Resend"],
    challenge:
      "Technical pages, job listings and event invitations each need a different presentation of centrally managed content.",
    model: {
      heading: "From publishing to registration",
      body: "Nuxt reads navigation, page sections, media and metadata from Directus. Map views support location exploration. A serverless registration function prepares an email with a calendar invitation through Resend.",
    },
    decisions: [],
    implementation: [],
    outcome:
      "The platform supports structured industrial publishing, location exploration and a registration flow that visitors can add to their calendars.",
    figures: ["events"],
    related: ["composable-content-platform"],
  },
  {
    slug: "product-data-selection-platform",
    title: "Product Data Migration & Discovery",
    discipline: "Data migration",
    approach: "Structured catalog",
    scope: "URL mapping and data retrieval",
    category: "supporting",
    industry: "Motion components",
    summary:
      "An industrial PIM supports product selection by technical criteria alongside a migration from WordPress.",
    role: "I contributed to migration work and product data retrieval within a team that built the selection tools.",
    stack: ["Next.js", "Directus", "Meilisearch", "WordPress"],
    challenge:
      "Existing WordPress links needed destinations in a platform where products and series are structured records.",
    model: {
      heading: "Trace old URLs and narrow new queries",
      body: "I worked on a WordPress URL inventory and redirect exceptions, reduced the fields requested by marketing pages and batched featured-product lookups. The wider team’s faceted selection tools draw on specialized product indexes.",
    },
    decisions: [],
    implementation: [],
    outcome:
      "The migration work made unmatched URLs visible for review. The application can retrieve featured products together and guide visitors through structured selection tools.",
    figures: [],
    related: ["search-and-identity-platform"],
  },
];
export const flagship = projects.filter((p) => p.category === "flagship");
export const supporting = projects.filter((p) => p.category === "supporting");
export function projectBySlug(slug: string) {
  const item = projects.find((p) => p.slug === slug);
  if (!item) throw Error("Unknown project reference");
  return item;
}
if (
  flagship.length !== 5 ||
  supporting.length !== 2 ||
  new Set(projects.map((p) => p.slug)).size !== projects.length
)
  throw Error("Check project counts and slugs");
for (const p of projects) {
  if (
    !/^[a-z0-9-]+$/.test(p.slug) ||
    ![p.title, p.summary, p.role, p.outcome, p.challenge, p.model.body].every((v) => v.trim()) ||
    !p.stack.length ||
    !p.related.length ||
    (p.category === "flagship" && (!p.figures.length || !p.decisions.length || !p.implementation.length))
  )
    throw Error(`Incomplete project ${p.slug}`);
  p.related.forEach(projectBySlug);
}
