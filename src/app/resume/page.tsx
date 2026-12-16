import Link from "next/link";
import { Print } from "@/components/controls";
import { Contacts, Skills, Timeline } from "@/components/shared";
import { contact, education, headline, summary } from "@/content/profile";
import { flagship } from "@/content/projects";
import { base, meta } from "@/lib/seo";
export const metadata = meta({
  path: "/resume",
  title: "Technical resume",
  description:
    "Khalid Hosein’s professional experience, technical skills, education and selected work in full-stack development and content architecture.",
});
export default function Resume() {
  return (
    <article className="resume block">
      <Print />
      <h1>{contact.name}</h1>
      <p className="lead">{headline}</p>
      <Contacts />
      <a className="paper" href={base}>
        {new URL(base).hostname}
      </a>
      <h2>Professional summary</h2>
      <p>{summary}</p>
      <h2>Technical skills</h2>
      <Skills full />
      <h2>Professional experience</h2>
      <Timeline full />
      <div className="digital">
        <h2>Selected project experience</h2>
        {flagship.map((p) => (
          <section key={p.slug}>
            <h3>
              <Link href={`/work/${p.slug}`}>{p.title}</Link>
            </h3>
            <p>{p.role}</p>
          </section>
        ))}
      </div>
      <h2>Education</h2>
      <p>
        {education.school} · {education.program} · {education.completed}
      </p>
    </article>
  );
}
