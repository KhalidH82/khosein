type Edge = [source: string, relation: string, target: string, inferred?: boolean];
export type Diagram = { title: string; caption: string; edges: Edge[] };
export const diagrams = {
  system: {
    title: "From product record to checkout",
    caption:
      "Arrows show which service initiates a request or action. A shopper searches in Nuxt. Checkout sends validation back through a server function that reads the catalog independently.",
    edges: [
      ["Editors", "publish to", "Directus PIM"],
      ["Nuxt 3", "reads fields", "Directus PIM"],
      ["Nuxt 3", "queries", "Algolia indexes"],
      ["Nuxt 3", "opens", "Snipcart"],
      ["Nuxt 3", "uses", "Static JSON-LD"],
      ["Snipcart", "requests checks", "Netlify functions"],
      ["Netlify functions", "SKU & shipping", "Directus PIM"],
    ],
  },
  model: {
    title: "Families, parts and reusable assets",
    caption:
      "Conceptual relationships reconstructed from application queries. One family can contain many parts. Parts can share media and approvals. The dashed relationship follows a parallel query pattern.",
    edges: [
      ["Cable family", "groups", "Cable SKUs"],
      ["Grip family", "likely groups", "Grip SKUs", true],
      ["Cable SKUs", "show", "Media"],
      ["Cable SKUs", "reference", "Approval marks"],
      ["Media", "points to", "Stored file"],
      ["Page", "contains", "Hero sections"],
      ["Posts", "reuse", "Media"],
    ],
  },
  blocks: {
    title: "From an editorial choice to a section",
    caption:
      "The rendering path resolves each block by type. Preview has its own entry point, limited to pages and posts.",
    edges: [
      ["Directus content", "read by", "Typed helpers"],
      ["Typed helpers", "supply", "Page renderer"],
      ["Page renderer", "renders", "Hero"],
      ["Page renderer", "renders", "Banner"],
      ["Page renderer", "renders", "Gallery"],
      ["Page renderer", "renders", "Branch listings"],
      ["Draft route", "checks content", "Directus content"],
      ["Draft route", "activates", "Preview mode"],
    ],
  },
  access: {
    title: "Search, identity and file access",
    caption:
      "The search API and the indexing process use the same search service for different jobs. Identity events update user records. File requests have a separate permission check.",
    edges: [
      ["Directus", "feeds", "Index sync"],
      ["Index sync", "writes", "Meilisearch"],
      ["Site search API", "queries", "Meilisearch"],
      ["Clerk", "sends events", "Webhook"],
      ["Webhook", "updates", "User mapping"],
      ["User mapping", "writes to", "Directus"],
      ["Download API", "checks identity", "Clerk"],
      ["Download API", "reads records", "Directus"],
    ],
  },
  locale: {
    title: "One product, localized fields",
    caption:
      "Text and links can vary by locale inside the same product page. A separate local mapping resolves alternative part numbers before lookup.",
    edges: [
      ["Local JSON", "maps parts to", "Product"],
      ["Product", "links to", "Product page"],
      ["Product page", "includes", "Hero"],
      ["Product page", "includes", "SEO fields"],
      ["Product page", "contains", "Containers"],
      ["Containers", "group", "Localized text"],
      ["Containers", "group", "Media"],
      ["Containers", "group", "Localized links"],
    ],
  },
  order: {
    title: "Variant selection and order handoff",
    caption:
      "The storefront reads variants, product attributes and safety sheets from Directus. The order flow uses a form and notifications, with a separate function for order references.",
    edges: [
      ["Directus PIM", "supplies", "Next.js catalog"],
      ["Next.js cart", "submits to", "Netlify form"],
      ["Netlify form", "requests", "Order reference"],
      ["Order reference", "reads entries", "Netlify form"],
      ["Netlify form", "triggers", "Postmark mail"],
    ],
  },
  events: {
    title: "Content, maps and event registration",
    caption:
      "Nuxt combines CMS content with maps and page metadata. Event registration sends an email with a calendar invitation.",
    edges: [
      ["Directus", "supplies", "Nuxt 3"],
      ["Nuxt 3", "maps via", "Mapbox"],
      ["Nuxt 3", "generates", "JSON-LD"],
      ["Nuxt 3", "registration", "Resend"],
      ["Resend", "delivers", "Calendar invite"],
    ],
  },
} satisfies Record<string, Diagram>;
