import Image from "next/image";
import Link from "next/link";
import { contact, experience, skills } from "@/content/profile";
import { flagship, type Project, projectBySlug } from "@/content/projects";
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
          <article key={p.slug} className={feature ? "feature" : p === flagship[1] ? "integration" : ""}>
            <div>
              <p className="label">
                {p.discipline} · {p.industry}
              </p>
              <h3>
                <Link href={`/work/${p.slug}`}>
                  {p.title} <span aria-hidden="true">↗</span>
                </Link>
              </h3>
              <p>{p.summary}</p>
              <p>{p.role}</p>
              <Stack items={p.stack} />
              <Link className="caseLink" href={`/work/${p.slug}`}>
                {p.category === "flagship" ? "Read case study" : "Explore project"} →
              </Link>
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
      {experience.slice(0, full ? experience.length : 3).map((job, index) => (
        <article className={full && index === 1 ? "job newpage" : "job"} key={job.dates}>
          <div>
            <p className="date">{job.dates}</p>
            <h3>
              {job.company}
              {full && job.location && <span> · {job.location}</span>}
            </h3>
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
const pillars = [
  [
    "Content & Data Architecture",
    "I model shared product attributes, localized fields and editorial relationships so one record can serve multiple channels.",
    "multilingual-product-information-platform",
  ],
  [
    "Full-Stack Application Development",
    "I connect Vue and React interfaces to typed APIs and serverless functions so editors can assemble pages with predictable layouts.",
    "composable-content-platform",
  ],
  [
    "Search & Service Integration",
    "I separate indexing, authentication and access decisions so people can find technical resources and download the ones they’re entitled to.",
    "search-and-identity-platform",
  ],
  [
    "Composable Commerce & Digital Platforms",
    "I connect SKU and variant selection with server-side checks so checkout receives the product the customer selected.",
    "industrial-product-commerce-platform",
  ],
  [
    "Content Migration & Data Transformation",
    "I extract legacy content and assets, map fields to new CMS collections and use AI-assisted Python workflows to clean data before importing structured CSV files.",
    "product-data-selection-platform",
  ],
  [
    "Technical Leadership & Client Consulting",
    "I gather requirements, estimate work and recommend integrations to clients. I also onboard developers, contribute to coding standards and train editors.",
    "",
  ],
];
export function Skills({ full = false }: { full?: boolean }) {
  return (
    <dl className="skills">
      {full
        ? skills.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.tools}</dd>
            </div>
          ))
        : pillars.map(([name, focus, slug]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <p>{focus}</p>
                {slug ? (
                  <Link href={`/work/${slug}`}>{projectBySlug(slug).title} →</Link>
                ) : (
                  <Link href="/about">How I work with teams →</Link>
                )}
              </dd>
            </div>
          ))}
    </dl>
  );
}
