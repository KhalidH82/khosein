import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import test from "node:test";
import next from "next";

test("production routes, content and assets", async (t) => {
  const app = next({ dev: false, hostname: "127.0.0.1" });
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(async () => {
    server.closeAllConnections();
    server.close();
    await app.close();
  });
  const origin = `http://127.0.0.1:${server.address().port}`;
  async function read(path, status = 200) {
    const res = await fetch(origin + path, { redirect: "manual" });
    assert.equal(res.status, status, path);
    return res.text();
  }
  const sitemap = await read("/sitemap.xml");
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  assert.equal(new Set(routes).size, 16);
  assert.equal(routes.filter((p) => p.startsWith("/work/")).length, 7);
  const titles = new Set(),
    descriptions = new Set(),
    assets = new Set();
  let studies = 0,
    support = 0,
    diagrams = 0;
  for (const route of routes) {
    const html = await read(route);
    assert.match(html, /rel="canonical"/);
    assert.match(html, /property="og:image"/);
    assert.match(html, /application\/ld\+json/);
    const body = html.split("<main")[1].split("</main>")[0];
    assert.equal(body.match(/<h1\b/g)?.length, 1, route);
    titles.add(html.match(/<title>(.*?)<\/title>/)?.[1]);
    descriptions.add(html.match(/name="description" content="([^"]+)"/)?.[1]);
    for (const [, path] of html.matchAll(/href="(\/[^"]*)"/g)) {
      const clean = path.split(/[?#]/)[0];
      if (!routes.includes(clean)) assets.add(path.replaceAll("&amp;", "&"));
    }
    for (const [, hash] of html.matchAll(/href="#([^"]+)"/g))
      assert.ok(html.includes(`id="${hash}"`), hash);
    if (route.startsWith("/lab/")) {
      assert.match(body, /Independent technical demonstration using fictional data/);
      assert.match(body, /<figure/);
    }
    if (!route.startsWith("/lab/")) assert.doesNotMatch(body, /LAB-BX1-80-G/);
    if (route.startsWith("/work/")) {
      if (body.includes("Case study")) {
        studies++;
        assert.match(body, /My Contribution/);
        assert.match(body, /My responsibilities/);
      }
      if (body.includes("Supporting project")) support++;
      diagrams += body.match(/<figure/g)?.length || 0;
    }
    if (!route.startsWith("/lab"))
      assert.doesNotMatch(body, /10\+ CMS migrations|\b(Jest|Vitest|Cypress|Playwright)\b/i);
    if (route === "/" || route === "/resume") {
      assert.match(body, /15,000/);
    }
    if (route === "/resume") {
      for (const fact of [
        "eight Directus CMS implementations from scratch, including four PIM systems",
        "AI-assisted Python",
        "Cursor",
        "Onboard junior developers",
        "Gather requirements",
        "August 2022 – Present",
        "January 2022 – July 2023",
        "November 2020 – December 2021",
        "August 2021 – October 2021",
        "June 2020 – September 2020",
        "Completed April 2018",
      ])
        assert.ok(body.includes(fact), fact);
      assert.match(body, /Print \/ Save as PDF/);
      assert.match(body, /2,000\+/);
      assert.doesNotMatch(body, /\.pdf"/);
    }
    if (route === "/contact")
      for (const key of ["mailto:", "tel:", "linkedin.com", "github.com"]) assert.ok(body.includes(key));
    if (route === "/work/industrial-product-commerce-platform") {
      assert.match(body, /approximately 15,000 SKUs/);
      assert.match(body, /I selected and implemented Snipcart/);
    }
  }
  assert.equal(titles.size, 16);
  assert.equal(descriptions.size, 16);
  assert.deepEqual([studies, support, diagrams], [5, 2, 7]);
  for (const asset of [...assets, "/social.png", "/portrait.png", "/robots.txt"]) await read(asset);
  await read("/digital-resume", 308);
  for (const missing of [
    "/unknown-page",
    "/work/unknown",
    "/portfolio_audit/00-executive-summary.md",
    "/.private/terms.txt",
  ])
    await read(missing, 404);
  assert.ok(readFileSync(".next/BUILD_ID", "utf8").trim());
});
