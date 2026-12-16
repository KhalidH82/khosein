import type { Diagram } from "./diagrams";
type Lab = {
  slug: string;
  title: string;
  action: string;
  goal: string;
  explanation: string;
  stack: string[];
  diagram: Diagram;
};
export const labs: Lab[] = [
  {
    slug: "product-information-management",
    title: "Interactive Product Information Management System",
    action: "the interactive catalog",
    goal: "Filter 144 enclosure SKUs across 24 product families. Select a family to inspect dimensions, finish and documents.",
    explanation:
      "A family owns the mounting method, category and document references. Each SKU links back to that family and records a valid width and finish with its own dimensions and mass. The catalog filters SKU records first, then groups matches by family. That prevents two different parts from jointly satisfying a single search. All filtering runs in the browser.",
    stack: ["TypeScript", "React", "URLSearchParams"],
    diagram: {
      title: "Catalog relationships",
      caption:
        "One family can have several SKUs and documents. Each result joins a specific part to its shared information.",
      edges: [
        ["Category", "groups", "Families"],
        ["Family", "has many", "SKUs"],
        ["Family", "references", "Documents"],
        ["SKU", "specifies", "Width & finish"],
        ["SKU", "provides", "Mass & depth"],
      ],
    },
  },
  {
    slug: "composable-page-builder",
    title: "Interactive Composable CMS Page Builder",
    action: "the page builder",
    goal: "Arrange and edit seven types of content block. Compare the live page with its structured JSON.",
    explanation:
      "Each block has a stable ID and a type that determines its required fields. The preview reads the ordered records directly. Moving a record changes its position without changing its content. A headless CMS could supply this same array after validation. This editor saves only in this browser and has no publishing endpoint.",
    stack: ["React", "TypeScript unions", "Local storage", "JSON"],
    diagram: {
      title: "One contract for editing and rendering",
      caption: "The renderer receives typed records and has no dependency on editor controls.",
      edges: [
        ["Editor", "updates", "Ordered blocks"],
        ["Ordered blocks", "persist to", "Local storage"],
        ["Ordered blocks", "serialize to", "JSON export"],
        ["Ordered blocks", "dispatch by type", "React renderer"],
        ["React renderer", "draws", "Live preview"],
      ],
    },
  },
  {
    slug: "part-number-lookup",
    title: "Product Identifier & Part-Number Lookup Engine",
    action: "the identifier lookup",
    goal: "Find a canonical part using a legacy, regional or alternative reference. Inspect the rule behind each match.",
    explanation:
      "The local search checks canonical and alternative identifiers case-insensitively before removing spaces, underscores and hyphens. It preserves other punctuation. Exact matches rank ahead of normalized, prefix and partial matches. Only the best match per SKU is shown. Ties sort by canonical code, and shared references keep every matching SKU visible.",
    stack: ["TypeScript", "React", "Local search"],
    diagram: {
      title: "From query to ranked records",
      caption:
        "Aliases point to canonical SKUs, so multiple names can resolve to one product without duplicating the product itself.",
      edges: [
        ["Search text", "normalizes to", "Lookup key"],
        ["SKU records", "supply", "Identifiers"],
        ["Alias records", "supply", "Identifiers"],
        ["Lookup key", "compares with", "Identifiers"],
        ["Matched codes", "rank by rule", "Unique SKUs"],
      ],
    },
  },
];
