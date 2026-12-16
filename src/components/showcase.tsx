import Image from "next/image";
import Link from "next/link";
import { labs } from "@/content/lab";
import { Related } from "./lab/layout";
import { Stack } from "./shared";
export function Showcase({ home = false }: { home?: boolean }) {
  return (
    <div className="showcase">
      {labs.map((l, i) => {
        const name = ["catalog", "builder", "lookup"][i];
        return (
          <article key={l.slug}>
            <Link tabIndex={-1} aria-label={l.title} href={`/lab/${l.slug}`} className="screen">
              <Image
                src={`/lab-${name}.jpg`}
                alt={`${l.title} interface with fictional data`}
                width={1080}
                height={600}
                sizes="(max-width: 760px) 90vw, 48vw"
              />
            </Link>
            <div>
              <p className="label">
                0{i + 1} / {["Product data", "Content architecture", "Search"][i]}
              </p>
              <h2>
                <Link href={`/lab/${l.slug}`}>{l.title}</Link>
              </h2>
              <p>{l.goal}</p>
              {!home && <Stack items={l.stack} />}
              <Link className="button" href={`/lab/${l.slug}`}>
                Launch {name} ↗
              </Link>
              {!home && (
                <p>
                  Related work · <Related slug={l.slug} />
                </p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
