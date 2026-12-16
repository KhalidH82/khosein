import Link from "next/link";
import { Contacts, Skills, Timeline } from "@/components/shared";
import { Print } from "@/components/controls";
import { headline, contact } from "@/content/profile";
import { flagship } from "@/content/projects";
import { meta } from "@/lib/seo";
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
      <h2>Professional summary</h2>
      <p>
        Full-stack developer with 6+ years of experience building content platforms for manufacturers and
        consumer brands. I design relational CMS models, build product information management systems and
        connect search, commerce and identity services to Vue and React applications.
      </p>
      <h2>Professional experience</h2>
      <Timeline full />
      <h2 className="newpage">Technical skills</h2>
      <Skills full />
      <h2>Selected project experience</h2>
      {flagship.map((p) => (
        <section key={p.slug}>
          <h3>
            <Link href={`/work/${p.slug}`}>{p.title}</Link>
          </h3>
          <p>{p.role}</p>
        </section>
      ))}
      <h2>Education</h2>
      <p>
        Certificate in Full Stack Web Development
        <br />
        General Assembly, New York, NY · January 2018 – April 2018
      </p>
    </article>
  );
}
