import { useId } from "react";

// A square in plan projects onto two axes with equal foreshortening.
function Slab({
  x = 0,
  y = 0,
  z = 0,
  w = 100,
  d = 100,
  h = 10,
  tone = "var(--porcelain)",
  hatch = false,
}: {
  x?: number;
  y?: number;
  z?: number;
  w?: number;
  d?: number;
  h?: number;
  tone?: string;
  hatch?: boolean;
}) {
  const a = w * 0.5,
    b = d * 0.5;
  return (
    <g
      transform={`translate(${x - y} ${(x + y) / 2 - z})`}
      stroke="var(--edge)"
      strokeWidth=".95"
      strokeLinejoin="round"
    >
      <path d={`M0 0l${w} ${a} -${d} ${b} -${w} -${a}Z`} fill={tone} />
      <path d={`M${-d} ${b}l${w} ${a}v${h}l-${w} -${a}Z`} fill={tone} />
      <path d={`M${w - d} ${a + b}l${d} -${b}v${h}l-${d} ${b}Z`} fill={tone} />
      <path d={`M${w - d} ${a + b}l${d} -${b}v${h}l-${d} ${b}Z`} fill="#062c24" opacity=".32" />
      {hatch && (
        <path
          d={Array.from({ length: Math.floor(w / 4) }, (_, i) => `M${4 * i - d} ${b + 2 * i}v${h}`).join(
            "",
          )}
          strokeWidth=".65"
        />
      )}
    </g>
  );
}
const pine = "var(--pine)",
  ice = "var(--ice)",
  sheet = "var(--porcelain)";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export function Assembly() {
  const id = useId();
  return (
    <svg className="assembly" viewBox="0 0 600 610" aria-hidden="true">
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".9" fill="var(--stroke)" />
        </pattern>
      </defs>
      <path fill={`url(#${id})`} opacity=".56" d="M22 18H581V585H22Z" />
      <g stroke="currentColor" fill="none" strokeWidth=".65">
        <path
          opacity=".45"
          d="M20 245L490 10M110 10L580 245M20 362L491 598M110 598L580 362M300 5V600M26 506L560 239M40 239L574 506"
        />
        <path strokeDasharray="4 5" d="M104 137V449M496 137V449M300 235V545M156 111V426M444 111V426" />
        <path d="M20 25h14m-7 -7v14M566 25h14m-7 -7v14M20 575h14m-7 -7v14M566 575h14m-7 -7v14" />
      </g>
      <g transform="translate(300 329)">
        <Slab w={196} d={196} h={17} hatch />
        {range(4).map((i) => (
          <Slab key={i} x={10} y={9 + i * 46} z={16} w={176} d={39} h={16} tone={i === 3 ? pine : ice} />
        ))}
        <g transform="matrix(1 .5 -1 .5 0 -17)" fill="var(--edge)">
          {range(12).map((i) => (
            <path
              key={i}
              d={`M${24 + (i % 3) * 53} ${20 + 46 * Math.floor(i / 3)}h35v3h-35Zm0 7h19v2h-19Z`}
            />
          ))}
        </g>
        <Slab z={130} w={196} d={196} h={9} tone={ice} />
        <g transform="matrix(1 .5 -1 .5 0 -131)" stroke="var(--edge)" fill="none" strokeWidth="1.3">
          <path d="M16 25H102V80H173M25 142H95V116H170M95 116V80M102 25H170V48M95 116V171H154" />
          {[
            [16, 25],
            [173, 80],
            [25, 142],
            [170, 116],
            [170, 48],
            [154, 171],
          ].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r="5" fill={sheet} />
          ))}
        </g>
        {[
          [44, 18],
          [123, 22],
          [32, 91],
          [104, 119],
          [159, 149],
        ].map(([x, y], i) => (
          <Slab
            key={x}
            x={x}
            y={y}
            w={i === 4 ? 24 : 42}
            d={32}
            z={157}
            h={27}
            tone={i % 2 ? sheet : pine}
            hatch
          />
        ))}
        <Slab z={266} w={196} d={196} h={10} hatch />
        <Slab x={10} y={10} w={176} d={22} z={274} h={8} tone={ice} />
        <Slab x={10} y={40} w={53} d={146} z={282} h={16} tone={pine} />
        <Slab x={71} y={40} w={115} d={81} z={278} h={12} tone={ice} />
        {range(3).map((i) => (
          <Slab key={i} x={71 + i * 40} y={130} w={35} d={56} z={276} h={10} />
        ))}
        <g transform="matrix(1 .5 -1 .5 0 -283)" stroke={sheet} strokeWidth="2">
          {range(7).map((i) => (
            <path key={i} d={`M19 ${55 + i * 14}h${i % 3 === 0 ? 22 : 32}`} />
          ))}
        </g>
        <g transform="matrix(1 .5 -1 .5 0 -279)" stroke="var(--edge)" fill="none">
          <path d="M82 51H175V110H82ZM82 51L175 110M175 51L82 110" />
          {range(3).map((i) => (
            <circle key={i} cx={20 + i * 9} cy="26" r="2" fill={pine} />
          ))}
        </g>
      </g>
      {[
        [405, 122, 510, 82, "01 / UI"],
        [184, 288, 102, 252, "02 / API"],
        [423, 448, 505, 483, "03 / DATA"],
      ].map(([x, y, a, b, t]) => (
        <g key={t} fill="currentColor">
          <path
            d={`M${x} ${y}L${a} ${b}h${Number(a) > 300 ? 78 : -90}`}
            stroke="currentColor"
            fill="none"
          />
          <circle cx={x} cy={y} r="4" fill="var(--signal)" />
          <text x={Number(a) > 300 ? 512 : 12} y={Number(b) - 9} fontSize="14" fontFamily="monospace">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}
const names = [
  "Product families / SKUs / Search / Checkout",
  "Search / Identity / Access",
  "Content blocks / Page preview",
  "Canonical record / Localization",
  "Variants / Documents / Orders",
  "Content / Applications",
  "Migration / Discovery",
];
export function Plate({ index: i }: { index: number }) {
  const id = useId();
  return (
    <div className={`plate plate${i}`}>
      <svg viewBox="0 0 600 390" role="img" aria-label={`Concept illustration — ${names[i]}`}>
        <defs>
          <pattern id={id} width="64" height="32" patternUnits="userSpaceOnUse">
            <path d="M0 0L64 32M64 0L0 32" stroke="currentColor" opacity=".16" strokeWidth=".75" />
          </pattern>
        </defs>
        <path d="M0 0H600V390H0Z" fill={`url(#${id})`} />
        <g transform="translate(300 116)">
          {i === 0 ? (
            <>
              <path
                d="M-170 93L0 8L170 93M-170 93L0 178L170 93"
                stroke="currentColor"
                fill="none"
                strokeDasharray="5 4"
              />
              {[-182, 182].map((x) => (
                <g key={x} transform={`translate(${x} 40)`}>
                  <Slab w={82} d={82} h={24} hatch />
                  <Slab x={10} y={10} w={62} d={62} z={18} h={18} tone={ice} />
                </g>
              ))}
              {range(3).map((j) => (
                <Slab
                  key={j}
                  z={j * 44 - 22}
                  w={125}
                  d={125}
                  h={24}
                  tone={j === 1 ? pine : sheet}
                  hatch
                />
              ))}
              {range(9).map((j) => (
                <Slab
                  key={j}
                  x={9 + (j % 3) * 37}
                  y={9 + Math.floor(j / 3) * 37}
                  w={32}
                  d={32}
                  h={15}
                  z={81}
                  tone={j === 4 ? pine : ice}
                />
              ))}
              <g fill="currentColor" textAnchor="middle" fontSize="15" fontFamily="monospace">
                <text x="-186" y="177">
                  ALGOLIA
                </text>
                <text x="186" y="177">
                  SNIPCART
                </text>
                <text y="223">DIRECTUS PIM</text>
              </g>
            </>
          ) : i === 1 ? (
            <>
              <g transform="translate(-84 2)">
                {range(6).map((j) => (
                  <Slab key={j} z={j * 26 - 40} w={145} d={109} tone={j === 3 ? pine : sheet} h={12} />
                ))}
              </g>
              <path d="M-50 104H116V58" fill="none" stroke="currentColor" strokeDasharray="5 4" />
              <g transform="translate(100 58)" stroke="var(--edge)" strokeWidth="5">
                <path fill="none" d="M-32 0V-30a32 32 0 0 1 64 0V0" />
                <rect x="-55" width="110" height="82" fill={ice} />
                <path d="M0 29v28" />
                <circle cy="30" r="6" />
              </g>
            </>
          ) : i === 2 || i === 5 ? (
            <>
              {[0, 1, 2].map((j) => (
                <g key={j} transform={`translate(-169 ${j * 73 - 57})`}>
                  <Slab w={102} d={58} h={22} hatch tone={[pine, sheet, ice][j]} />
                </g>
              ))}
              <g
                transform="translate(40 -34) skewY(-14)"
                stroke="var(--edge)"
                strokeWidth="2"
                fill={sheet}
              >
                <rect width="182" height="262" />
                <path d="M14 17h154v17H14Z" fill={ice} />
                <path d="M14 46h154v92H14Z" fill={pine} />
                <path d="M14 150H168M14 162H99M14 180h70v64H14ZM96 180h72v64H96Z" />
              </g>
            </>
          ) : (
            <>
              {range(3).map((j) => (
                <g key={j} transform={`translate(${(j - 1) * 165} 148)`}>
                  <path
                    d={`M0 10V-15L${(1 - j) * 165} -95`}
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                  <Slab w={66} d={66} h={17} tone={j === 1 ? pine : ice} hatch />
                  {i === 3 ? (
                    <text
                      y="42"
                      textAnchor="middle"
                      fill={j === 1 ? sheet : "var(--edge)"}
                      fontSize="24"
                    >
                      A{j + 1}
                    </text>
                  ) : (
                    <Slab w={36} d={36} x={15} y={15} z={18 + j * 12} h={18 + j * 12} />
                  )}
                </g>
              ))}
              <g transform="translate(0 -68)">
                <Slab w={118} d={118} h={22} tone={pine} hatch />
                {i === 3 ? (
                  <g stroke={sheet} fill="none" strokeWidth="2">
                    <circle cy="58" r="39" />
                    <ellipse cy="58" rx="17" ry="39" />
                    <path d="M-39 58H39M-33 38H33M-33 78H33" />
                  </g>
                ) : (
                  range(4).map((j) => (
                    <Slab
                      key={j}
                      x={12 + (j % 2) * 50}
                      y={12 + Math.floor(j / 2) * 50}
                      w={44}
                      d={44}
                      h={22}
                      z={22}
                      tone={j === 1 ? ice : sheet}
                    />
                  ))
                )}
              </g>
            </>
          )}
        </g>
      </svg>
      <span>
        FIG. 0{i + 1} &nbsp; / &nbsp; {names[i]}
      </span>
    </div>
  );
}
