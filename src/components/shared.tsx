import Image from "next/image";
import Link from "next/link";
import { contact, experience, skills } from "@/content/profile";
import { flagship, type Project } from "@/content/projects";
import { Architecture } from "./diagram";
export function Portrait() {
  return (
    <div className="portrait">
      <Image
        src="/portrait.png"
        alt="Khalid Hosein"
        width={440}
        height={440}
        sizes="(max-width: 700px) 108px, 340px"
        preload
      />
    </div>
  );
}
export function Contacts() {
  return (
    <address>
      <a href={`mailto:${contact.email}`}>{contact.email}</a>
      <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a>
      {Object.entries(contact.profiles).map(([name, url]) => (
        <a key={name} href={url}>
          {name} ↗<span className="paper"> {url}</span>
        </a>
      ))}
    </address>
  );
}
export function Invitation() {
  return (
    <section className="block invite">
      <p className="label">Contact</p>
      <h2>Let’s talk about your platform.</h2>
      <p>
        I’m interested in roles where I can connect content architecture, product data and full-stack
        development.
      </p>
      <Contacts />
    </section>
  );
}
export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
export function Projects({ items = flagship }: { items?: Project[] }) {
  return (
    <div className="projects">
      {items.map((p) => {
        const feature = p === flagship[0];
        return (
          <article key={p.slug} className={feature ? "feature" : ""}>
            <div>
              <p className="label">{p.industry}</p>
              <h3>
                <Link href={`/work/${p.slug}`}>
                  {p.title} <span aria-hidden="true">↗</span>
                </Link>
              </h3>
              <p>{p.summary}</p>
              <p>{p.role}</p>
              <Stack items={p.stack} />
            </div>
            {feature && (
              <Architecture
                diagram={{
                  title: "Product discovery",
                  caption: "Nuxt connects product records, filters and checkout.",
                  edges: [
                    ["Nuxt 3", "reads", "Directus PIM"],
                    ["Nuxt 3", "filters via", "Algolia"],
                    ["Nuxt 3", "opens", "Snipcart"],
                  ],
                }}
              />
            )}
          </article>
        );
      })}
    </div>
  );
}
export function Timeline({ full = false }: { full?: boolean }) {
  return (
    <div>
      {experience.slice(0, full ? experience.length : 3).map((job) => (
        <article className="job" key={job.dates}>
          <div>
            <p className="date">{job.dates}</p>
            <h3>{job.company}</h3>
            <strong>{job.title}</strong>
          </div>
          {full ? (
            <ul>
              {job.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          ) : (
            <p>{job.details[0]}</p>
          )}
        </article>
      ))}
    </div>
  );
}
export function Skills({ full = false }: { full?: boolean }) {
  return (
    <dl className="skills">
      {skills.slice(0, full ? skills.length : 7).map((s) => (
        <div key={s.name}>
          <dt>{s.name}</dt>
          <dd>
            {!full && <p>{s.focus}</p>}
            {s.tools}
          </dd>
        </div>
      ))}
    </dl>
  );
}
