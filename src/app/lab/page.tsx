import Link from "next/link";
import { labs } from "@/content/lab";
import { Related } from "@/components/lab/layout";
import { Stack } from "@/components/shared";
import { meta } from "@/lib/seo";
export const metadata = meta({
  title: "Engineering Lab",
  path: "/lab",
  description:
    "Try a relational product catalog, a composable CMS editor and an explainable part-number search built with React and TypeScript.",
});
export default function Lab() {
  return (
    <section className="block">
      <p className="label">Interactive projects</p>
      <h1>Engineering Lab</h1>
      <p className="lead">
        Explore the engineering behind my professional work. Each example runs locally with independently
        written code and fictional data.
      </p>
      {labs.map((l, i) => (
        <article key={l.slug} className="labRow">
          <div>
            <p className="label">
              0{i + 1} / {["Product data", "Content architecture", "Search"][i]}
            </p>
            <h2>
              <Link href={`/lab/${l.slug}`}>{l.title}</Link>
            </h2>
            <p>{l.goal}</p>
            <Stack items={l.stack} />
          </div>
          <div>
            <Link href={`/lab/${l.slug}`} className="button">
              Launch {["catalog", "builder", "lookup"][i]} →
            </Link>
            <p>Related case study</p>
            <Related slug={l.slug} />
          </div>
        </article>
      ))}
    </section>
  );
}
