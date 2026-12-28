/* ==========================================================================
   PORTFOLIO CONTENT (EDIT ALL TEXT, LINKS & ITEMS HERE)
   All visible text across the portfolio is controlled by this single object.
   ========================================================================== */
const PORTFOLIO_CONTENT = {
  profile: {
    name: "Aravinth Kumar G",
    firstName: "ARAVINTH",
    lastName: "KUMAR G",
    role: "Software Test Engineer",
    specialties: "Playwright • JavaScript • Postman API • Manual Testing",
    availability: "Available for QA / SDET Roles",
    locationShort: "Coimbatore, IN",
    locationFull: "Coimbatore, Tamil Nadu, India • Open to Remote & Relocation",
    intro:
      "Testing a multi-module Real Estate CRM at Realiti.io—combining Playwright automation, Postman API checks, and structured manual testing so every release ships clean.",
    avatar: "assets/images/profile.jpg",
    avatarFallback: "assets/images/profile-avatar.svg",
    resumeUrl: "assets/resume/Aravinth_Kumar_Resume.pdf",
    email: "aravinthkumar.guna@gmail.com",
    phoneDisplay: "+91 93615 05487",
    phoneHref: "+919361505487",
    githubUrl: "https://github.com/Aravinth-Kumar-G",
    linkedinUrl: "https://www.linkedin.com/in/aravinth-guna/",
  },

  about: {
    kicker: "About Me",
    headlineStart: "Engineering",
    headlineItalic: "reliability",
    headlineEnd: "across modern web platforms.",
    statement:
      "I bridge manual quality thinking with scalable browser and API automation—catching defects early before they ever reach production.",
    bio:
      "With 2+ years of hands-on QA experience in Agile Scrum environments, I design test plans from business requirements, build maintainable Playwright Page Object Model suites in JavaScript, validate backend microservices in Postman, and benchmark concurrency with Apache JMeter.",
    metrics: [
      { value: "2+", label: "Years QA Experience" },
      { value: "150+", label: "Playwright Tests Built" },
      { value: "300+", label: "Defects Resolved" },
      { value: "~60%", label: "Regression Effort Cut" },
    ],
  },

  skills: {
    kicker: "Capabilities",
    titleStart: "Technical",
    titleItalic: "Toolkit",
    lede: "Frameworks, tools, and testing practices used daily to validate end-to-end SaaS workflows.",
    groups: [
      {
        title: "Automation Testing",
        description:
          "Maintainable end-to-end browser suites architected with Page Object Model patterns and cross-browser execution.",
        items: [
          { name: "Playwright", core: true },
          { name: "JavaScript (ES6+)", core: true },
          { name: "Page Object Model (POM)", core: true },
          { name: "Cross-Browser Testing", core: false },
          { name: "Regression Automation", core: false },
        ],
      },
      {
        title: "Manual Testing",
        description:
          "Structured test design, Requirement Traceability Matrices, exploratory checks, and full defect life cycle ownership.",
        items: [
          { name: "Functional Testing", core: true },
          { name: "Regression & Smoke", core: false },
          { name: "Sanity & Integration", core: false },
          { name: "End-to-End UI Testing", core: false },
          { name: "Test Plan & RTM Design", core: false },
          { name: "Defect Life Cycle", core: false },
        ],
      },
      {
        title: "API Testing",
        description:
          "Pre-UI backend verification, JSON response & schema validation, and multi-user concurrency benchmarks.",
        items: [
          { name: "Postman", core: true },
          { name: "REST API Testing", core: true },
          { name: "JSON Schema Validation", core: false },
          { name: "Apache JMeter", core: true },
          { name: "Load & Concurrency Testing", core: false },
        ],
      },
      {
        title: "Tools",
        description:
          "Version-controlled test repositories and sprint delivery alongside engineering teams.",
        items: [
          { name: "Git & GitLab", core: true },
          { name: "Agile Scrum", core: false },
          { name: "SDLC & STLC", core: false },
        ],
      },
    ],
    marquee: [
      "Playwright",
      "JavaScript ES6+",
      "Page Object Model",
      "Postman REST API",
      "Apache JMeter",
      "GitLab",
      "Manual Testing",
      "Agile Scrum",
    ],
  },

  experience: {
    kicker: "Execution History",
    titleStart: "Work",
    titleItalic: "Experience",
    lede: "Delivering quality assurance and test automation inside a fast-moving SaaS product team.",
    items: [
      {
        period: "Sep 2024 — Present",
        company: "Realiti.io",
        domain: "Multi-Module Real Estate CRM / SaaS Platform",
        status: "Current Role",
        role: "Software Test Engineer",
        highlights: [
          "Developed 150+ automated regression test cases in Playwright (JavaScript) on a reusable Page Object Model framework, reducing manual regression effort by ~60%.",
          "Reported, tracked, and verified 300+ defects through the complete defect life cycle prior to production releases.",
          "Validated backend data integrity with Postman REST API tests ahead of UI regression runs to catch integration issues early.",
          "Executed functional, smoke, sanity, integration, end-to-end, and cross-browser testing across Lead, Project, Property Unit, Booking, Customer, Reports, and RBAC modules.",
          "Worked with developers and product owners across Agile Scrum sprints, writing test plans, test cases, and Requirement Traceability Matrices.",
        ],
        tools: ["Playwright", "JavaScript", "Postman", "JMeter", "GitLab", "Agile Scrum"],
      },
    ],
  },

  projects: {
    kicker: "SPOTLIGHT",
    titleStart: "Featured",
    titleItalic: "Project",
    lede: "End-to-end quality assurance and test automation for an enterprise real estate CRM platform.",
    domain: "Real Estate • CRM",
    role: "Software Tester",
    title: "Real Estate CRM Application",
    description:
      "A web-based CRM platform designed to manage real estate business operations and customer workflows.",
    technologies: ["Playwright", "JavaScript", "Postman", "JMeter"],
    modules: [
      {
        name: "Leads Management",
        scope:
          "Validated through functional test cases, end-to-end user flows, Playwright automation scripts, Postman REST API checks, and release regression testing.",
      },
      {
        name: "Stocks Management",
        scope:
          "Verified property stock availability, unit status transitions, inventory updates, and backend API data consistency before releases.",
      },
      {
        name: "Pipeline Management",
        scope:
          "Tested deal stage workflows, status validations, role-based actions, and end-to-end regression scenarios across releases.",
      },
      {
        name: "Reports",
        scope:
          "Validated report filtering, dashboard calculations against API responses, and export accuracy prior to production release.",
      },
    ],
    deliverablesKicker: "QA DELIVERABLES",
    deliverablesTitle: "My Contributions",
    contributions: [
      "Performed functional and end-to-end testing.",
      "Designed and executed test cases.",
      "Automated application workflows using Playwright and JavaScript.",
      "Validated API responses using Postman.",
      "Performed regression testing before releases.",
      "Identified and reported application defects.",
      "Tested newly developed features before production release.",
    ],
    layers: [
      { name: "UI & E2E Layer", stack: "Playwright + JavaScript (POM)" },
      { name: "API Layer", stack: "Postman + REST + JSON" },
      { name: "Release Gate", stack: "Functional + Regression + JMeter" },
    ],
  },

  achievements: {
    kicker: "Credentials & Milestones",
    titleStart: "Achievements &",
    titleItalic: "Education",
    lede: "Verified engineering impact, professional certification, and academic foundation.",
    items: [
      {
        type: "Engineering Impact",
        year: "2024 — Present",
        title: "~60% Faster Regression Cycles & 300+ Defects Caught",
        organization: "Realiti.io — Real Estate CRM",
        description:
          "Built 150+ Playwright automated regression tests and tracked 300+ defects through full resolution, strengthening production release reliability.",
      },
      {
        type: "Professional Certification",
        year: "Certified",
        title: "Selenium Automation Testing (Java) & Manual Testing",
        organization: "Skillzin Technology",
        description:
          "Intensive practical training covering SDLC, STLC, test design techniques, defect life cycle management, and WebDriver automation fundamentals.",
      },
      {
        type: "Undergraduate Degree",
        year: "Engineering",
        title: "B.E. in Mechanical Engineering",
        organization: "J.K.K.N College of Engineering and Technology",
        description:
          "Built disciplined root-cause analysis, systems thinking, and structured problem-solving applied daily to software quality engineering.",
      },
    ],
  },

  contact: {
    kicker: "Get In Touch",
    headlineStart: "Let's build",
    headlineItalic: "reliable",
    headlineEnd: "software.",
    sub: "Open to Software Test Engineer, QA Automation, and SDET roles. Available for remote opportunities or relocation.",
  },
};

