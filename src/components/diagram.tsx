import { useId } from "react";
import type { Diagram } from "@/content/diagrams";

function Flow({ diagram, compact }: { diagram: Diagram; compact: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pitch = compact ? 86 : 67;
  const width = compact ? 326 : 640;
  const nodeWidth = compact ? 149 : 194;
  const last = width - nodeWidth - 1;
  const center = compact ? 60 : 33;
  const edges = diagram.edges;
  // On wide screens, a single source branches to all its adjacent destinations.
  const nodes = edges.flatMap(([from, , to], i) => {
    const y = i * pitch + center;
    const target = { label: to, x: last, y };
    if (!compact && edges[i - 1]?.[0] === from) return [target];
    let end = i;
    while (!compact && edges[end + 1]?.[0] === from) end++;
    return [{ label: from, x: 1, y: y + ((end - i) * pitch) / 2 }, target];
  });
  return (
    <svg
      className={compact ? "compact" : "wide"}
      role="img"
      aria-labelledby={`${id}title`}
      aria-describedby={`${id}desc`}
      viewBox={`0 0 ${width} ${edges.length * pitch}`}
    >
      <title id={`${id}title`}>{diagram.title}</title>
      <desc id={`${id}desc`}>{edges.map(([a, b, c]) => [a, b, c].join(" ")).join(". ")}</desc>
      <defs>
        <marker id={id} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0L7 3.5L0 7Z" fill="var(--connector)" />
        </marker>
      </defs>
      {edges.map(([from, relation, to, inferred], i) => {
        const y = i * pitch + center;
        const start = compact ? y : (nodes.find((n) => n.x === 1 && n.label === from)?.y ?? y);
        return (
          <g key={from + relation + to}>
            <path
              d={`M${nodeWidth + 1} ${start}H${nodeWidth + 27 * (compact ? 0 : 1) + 1}V${y}H${last - 4}`}
              stroke="var(--connector)"
              fill="none"
              strokeWidth="1.8"
              strokeDasharray={inferred ? "5 4" : undefined}
              markerEnd={`url(#${id})`}
            />
            <text
              textAnchor="middle"
              x={compact ? width / 2 : width / 2 + 13}
              y={y - (compact ? 38 : 9)}
              fill="var(--ink2)"
              fontSize={14}
            >
              {relation}
            </text>
          </g>
        );
      })}
      {nodes.map(({ x, y, label }) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y - 21})`}>
          <rect
            width={nodeWidth}
            height="42"
            rx="2"
            stroke="var(--stroke)"
            fill={x === 1 ? "var(--raised)" : "var(--node)"}
          />
          <text
            textAnchor="middle"
            x={nodeWidth / 2}
            y={26}
            fontSize={compact ? 14 : 16}
            fontWeight={600}
            fill="var(--ink)"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
export function Architecture({ diagram }: { diagram: Diagram }) {
  return (
    <figure>
      <h3>{diagram.title}</h3>
      <Flow diagram={diagram} compact={false} />
      <Flow diagram={diagram} compact />
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}
