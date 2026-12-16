import Link from "next/link";
export const metadata = { title: "Page not found | Khalid Hosein", robots: { index: false } };
export default function Missing() {
  return (
    <div className="block missing">
      <p className="label">404</p>
      <h1>Page not found</h1>
      <p>That address doesn’t match a page in this portfolio.</p>
      <Link href="/work">Browse the projects →</Link>
    </div>
  );
}
