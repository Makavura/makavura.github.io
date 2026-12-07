(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))u(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const p of r.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&u(p)}).observe(document,{childList:!0,subtree:!0});function c(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function u(a){if(a.ep)return;a.ep=!0;const r=c(a);fetch(a.href,r)}})();const b="https://docs.google.com/document/d/1YfEbh1tN0-nHB_RUYXMvmsjT0x3geV8dPbsT8He_ZM0/edit",w=[{id:"kujabuild",title:"KujaBuild — Multi-Tenant NGO ERP & Natural Language AI",org:"Adeso Africa · Apr 2026 – Oct 2026",categories:["swe"],summary:"Integrated natural language query modules (prompt engineering, context prepending, custom Python tooling), multi-tenant audit trails, and portfolio dashboards on Odoo/Owl.js/PostgreSQL.",problem:"NGO program teams managing complex grant portfolios and capacity assessments struggled to extract insights across multi-tenant ERP records without relying on technical staff.",architecture:["Built natural language query modules using prompt engineering, context prepending, and custom Python tooling to ground responses in live records and reduce hallucinations.","Architected multi-tenant real-time communication systems, secure tenant-to-tenant audit trails, and custom financial dashboards for portfolio and allocation tracking.","Designed scalable REST APIs, installable custom Odoo modules, and Owl.js components over PostgreSQL; executed database seeding and load testing for high availability."],outcome:"Enabled non-technical NGO teams to query grant and financial records in natural language with grounded, auditable outputs on a load-tested multi-tenant platform.",tags:["Python","Odoo / Owl.js","PostgreSQL","LLM / NL Query"],links:[]},{id:"offline-sync",title:"Offline-First EdTech Mobile Ecosystem & Cloud Sync",org:"Digital Olives Studio · Jun 2025 – Present",categories:["swe","uiux"],summary:"Cross-platform Flutter + SQLite mobile ecosystem synchronized bi-directionally with MongoDB Atlas via self-hosted PowerSync for schools with intermittent connectivity.",problem:"Schools operating with intermittent internet connectivity could not depend on cloud-only educational apps—dropped connections caused data loss and stalled daily workflows.",architecture:["Architected a cross-platform Flutter client backed by local SQLite so core workflows execute instantaneously offline.","Deployed and integrated self-hosted PowerSync for seamless, bi-directional cloud synchronization with MongoDB Atlas.","Designed medium- and high-fidelity Figma UI mockups paired with RAG AI Proof of Concept proposals for client validation."],outcome:"Delivered uninterrupted offline operation with automatic cloud reconciliation tailored for low-connectivity school environments.",tags:["Flutter","SQLite","PowerSync","MongoDB Atlas","Figma"],links:[]},{id:"saas-payments",title:"SaaS Subscription Migration & Multi-Channel Payments",org:"Digital Olives Studio",categories:["swe","uiux"],summary:"Automated subscription billing migration (checkout UX, currency conversion, hosted branded invoicing) and resilient multi-channel payment gateway exception handling.",problem:"Shifting a SaaS platform from manual invoicing to automated recurring billing introduces failure modes across currency conversion, gateway timeouts, and checkout drop-off.",architecture:["Designed the migration plan from manual billing to automated subscriptions, including checkout UX, currency conversion, dynamic DB migration scripts, and hosted branded invoicing.","Engineered a multi-channel payment gateway flow (Paystack & 3rd-party APIs) with automated logging and exception handling for failures and timeouts.","Owned the full Figma-to-React/TypeScript implementation to ensure visual precision and transaction reliability."],outcome:"Delivered a resilient, end-to-end payment and subscription flow protecting transaction integrity across multiple payment channels.",tags:["React","TypeScript","Paystack","TailwindCSS","Figma"],links:[{label:"Live Payment Demo",url:"https://makavura-payment-methods.web.app/"},{label:"Figma Design",url:"https://www.figma.com/design/eLjV6xfVj25s7NpWCxbLO4/Payment-Methods?node-id=0-1&t=Vbibq9PDeCWhqaTJ-1"}]},{id:"oauth-qa",title:"Fintech OAuth 2.0 QA Strategy & Observability",org:"JamboPay · Aug 2024 – Jun 2025",categories:["qa"],summary:"Shift-left OAuth 2.0 API test automation hitting 95% pre-development coverage, paired with Sentry monitoring, Cypress E2E suites, and external corporate audit walkthroughs.",problem:"Rolling out OAuth 2.0 across a payment service provider carries high security and regression risk—token expiration, refresh rotation, and scoping require verification ahead of release and full audit traceability.",architecture:["Designed an automated OAuth 2.0 API test strategy (Pytest, Postman) covering access token expiration, refresh rotation, and scoping—reaching 95% test coverage ahead of development.","Implemented full-stack error tracking and performance monitoring with Sentry alongside automated Cypress E2E test suites.","Led external auditor walkthroughs of SDLC quality gates and orchestrated a Git branching modernization via documentation and in-person training."],outcome:"Achieved 95% pre-development API test coverage, passed annual corporate audit walkthroughs, and improved production visibility with Sentry.",tags:["OAuth 2.0","Pytest","Cypress","Sentry","Postman"],links:[{label:"Auth Portal Test Plan",url:"https://docs.google.com/document/d/1RSSqlpzoz0G7ER75TOdGTV6VSYhb8Siou5dscR9U2O4/edit?usp=sharing"},{label:"Defect Reports",url:"https://docs.google.com/document/d/185N3J4-KiF8uXk6FdCdZDsGAb85qtGiZ1eLsnI9dD10/"},{label:"GitHub PR #1",url:"https://github.com/Makavura/jp-qa-test/pull/1"}]}],I=[{title:"Payment Methods — SaaS Multi-Channel Checkout",description:"React, TypeScript, Paystack, and TailwindCSS payment selection flow paired with Figma checkout UX designs for SaaS and cloud businesses.",links:[{label:"Live Demo",url:"https://makavura-payment-methods.web.app/"},{label:"Figma",url:"https://www.figma.com/design/eLjV6xfVj25s7NpWCxbLO4/Payment-Methods?node-id=0-1&t=Vbibq9PDeCWhqaTJ-1"}]},{title:"Authentication Portal — QA Specification Suite",description:"Test plan, test cases, resource analysis recommendations, execution logs, and severity-rated defect reports with reproduction steps.",links:[{label:"Test Plan",url:"https://docs.google.com/document/d/1RSSqlpzoz0G7ER75TOdGTV6VSYhb8Siou5dscR9U2O4/edit?usp=sharing"},{label:"Defect Log",url:"https://docs.google.com/document/d/185N3J4-KiF8uXk6FdCdZDsGAb85qtGiZ1eLsnI9dD10/"},{label:"PR #1",url:"https://github.com/Makavura/jp-qa-test/pull/1"}]},{title:"Performance Appraisal Tracking MVP",description:"HR appraisal questionnaire builder enabling HR professionals to create forms and collate role-based employee performance appraisals.",links:[{label:"Website",url:"https://performance-tracking-appraisal.web.app"},{label:"Figma",url:"https://www.figma.com/design/r1fVm5HfbItxLNgA1s6A92/Appraisal?node-id=1-2"}]},{title:"Next.js E-Commerce Storefront",description:"Next.js, TypeScript, and TailwindCSS storefront integrated with third-party catalog APIs and documented PR history.",links:[{label:"Live Demo",url:"https://next-ecommerce-mk.web.app/"},{label:"GitHub",url:"https://github.com/Makavura/next-ecommerce"}]}],E=[{role:"Senior Full-Stack Software Engineering & AI Consultant",company:"Adeso Africa",dates:"Apr 2026 – Oct 2026",categories:["swe","qa"],delivery:"KujaBuild NGO ERP (Python, Odoo/Owl.js, PostgreSQL), natural language AI query tooling, multi-tenant audit trails, financial dashboards, load testing, and SDLC code reviews."},{role:"Lead Full-Stack & Mobile Engineer",company:"Digital Olives Studio (Independent Software Consultancy)",dates:"Jun 2025 – Present",categories:["swe","qa","uiux"],delivery:"Offline-first Flutter + SQLite + self-hosted PowerSync + MongoDB Atlas sync, AI/RAG client PoCs, SaaS billing migration, multi-channel payment gateways, Figma UI/UX, and test-driven CI/CD."},{role:"Quality Assurance Engineer",company:"JamboPay",dates:"Aug 2024 – Jun 2025",categories:["qa"],delivery:"95% pre-dev OAuth 2.0 API test coverage, Sentry full-stack observability, Cypress/Pytest automation, Git branching modernization, PR reviews, and external corporate audit walkthroughs."},{role:"Full-Stack Senior Software Engineer",company:"Kisoko Labs",dates:"May 2024 – Jul 2024",categories:["swe","uiux"],delivery:"Legacy Vue 2 to Vue 3 and Vite build-tool modernization under tight deadlines, dependency/stability audits, and client-approved analytics dashboard design."},{role:"Full-Stack Mid-Level Software Engineer",company:"LifeDocs",dates:"Apr 2022 – Oct 2023",categories:["swe","qa"],delivery:"Global multi-tenant RBAC security utilities, React/Emotion HOCs in a Yarn monorepo, Cypress E2E automation, Firebase/Node.js/TypeScript serverless migrations, and junior mentorship."},{role:"Full-Stack Software Engineer",company:"eKraal Innovation Hub",dates:"Mar 2021 – May 2022",categories:["swe","uiux"],delivery:"Fault-tolerant data pipelines processing 24,000+ entries with GraphQL persistence, Next.js/Angular/MQTT/Docker/PostgreSQL builds, self-hosted Docker registry, and interactive Figma PoCs."},{role:"JavaScript Specialist",company:"FinSweet",dates:"Nov 2020 – Feb 2021",categories:["swe"],delivery:"Custom JavaScript solutions extending the Webflow ecosystem; represented the organization as lead developer in the Webflow Global Maker competition."},{role:"Full-Stack & DevOps Engineer",company:"Sibasi Ltd",dates:"Jun 2019 – Nov 2020",categories:["swe"],delivery:"Angular/NestJS/MongoDB web apps, Flutter/NativeScript mobile apps, Azure/DigitalOcean/Nginx provisioning, automated OpenEdX deployments, and intern mentorship."}],M=[{title:"Frontend & Mobile",items:"React, Next.js, Vue 3, Angular, Odoo Owl.js, Flutter, React Native, NativeScript, TypeScript, JavaScript (ES6+), TailwindCSS, Emotion, Vite"},{title:"Backend, Data & AI",items:"Python, Node.js, NestJS, Odoo, PostgreSQL, MongoDB Atlas, SQLite, PowerSync, Firebase, GraphQL, REST, WebSockets, MQTT, LLM Integration, RAG, Prompt Engineering"},{title:"QA & Observability",items:"Pytest, Cypress (E2E), Postman, OAuth 2.0 API Verification, Sentry Error & Performance Monitoring, Load Testing, Audit Readiness, SDLC Quality Gates"},{title:"DevOps & Product Design",items:"Docker, CI/CD Pipelines, Git Governance, Azure, DigitalOcean, Nginx, Linux, Figma Prototyping, UI Component Systems, Agile Leadership"}];function s(i){return i.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;")}function C(){const i=new URLSearchParams(window.location.search).get("theme");if(i==="dark")return!0;if(i==="light")return!1;const o=localStorage.getItem("theme");return o==="dark"?!0:o==="light"?!1:window.matchMedia("(prefers-color-scheme: dark)").matches}function A(i){document.documentElement.classList.toggle("dark",i),localStorage.setItem("theme",i?"dark":"light");const o=document.getElementById("cds-theme-icon"),c=document.getElementById("cds-theme-btn");c&&c.setAttribute("aria-label",i?"Switch to Gray 10 light theme":"Switch to Gray 100 dark theme"),o&&(o.innerHTML=i?'<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>':'<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>')}function O(i){i.innerHTML=`
    <!-- IBM Carbon UI Shell Header -->
    <header class="cds-shell h-12 flex items-center justify-between text-xs sticky top-0 z-30">
      <div class="flex items-center h-full min-w-0">
        <button id="cds-menu-btn" type="button" aria-label="Toggle navigation menu" aria-expanded="false" class="sm:hidden w-12 h-12 flex items-center justify-center text-[#f4f4f4] hover:bg-[#353535] border-r border-[#393939] shrink-0 cursor-pointer">
          <svg id="cds-menu-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <a href="/" class="px-4 font-semibold tracking-tight text-sm text-[#f4f4f4] no-underline truncate">
          <span class="font-normal text-[#c6c6c6]">Joel</span> Makavura
        </a>
        <nav class="hidden sm:flex items-center h-full font-mono-plex" aria-label="Primary navigation">
          <a href="#work" class="h-full px-4 flex items-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white no-underline">Case Studies</a>
          <a href="#demos" class="h-full px-4 flex items-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white no-underline">Artifacts</a>
          <a href="#experience" class="h-full px-4 flex items-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white no-underline">Experience</a>
          <a href="#skills" class="h-full px-4 flex items-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white no-underline">Skills</a>
        </nav>
      </div>
      <div class="flex items-center h-full shrink-0">
        <button id="cds-theme-btn" type="button" aria-label="Toggle theme" class="w-12 h-12 flex items-center justify-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white cursor-pointer">
          <svg id="cds-theme-icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"></svg>
        </button>
        <a href="https://github.com/Makavura" target="_blank" rel="noopener noreferrer" class="hidden sm:flex h-full px-3 items-center text-[#c6c6c6] hover:bg-[#353535] hover:text-white no-underline">GitHub</a>
        <a href="${b}" target="_blank" rel="noopener noreferrer" class="h-full px-4 flex items-center bg-[#0f62fe] hover:bg-[#0353e9] text-white font-medium no-underline">Resume ↗</a>
      </div>
    </header>

    <!-- Carbon Mobile Side-Nav Drawer -->
    <div id="cds-sidenav" class="hidden sm:hidden border-b border-[#393939] bg-[#161616] text-[#f4f4f4] text-xs sticky top-12 z-20">
      <nav class="flex flex-col divide-y divide-[#262626]" aria-label="Mobile navigation">
        <a href="#work" class="mobile-nav-link px-4 py-3.5 hover:bg-[#262626] text-[#f4f4f4] font-medium no-underline flex items-center justify-between"><span>Case Studies</span><span>→</span></a>
        <a href="#demos" class="mobile-nav-link px-4 py-3.5 hover:bg-[#262626] text-[#f4f4f4] font-medium no-underline flex items-center justify-between"><span>Live Demos &amp; Artifacts</span><span>→</span></a>
        <a href="#experience" class="mobile-nav-link px-4 py-3.5 hover:bg-[#262626] text-[#f4f4f4] font-medium no-underline flex items-center justify-between"><span>Experience Ledger</span><span>→</span></a>
        <a href="#skills" class="mobile-nav-link px-4 py-3.5 hover:bg-[#262626] text-[#f4f4f4] font-medium no-underline flex items-center justify-between"><span>Core Stack</span><span>→</span></a>
        <a href="https://github.com/Makavura" target="_blank" rel="noopener noreferrer" class="px-4 py-3.5 hover:bg-[#262626] text-[#78a9ff] font-medium no-underline flex items-center justify-between"><span>GitHub</span><span>↗</span></a>
        <a href="https://www.linkedin.com/in/makavuramughanga/" target="_blank" rel="noopener noreferrer" class="px-4 py-3.5 hover:bg-[#262626] text-[#78a9ff] font-medium no-underline flex items-center justify-between"><span>LinkedIn</span><span>↗</span></a>
        <a href="mailto:makavuramughanga@gmail.com" class="px-4 py-3.5 hover:bg-[#262626] text-[#78a9ff] font-medium no-underline flex items-center justify-between"><span>Email</span><span>↗</span></a>
      </nav>
    </div>

    <main id="top" class="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-10 sm:space-y-12">
      <!-- Carbon Leadspace Hero -->
      <section class="cds-layer p-5 sm:p-10 space-y-5 sm:space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span class="font-mono-plex uppercase tracking-wider leading-relaxed" style="color: var(--cds-text-sec);">SENIOR FULL-STACK &amp; AI ENGINEER · NAIROBI (REMOTE)</span>
          <span class="cds-tag px-2.5 py-1 text-xs font-medium">Available for Senior / Lead Roles</span>
        </div>
        <div class="max-w-3xl space-y-3">
          <h1 class="text-2xl sm:text-4xl font-light tracking-tight leading-tight">
            Engineering scalable <strong class="font-semibold">web, mobile, and AI systems</strong> with enterprise QA rigor.
          </h1>
          <p class="text-xs sm:text-sm leading-relaxed" style="color: var(--cds-text-sec);">
            7+ years shipping multi-tenant NGO ERP platforms (Adeso Africa), offline-first Flutter/PowerSync mobile ecosystems (Digital Olives Studio — Independent Software Consultancy), and 95%-covered fintech OAuth 2.0 QA frameworks (JamboPay).
          </p>
        </div>
        <div class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2 text-xs font-medium">
          <a href="#work" class="cds-btn-primary px-5 py-3.5 sm:py-3 no-underline flex items-center justify-between sm:justify-start gap-6"><span>View Case Studies</span><span>→</span></a>
          <a href="${b}" target="_blank" rel="noopener noreferrer" class="cds-btn-tertiary px-5 py-3.5 sm:py-3 no-underline flex items-center justify-between sm:justify-start gap-4"><span>Download Resume</span><span>↗</span></a>
          <a href="mailto:makavuramughanga@gmail.com" class="cds-link py-2 sm:px-3 sm:py-3 no-underline break-all">makavuramughanga@gmail.com</a>
        </div>
      </section>

      <!-- Carbon KPI Tiles -->
      <section class="grid grid-cols-2 sm:grid-cols-4 gap-px" style="background: var(--cds-border); border: 1px solid var(--cds-border);" aria-label="Key career highlights">
        <div class="p-4 sm:p-5" style="background: var(--cds-layer);">
          <div class="text-xs" style="color: var(--cds-text-sec);">Tenure</div>
          <div class="text-xl sm:text-2xl font-light mt-1">7+ yrs</div>
        </div>
        <div class="p-4 sm:p-5" style="background: var(--cds-layer);">
          <div class="text-xs" style="color: var(--cds-text-sec);">OAuth 2.0 QA</div>
          <div class="text-xl sm:text-2xl font-light mt-1">95%</div>
        </div>
        <div class="p-4 sm:p-5" style="background: var(--cds-layer);">
          <div class="text-xs" style="color: var(--cds-text-sec);">Records Synced</div>
          <div class="text-xl sm:text-2xl font-light mt-1">24,000+</div>
        </div>
        <div class="p-4 sm:p-5" style="background: var(--cds-layer);">
          <div class="text-xs" style="color: var(--cds-text-sec);">Delivery Scope</div>
          <div class="text-xl sm:text-2xl font-light mt-1">End-to-End</div>
        </div>
      </section>

      <!-- Underlined Content Tabs + Case Study Tiles -->
      <section id="work" class="space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b" style="border-color: var(--cds-border);">
          <h2 class="text-xl font-normal sm:pb-3">Selected Case Studies</h2>
          <div class="flex items-center overflow-x-auto whitespace-nowrap text-xs -mb-px w-full sm:w-auto" role="tablist" aria-label="Filter by discipline">
            <button type="button" role="tab" data-filter="all" class="cds-tab px-4 py-3 font-medium cursor-pointer shrink-0">All</button>
            <button type="button" role="tab" data-filter="swe" class="cds-tab px-4 py-3 font-medium cursor-pointer shrink-0">Full-Stack &amp; AI</button>
            <button type="button" role="tab" data-filter="qa" class="cds-tab px-4 py-3 font-medium cursor-pointer shrink-0">QA Engineering</button>
            <button type="button" role="tab" data-filter="uiux" class="cds-tab px-4 py-3 font-medium cursor-pointer shrink-0">UI/UX &amp; Product</button>
          </div>
        </div>
        <div id="cds-studies" class="grid grid-cols-1 md:grid-cols-2 gap-4"></div>
      </section>

      <!-- Structured List: Live Demos & QA Artifacts -->
      <section id="demos" class="space-y-4">
        <h2 class="text-xl font-normal">Live Demos &amp; QA Artifacts</h2>
        <div id="cds-demos" class="cds-layer divide-y" style="border-color: var(--cds-border);"></div>
      </section>

      <!-- Responsive Experience Ledger -->
      <section id="experience" class="space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-xl font-normal">Experience Ledger (2019 – 2026)</h2>
          <span id="cds-exp-count" class="text-xs font-mono-plex" style="color: var(--cds-text-sec);"></span>
        </div>
        <div class="hidden sm:block cds-layer overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="border-b" style="border-color: var(--cds-border); background: var(--cds-bg);">
                <th class="py-3 px-4 font-semibold">Role &amp; Organization</th>
                <th class="py-3 px-4 font-semibold">Period</th>
                <th class="py-3 px-4 font-semibold">Key Delivery</th>
              </tr>
            </thead>
            <tbody id="cds-exp-rows" class="divide-y" style="border-color: var(--cds-border);"></tbody>
          </table>
        </div>
        <div id="cds-exp-mobile" class="sm:hidden cds-layer divide-y" style="border-color: var(--cds-border);"></div>
      </section>

      <!-- Core Stack -->
      <section id="skills" class="space-y-4">
        <h2 class="text-xl font-normal">Core Stack &amp; Capabilities</h2>
        <div id="cds-skills" class="grid grid-cols-1 sm:grid-cols-2 gap-4"></div>
      </section>
    </main>

    <!-- Persistent Carbon Dark Footer -->
    <footer class="cds-shell mt-10">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 text-xs">
        <div>
          <div class="font-semibold text-sm text-white">Joel Makavura Mughanga</div>
          <div class="text-[#c6c6c6] mt-1 leading-relaxed">Senior Full-Stack &amp; AI Engineer · QA &amp; UI/UX · Nairobi, Kenya</div>
        </div>
        <div class="flex flex-wrap gap-x-5 gap-y-2 font-medium">
          <a href="mailto:makavuramughanga@gmail.com" class="text-[#78a9ff] hover:underline py-1 no-underline break-all">makavuramughanga@gmail.com</a>
          <a href="https://github.com/Makavura" target="_blank" rel="noopener noreferrer" class="text-[#78a9ff] hover:underline py-1 no-underline">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/makavuramughanga/" target="_blank" rel="noopener noreferrer" class="text-[#78a9ff] hover:underline py-1 no-underline">LinkedIn ↗</a>
          <a href="${b}" target="_blank" rel="noopener noreferrer" class="text-[#78a9ff] hover:underline py-1 no-underline">Resume ↗</a>
        </div>
      </div>
    </footer>

    <!-- Case Study Detail Modal -->
    <div id="cds-modal" class="hidden fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="cds-modal-title">
      <div id="cds-modal-panel" class="cds-layer max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5">
        <div class="flex items-start justify-between gap-4">
          <div class="space-y-1">
            <div id="cds-modal-org" class="text-xs font-mono-plex" style="color: var(--cds-text-sec);"></div>
            <h3 id="cds-modal-title" class="text-lg font-semibold"></h3>
          </div>
          <button id="cds-modal-close" type="button" aria-label="Close case study" class="w-9 h-9 border flex items-center justify-center shrink-0 cursor-pointer" style="border-color: var(--cds-border);">✕</button>
        </div>
        <div id="cds-modal-tags" class="flex flex-wrap gap-1.5"></div>
        <div class="space-y-4 text-xs sm:text-sm leading-relaxed">
          <div>
            <div class="font-semibold mb-1">The Problem</div>
            <p id="cds-modal-problem" style="color: var(--cds-text-sec);"></p>
          </div>
          <div>
            <div class="font-semibold mb-1">Architecture &amp; Execution</div>
            <ul id="cds-modal-arch" class="list-disc pl-5 space-y-1.5" style="color: var(--cds-text-sec);"></ul>
          </div>
          <div>
            <div class="font-semibold mb-1">Outcome</div>
            <p id="cds-modal-outcome" class="font-medium"></p>
          </div>
        </div>
        <div id="cds-modal-links" class="flex flex-wrap gap-4 pt-3 border-t text-xs font-medium" style="border-color: var(--cds-border);"></div>
      </div>
    </div>
  `}function D(){const i=document.getElementById("app");if(!i)return;O(i);let o=C();A(o);const c=document.body.dataset.defaultFilter;let u=c&&["all","swe","qa","uiux"].includes(c)?c:"all",a=!1;const r=e=>{a=e;const l=document.getElementById("cds-sidenav"),m=document.getElementById("cds-menu-btn"),d=document.getElementById("cds-menu-icon");l?.classList.toggle("hidden",!e),m?.setAttribute("aria-expanded",String(e)),d&&(d.innerHTML=e?'<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>':'<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>')};document.getElementById("cds-menu-btn")?.addEventListener("click",()=>r(!a)),document.querySelectorAll(".mobile-nav-link").forEach(e=>{e.addEventListener("click",()=>r(!1))}),document.getElementById("cds-theme-btn")?.addEventListener("click",()=>{o=!o,A(o)});const p=document.getElementById("cds-demos");p&&(p.innerHTML=I.map(e=>`
      <div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs" style="border-color: var(--cds-border);">
        <div class="space-y-1 max-w-xl">
          <div class="font-semibold text-sm">${s(e.title)}</div>
          <div class="leading-relaxed" style="color: var(--cds-text-sec);">${s(e.description)}</div>
        </div>
        <div class="flex flex-wrap gap-4 pt-1 sm:pt-0 font-medium shrink-0">
          ${e.links.map(l=>`<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="cds-link py-1 no-underline">${s(l.label)} ↗</a>`).join("")}
        </div>
      </div>
    `).join(""));const k=document.getElementById("cds-skills");k&&(k.innerHTML=M.map(e=>`
      <div class="cds-layer p-5 space-y-2 text-xs">
        <div class="text-sm font-semibold">${s(e.title)}</div>
        <p class="leading-relaxed" style="color: var(--cds-text-sec);">${s(e.items)}</p>
      </div>
    `).join(""));const f=document.getElementById("cds-modal"),L=e=>{if(!f)return;const l=document.getElementById("cds-modal-org"),m=document.getElementById("cds-modal-title"),d=document.getElementById("cds-modal-tags"),y=document.getElementById("cds-modal-problem"),h=document.getElementById("cds-modal-arch"),v=document.getElementById("cds-modal-outcome"),t=document.getElementById("cds-modal-links");l&&(l.textContent=e.org),m&&(m.textContent=e.title),d&&(d.innerHTML=e.tags.map(n=>`<span class="cds-tag px-2 py-0.5 text-xs">${s(n)}</span>`).join("")),y&&(y.textContent=e.problem),h&&(h.innerHTML=e.architecture.map(n=>`<li>${s(n)}</li>`).join("")),v&&(v.textContent=e.outcome),t&&(t.innerHTML=e.links.length?e.links.map(n=>`<a href="${n.url}" target="_blank" rel="noopener noreferrer" class="cds-link no-underline">${s(n.label)} ↗</a>`).join(""):'<span style="color: var(--cds-text-sec);">Private client architecture — walkthrough available upon request.</span>'),f.classList.remove("hidden")},x=()=>{f?.classList.add("hidden")};f?.addEventListener("click",e=>{e.target===f&&x()}),document.getElementById("cds-modal-close")?.addEventListener("click",x),document.addEventListener("keydown",e=>{e.key==="Escape"&&x()});const S=()=>{const e=u,l=e==="all"?w:w.filter(t=>t.categories.includes(e)),m=document.getElementById("cds-studies");m&&(m.innerHTML=l.map(t=>`
        <article data-study-id="${t.id}" tabindex="0" role="button" aria-label="Read case study: ${s(t.title)}" class="cds-layer p-5 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#0f62fe] transition-colors">
          <div class="space-y-2.5">
            <div class="text-xs font-mono-plex" style="color: var(--cds-text-sec);">${s(t.org)}</div>
            <h3 class="text-base font-semibold leading-snug">${s(t.title)}</h3>
            <p class="text-xs leading-relaxed" style="color: var(--cds-text-sec);">${s(t.summary)}</p>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style="border-color: var(--cds-border);">
            <div class="flex flex-wrap gap-1.5">
              ${t.tags.map(n=>`<span class="cds-tag px-2 py-0.5 text-xs">${s(n)}</span>`).join("")}
            </div>
            <span class="cds-link text-xs font-medium py-1">Details →</span>
          </div>
        </article>
      `).join(""),m.querySelectorAll("[data-study-id]").forEach(t=>{const n=()=>{const g=w.find(P=>P.id===t.dataset.studyId);g&&L(g)};t.addEventListener("click",n),t.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),n())})}));const d=e==="all"?E:E.filter(t=>t.categories.includes(e)),y=document.getElementById("cds-exp-count");y&&(y.textContent=`${d.length} role${d.length===1?"":"s"}`);const h=document.getElementById("cds-exp-rows");h&&(h.innerHTML=d.map(t=>`
        <tr style="border-color: var(--cds-border);">
          <td class="py-3.5 px-4 align-top">
            <div class="font-semibold">${s(t.role)}</div>
            <div style="color: var(--cds-text-sec);">${s(t.company)}</div>
          </td>
          <td class="py-3.5 px-4 align-top whitespace-nowrap font-mono-plex" style="color: var(--cds-text-sec);">${s(t.dates)}</td>
          <td class="py-3.5 px-4 align-top leading-relaxed" style="color: var(--cds-text-sec);">${s(t.delivery)}</td>
        </tr>
      `).join(""));const v=document.getElementById("cds-exp-mobile");v&&(v.innerHTML=d.map(t=>`
        <div class="p-4 space-y-1.5 text-xs" style="border-color: var(--cds-border);">
          <div class="font-mono-plex" style="color: var(--cds-blue);">${s(t.dates)}</div>
          <div class="text-sm font-semibold leading-snug">${s(t.role)}</div>
          <div class="font-medium" style="color: var(--cds-text-sec);">${s(t.company)}</div>
          <p class="leading-relaxed pt-1" style="color: var(--cds-text-sec);">${s(t.delivery)}</p>
        </div>
      `).join("")),document.querySelectorAll(".cds-tab").forEach(t=>{const n=t.dataset.filter===u;t.setAttribute("aria-selected",String(n)),t.classList.toggle("cds-tab-active",n),t.classList.toggle("cds-tab-inactive",!n)})};document.querySelectorAll(".cds-tab").forEach(e=>{e.addEventListener("click",()=>{const l=e.dataset.filter;l&&(u=l,S())})}),S()}document.addEventListener("DOMContentLoaded",D);
