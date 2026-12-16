import { Contacts } from "@/components/shared";
import { meta } from "@/lib/seo";
export const metadata = meta({
  path: "/contact",
  title: "Contact",
  description:
    "Contact Khalid Hosein about full-stack engineering, web platform and headless CMS architecture opportunities.",
});
export default function Contact() {
  return (
    <section className="block contact">
      <p className="label">Contact</p>
      <h1>Let’s talk.</h1>
      <p className="lead">
        Hiring for a full-stack engineering or content platform role? I’d love to hear what your team is
        building, which systems need to work together and where you could use help.
      </p>
      <Contacts />
    </section>
  );
}
