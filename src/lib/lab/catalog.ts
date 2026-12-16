export type Category = { id: string; name: string };
export type Family = { id: string; name: string; category: string; description: string; mount: string };
export type Variant = { width: number; finish: string };
export type SKU = Variant & { id: string; family: string; depth: number; mass: number };
export type ProductDocument = { family: string; title: string; revision: string };
export type Alias = { sku: string; kind: "Regional" | "Legacy" | "Alternative"; code: string };
export const categories: Category[] = [
  { id: "BX", name: "Junction boxes" },
  { id: "PN", name: "Panel housings" },
  { id: "TR", name: "Terminal cases" },
  { id: "IN", name: "Instrument cases" },
];
const series = ["Aster", "Brook", "Cirrus", "Dune", "Elm", "Fjord"];
export const families: Family[] = categories.flatMap((c) =>
  series.map((name, i) => ({
    id: c.id + (i + 1),
    category: c.id,
    name: `${name} ${c.name.toLowerCase()}`,
    mount: i % 2 ? "Rail" : "Wall",
    description: [
      "Compact indoor housing",
      "Slim equipment housing",
      "Modular service enclosure",
      "Deep instrument enclosure",
      "Low-profile housing",
      "Extended service enclosure",
    ][i],
  })),
);
export const documents: ProductDocument[] = families.flatMap((f) =>
  ["Dimension drawing", "Assembly guide"].map((title, i) => ({
    title,
    family: f.id,
    revision: `R${i + 1}`,
  })),
);
export const finishes = ["Graphite", "Mist", "Cobalt"];
export const widths = [80, 120, 160];
const options = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
  [1, 2],
  [2, 2],
];
export const skus: SKU[] = families.flatMap((f, i) =>
  options.map(([w, c]) => {
    const width = widths[w],
      depth = 40 + (i % 6) * 10;
    return {
      id: `LAB-${f.id}-${width}-${finishes[c][0]}`,
      family: f.id,
      width,
      finish: finishes[c],
      depth,
      mass: width * 2 + depth + c * 4,
    };
  }),
);
export const aliases: Alias[] = skus.flatMap((item, i): Alias[] => [
  { sku: item.id, kind: "Legacy", code: `OLD-${7000 + i}` },
  { sku: item.id, kind: "Regional", code: `EU-${item.id.slice(4)}` },
  { sku: item.id, kind: "Alternative", code: i < 2 ? "REF-200" : `REF-${200 + i}` },
]);
const byFamily = new Map(families.map((f) => [f.id, f]));
export const catalog = skus.map((s) => {
  const family = byFamily.get(s.family);
  if (!family) throw Error("Missing family");
  return {
    sku: s,
    family,
    aliases: aliases.filter((a) => a.sku === s.id),
  };
});
export type Entry = (typeof catalog)[number];
export type Filters = {
  q: string;
  category: string[];
  finish: string[];
  width: string[];
  sort: "name" | "depth" | "reverse";
  sku: string;
};
export const empty: Filters = { q: "", category: [], finish: [], width: [], sort: "name", sku: "" };
export function decode(search: string): Filters {
  const params = new URLSearchParams(search);
  const chosen = (key: string, values: string[]) => values.filter((v) => params.getAll(key).includes(v));
  const sort = params.get("sort");
  return {
    q: (params.get("q") ?? "").slice(0, 100),
    category: chosen(
      "category",
      categories.map((c) => c.id),
    ),
    finish: chosen("finish", finishes),
    width: chosen("width", widths.map(String)),
    sort: sort === "depth" || sort === "reverse" ? sort : "name",
    sku: params.get("sku") ?? "",
  };
}
export function encode(filters: Filters) {
  const params = new URLSearchParams();
  for (const [key, v] of Object.entries(filters)) {
    if (Array.isArray(v)) for (const s of v) params.append(key, s);
    else if (v && v !== empty[key as keyof Filters]) params.set(key, v);
  }
  return params.toString();
}
export function filterCatalog(f: Filters) {
  const matches = (values: string[], v: string) => !values.length || values.includes(v);
  const words = f.q.trim().toLowerCase().split(/\s+/);
  const groups = new Map<string, Entry[]>();
  for (const row of catalog) {
    const { sku: s, family: p } = row;
    if (
      !matches(f.category, p.category) ||
      !matches(f.finish, s.finish) ||
      !matches(f.width, String(s.width))
    )
      continue;
    const text = [p.name, p.description, p.mount, s.id, s.finish, s.width].join(" ").toLowerCase();
    if (!words.every((w) => text.includes(w))) continue;
    const list = groups.get(p.id) ?? [];
    list.push(row);
    groups.set(p.id, list);
  }
  return [...groups.values()].sort(([a], [b]) =>
    f.sort === "depth"
      ? a.sku.depth - b.sku.depth || a.sku.id.localeCompare(b.sku.id)
      : a.family.name.localeCompare(b.family.name) * (f.sort === "reverse" ? -1 : 1),
  );
}
export function variant(rows: Entry[], v: Variant) {
  return rows.find(({ sku }) => sku.width === v.width && sku.finish === v.finish);
}
export function selection(groups: Entry[][], id: string) {
  const rows = groups.find((group) => group.some((row) => row.sku.id === id)) ?? groups[0];
  return { rows, selected: rows?.find((row) => row.sku.id === id) ?? rows?.[0] };
}
