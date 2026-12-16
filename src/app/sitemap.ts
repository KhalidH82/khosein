import { projects } from "@/content/projects";
import { base } from "@/lib/seo";
export default function sitemap() {
  return ["", "/about", "/contact", "/resume", "/work", ...projects.map((p) => `/work/${p.slug}`)].map(
    (path) => ({ url: base + path }),
  );
}
