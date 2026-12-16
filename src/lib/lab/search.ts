import type { Entry } from "./catalog";
export function normalize(value: string) {
  return value.toUpperCase().replace(/[ _-]+/g, "");
}
export const rules = [
  "Exact canonical",
  "Exact alternative",
  "Normalized identifier",
  "Prefix",
  "Partial",
];
export function lookup(data: Entry[], query: string) {
  const raw = query.trim().toUpperCase(),
    q = normalize(query);
  if (!q) return [];
  return data
    .flatMap((row) => {
      const values = [{ code: row.sku.id, kind: "Canonical" }, ...row.aliases];
      const hits = values
        .map(({ code, kind }, i) => {
          const key = normalize(code);
          const rank =
            raw === code.toUpperCase()
              ? i === 0
                ? 0
                : 1
              : key === q
                ? 2
                : key.startsWith(q)
                  ? 3
                  : key.includes(q)
                    ? 4
                    : 5;
          return { code, kind, rank };
        })
        .filter((m) => m.rank < 5)
        .sort((a, b) => a.rank - b.rank);
      return hits.length ? [{ ...hits[0], row }] : [];
    })
    .sort((a, b) => a.rank - b.rank || a.row.sku.id.localeCompare(b.row.sku.id));
}
