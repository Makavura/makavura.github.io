export type Discipline = "all" | "swe" | "qa" | "uiux";

export interface ExternalLink {
  label: string;
  url: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  org: string;
  categories: Exclude<Discipline, "all">[];
  summary: string;
  problem: string;
  architecture: string[];
  outcome: string;
  tags: string[];
  links: ExternalLink[];
}

export interface LiveDemo {
  title: string;
  description: string;
  links: ExternalLink[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  dates: string;
  categories: Exclude<Discipline, "all">[];
  delivery: string;
}

export interface SkillGroup {
  title: string;
  items: string;
}

export const RESUME_URL =
  "https://docs.google.com/document/d/1YfEbh1tN0-nHB_RUYXMvmsjT0x3geV8dPbsT8He_ZM0/edit";

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "kujabuild",
    title: "KujaBuild — Multi-Tenant NGO ERP & Natural Language AI",
    org: "Adeso Africa · Apr 2026 – Oct 2026",
    categories: ["swe"],
    summary:
      "Integrated natural language query modules (prompt engineering, context prepending, custom Python tooling), multi-tenant audit trails, and portfolio dashboards on Odoo/Owl.js/PostgreSQL.",
    problem:
      "NGO program teams managing complex grant portfolios and capacity assessments struggled to extract insights across multi-tenant ERP records without relying on technical staff.",
    architecture: [
      "Built natural language query modules using prompt engineering, context prepending, and custom Python tooling to ground responses in live records and reduce hallucinations.",
      "Architected multi-tenant real-time communication systems, secure tenant-to-tenant audit trails, and custom financial dashboards for portfolio and allocation tracking.",
      "Designed scalable REST APIs, installable custom Odoo modules, and Owl.js components over PostgreSQL; executed database seeding and load testing for high availability.",
    ],
    outcome:
      "Enabled non-technical NGO teams to query grant and financial records in natural language with grounded, auditable outputs on a load-tested multi-tenant platform.",
    tags: ["Python", "Odoo / Owl.js", "PostgreSQL", "LLM / NL Query"],
    links: [],
  },
  {
    id: "offline-sync",
    title: "Offline-First EdTech Mobile Ecosystem & Cloud Sync",
    org: "Digital Olives Studio · Jun 2025 – Present",
    categories: ["swe", "uiux"],
    summary:
      "Cross-platform Flutter + SQLite mobile ecosystem synchronized bi-directionally with MongoDB Atlas via self-hosted PowerSync for schools with intermittent connectivity.",
    problem:
      "Schools operating with intermittent internet connectivity could not depend on cloud-only educational apps—dropped connections caused data loss and stalled daily workflows.",
    architecture: [
      "Architected a cross-platform Flutter client backed by local SQLite so core workflows execute instantaneously offline.",
      "Deployed and integrated self-hosted PowerSync for seamless, bi-directional cloud synchronization with MongoDB Atlas.",
      "Designed medium- and high-fidelity Figma UI mockups paired with RAG AI Proof of Concept proposals for client validation.",
    ],
    outcome:
      "Delivered uninterrupted offline operation with automatic cloud reconciliation tailored for low-connectivity school environments.",
    tags: ["Flutter", "SQLite", "PowerSync", "MongoDB Atlas", "Figma"],
    links: [],
  },
  {
    id: "saas-payments",
    title: "SaaS Subscription Migration & Multi-Channel Payments",
    org: "Digital Olives Studio",
    categories: ["swe", "uiux"],
    summary:
      "Automated subscription billing migration (checkout UX, currency conversion, hosted branded invoicing) and resilient multi-channel payment gateway exception handling.",
    problem:
      "Shifting a SaaS platform from manual invoicing to automated recurring billing introduces failure modes across currency conversion, gateway timeouts, and checkout drop-off.",
    architecture: [
      "Designed the migration plan from manual billing to automated subscriptions, including checkout UX, currency conversion, dynamic DB migration scripts, and hosted branded invoicing.",
      "Engineered a multi-channel payment gateway flow (Paystack & 3rd-party APIs) with automated logging and exception handling for failures and timeouts.",
      "Owned the full Figma-to-React/TypeScript implementation to ensure visual precision and transaction reliability.",
    ],
    outcome:
      "Delivered a resilient, end-to-end payment and subscription flow protecting transaction integrity across multiple payment channels.",
    tags: ["React", "TypeScript", "Paystack", "TailwindCSS", "Figma"],
    links: [
      { label: "Live Payment Demo", url: "https://makavura-payment-methods.web.app/" },
      {
        label: "Figma Design",
        url: "https://www.figma.com/design/eLjV6xfVj25s7NpWCxbLO4/Payment-Methods?node-id=0-1&t=Vbibq9PDeCWhqaTJ-1",
      },
    ],
  },
  {
    id: "oauth-qa",
    title: "Fintech OAuth 2.0 QA Strategy & Observability",
    org: "JamboPay · Aug 2024 – Jun 2025",
    categories: ["qa"],
    summary:
      "Shift-left OAuth 2.0 API test automation hitting 95% pre-development coverage, paired with Sentry monitoring, Cypress E2E suites, and external corporate audit walkthroughs.",
    problem:
      "Rolling out OAuth 2.0 across a payment service provider carries high security and regression risk—token expiration, refresh rotation, and scoping require verification ahead of release and full audit traceability.",
    architecture: [
      "Designed an automated OAuth 2.0 API test strategy (Pytest, Postman) covering access token expiration, refresh rotation, and scoping—reaching 95% test coverage ahead of development.",
      "Implemented full-stack error tracking and performance monitoring with Sentry alongside automated Cypress E2E test suites.",
      "Led external auditor walkthroughs of SDLC quality gates and orchestrated a Git branching modernization via documentation and in-person training.",
    ],
    outcome:
      "Achieved 95% pre-development API test coverage, passed annual corporate audit walkthroughs, and improved production visibility with Sentry.",
    tags: ["OAuth 2.0", "Pytest", "Cypress", "Sentry", "Postman"],
    links: [
      {
        label: "Auth Portal Test Plan",
        url: "https://docs.google.com/document/d/1RSSqlpzoz0G7ER75TOdGTV6VSYhb8Siou5dscR9U2O4/edit?usp=sharing",
      },
      {
        label: "Defect Reports",
        url: "https://docs.google.com/document/d/185N3J4-KiF8uXk6FdCdZDsGAb85qtGiZ1eLsnI9dD10/",
      },
      {
        label: "GitHub PR #1",
        url: "https://github.com/Makavura/jp-qa-test/pull/1",
      },
    ],
  },
];

