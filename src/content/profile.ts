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
export const summary =
  "Full Stack Developer and Headless CMS Architect with 6+ years of professional experience building API-driven applications, structured content platforms and industrial product catalogs. Designed eight headless CMS implementations from the ground up, including four Product Information Management (PIM) systems. Combines relational data modeling, modern JavaScript development, search and commerce integrations, and client-facing technical leadership.";
export const education = {
  school: "General Assembly",
  program: "Web Development Immersive",
  completed: "Completed April 2018",
};
export type Experience = {
  company: string;
  title: string;
  dates: string;
  location?: string;
  details: string[];
};
export const experience: Experience[] = [
  {
    company: "T2 Marketing Communications",
    title: "Full Stack Web Developer · Full-time",
    dates: "August 2022 – Present",
    location: "New York, NY",
    details: [
      "Designed eight Directus CMS implementations from scratch, including four PIM systems. Defined relational collections, permissions, reusable content blocks and editorial workflows.",
      "Designed the data model for an industrial PIM managing approximately 15,000 SKUs, linking product families to specifications and technical documents.",
      "Selected and implemented Snipcart for headless commerce, integrated Algolia for product discovery and contributed to SKU validation in Netlify serverless functions.",
      "Integrated Meilisearch, Clerk and Directus for part lookup, identity mapping and access to protected resources.",
      "Build API-driven Vue/Nuxt and React/Next.js applications with TypeScript, Next.js server routes, reusable page builders, editorial previews, localized catalogs and product variants.",
      "Scrape legacy content and assets, analyze post types, design CMS schemas and map source fields to target collections. Clean and transform data with AI-assisted Python workflows, then import structured CSV files into CMS collections.",
      "Onboard junior developers, contribute to agency coding standards and evaluate third-party integrations with the engineering team.",
      "Gather requirements with clients, estimate work and present technical recommendations with design and marketing teams. Demonstrate CMS workflows and train editors.",
    ],
  },
  {
    company: "Thorium Digital",
    title: "Frontend Developer",
    dates: "January 2022 – July 2023",
    location: "East Brunswick, NJ",
    details: [
      "Developed React and Next.js features and maintained reusable components across 40+ multi-locale consumer websites.",
      "Integrated REST APIs and improved accessibility and responsive layouts with engineering, design and QA teams.",
      "Addressed external security audit findings using OWASP practices and customized Shopify templates and integrations.",
      "Contributed to planning, code reviews, manual QA, regression testing and deployment using Jira, Bitbucket and Kanban.",
    ],
  },
  {
    company: "Exactius",
    title: "Freelance Full Stack Web Developer",
    dates: "November 2020 – December 2021",
    location: "New York, NY",
    details: [
      "Built React and Node.js applications with third-party REST APIs for marketing and lead generation.",
      "Implemented Contentful for structured publishing in a serverless JAMstack architecture.",
      "Built responsive landing pages and A/B tests with Google Analytics, Google Tag Manager, Klaviyo and Zapier.",
      "Worked with Firebase, Amazon Redshift and BigQuery to support marketing applications and data workflows.",
      "Documented technical designs, assessed feasibility and risks, and collaborated on requirements and estimates.",
      "Supported Git workflows, continuous integration and automated Netlify deployments.",
    ],
  },
  {
    company: "GoodRx",
    title: "Content Migration QA · Contract",
    dates: "August 2021 – October 2021",
    location: "Remote",
    details: [
      "Checked field mappings and corrected content inconsistencies before publication during a WordPress-to-Contentful migration covering 2,000+ blog posts.",
    ],
  },
  {
    company: "T2 Marketing Communications",
    title: "Web Developer · Contract",
    dates: "June 2020 – September 2020",
    details: [
      "Built Vue.js and Nuxt interfaces for CMS-driven websites and integrated WordPress content with reusable page templates.",
    ],
  },
];
export type SkillGroup = { name: string; tools: string };
export const skills: SkillGroup[] = [
  {
    name: "Architecture & specialization",
    tools:
      "Headless CMS architecture, product information management (PIM), relational data modeling, composable architecture, localization, content migration, data mapping, editorial workflows",
  },
  {
    name: "Frontend",
    tools: "JavaScript, TypeScript, Vue.js, Nuxt, React, Next.js, HTML5, CSS, SCSS, Tailwind CSS",
  },
  {
    name: "Backend & data",
    tools:
      "Node.js, Express, REST APIs, serverless functions, Python for data transformation, SQL, NoSQL, Firebase, Supabase",
  },
  {
    name: "Platforms & integrations",
    tools: "Directus, Contentful, WordPress, Algolia, Meilisearch, Snipcart, Clerk, Shopify",
  },
  {
    name: "Development & delivery",
    tools:
      "Git, GitHub, Bitbucket, Netlify, CI/CD, Jira, Agile/Kanban, accessibility (WCAG), manual quality assurance, Cursor",
  },
  {
    name: "Professional capabilities",
    tools:
      "Technical leadership, developer onboarding, coding standards, requirements gathering, project estimation, client communication, technology evaluation, technical presentations, CMS training",
  },
];
