"use client";
import { useEffect, useState } from "react";
import {
  categories,
  documents,
  empty,
  decode,
  encode,
  filterCatalog,
  selection,
  variant,
  finishes,
  widths,
  type Filters,
} from "@/lib/lab/catalog";
const facets = [
  { key: "category", name: "Category", choices: categories },
  { key: "finish", name: "Finish", choices: finishes.map((name) => ({ id: name, name })) },
  { key: "width", name: "Width", choices: widths.map((w) => ({ id: String(w), name: `${w} mm` })) },
] as const;
export function Catalog() {
  const [f, set] = useState(empty);
  const [expanded, toggle] = useState(false);
  useEffect(() => {
    const read = () => set(decode(location.search));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  const groups = filterCatalog(f);
  const { rows, selected } = selection(groups, f.sku);
  function update(change: Partial<Filters>) {
    const next = { ...f, ...change };
    if (next.sku && selection(filterCatalog(next), next.sku).selected?.sku.id !== next.sku)
      next.sku = "";
    set(next);
    const query = encode(next);
    history.replaceState(null, "", location.pathname + (query ? `?${query}` : ""));
  }
  const s = selected?.sku;
  const docs = documents.filter((d) => d.family === s?.family);
  return (
    <section className="tool" aria-label="Product catalog">
      <div className="toolbar">
        <label>
          Find a family or SKU
          <input
            type="search"
            value={f.q}
            maxLength={100}
            placeholder="Try Aster or LAB-BX1"
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <label>
          Sort families
          <select value={f.sort} onChange={(e) => update({ sort: e.target.value as Filters["sort"] })}>
            <option value="name">Name A–Z</option>
            <option value="reverse">Name Z–A</option>
            <option value="depth">Shallowest first</option>
          </select>
        </label>
        <button type="button" onClick={() => update(empty)}>
          Clear all
        </button>
      </div>
      <div className="catalog">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="facets"
          className="filterSwitch"
          onClick={() => toggle(!expanded)}
        >
          {expanded ? "Hide" : "Show"} filters ({f.category.length + f.width.length + f.finish.length})
        </button>
        <div className="filters" id="facets" data-open={expanded}>
          {facets.map(({ key, name, choices }) => (
            <fieldset key={key}>
              <legend>{name}</legend>
              {choices.map((c) => (
                <label key={c.id}>
                  <input
                    type="checkbox"
                    checked={f[key].includes(c.id)}
                    onChange={(e) =>
                      update({
                        [key]: e.target.checked ? [...f[key], c.id] : f[key].filter((v) => v !== c.id),
                      })
                    }
                  />
                  {c.name}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <div>
          <p role="status">
            {groups.length} families · {groups.flat().length} matching SKUs
          </p>
          {groups.length ? (
            <div className="familyList">
              {groups.map((group) => {
                const first = group[0];
                return (
                  <button
                    type="button"
                    key={first.family.id}
                    aria-pressed={first.family.id === s?.family}
                    onClick={() => update({ sku: first.sku.id })}
                  >
                    {first.family.name}
                    <small>
                      {first.family.id} · {group.length} SKUs
                    </small>
                  </button>
                );
              })}
            </div>
          ) : (
            <p>No matching parts. Remove a filter or try a different name.</p>
          )}
        </div>
        {s && (
          <section className="detail">
            <p className="label">
              {s.family} / {selected.family.mount} mount
            </p>
            <h2>{selected.family.name}</h2>
            <p>{selected.family.description}</p>
            <label>
              Matching SKU
              <select value={s.id} onChange={(e) => update({ sku: e.target.value })}>
                {rows.map((r) => (
                  <option key={r.sku.id}>{r.sku.id}</option>
                ))}
              </select>
            </label>
            <div className="pair">
              <label>
                Width
                <select
                  value={s.width}
                  onChange={(e) => {
                    const width = Number(e.target.value);
                    const choice =
                      variant(rows, { ...s, width }) ?? rows.find((r) => r.sku.width === width);
                    if (choice) update({ sku: choice.sku.id });
                  }}
                >
                  {[...new Set(rows.map((r) => r.sku.width))].map((w) => (
                    <option key={w} value={w}>
                      {w} mm
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Finish
                <select
                  value={s.finish}
                  onChange={(e) =>
                    update({ sku: variant(rows, { ...s, finish: e.target.value })?.sku.id ?? s.id })
                  }
                >
                  {finishes.map((v) => (
                    <option key={v} disabled={!variant(rows, { ...s, finish: v })}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <small>Changing width selects an available finish within your filters.</small>
            <table>
              <caption aria-live="polite">
                {s.id} · {s.finish}
              </caption>
              <tbody>
                {[
                  ["Width", `${s.width} mm`],
                  ["Depth", `${s.depth} mm`],
                  ["Mass", `${s.mass} g`],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3>Document records</h3>
            {docs.map((d) => (
              <div key={d.title}>
                {d.title} · {d.revision}
              </div>
            ))}
            <details>
              <summary>Inspect selected records</summary>
              <pre>{JSON.stringify({ family: selected.family, sku: s, documents: docs }, null, 2)}</pre>
            </details>
          </section>
        )}
      </div>
    </section>
  );
}
