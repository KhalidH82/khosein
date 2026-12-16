import Link from "next/link";
import { Assembly } from "@/components/plates";
import { Invitation, Portrait, Projects, Skills, Timeline } from "@/components/shared";
import { Showcase } from "@/components/showcase";
import { headline } from "@/content/profile";
import { flagship, type Metric, supporting } from "@/content/projects";
import { meta } from "@/lib/seo";
export const metadata = meta({
  path: "/",
  title: headline,
  description:
    "Explore Khalid Hosein’s full-stack work in headless CMS architecture, industrial product information management, search and commerce.",
});
const highlights: Metric[] = [
  { value: "8", label: "Headless CMS implementations designed from scratch with Directus" },
  { value: "4", label: "of those 8 were product information management (PIM) systems" },
  ...(flagship[0].metric ? [flagship[0].metric] : []),
  { value: "40+", label: "Multi-locale websites supported" },
  { value: "2,000+", label: "Blog posts checked during WordPress-to-Contentful migration" },
];
export default function Home() {
  return (
    <>
      <section className="mast">
        <div>
          <p className="label">Khalid Hosein &nbsp; / &nbsp; 6+ years in development</p>
          <h1>
            Full Stack Developer{" "}
            <span>
              &amp; Headless CMS <br />
              Architect
            </span>
          </h1>
          <p className="lead">
            I architect and build scalable digital platforms that connect structured content, complex
            product data and integrated services. I specialize in headless CMS architecture, product
            information management and full-stack development with modern JavaScript frameworks.
          </p>
          <div className="actions">
            <Link className="button" href="/work">
              Explore My Work <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button secondary" href="/resume">
              View Resume
            </Link>
            <Link href="/lab">Engineering Lab →</Link>
          </div>
        </div>
        <Assembly />
      </section>
      <dl className="numbers">
        {highlights.map((m) => (
          <div key={m.label}>
            <dt>{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
      <section className="block">
        <p className="label">Selected work</p>
        <h2>Engineering case studies</h2>
        <Projects />
        <Projects items={supporting} />
        <Link href="/work">All seven projects →</Link>
      </section>
      <section className="block">
        <p className="label">Practice</p>
        <h2>Engineering Specializations</h2>
        <Skills />
      </section>
      <section className="block labBand">
        <p className="label">Independent demonstrations / Fictional data</p>
        <h2>
          <Link href="/lab">Engineering Lab ↗</Link>
        </h2>
        <Showcase home />
      </section>
      <section className="block">
        <h2>Professional experience</h2>
        <Timeline />
        <Link href="/resume">Full resume →</Link>
      </section>
      <section className="block personal">
        <Portrait />
        <div>
          <h2>About me</h2>
          <p className="lead">
            I like tracing a problem from the fields an editor fills in to the interface a customer sees.
            Outside work, I spend time traveling, at the gym and outdoors.
          </p>
          <Link href="/about">How I work →</Link>
        </div>
      </section>
      <Invitation />
    </>
  );
}
