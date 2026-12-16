import { type Block, validURL } from "@/lib/lab/blocks";
function lines(text: string) {
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}
function Render({ b }: { b: Block }) {
  const fields = b.fields;
  if (Object.values(fields).some((v) => !v.trim()))
    return <p>Complete the required fields to preview this block.</p>;
  switch (b.type) {
    case "Hero":
      return (
        <>
          <h3 className="display">{b.fields.title}</h3>
          <p>{b.fields.intro}</p>
        </>
      );
    case "Rich text":
      return (
        <>
          <h3>{b.fields.heading}</h3>
          {b.fields.body.split(/\n\n+/).map((text, i) => (
            <p key={text + i}>{text}</p>
          ))}
        </>
      );
    case "Cards":
      return (
        <>
          <h3>{b.fields.heading}</h3>
          <ul className="tiles">
            {lines(b.fields.items).map((text, i) => (
              <li key={text + i}>{text}</li>
            ))}
          </ul>
        </>
      );
    case "Feature list":
      return (
        <>
          <h3>{b.fields.heading}</h3>
          <ul>
            {lines(b.fields.items).map((text, i) => (
              <li key={text + i}>{text}</li>
            ))}
          </ul>
        </>
      );
    case "Accordion":
      return (
        <details>
          <summary>{b.fields.question}</summary>
          <p>{b.fields.answer}</p>
        </details>
      );
    case "Call to action":
      return (
        <>
          <h3>{b.fields.title}</h3>
          {validURL(b.fields.url) ? (
            <a className="button" target="_blank" rel="noopener noreferrer nofollow" href={b.fields.url}>
              {b.fields.label} ↗
            </a>
          ) : (
            <p>Use a full HTTPS address.</p>
          )}
        </>
      );
    case "Media":
      return (
        <figure>
          <svg role="img" aria-label={b.fields.alt} viewBox="0 0 360 140">
            <title>{b.fields.alt}</title>
            <circle cx="180" cy="70" r="65" fill="#d6efd9" />
            <path
              fill="#277259"
              d="M182 111Q120 108 119 49Q182 48 182 111M181 83Q182 26 238 25Q238 84 181 83"
            />
            <path stroke="#143e31" strokeWidth="3" fill="none" d="M182 134V82L220 42M182 110L139 69" />
          </svg>
          <figcaption>{b.fields.caption}</figcaption>
        </figure>
      );
  }
}
export function Preview({ blocks, small }: { blocks: Block[]; small: boolean }) {
  return (
    <div className={small ? "preview small" : "preview"}>
      {!blocks.length && <p>Add a block to start your page.</p>}
      {blocks.map((b) => (
        <section key={b.id} data-tone={b.tone}>
          <Render b={b} />
        </section>
      ))}
    </div>
  );
}
