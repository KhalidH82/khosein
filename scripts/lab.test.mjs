import { test } from "node:test";
import assert from "node:assert/strict";
import {
  aliases,
  catalog,
  documents,
  families,
  filterCatalog,
  variant,
  selection,
  encode,
  decode,
  empty,
} from "../src/lib/lab/catalog.ts";
import { lookup, normalize } from "../src/lib/lab/search.ts";
import {
  createBlock,
  kinds,
  edit,
  starter,
  parseBlocks,
  rearrange,
  validURL,
} from "../src/lib/lab/blocks.ts";
const query = (q) => lookup(catalog, q);
const groups = filterCatalog(empty);
test("catalog integrity", () => {
  assert.equal(families.length, 24);
  assert.equal(catalog.length, 144);
  assert.equal(new Set(catalog.map((r) => r.sku.id)).size, 144);
  assert.ok(
    groups.every(
      (g) => g.length === 6 && documents.filter((d) => d.family === g[0].family.id).length === 2,
    ),
  );
  assert.ok(aliases.every((a) => catalog.some((r) => r.sku.id === a.sku)));
});
test("multiple choices within facets, intersection across facets", () => {
  const f = { ...empty, category: ["BX", "TR"], finish: ["Graphite", "Mist"], width: ["80"] };
  assert.equal(filterCatalog(f).flat().length, 24);
  assert.equal(filterCatalog({ ...f, width: ["160"] }).length, 0);
  assert.equal(filterCatalog({ ...f, q: "aster wall" }).length, 2);
});
test("SKU selection only within matches", () => {
  const { rows, selected } = selection(groups, "LAB-BX1-120-C");
  assert.equal(selected.sku.width, 120);
  assert.equal(variant(rows, { width: 160, finish: "Mist" }), undefined);
  assert.equal(variant(rows, { width: 80, finish: "Mist" }).sku.id, "LAB-BX1-80-M");
  assert.equal(selection([], "missing").selected, undefined);
  assert.equal(filterCatalog({ ...empty, q: "lab-bx1-120-c" }).flat().length, 1);
});
test("sort by depth and reverse name", () => {
  assert.equal(filterCatalog({ ...empty, sort: "reverse" })[0][0], groups.at(-1)[0]);
  const depths = filterCatalog({ ...empty, sort: "depth" }).map((g) => g[0].sku.depth);
  assert.deepEqual(
    depths,
    [...depths].sort((a, b) => a - b),
  );
});
test("URL round trip, invalid facets and reset", () => {
  const f = {
    ...empty,
    q: "test & x",
    width: ["80", "120"],
    finish: ["Cobalt"],
    category: ["TR"],
    sku: "LAB-TR1-120-C",
    sort: "depth",
  };
  assert.deepEqual(decode(encode(f)), f);
  assert.deepEqual(decode("width=3&sort=hacked"), empty);
  assert.equal(encode(empty), "");
});
test("exact and case-insensitive canonical", () => assert.equal(query("lab-bx1-80-g")[0].rank, 0));
test("legacy, regional and alternative codes", () => {
  for (const id of ["OLD-7000", "eu-bx1-80-g", "ref-200"]) assert.equal(query(id)[0].rank, 1);
});
test("separator normalization preserves punctuation", () => {
  assert.equal(query("LAB bx1_80 G")[0].rank, 2);
  assert.equal(normalize("AB.1/2"), "AB.1/2");
});
test("prefix and partial", () => {
  assert.equal(query("EU-PN2")[0].rank, 3);
  assert.equal(query("120-C")[0].rank, 4);
});
test("ranking and ambiguous identifiers", () => {
  assert.equal(query("ref-200").length, 2);
  const fake = ["x-a", "XA", "XA1", "ZXA", "W"].map((id) => ({
    sku: { id },
    aliases: id === "W" ? [{ kind: "Legacy", code: "X-A" }] : [],
  }));
  assert.deepEqual(
    lookup(fake, "x-a").map((m) => m.rank),
    [0, 1, 2, 3, 4],
  );
  assert.deepEqual(query("REF-200"), lookup([...catalog].reverse(), "REF-200"));
});
test("empty and unmatched", () => {
  for (const s of ["", "  ", " -_", "NO-MATCH"]) assert.deepEqual(query(s), []);
});
test("seven block types serialize and restore", () => {
  const blocks = kinds.map((k, i) => createBlock(k, String(i)));
  assert.equal(blocks.length, 7);
  assert.deepEqual(parseBlocks(JSON.stringify(blocks)), blocks);
});
test("duplicate, edit, reorder, remove and reset", () => {
  const start = starter();
  const page = rearrange(start, "a", "duplicate", "d");
  page[1] = edit(page[1], "title", "New");
  assert.equal(page[0].fields.title, "Field notes");
  assert.equal(rearrange(page, "d", "up")[0].fields.title, "New");
  assert.equal(rearrange(page, "d", "down")[2].id, "d");
  assert.deepEqual(rearrange(page, "d", "remove"), starter());
});
test("reject malformed drafts, unsafe protocols and duplicate keys", () => {
  for (const data of ["[]x", "[{}]", JSON.stringify([...starter(), ...starter()])])
    assert.throws(() => parseBlocks(data));
  assert.throws(() => edit(starter()[0], "__proto__", "oops"));
  assert.equal(validURL("javascript:alert(1)"), false);
  assert.equal(validURL("https://example.com"), true);
});
