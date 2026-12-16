import { base } from "@/lib/seo";
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${base}/sitemap.xml` };
}
