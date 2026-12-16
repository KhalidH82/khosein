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
export type Experience = {
  company: string;
  title: string;
  dates: string;
  printCount?: number;
  details: string[];
};
export const experience: Experience[] = [
  {
    company: "T2 Marketing Communications",
    title: "Full Stack Web Developer · Full-time",
    dates: "August 2022 – Present",
    printCount: 5,
    details: [
      "Design relational Directus models for industrial catalogs, localized content, reusable page sections and editorial previews.",
      "Designed the content models for a PIM managing approximately 15,000 SKUs, linking families to part specifications, approvals and technical documents.",
      "Selected and implemented Snipcart for headless checkout and contributed to Netlify functions for SKU validation and shipping.",
      "Implemented Algolia facet handling and contributed to Meilisearch index synchronization and part-number lookup.",
      "Integrated Clerk identities with CMS user records and contributed to authorization checks for protected downloads.",
      "Build API-driven Vue.js, Nuxt, React and Next.js applications with reusable components and typed TypeScript contracts.",
      "Developed a variant selector, order handoff and printable safety document library backed by shared product information.",
      "Contribute to CMS migrations, redirect mapping and automated Netlify delivery. Document publishing workflows for editors.",
      "Work with designers, developers, marketing teams and client stakeholders to turn business requirements into maintainable models and interfaces.",
    ],
  },
  {
    company: "Thorium Digital",
    title: "Frontend Developer",
    dates: "January 2022 – July 2023",
    printCount: 2,
    details: [
      "Built React and Next.js features and maintained responsive components across a portfolio of 40+ multi-locale consumer sites.",
      "Integrated REST APIs and improved accessibility and responsive layouts with design and QA teams.",
      "Coordinated releases and regression testing with frontend and backend developers and project managers in a Kanban workflow using Jira and Bitbucket.",
    ],
  },
  {
    company: "Exactius",
    title: "Freelance Full Stack Web Developer",
    dates: "November 2020 – December 2021",
    printCount: 2,
    details: [
      "Built React and Node.js marketing applications with Contentful and REST APIs. Implemented A/B test pages with creative and tracking teams.",
      "Connected campaigns with Google Analytics, Google Tag Manager, Klaviyo and Zapier.",
      "Worked with Firebase and accessed data in Amazon Redshift and BigQuery for marketing applications.",
    ],
  },
  {
    company: "GoodRx",
    title: "Content Migration QA · Contract",
    dates: "August 2021 – October 2021",
    printCount: 1,
    details: [
      "Verified content mappings and field integrity for a WordPress-to-Contentful migration covering 2,000+ blog posts.",
      "Collaborated with engineering and content teams to test migrated entries against their source material.",
    ],
  },
  {
    company: "T2 Marketing Communications",
    title: "Web Developer · Contract",
    dates: "June 2020 – September 2020",
    printCount: 1,
    details: [
      "Built Vue.js and Nuxt interfaces for CMS-driven websites and integrated WordPress content with reusable page templates.",
    ],
  },
];
export type SkillGroup = { name: string; tools: string };
export const skills: SkillGroup[] = [
  {
    name: "Core Specializations",
    tools:
      "Headless CMS architecture, PIM, relational data modeling, composable architecture, API integration, search infrastructure, headless commerce, content migration",
  },
  {
    name: "Frontend Engineering",
    tools: "JavaScript, TypeScript, Vue.js, Nuxt, React, Next.js, HTML5, CSS, SCSS, Tailwind CSS",
  },
  {
    name: "Backend & Integrations",
    tools: "Node.js, Express, REST APIs, serverless functions, SQL, NoSQL, Firebase, Supabase",
  },
  {
    name: "Content & Product Platforms",
    tools:
      "Directus, Contentful, WordPress, product information management, structured content, relational CMS models, localization, editorial workflows",
  },
  {
    name: "Search, Commerce & Identity",
    tools:
      "Algolia, Meilisearch, Snipcart, Clerk, faceted search, index synchronization, authentication integrations",
  },
  {
    name: "Development & Delivery",
    tools:
      "Git, GitHub, Bitbucket, Netlify, CI/CD, Jira, Agile, Kanban, accessibility, testing and quality assurance",
  },
  {
    name: "Analytics & Marketing Technology",
    tools: "Google Analytics, Google Tag Manager, Klaviyo, Zapier, A/B testing implementation",
  },
];
