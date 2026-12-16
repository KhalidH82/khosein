import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const terms = (process.env.PRIVATE_PATTERNS || readFileSync(".private/terms.txt", "utf8"))
  .split(/\r?\n/)
  .map((t) => t.trim())
  .filter(Boolean);
if (!terms.length) throw Error("Private identifiers required");
const forbidden = new RegExp(terms.join("|"), "i");
let count = 0;
function inspect(file) {
  if (forbidden.test(file)) throw Error("Private path detected");
  if (statSync(file).isDirectory()) {
    for (const entry of readdirSync(file)) inspect(join(file, entry));
    return;
  }
  const bytes = readFileSync(file);
  count++;
  if (/\.(woff2|ico|png|jpg|webp|avif)$/.test(file)) return;
  const text = bytes.toString();
  if (forbidden.test(text) || /portfolio_audit\/|\.private\/nuxt|BEGIN (?:RSA )?PRIVATE KEY/.test(text))
    throw Error(`Private material detected in ${file}`);
}
for (const dir of ["src", "public", ".next/static", ".next/server", "README.md", "docs"]) inspect(dir);
for (const name of readdirSync(".next").filter((n) => n.endsWith(".json"))) inspect(join(".next", name));
console.log("Checked", count, "paths. Review binary images visually before release.");
