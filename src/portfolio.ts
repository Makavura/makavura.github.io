import "./index.css";
import {
  CASE_STUDIES,
  EXPERIENCE,
  LIVE_DEMOS,
  RESUME_URL,
  SKILLS,
  type CaseStudy,
  type Discipline,
} from "./data";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getInitialTheme(): boolean {
  const param = new URLSearchParams(window.location.search).get("theme");
  if (param === "dark") return true;
  if (param === "light") return false;
  const saved = localStorage.getItem("theme");
  if (saved === "dark") return true;
  if (saved === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function applyTheme(dark: boolean): void {
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
  const icon = document.getElementById("cds-theme-icon");
  const btn = document.getElementById("cds-theme-btn");
  if (btn) {
    btn.setAttribute("aria-label", dark ? "Switch to Gray 10 light theme" : "Switch to Gray 100 dark theme");
  }
  if (icon) {
    icon.innerHTML = dark
      ? '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
      : '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/>';
  }
}

function mountShell(app: HTMLElement): void {
  app.innerHTML = `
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
        <a href="${RESUME_URL}" target="_blank" rel="noopener noreferrer" class="h-full px-4 flex items-center bg-[#0f62fe] hover:bg-[#0353e9] text-white font-medium no-underline">Resume ↗</a>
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
          <a href="${RESUME_URL}" target="_blank" rel="noopener noreferrer" class="cds-btn-tertiary px-5 py-3.5 sm:py-3 no-underline flex items-center justify-between sm:justify-start gap-4"><span>Download Resume</span><span>↗</span></a>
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
          <a href="${RESUME_URL}" target="_blank" rel="noopener noreferrer" class="text-[#78a9ff] hover:underline py-1 no-underline">Resume ↗</a>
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
  `;
}

function initPortfolio(): void {
  const app = document.getElementById("app");
  if (!app) return;

  mountShell(app);

  let isDark = getInitialTheme();
  applyTheme(isDark);

  const defaultAttr = document.body.dataset.defaultFilter as Discipline | undefined;
  let activeFilter: Discipline =
    defaultAttr && ["all", "swe", "qa", "uiux"].includes(defaultAttr) ? defaultAttr : "all";
  let sideNavOpen = false;

  const setSideNav = (open: boolean): void => {
    sideNavOpen = open;
    const nav = document.getElementById("cds-sidenav");
    const btn = document.getElementById("cds-menu-btn");
    const icon = document.getElementById("cds-menu-icon");
    nav?.classList.toggle("hidden", !open);
    btn?.setAttribute("aria-expanded", String(open));
    if (icon) {
      icon.innerHTML = open
        ? '<line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>'
        : '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>';
    }
  };

  document.getElementById("cds-menu-btn")?.addEventListener("click", () => setSideNav(!sideNavOpen));
  document.querySelectorAll(".mobile-nav-link").forEach((el) => {
    el.addEventListener("click", () => setSideNav(false));
  });
  document.getElementById("cds-theme-btn")?.addEventListener("click", () => {
    isDark = !isDark;
    applyTheme(isDark);
  });

  // Render static Live Demos & Skills
  const demosEl = document.getElementById("cds-demos");
  if (demosEl) {
    demosEl.innerHTML = LIVE_DEMOS.map(
      (d) => `
      <div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs" style="border-color: var(--cds-border);">
        <div class="space-y-1 max-w-xl">
          <div class="font-semibold text-sm">${escapeHtml(d.title)}</div>
          <div class="leading-relaxed" style="color: var(--cds-text-sec);">${escapeHtml(d.description)}</div>
        </div>
        <div class="flex flex-wrap gap-4 pt-1 sm:pt-0 font-medium shrink-0">
          ${d.links
            .map(
              (l) =>
                `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="cds-link py-1 no-underline">${escapeHtml(l.label)} ↗</a>`,
            )
            .join("")}
        </div>
      </div>
    `,
    ).join("");
  }

  const skillsEl = document.getElementById("cds-skills");
  if (skillsEl) {
    skillsEl.innerHTML = SKILLS.map(
      (s) => `
      <div class="cds-layer p-5 space-y-2 text-xs">
        <div class="text-sm font-semibold">${escapeHtml(s.title)}</div>
        <p class="leading-relaxed" style="color: var(--cds-text-sec);">${escapeHtml(s.items)}</p>
      </div>
    `,
    ).join("");
  }

  // Modal helpers
  const modal = document.getElementById("cds-modal");
  const openModal = (study: CaseStudy): void => {
    if (!modal) return;
    const org = document.getElementById("cds-modal-org");
    const title = document.getElementById("cds-modal-title");
    const tags = document.getElementById("cds-modal-tags");
    const problem = document.getElementById("cds-modal-problem");
    const arch = document.getElementById("cds-modal-arch");
    const outcome = document.getElementById("cds-modal-outcome");
    const links = document.getElementById("cds-modal-links");

    if (org) org.textContent = study.org;
    if (title) title.textContent = study.title;
    if (tags) {
      tags.innerHTML = study.tags
        .map((t) => `<span class="cds-tag px-2 py-0.5 text-xs">${escapeHtml(t)}</span>`)
        .join("");
    }
    if (problem) problem.textContent = study.problem;
    if (arch) {
      arch.innerHTML = study.architecture.map((a) => `<li>${escapeHtml(a)}</li>`).join("");
    }
    if (outcome) outcome.textContent = study.outcome;
    if (links) {
      if (study.links.length > 0) {
        links.classList.remove("hidden");
        links.innerHTML = study.links
          .map(
            (l) =>
              `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="cds-link no-underline">${escapeHtml(l.label)} ↗</a>`,
          )
          .join("");
      } else {
        links.classList.add("hidden");
        links.innerHTML = "";
      }
    }
    modal.classList.remove("hidden");
  };

  const closeModal = (): void => {
    modal?.classList.add("hidden");
  };

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.getElementById("cds-modal-close")?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Dynamic filtered render
  const renderFiltered = (): void => {
    const filter = activeFilter;
    const studies =
      filter === "all"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((s) => s.categories.includes(filter));

    const studiesEl = document.getElementById("cds-studies");
    if (studiesEl) {
      studiesEl.innerHTML = studies
        .map(
          (s) => `
        <article data-study-id="${s.id}" tabindex="0" role="button" aria-label="Read case study: ${escapeHtml(s.title)}" class="cds-layer p-5 flex flex-col justify-between gap-5 cursor-pointer hover:border-[#0f62fe] transition-colors">
          <div class="space-y-2.5">
            <div class="text-xs font-mono-plex" style="color: var(--cds-text-sec);">${escapeHtml(s.org)}</div>
            <h3 class="text-base font-semibold leading-snug">${escapeHtml(s.title)}</h3>
            <p class="text-xs leading-relaxed" style="color: var(--cds-text-sec);">${escapeHtml(s.summary)}</p>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style="border-color: var(--cds-border);">
            <div class="flex flex-wrap gap-1.5">
              ${s.tags.map((t) => `<span class="cds-tag px-2 py-0.5 text-xs">${escapeHtml(t)}</span>`).join("")}
            </div>
            <span class="cds-link text-xs font-medium py-1">Details →</span>
          </div>
        </article>
      `,
        )
        .join("");

      studiesEl.querySelectorAll<HTMLElement>("[data-study-id]").forEach((card) => {
        const handler = (): void => {
          const found = CASE_STUDIES.find((c) => c.id === card.dataset.studyId);
          if (found) openModal(found);
        };
        card.addEventListener("click", handler);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handler();
          }
        });
      });
    }

    const expItems =
      filter === "all"
        ? EXPERIENCE
        : EXPERIENCE.filter((e) => e.categories.includes(filter));

    const countEl = document.getElementById("cds-exp-count");
    if (countEl) countEl.textContent = `${expItems.length} role${expItems.length === 1 ? "" : "s"}`;

    const rowsEl = document.getElementById("cds-exp-rows");
    if (rowsEl) {
      rowsEl.innerHTML = expItems
        .map(
          (e) => `
        <tr style="border-color: var(--cds-border);">
          <td class="py-3.5 px-4 align-top">
            <div class="font-semibold">${escapeHtml(e.role)}</div>
            <div style="color: var(--cds-text-sec);">${escapeHtml(e.company)}</div>
          </td>
          <td class="py-3.5 px-4 align-top whitespace-nowrap font-mono-plex" style="color: var(--cds-text-sec);">${escapeHtml(e.dates)}</td>
          <td class="py-3.5 px-4 align-top leading-relaxed" style="color: var(--cds-text-sec);">${escapeHtml(e.delivery)}</td>
        </tr>
      `,
        )
        .join("");
    }

    const mobileExpEl = document.getElementById("cds-exp-mobile");
    if (mobileExpEl) {
      mobileExpEl.innerHTML = expItems
        .map(
          (e) => `
        <div class="p-4 space-y-1.5 text-xs" style="border-color: var(--cds-border);">
          <div class="font-mono-plex" style="color: var(--cds-blue);">${escapeHtml(e.dates)}</div>
          <div class="text-sm font-semibold leading-snug">${escapeHtml(e.role)}</div>
          <div class="font-medium" style="color: var(--cds-text-sec);">${escapeHtml(e.company)}</div>
          <p class="leading-relaxed pt-1" style="color: var(--cds-text-sec);">${escapeHtml(e.delivery)}</p>
        </div>
      `,
        )
        .join("");
    }

    document.querySelectorAll<HTMLButtonElement>(".cds-tab").forEach((tab) => {
      const selected = tab.dataset.filter === activeFilter;
      tab.setAttribute("aria-selected", String(selected));
      tab.classList.toggle("cds-tab-active", selected);
      tab.classList.toggle("cds-tab-inactive", !selected);
    });
  };

  document.querySelectorAll<HTMLButtonElement>(".cds-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const f = tab.dataset.filter as Discipline | undefined;
      if (f) {
        activeFilter = f;
        renderFiltered();
      }
    });
  });

  renderFiltered();
}

document.addEventListener("DOMContentLoaded", initPortfolio);