/* ==========================================================================
   RENDERING, MOTION & INTERACTIVITY
   ========================================================================== */
document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  const ICONS = {
    arrowDown: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>`,
    download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
    module: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    layer: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  async function copyText(text) {
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(temp);
    }
    return copied;
  }

  function sectionHeaderHtml(kicker, titleStart, titleItalic, lede, headingId) {
    return `
      <div class="section-header">
        <div>
          <div class="section-index-row reveal">
            <span class="section-kicker">${esc(kicker)}</span>
            <span class="section-rule" aria-hidden="true"></span>
          </div>
          <h2 class="section-title reveal" style="--delay: 90ms;" id="${esc(headingId)}">
            <span class="line-mask">
              <span class="line-mask-inner">${esc(titleStart)} <em class="serif-em">${esc(titleItalic)}</em></span>
            </span>
          </h2>
        </div>
        <p class="section-lede reveal" style="--delay: 160ms;">${esc(lede)}</p>
      </div>
    `;
  }

  function renderHero() {
    const { profile } = PORTFOLIO_CONTENT;
    const container = document.getElementById("home");
    if (!container) return;

    container.innerHTML = `
      <div class="container">
        <div class="hero-layout">
          <div class="hero-copy">
            <div class="hero-meta-bar hero-animate" style="--delay: 80ms;">
              <span class="status-pill">
                <span class="status-pill-dot" aria-hidden="true"></span>
                ${esc(profile.availability)}
              </span>
              <span class="hero-coord mono">${esc(profile.locationShort)}</span>
            </div>

            <h1 class="hero-title" id="hero-title">
              <span class="hero-title-mask">
                <span class="hero-title-line" style="--delay: 140ms;">${esc(profile.firstName)}</span>
              </span>
              <span class="hero-title-mask">
                <span class="hero-title-line" style="--delay: 240ms;">${esc(profile.lastName)}</span>
              </span>
            </h1>

            <div class="hero-role-row hero-animate" style="--delay: 340ms;">
              <p class="hero-role">${esc(profile.role)}</p>
              <span class="hero-specialty">${esc(profile.specialties)}</span>
            </div>

            <p class="hero-intro hero-animate" style="--delay: 420ms;">${esc(profile.intro)}</p>

            <div class="hero-actions hero-animate" style="--delay: 500ms;">
              <a href="#contact" class="pill-btn pill-btn--solid" data-magnetic>
                <span>Contact Me</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${esc(profile.resumeUrl)}" download class="pill-btn pill-btn--outline" data-magnetic>
                ${ICONS.download}
                <span>Download Resume</span>
              </a>
            </div>

            <a href="#about" class="hero-scroll-cue hero-animate" style="--delay: 600ms;">
              ${ICONS.arrowDown}
              <span>Scroll to explore</span>
            </a>
          </div>

          <div class="hero-visual">
            <figure class="portrait-frame" id="hero-portrait" data-tilt="subtle">
              <img
                src="${esc(profile.avatar)}"
                alt="Studio portrait of ${esc(profile.name)}, ${esc(profile.role)}"
                class="portrait-img"
                width="900"
                height="1125"
                onerror="this.onerror=null;this.src='${esc(profile.avatarFallback)}';"
              />
              <figcaption class="portrait-caption">
                <span>${esc(profile.name)}</span>
                <span>${esc(profile.role)}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    `;
  }

  function renderAbout() {
    const { about } = PORTFOLIO_CONTENT;
    const section = document.getElementById("about");
    if (!section) return;

    const metricsHtml = about.metrics
      .map(
        (m, idx) => `
        <div class="metric-cell reveal" style="--delay: ${idx * 80}ms;">
          <span class="metric-num" data-count-value="${esc(m.value)}">${esc(m.value)}</span>
          <span class="metric-lbl">${esc(m.label)}</span>
        </div>`
      )
      .join("");

    section.innerHTML = `
      <div class="container">
        ${sectionHeaderHtml(
          about.kicker,
          about.headlineStart,
          about.headlineItalic,
          about.headlineEnd,
          "about-heading"
        )}

        <div class="about-layout">
          <p class="about-statement reveal">${esc(about.statement)}</p>
          <div class="about-body-col reveal" style="--delay: 140ms;">
            <p class="about-paragraph">${esc(about.bio)}</p>
            <div>
              <a href="#projects" class="pill-btn pill-btn--outline" data-magnetic>
                <span>Explore Test Suites</span>
                ${ICONS.arrowUpRight}
              </a>
            </div>
          </div>
        </div>

        <div class="about-metrics reveal" id="about-metrics" aria-label="Key quality assurance metrics">
          ${metricsHtml}
        </div>
      </div>
    `;
  }

  function renderSkills() {
    const { skills } = PORTFOLIO_CONTENT;
    const section = document.getElementById("skills");
    if (!section) return;

    const bandsHtml = skills.groups
      .map(
        (group, idx) => `
        <article class="skill-band reveal" style="--delay: ${idx * 80}ms;">
          <div class="skill-band-left">
            <h3 class="skill-band-title">${esc(group.title)}</h3>
          </div>
          <div class="skill-band-right">
            <p class="skill-band-desc">${esc(group.description)}</p>
            <div class="skill-pills">
              ${group.items
                .map(
                  (item, pIdx) =>
                    `<span class="skill-pill${item.core ? " is-core" : ""}" style="--pill-delay: ${pIdx * 55}ms;">${esc(item.name)}</span>`
                )
                .join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    const marqueeItems = skills.marquee
      .map(
        (word) =>
          `<span class="marquee-item">${esc(word)} <span class="marquee-dot" aria-hidden="true">•</span></span>`
      )
      .join("");

    section.innerHTML = `
      <div class="container">
        ${sectionHeaderHtml(
          skills.kicker,
          skills.titleStart,
          skills.titleItalic,
          skills.lede,
          "skills-heading"
        )}
        <div class="skills-editorial">${bandsHtml}</div>
      </div>

      <div class="marquee-strip" aria-hidden="true">
        <div class="marquee-track">${marqueeItems}</div>
        <div class="marquee-track">${marqueeItems}</div>
      </div>
    `;
  }

  function renderExperience() {
    const { experience } = PORTFOLIO_CONTENT;
    const section = document.getElementById("experience");
    if (!section) return;

    const cardsHtml = experience.items
      .map(
        (exp) => `
        <article class="exp-card reveal">
          <div class="exp-aside">
            <span class="exp-period">${esc(exp.period)}</span>
            <h3 class="exp-company">${esc(exp.company)}</h3>
            <p class="exp-domain">${esc(exp.domain)}</p>
            <span class="exp-status">
              <span class="cta-dot" aria-hidden="true"></span>
              ${esc(exp.status)}
            </span>
          </div>

          <div>
            <h4 class="exp-role-title">${esc(exp.role)}</h4>
            <ul class="exp-list">
              ${exp.highlights
                .map((h, i) => `<li style="--item-delay: ${i * 95}ms;">${esc(h)}</li>`)
                .join("")}
            </ul>
            <div class="exp-stack">
              ${exp.tools.map((t) => `<span class="skill-pill">${esc(t)}</span>`).join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    section.innerHTML = `
      <div class="container">
        ${sectionHeaderHtml(
          experience.kicker,
          experience.titleStart,
          experience.titleItalic,
          experience.lede,
          "experience-heading"
        )}
        <div class="exp-layout">${cardsHtml}</div>
      </div>
    `;
  }

  function renderProjects() {
    const { projects } = PORTFOLIO_CONTENT;
    const section = document.getElementById("projects");
    if (!section) return;

    const firstMod = projects.modules[0];

    const modulesHtml = projects.modules
      .map(
        (mod, idx) => `
        <button
          type="button"
          class="module-btn${idx === 0 ? " is-active" : ""}"
          data-module-index="${idx}"
          aria-pressed="${idx === 0 ? "true" : "false"}"
        >
          <span class="module-btn-left">
            ${ICONS.module}
            <span>${esc(mod.name)}</span>
          </span>
          <span class="module-btn-arrow" aria-hidden="true">&rsaquo;</span>
        </button>`
      )
      .join("");

    const contributionsHtml = projects.contributions
      .map(
        (item, idx) => `
        <li style="--item-delay: ${idx * 70}ms;">
          <span class="contrib-check">${ICONS.check}</span>
          <span>${esc(item)}</span>
        </li>`
      )
      .join("");

    const layersHtml = projects.layers
      .map(
        (layer) => `
        <div class="layer-row">
          <span class="layer-name">
            ${ICONS.layer}
            <span>${esc(layer.name)}</span>
          </span>
          <span class="layer-stack">${esc(layer.stack)}</span>
        </div>`
      )
      .join("");

    section.innerHTML = `
      <div class="container">
        ${sectionHeaderHtml(
          projects.kicker,
          projects.titleStart,
          projects.titleItalic,
          projects.lede,
          "projects-heading"
        )}

        <div class="featured-project-grid">
          <article class="featured-project-panel reveal">
            <div class="project-meta-row">
              <span class="project-domain-pill">${esc(projects.domain)}</span>
              <span class="project-role-text">Role: <strong>${esc(projects.role)}</strong></span>
            </div>

            <div>
              <h3 class="featured-project-title">${esc(projects.title)}</h3>
              <p class="featured-project-desc" style="margin-top: 10px;">${esc(projects.description)}</p>
            </div>

            <div class="project-block">
              <span class="project-sublabel">Technologies Used</span>
              <div class="project-tags">
                ${projects.technologies
                  .map((tech) => `<span class="skill-pill is-core">${esc(tech)}</span>`)
                  .join("")}
              </div>
            </div>

            <div class="project-block">
              <span class="project-sublabel">Testing Modules Covered</span>
              <div class="module-grid" id="project-module-grid">${modulesHtml}</div>
            </div>

            <div class="qa-scope-box" aria-live="polite">
              <span class="qa-scope-label">QA Scope</span>
              <p class="qa-scope-text" id="qa-scope-text">
                <strong>${esc(firstMod.name)}</strong> — ${esc(firstMod.scope)}
              </p>
            </div>
          </article>

          <article class="featured-deliverables-panel reveal" style="--delay: 110ms;">
            <div>
              <span class="deliverables-kicker">${esc(projects.deliverablesKicker)}</span>
              <h3 class="deliverables-heading">${esc(projects.deliverablesTitle)}</h3>
            </div>

            <ul class="contribution-list">${contributionsHtml}</ul>

            <div class="layer-list">${layersHtml}</div>
          </article>
        </div>
      </div>
    `;

    const moduleGrid = document.getElementById("project-module-grid");
    const scopeText = document.getElementById("qa-scope-text");
    if (moduleGrid && scopeText) {
      moduleGrid.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-module-index]");
        if (!btn) return;
        const idx = Number(btn.getAttribute("data-module-index"));
        const mod = projects.modules[idx];
        if (!mod) return;

        moduleGrid.querySelectorAll(".module-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        scopeText.innerHTML = `<strong>${esc(mod.name)}</strong> — ${esc(mod.scope)}`;
      });
    }
  }

  function renderAchievements() {
    const { achievements } = PORTFOLIO_CONTENT;
    const section = document.getElementById("achievements");
    if (!section) return;

    const cardsHtml = achievements.items
      .map(
        (item, idx) => `
        <article class="achievement-card reveal" style="--delay: ${idx * 100}ms;">
          <div>
            <div class="achievement-top">
              <span class="achievement-type">${esc(item.type)}</span>
              <span class="achievement-year">${esc(item.year)}</span>
            </div>
            <h3 class="achievement-title" style="margin-top: 14px;">${esc(item.title)}</h3>
            <p class="achievement-org">${esc(item.organization)}</p>
          </div>
          <p class="achievement-desc">${esc(item.description)}</p>
        </article>`
      )
      .join("");

    section.innerHTML = `
      <div class="container">
        ${sectionHeaderHtml(
          achievements.kicker,
          achievements.titleStart,
          achievements.titleItalic,
          achievements.lede,
          "achievements-heading"
        )}
        <div class="achievements-grid">${cardsHtml}</div>
      </div>
    `;
  }

  function getCoimbatoreTime() {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
    } catch {
      return "--:--";
    }
  }

  function renderContact() {
    const { profile, contact } = PORTFOLIO_CONTENT;
    const section = document.getElementById("contact");
    if (!section) return;

    section.innerHTML = `
      <div class="container">
        <div class="section-index-row reveal" style="margin-bottom: 18px;">
          <span class="section-kicker">${esc(contact.kicker)}</span>
          <span class="section-rule" aria-hidden="true"></span>
        </div>

        <div class="contact-layout">
          <div class="reveal">
            <h2 class="contact-headline" id="contact-heading">
              ${esc(contact.headlineStart)} <em class="serif-em">${esc(contact.headlineItalic)}</em> ${esc(contact.headlineEnd)}
            </h2>
            <p class="contact-sub">${esc(contact.sub)}</p>

            <div class="contact-cta-row">
              <a href="mailto:${esc(profile.email)}" class="pill-btn pill-btn--solid" data-magnetic>
                <span>Send Email</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${esc(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--outline" data-magnetic>
                <span>LinkedIn</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${esc(profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn--outline" data-magnetic>
                <span>GitHub</span>
                ${ICONS.arrowUpRight}
              </a>
              <a href="${esc(profile.resumeUrl)}" download class="pill-btn pill-btn--outline" data-magnetic>
                ${ICONS.download}
                <span>Resume</span>
              </a>
            </div>
          </div>

          <div class="contact-details-card reveal" style="--delay: 140ms;">
            <div class="contact-item">
              <span class="contact-item-label">Email</span>
              <div class="contact-item-row">
                <a href="mailto:${esc(profile.email)}" class="contact-item-val">${esc(profile.email)}</a>
                <button type="button" class="copy-btn" id="copy-email-btn">Copy</button>
              </div>
            </div>

            <div class="contact-item">
              <span class="contact-item-label">Phone</span>
              <a href="tel:${esc(profile.phoneHref)}" class="contact-item-val">${esc(profile.phoneDisplay)}</a>
            </div>

            <div class="contact-item">
              <span class="contact-item-label">Location &amp; Local Time</span>
              <div class="contact-item-row">
                <span class="contact-item-val">${esc(profile.locationFull)}</span>
                <span class="mono" style="font-size: 0.78rem; color: var(--accent);" id="local-time">${esc(getCoimbatoreTime())} IST</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const ok = await copyText(profile.email);
        if (ok) {
          copyBtn.textContent = "Copied!";
          showToast("Email copied to clipboard");
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 2000);
        } else {
          showToast(profile.email);
        }
      });
    }

    setInterval(() => {
      const timeEl = document.getElementById("local-time");
      if (timeEl) timeEl.textContent = `${getCoimbatoreTime()} IST`;
    }, 30000);
  }

  function renderFooter() {
    const { profile } = PORTFOLIO_CONTENT;
    const footer = document.getElementById("footer-inner");
    const mobileMeta = document.getElementById("mobile-drawer-meta");
    const year = new Date().getFullYear();

    if (mobileMeta) {
      mobileMeta.innerHTML = `
        <span>${esc(profile.locationFull)}</span>
        <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
      `;
    }

    if (!footer) return;
    footer.innerHTML = `
      <p>&copy; ${year} ${esc(profile.name)} — ${esc(profile.role)}</p>
      <nav class="footer-nav" aria-label="Footer navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#achievements">Achievements</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#home" class="footer-top-link">Back to top ↑</a>
    `;
  }

  function setupNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    const desktopLinks = document.querySelectorAll(".desktop-nav .nav-link");
    const portrait = document.getElementById("hero-portrait");

    mobileLinks.forEach((link, idx) => {
      link.style.setProperty("--nav-delay", `${idx * 45}ms`);
    });

    function setMenuOpen(open) {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      const label = menuToggle.querySelector(".menu-toggle-text");
      if (label) label.textContent = open ? "CLOSE" : "MENU";

      if (open) {
        mobileDrawer.hidden = false;
        requestAnimationFrame(() => mobileDrawer.classList.add("is-open"));
        document.body.style.overflow = "hidden";
      } else {
        mobileDrawer.classList.remove("is-open");
        document.body.style.overflow = "";
        setTimeout(() => {
          if (!mobileDrawer.classList.contains("is-open")) {
            mobileDrawer.hidden = true;
          }
        }, reducedMotion ? 0 : 320);
      }
    }

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !mobileDrawer.hidden) {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });
    }

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    let ticking = false;

    function onScrollFrame() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (header) {
        header.classList.toggle("scrolled", scrollY > 24);
      }

      if (progress && docHeight > 0) {
        const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
        progress.style.transform = `scaleX(${ratio})`;
      }

      // Smooth scroll parallax on hero portrait
      if (portrait && !reducedMotion && scrollY < window.innerHeight * 1.2) {
        const shift = Math.min(36, scrollY * 0.08);
        portrait.style.setProperty("--py", `${shift}px`);
      }

      const probe = scrollY + 180;
      let currentId = sections[0]?.id || "home";
      for (const sec of sections) {
        if (probe >= sec.offsetTop) {
          currentId = sec.id;
        }
      }

      [...desktopLinks, ...mobileLinks].forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(onScrollFrame);
          ticking = true;
        }
      },
      { passive: true }
    );
    onScrollFrame();
  }

  function animateMetricCount(el) {
    const raw = el.getAttribute("data-count-value") || el.textContent.trim();
    const match = raw.match(/^([^0-9]*)(\d+)(.*)$/);
    if (!match || reducedMotion) return;

    const prefix = match[1];
    const target = Number(match[2]);
    const suffix = match[3];
    const duration = 1000;
    const start = performance.now();

    function step(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = raw;
      }
    }
    requestAnimationFrame(step);
  }

  function setupScrollReveals() {
    const targets = document.querySelectorAll(".reveal, .mask-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "about-metrics") {
              entry.target.querySelectorAll("[data-count-value]").forEach(animateMetricCount);
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setupInteractiveMotion() {
    if (!canHover || reducedMotion) return;

    document.addEventListener(
      "mousemove",
      (event) => {
        const xPct = ((event.clientX / window.innerWidth) * 100).toFixed(2);
        const yPct = ((event.clientY / window.innerHeight) * 100).toFixed(2);
        document.documentElement.style.setProperty("--mx", `${xPct}%`);
        document.documentElement.style.setProperty("--my", `${yPct}%`);
      },
      { passive: true }
    );

    document.querySelectorAll("[data-tilt]").forEach((el) => {
      const strength = el.getAttribute("data-tilt") === "subtle" ? 5 : 8;

      el.addEventListener("mousemove", (event) => {
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = ((0.5 - py) * strength).toFixed(2);
        const ry = ((px - 0.5) * strength).toFixed(2);

        el.style.setProperty("--rx", `${rx}deg`);
        el.style.setProperty("--ry", `${ry}deg`);
        el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
      });

      el.addEventListener("mouseleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });

    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("mousemove", (event) => {
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.setProperty("--tx", `${dx.toFixed(1)}px`);
        btn.style.setProperty("--ty", `${dy.toFixed(1)}px`);
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.setProperty("--tx", "0px");
        btn.style.setProperty("--ty", "0px");
      });
    });
  }

  function setupCustomCursor() {
    const ring = document.getElementById("cursor-ring");
    const label = document.getElementById("cursor-label");
    if (!ring || !label || !canHover || reducedMotion) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let active = false;

    function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (active) requestAnimationFrame(loop);
    }

    document.addEventListener("mousemove", (event) => {
      mx = event.clientX;
      my = event.clientY;
      if (!active) {
        active = true;
        rx = mx;
        ry = my;
        ring.classList.add("is-active");
        requestAnimationFrame(loop);
      }
    });

    document.addEventListener("mouseleave", () => {
      active = false;
      ring.classList.remove("is-active");
    });

    document.addEventListener("mouseover", (event) => {
      const proj = event.target.closest('[data-cursor="project"]');
      const interactive = event.target.closest("a, button");
      if (proj) {
        label.textContent = "VIEW";
        ring.classList.add("is-project");
        ring.classList.remove("is-hover");
      } else if (interactive) {
        label.textContent = "";
        ring.classList.add("is-hover");
        ring.classList.remove("is-project");
      } else {
        label.textContent = "";
        ring.classList.remove("is-hover", "is-project");
      }
    });
  }

  renderHero();
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjects();
  renderAchievements();
  renderContact();
  renderFooter();
  setupNavigationAndScroll();
  setupScrollReveals();
  setupInteractiveMotion();
  setupCustomCursor();
});
