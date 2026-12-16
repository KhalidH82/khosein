import Link from "next/link";
import { type Decision, flagship, type Project } from "@/content/projects";
export function Overview({ p }: { p: Project }) {
  const facts = [
    ["Industry", p.industry],
    ["Discipline", p.discipline],
    ["Architecture", p.approach],
    ["My responsibilities", p.scope],
  ];
  if (p.metric) facts.push(["Scale", `${p.metric.value} ${p.metric.label}`]);
  return (
    <dl className="facts">
      {facts.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
export function TechnicalDecision({ decision: d }: { decision: Decision }) {
  return (
    <section className="decision">
      <h3>{d.title}</h3>
      <p>
        <strong>Challenge</strong> · {d.problem}
      </p>
      <p>
        <strong>Decision</strong> · {d.detail}
      </p>
      <p>
        <strong>Result</strong> · {d.benefit}
      </p>
    </section>
  );
}
export function SelectedDecisions() {
  const selected = flagship.flatMap((p) =>
    p.decisions
      .filter((d) =>
        [
          "Relational modeling",
          "Search correctness",
          "Composable commerce",
          "Typed rendering",
          "Authorization",
          "Localization",
        ].includes(d.discipline),
      )
      .map((d) => ({ d, p })),
  );
  return (
    <section className="block">
      <h2>Selected Engineering Decisions</h2>
      <div className="projects">
        {selected.map(({ d, p }) => (
          <article key={d.title}>
            <p className="label">{d.discipline}</p>
            <h3>{d.title}</h3>
            <p>{d.benefit}</p>
            <Link href={`/work/${p.slug}#decisions`}>{p.title} →</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
