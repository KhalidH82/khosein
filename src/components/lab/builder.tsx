"use client";
import { useEffect, useState } from "react";
import {
  createBlock,
  edit,
  kinds,
  parseBlocks,
  rearrange,
  starter,
  validURL,
  type Kind,
  type Block,
} from "@/lib/lab/blocks";
import { Preview } from "./preview";
const storage = "kh-lab-page-v1";
export function Builder() {
  const [blocks, set] = useState(starter);
  const [active, select] = useState("a");
  const [type, choose] = useState<Kind>("Hero");
  const [small, size] = useState(false);
  const [notice, say] = useState("");
  const [ready, enable] = useState(false);
  const [warning, warn] = useState("");
  const current = blocks.find((b) => b.id === active);
  const json = JSON.stringify(blocks, null, 2);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storage);
      if (saved !== null) {
        const page = parseBlocks(saved);
        set(page);
        select(page[0]?.id ?? "");
      }
    } catch {
      say("Could not restore the draft. Showing the sample page.");
    }
    enable(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storage, json);
      warn("");
    } catch {
      warn("Storage unavailable. Export JSON to keep your changes.");
    }
  }, [ready, json]);
  function replace(block: Block) {
    set(blocks.map((item) => (item.id === block.id ? block : item)));
    say("");
  }
  function move(action: Parameters<typeof rearrange>[2]) {
    if (!current) return;
    const id = crypto.randomUUID();
    const next = rearrange(blocks, active, action, id);
    const position = blocks.indexOf(current);
    set(next);
    if (action === "duplicate") select(id);
    if (action === "remove") select(next[Math.min(position, next.length - 1)]?.id ?? "");
    say(
      action === "remove"
        ? `${current.type} removed.`
        : `${current.type} at position ${next.findIndex((b) => b.id === (action === "duplicate" ? id : active)) + 1} of ${next.length}`,
    );
  }
  return (
    <section className="tool" aria-label="Page editor">
      <div className="toolbar">
        <label>
          Block type
          <select value={type} onChange={(e) => choose(e.target.value as Kind)}>
            {kinds.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          disabled={blocks.length >= 40}
          onClick={() => {
            const b = createBlock(type, crypto.randomUUID());
            set([...blocks, b]);
            select(b.id);
            say(`${type} added.`);
          }}
        >
          Add block
        </button>
        <button
          type="button"
          onClick={() => {
            set(starter());
            select("a");
            choose("Hero");
            size(false);
            say("Sample restored.");
          }}
        >
          Reset page
        </button>
      </div>
      <small>
        {warning || "Draft saved in this browser only. Reset restores the sample."} {blocks.length}/40
        blocks
      </small>
      <div className="studio">
        <div className="editor">
          <h2>Page structure</h2>
          <div className="outline">
            {blocks.map((b, i) => (
              <button
                type="button"
                aria-pressed={active === b.id}
                key={b.id}
                onClick={() => select(b.id)}
              >
                {i + 1}. {b.type}
              </button>
            ))}
          </div>
          {current && (
            <fieldset key={current.id}>
              <legend>Edit {current.type}</legend>
              {Object.entries(current.fields).map(([key, value]) => {
                const error = !value.trim()
                  ? "Required field"
                  : key === "url" && !validURL(value)
                    ? "Enter a valid HTTPS URL."
                    : "";
                const props = {
                  id: `block-${key}`,
                  required: true,
                  value,
                  maxLength: 1500,
                  "aria-invalid": Boolean(error),
                  "aria-describedby": error ? `error-${key}` : undefined,
                };
                const change = (v: string) => replace(edit(current, key, v));
                return (
                  <label key={key} htmlFor={`block-${key}`}>
                    {key === "items"
                      ? "Items (one per line)"
                      : key === "body"
                        ? "Body (blank line between paragraphs)"
                        : key === "alt"
                          ? "Image description"
                          : key === "url"
                            ? "URL"
                            : key[0].toUpperCase() + key.slice(1)}
                    {["items", "body", "answer", "intro"].includes(key) ? (
                      <textarea {...props} rows={3} onChange={(e) => change(e.target.value)} />
                    ) : (
                      <input {...props} onChange={(e) => change(e.target.value)} />
                    )}
                    {error && (
                      <small role="alert" id={`error-${key}`}>
                        {error}
                      </small>
                    )}
                  </label>
                );
              })}
              <label>
                Background
                <select
                  value={current.tone}
                  onChange={(e) =>
                    replace({ ...current, tone: e.target.value === "Plain" ? "Plain" : "Tinted" })
                  }
                >
                  <option>Plain</option>
                  <option>Tinted</option>
                </select>
              </label>
              <div className="actions">
                <button type="button" disabled={blocks[0] === current} onClick={() => move("up")}>
                  Move up
                </button>
                <button type="button" disabled={blocks.at(-1) === current} onClick={() => move("down")}>
                  Move down
                </button>
                <button type="button" disabled={blocks.length >= 40} onClick={() => move("duplicate")}>
                  Duplicate
                </button>
                <button type="button" onClick={() => move("remove")}>
                  Remove
                </button>
              </div>
            </fieldset>
          )}
        </div>
        <div>
          <div className="actions">
            <h2>Live preview</h2>
            <button type="button" aria-pressed={!small} onClick={() => size(false)}>
              Full width
            </button>
            <button type="button" aria-pressed={small} onClick={() => size(true)}>
              Mobile
            </button>
          </div>
          <Preview blocks={blocks} small={small} />
        </div>
      </div>
      <p role="status">{notice}</p>
      <details>
        <summary>Page JSON</summary>
        <div className="actions">
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(json);
                say("JSON copied.");
              } catch {
                say("Clipboard unavailable. Select the JSON below to copy.");
              }
            }}
          >
            Copy JSON
          </button>
          <button
            type="button"
            onClick={() => {
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
              a.download = "lab-page.json";
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            }}
          >
            Export JSON
          </button>
        </div>
        <pre>{json}</pre>
      </details>
    </section>
  );
}
