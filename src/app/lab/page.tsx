import { Showcase } from "@/components/showcase";
import { meta } from "@/lib/seo";
export const metadata = meta({
  title: "Engineering Lab",
  path: "/lab",
  description:
    "Try a relational product catalog, a composable CMS editor and an explainable part-number search built with React and TypeScript.",
});
export default function Lab() {
  return (
    <section className="block indexPage">
      <p className="label">Interactive projects</p>
      <h1>Engineering Lab</h1>
      <p className="lead">
        Explore the engineering behind my professional work. Each example runs locally with independently
        written code and fictional data.
      </p>
      <Showcase />
    </section>
  );
}
