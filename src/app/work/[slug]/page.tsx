import Link from "next/link";
import { notFound } from "next/navigation";
import { Architecture } from "@/components/diagram";
import { Overview, TechnicalDecision } from "@/components/evidence";
import { Plate } from "@/components/plates";
import { Stack } from "@/components/shared";
import { diagrams } from "@/content/diagrams";
import { labs } from "@/content/lab";
import { projectBySlug, projects } from "@/content/projects";
import { base, meta, person, Schema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function read({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await read(props);
  return meta({ title: p.title, path: `/work/${p.slug}`, description: p.summary });
}
export default async function Study(props: Props) {
  const p = await read(props);
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const url = `${base}/work/${p.slug}`;
  return (
    <article className="study block">
      <Schema
        data={{
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary,
          url,
          author: { "@id": person["@id"] },
        }}
      />
      <Schema
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            ["Home", base],
            ["Work", `${base}/work`],
            [p.title, url],
          ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
        }}
      />
      <div className="opening">
        <div>
          <Link href="/work">← All work</Link>
          <p className="label">
            0{index + 1} &nbsp; / &nbsp; {p.industry} /{" "}
            {p.category === "flagship" ? "Case study" : "Supporting project"}
          </p>
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
        </div>
        <Plate index={index} />
      </div>
      {p.category === "flagship" && <Overview p={p} />}
      <Stack items={p.stack} />
      <div className="reading">
        {p.category === "flagship" && (
          <nav aria-label="On this page">
            <strong>In this study</strong>
            <a href="#role">My Contribution</a>
            <a href="#architecture">Architecture</a>
            <a href="#decisions">Decisions</a>
            <a href="#results">Outcome</a>
          </nav>
        )}
        <div>
          <h2 id="role">My Contribution</h2>
          <p>{p.role}</p>
          <h2>The challenge</h2>
          <p>{p.challenge}</p>
          <h2 id="architecture">System architecture</h2>
          <h3>{p.model.heading}</h3>
          <p>{p.model.body}</p>
          {p.figures.map((key) => (
            <Architecture key={key} diagram={diagrams[key]} />
          ))}
          {p.decisions.length > 0 && (
            <>
              <h2 id="decisions">Engineering decisions</h2>
              {p.decisions.map((d) => (
                <TechnicalDecision key={d.title} decision={d} />
              ))}
            </>
          )}
          {p.implementation.length > 0 && (
            <>
              <h2>Implementation highlights</h2>
              <ul>
                {p.implementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          )}
          <h2 id="results">What the platform enables</h2>
          <p>{p.outcome}</p>
          {p.demo && (
            <aside className="try">
              <Link href={`/lab/${p.demo}`}>Try {labs.find((l) => l.slug === p.demo)?.action} →</Link>
              <p>Independent technical demonstration using fictional data.</p>
            </aside>
          )}
          <h2>Related work</h2>
          {p.related.map(projectBySlug).map((r) => (
            <p key={r.slug}>
              <Link href={`/work/${r.slug}`}>{r.title} →</Link>
            </p>
          ))}
          <div className="actions">
            <Link href="/contact" className="button">
              Get in touch
            </Link>
            <Link href="/resume">View resume →</Link>
          </div>
        </div>
      </div>
      <Link className="nextStudy" href={`/work/${next.slug}`}>
        <span className="label">Next project</span>
        {next.title} ↗
      </Link>
    </article>
  );
}
