import type { Metadata } from "next";
import { contact, headline } from "@/content/profile";
export const indexable =
  process.env.NODE_ENV === "production" &&
  (!process.env.CONTEXT || process.env.CONTEXT === "production") &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  process.env.PREVIEW_SITE !== "true";
export const base = "https://www.khalidhosein.com";
export type SEO = { title: string; description: string; path: string };
export function meta({ title, description, path }: SEO): Metadata {
  const name = `${title} | ${contact.name}`;
  return {
    title: name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: name,
      description,
      url: path,
      siteName: contact.name,
      images: ["/social.png"],
      type: "website",
    },
    twitter: { card: "summary_large_image", title: name, description, images: ["/social.png"] },
  };
}
export function Schema({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json">
      {JSON.stringify({ "@context": "https://schema.org", ...data }).replaceAll("<", "\\u003c")}
    </script>
  );
}
export const person = {
  "@type": "Person",
  "@id": `${base}/#person`,
  name: contact.name,
  url: base,
  image: `${base}/portrait.png`,
  description: headline,
  sameAs: Object.values(contact.profiles),
};
