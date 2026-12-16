import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { Invitation, Portrait } from "@/components/shared";
import { base, meta, person, Schema } from "@/lib/seo";
export const metadata = meta({
  path: "/about",
  title: "About",
  description:
    "How Khalid Hosein approaches product modeling, collaboration with editors and the boundaries between digital services.",
});
export default function About() {
  const sections = readFileSync(join(process.cwd(), "src/content/about.md"), "utf8")
    .trim()
    .split(/^## /m)
    .filter(Boolean);
  return (
    <>
      <Schema data={{ "@type": "ProfilePage", url: `${base}/about`, mainEntity: person }} />
      <section className="hero">
        <div>
          <p className="label">About me</p>
          <h1>I’m Khalid Hosein.</h1>
          <p className="lead">
            I’m a full-stack developer specializing in headless CMS architecture. I work across the
            product model, the APIs and the interface so that each layer makes sense to the people using
            it.
          </p>
        </div>
        <Portrait />
      </section>
      <article className="prose">
        {sections.map((section) => {
          const [heading, ...paragraphs] = section.trim().split(/\n\n/);
          return (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          );
        })}
      </article>
      <div className="actions">
        <Link href="/work">Explore my work ↗</Link>
        <Link href="/resume">Professional experience ↗</Link>
      </div>
      <Invitation />
    </>
  );
}
