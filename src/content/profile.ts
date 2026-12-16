export type Contact = { name: string; email: string; phone: string; profiles: Record<string, string> };
export const contact: Contact = {
  name: "Khalid Hosein",
  email: "khalid.hosein9@gmail.com",
  phone: "+1 786 838 9311",
  profiles: {
    LinkedIn: "https://www.linkedin.com/in/khalid-hosein/",
    GitHub: "https://github.com/KhalidH82",
  },
};
export const headline = "Full Stack Developer | Headless CMS Architect";
export type Experience = { company: string; title: string; dates: string; details: string[] };
export const experience: Experience[] = [
  {
    company: "T2 Marketing Communications",
    title: "Full Stack Web Developer · Full-time",
    dates: "August 2022 – Present",
    details: [
      "Design relational Directus models for industrial product catalogs and reusable page sections. Build API-driven applications with Vue.js, Nuxt and Next.js.",
      "Contributed to a PIM managing approximately 15,000 SKUs. Selected and implemented Snipcart for headless checkout and worked on server-side validation with Netlify functions.",
      "Implemented Algolia filtering and contributed to Meilisearch synchronization, Clerk identity mapping and gated downloads across separate platforms.",
      "Work with client and marketing teams on CMS migrations, editorial guides, draft previews and automated delivery through Netlify.",
    ],
  },
  {
    company: "Thorium Digital",
    title: "Frontend Developer",
    dates: "January 2022 – July 2023",
    details: [
      "Supported 40+ multi-locale consumer websites. Built and maintained responsive React and Next.js features, integrated REST APIs and improved accessibility.",
      "Worked with design, engineering and QA on regression testing and releases in a Kanban workflow using Jira and Bitbucket.",
    ],
  },
  {
    company: "Exactius",
    title: "Freelance Full Stack Web Developer",
    dates: "November 2020 – December 2021",
    details: [
      "Built React and Node.js applications with Contentful and REST APIs. Collaborated with creative, tracking and QA teams on A/B test pages and marketing integrations.",
      "Worked with Firebase, Amazon Redshift and BigQuery data and used marketing tools including Google Analytics, Tag Manager, Klaviyo and Zapier.",
    ],
  },
  {
    company: "GoodRx",
    title: "Content Migration QA · Contract",
    dates: "August 2021 – October 2021",
    details: [
      "Tested a migration of 2,000+ blog posts from WordPress to Contentful. Checked content integrity and structured fields with editorial and engineering teams.",
    ],
  },
  {
    company: "T2 Marketing Communications",
    title: "Web Developer · Contract",
    dates: "June 2020 – September 2020",
    details: [
      "Built Vue.js and Nuxt interfaces for content-driven websites and integrated WordPress content into page templates.",
    ],
  },
];
export type SkillGroup = { name: string; focus: string; tools: string };
export const skills: SkillGroup[] = [
  {
    name: "Headless CMS architecture",
    focus: "Give editors reusable sections with predictable layouts and a way to preview changes.",
    tools: "Directus, Contentful, WordPress, relational modeling, CMS migration",
  },
  {
    name: "Product information management",
    focus: "Separate family data from SKU specifications, variants, localized fields and documents.",
    tools: "PIM, product taxonomy, structured APIs, localization",
  },
  {
    name: "Frontend development",
    focus: "Translate typed content into accessible, responsive interfaces.",
    tools: "Vue.js, Nuxt, React, Next.js, JavaScript, TypeScript, HTML5, CSS, SCSS, Tailwind CSS",
  },
  {
    name: "Search and discovery",
    focus: "Match technical criteria and part numbers to the right catalog records.",
    tools: "Algolia, Meilisearch, search synchronization, faceted filtering",
  },
  {
    name: "Backend and commerce",
    focus: "Connect headless checkout to server validation and external services.",
    tools: "Node.js, Express, REST APIs, SQL, NoSQL, serverless functions, Snipcart",
  },
  {
    name: "Identity and data services",
    focus: "Connect sign-in identities with application records and protected resources.",
    tools: "Clerk, Supabase, Firebase",
  },
  {
    name: "Platform delivery",
    focus: "Plan migrations, test critical paths and automate builds with cross-functional teams.",
    tools: "Git, GitHub, Bitbucket, Netlify, CI/CD, Jira, Agile, Kanban, accessibility, QA",
  },
  {
    name: "Marketing technology",
    focus: "Build testable landing pages and connect campaign measurement tools.",
    tools: "Google Analytics, Google Tag Manager, Klaviyo, Zapier, A/B testing",
  },
];
