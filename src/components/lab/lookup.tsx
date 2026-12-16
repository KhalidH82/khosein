"use client";
import { useState } from "react";
import Link from "next/link";
import { catalog } from "@/lib/lab/catalog";
import { normalize, lookup, rules } from "@/lib/lab/search";
export function Lookup() {
  const [q, set] = useState("REF-200");
  const hits = lookup(catalog, q);
  const ties = hits.filter((h) => h.rank <= 2).length;
  return (
    <section className="tool" aria-label="Part lookup">
      <div className="toolbar">
        <label>
          Product identifier
          <input maxLength={80} type="search" value={q} onChange={(e) => set(e.target.value)} />
        </label>
        <button type="button" onClick={() => set("")}>
          Clear search
        </button>
      </div>
      <div className="actions">
        Try{" "}
        {["LAB-BX1-80-G", "old 7001", "EU-PN2", "REF-200", "120-C"].map((id) => (
          <button key={id} type="button" onClick={() => set(id)}>
            {id}
          </button>
        ))}
      </div>
      <p role="status">
        {!normalize(q)
          ? "Enter a part number or choose an example."
          : hits.length
            ? `${hits.length} matching parts${ties > 1 ? " · Shared reference. Compare the matching SKUs." : ""}`
            : "No matching parts. Check the identifier or try a shorter query."}
      </p>
      <ol className="results" aria-label="Ranked matches">
        {hits.map(({ row: { sku, family, aliases }, code, kind, rank }) => (
          <li key={sku.id}>
            <span className="label">{rules[rank]}</span>
            <h2>
              <Link prefetch={false} href={`/lab/product-information-management?sku=${sku.id}`}>
                {sku.id}
              </Link>
            </h2>
            <p>
              {family.name} · {family.mount} mount · {sku.width} mm · {sku.finish}
            </p>
            <small>{aliases.map((a) => `${a.kind} ${a.code}`).join(" · ")}</small>
            <details>
              <summary>
                Why this result? {kind} · {code}
              </summary>
              <dl>
                {[
                  ["Original query", q],
                  ["Normalized query", normalize(q)],
                  ["Matched identifier", code],
                  ["Rule", rules[rank]],
                  ["Rank group", rank + 1],
                ].map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