export const LIVE_DEMOS: LiveDemo[] = [
  {
    title: "Payment Methods — SaaS Multi-Channel Checkout",
    description:
      "React, TypeScript, Paystack, and TailwindCSS payment selection flow paired with Figma checkout UX designs for SaaS and cloud businesses.",
    links: [
      { label: "Live Demo", url: "https://makavura-payment-methods.web.app/" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/eLjV6xfVj25s7NpWCxbLO4/Payment-Methods?node-id=0-1&t=Vbibq9PDeCWhqaTJ-1",
      },
    ],
  },
  {
    title: "Authentication Portal — QA Specification Suite",
    description:
      "Test plan, test cases, resource analysis recommendations, execution logs, and severity-rated defect reports with reproduction steps.",
    links: [
      {
        label: "Test Plan",
        url: "https://docs.google.com/document/d/1RSSqlpzoz0G7ER75TOdGTV6VSYhb8Siou5dscR9U2O4/edit?usp=sharing",
      },
      {
        label: "Defect Log",
        url: "https://docs.google.com/document/d/185N3J4-KiF8uXk6FdCdZDsGAb85qtGiZ1eLsnI9dD10/",
      },
      { label: "PR #1", url: "https://github.com/Makavura/jp-qa-test/pull/1" },
    ],
  },
  {
    title: "Performance Appraisal Tracking MVP",
    description:
      "HR appraisal questionnaire builder enabling HR professionals to create forms and collate role-based employee performance appraisals.",
    links: [
      { label: "Website", url: "https://performance-tracking-appraisal.web.app" },
      {
        label: "Figma",
        url: "https://www.figma.com/design/r1fVm5HfbItxLNgA1s6A92/Appraisal?node-id=1-2",
      },
    ],
  },
  {
    title: "Next.js E-Commerce Storefront",
    description:
      "Next.js, TypeScript, and TailwindCSS storefront integrated with third-party catalog APIs and documented PR history.",
    links: [
      { label: "Live Demo", url: "https://next-ecommerce-mk.web.app/" },
      { label: "GitHub", url: "https://github.com/Makavura/next-ecommerce" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Senior Full-Stack Software Engineering & AI Consultant",
    company: "Adeso Africa",
    dates: "Apr 2026 – Oct 2026",
    categories: ["swe", "qa"],
    delivery:
      "KujaBuild NGO ERP (Python, Odoo/Owl.js, PostgreSQL), natural language AI query tooling, multi-tenant audit trails, financial dashboards, load testing, and SDLC code reviews.",
  },
  {
    role: "Lead Full-Stack & Mobile Engineer",
    company: "Digital Olives Studio (Independent Software Consultancy)",
    dates: "Jun 2025 – Present",
    categories: ["swe", "qa", "uiux"],
    delivery:
      "Offline-first Flutter + SQLite + self-hosted PowerSync + MongoDB Atlas sync, AI/RAG client PoCs, SaaS billing migration, multi-channel payment gateways, Figma UI/UX, and test-driven CI/CD.",
  },
  {
    role: "Quality Assurance Engineer",
    company: "JamboPay",
    dates: "Aug 2024 – Jun 2025",
    categories: ["qa"],
    delivery:
      "95% pre-dev OAuth 2.0 API test coverage, Sentry full-stack observability, Cypress/Pytest automation, Git branching modernization, PR reviews, and external corporate audit walkthroughs.",
  },
  {
    role: "Full-Stack Senior Software Engineer",
    company: "Kisoko Labs",
    dates: "May 2024 – Jul 2024",
    categories: ["swe", "uiux"],
    delivery:
      "Legacy Vue 2 to Vue 3 and Vite build-tool modernization under tight deadlines, dependency/stability audits, and client-approved analytics dashboard design.",
  },
  {
    role: "Full-Stack Mid-Level Software Engineer",
    company: "LifeDocs",
    dates: "Apr 2022 – Oct 2023",
    categories: ["swe", "qa"],
    delivery:
      "Global multi-tenant RBAC security utilities, React/Emotion HOCs in a Yarn monorepo, Cypress E2E automation, Firebase/Node.js/TypeScript serverless migrations, and junior mentorship.",
  },
  {
    role: "Full-Stack Software Engineer",
    company: "eKraal Innovation Hub",
    dates: "Mar 2021 – May 2022",
    categories: ["swe", "uiux"],
    delivery:
      "Fault-tolerant data pipelines processing 24,000+ entries with GraphQL persistence, Next.js/Angular/MQTT/Docker/PostgreSQL builds, self-hosted Docker registry, and interactive Figma PoCs.",
  },
  {
    role: "JavaScript Specialist",
    company: "FinSweet",
    dates: "Nov 2020 – Feb 2021",
    categories: ["swe"],
    delivery:
      "Custom JavaScript solutions extending the Webflow ecosystem; represented the organization as lead developer in the Webflow Global Maker competition.",
  },
  {
    role: "Full-Stack & DevOps Engineer",
    company: "Sibasi Ltd",
    dates: "Jun 2019 – Nov 2020",
    categories: ["swe"],
    delivery:
      "Angular/NestJS/MongoDB web apps, Flutter/NativeScript mobile apps, Azure/DigitalOcean/Nginx provisioning, automated OpenEdX deployments, and intern mentorship.",
  },
];

export const SKILLS: SkillGroup[] = [
  {
    title: "Frontend & Mobile",
    items:
      "React, Next.js, Vue 3, Angular, Odoo Owl.js, Flutter, React Native, NativeScript, TypeScript, JavaScript (ES6+), TailwindCSS, Emotion, Vite",
  },
  {
    title: "Backend, Data & AI",
    items:
      "Python, Node.js, NestJS, Odoo, PostgreSQL, MongoDB Atlas, SQLite, PowerSync, Firebase, GraphQL, REST, WebSockets, MQTT, LLM Integration, RAG, Prompt Engineering",
  },
  {
    title: "QA & Observability",
    items:
      "Pytest, Cypress (E2E), Postman, OAuth 2.0 API Verification, Sentry Error & Performance Monitoring, Load Testing, Audit Readiness, SDLC Quality Gates",
  },
  {
    title: "DevOps & Product Design",
    items:
      "Docker, CI/CD Pipelines, Git Governance, Azure, DigitalOcean, Nginx, Linux, Figma Prototyping, UI Component Systems, Agile Leadership",
  },
];
