import { labs } from "@/content/lab";
import { projects } from "@/content/projects";
import { base } from "@/lib/seo";
export default function sitemap() {
  return [
    "",
    "/about",
    "/contact",
    "/resume",
    "/work",
    "/lab",
    ...labs.map((l) => `/lab/${l.slug}`),
    ...projects.map((p) => `/work/${p.slug}`),
  ].map((path) => ({ url: base + path }));
}
