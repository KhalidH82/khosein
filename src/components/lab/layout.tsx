import Link from "next/link";
import { Architecture } from "@/components/diagram";
import { Stack } from "@/components/shared";
import { labs } from "@/content/lab";
import { flagship } from "@/content/projects";
import { meta, base, Schema } from "@/lib/seo";
export function labMeta(index: number) {
  const l = labs[index];
  return meta({ title: l.title, description: l.goal, path: `/lab/${l.slug}` });
}
export function Related({ slug }: { slug: string }) {
  const p = flagship.find((item) => item.demo === slug);
  return p ? <Link href={`/work/${p.slug}`}>{p.title} →</Link> : null;
}
export function Demo({ index, children }: { index: number; children: React.ReactNode }) {
  const lab = labs[index];
  return (
    <article className="lab">
      <Schema
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            ["Home", ""],
            ["Engineering Lab", "/lab"],
            [lab.title, `/lab/${lab.slug}`],
          ].map(([name, path], i) => ({
            "@type": "ListItem",
            name,
            item: base + path,
            position: i + 1,
          })),
        }}
      />
      <Link href="/lab">← Engineering Lab</Link>
      <h1>{lab.title}</h1>
      <p>{lab.goal}</p>
      <p className="note">Independent technical demonstration using fictional data.</p>
      {children}
      <div className="explain">
        <section>
          <h2>How it works</h2>
          <p>{lab.explanation}</p>
          <Stack items={lab.stack} />
          <h3>Related case study</h3>
          <Related slug={lab.slug} />
        </section>
        <Architecture diagram={lab.diagram} />
      </div>
    </article>
  );
}
