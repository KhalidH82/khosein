import localFont from "next/font/local";
const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--inter",
  weight: "100 900",
});
const outfit = localFont({
  src: "../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  variable: "--outfit",
  weight: "100 900",
});
import "./globals.css";
import Link from "next/link";
import { Header } from "@/components/controls";
import { indexable, base, person, Schema } from "@/lib/seo";
import { contact } from "@/content/profile";
export const metadata = { metadataBase: new URL(base), robots: { index: indexable, follow: indexable } };
const init =
  "try{const t=localStorage.getItem('theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{init}</script>
        <noscript>
          <style>
            {
              ".menu,.theme,.print{display:none!important}#nav{display:flex;position:static;flex-wrap:wrap;width:100%}.bar{flex-wrap:wrap}"
            }
          </style>
        </noscript>
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="wrap">
          {children}
        </main>
        <footer>
          <div className="wrap">
            <strong>
              © {new Date().getFullYear()} {contact.name}
            </strong>
            <Link href="/work">Work</Link>
            <Link href="/resume">Resume</Link>
            <Link href="/contact">Contact ↗</Link>
          </div>
        </footer>
        <Schema
          data={{
            "@graph": [
              person,
              { "@type": "WebSite", name: contact.name, url: base, author: { "@id": person["@id"] } },
            ],
          }}
        />
      </body>
    </html>
  );
}
