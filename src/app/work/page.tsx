import { SelectedDecisions } from "@/components/evidence";
import { Invitation, Projects } from "@/components/shared";
import { supporting } from "@/content/projects";
import { meta } from "@/lib/seo";
export const metadata = meta({
  path: "/work",
  title: "Engineering work",
  description:
    "Five technical case studies and two supporting projects covering product catalogs, editorial tools, identity and migrations.",
});
export default function Work() {
  return (
    <>
      <section className="block indexPage">
        <p className="label">Work</p>
        <h1>Engineering projects</h1>
        <p className="lead">
          A closer look at the data models, service boundaries and implementation choices behind my work
          with agency teams.
        </p>
        <h2 className="label">Flagship case studies</h2>
        <Projects />
      </section>
      <section className="block">
        <h2>Supporting projects</h2>
        <Projects items={supporting} />
      </section>
      <SelectedDecisions />
      <Invitation />
    </>
  );
}
