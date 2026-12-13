(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const header = document.getElementById("site-header");
  const themeToggle = document.getElementById("theme-toggle");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("sr-portfolio-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  const savedTheme = localStorage.getItem("sr-portfolio-theme");
  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "Dark rose theme enabled" : "Blush light theme enabled");
    });
  }

  function updateHeaderState() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  function setDrawerOpen(isOpen) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.hidden = !isOpen;
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      setDrawerOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
  }

  const codeTabs = document.querySelectorAll(".code-tab");
  const panelPreview = document.getElementById("panel-preview");
  const panelSource = document.getElementById("panel-source");
  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((btn) => {
        const active = btn.dataset.tab === target;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      if (panelPreview && panelSource) {
        panelPreview.hidden = target !== "preview";
        panelSource.hidden = target !== "source";
      }
    });
  });

  function updateCairoClock() {
    const clockEl = document.getElementById("cairo-time");
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: true
      }).format(new Date());
    } catch {
      clockEl.textContent = "EET";
    }
  }
  updateCairoClock();
  setInterval(updateCairoClock, 30000);

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.innerHTML = data.skills.map((group) => `
      <article class="skill-card reveal">
        <div class="skill-card-head">
          <h3>${escapeHtml(group.category)}</h3>
          <p>${escapeHtml(group.summary)}</p>
        </div>
        <ul class="skill-list">
          ${group.items.map((item) => `
            <li>
              <div class="skill-row-head">
                <span>${escapeHtml(item.name)}</span>
                <span class="skill-pct">${item.level}%</span>
              </div>
              <div class="skill-track" role="progressbar" aria-valuenow="${item.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(item.name)} proficiency">
                <div class="skill-fill" style="width: ${item.level}%"></div>
              </div>
            </li>`).join("")}
        </ul>
      </article>`).join("");
  }

  function renderProjects(filter = "all") {
    const grid = document.getElementById("projects-grid");
    const countEl = document.getElementById("projects-count");
    if (!grid) return;
    const filtered = filter === "all" ? data.projects : data.projects.filter((p) => p.category === filter);
    if (countEl) countEl.textContent = `Showing ${filtered.length} of ${data.projects.length} featured projects`;
    grid.innerHTML = filtered.map((project) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} interface preview" />
        </div>
        <div class="project-body">
          <div class="project-meta"><span>${escapeHtml(project.categoryLabel)}</span><span class="project-year">${escapeHtml(project.year)}</span></div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.shortDescription)}</p>
          <div class="tech-tags">${project.tech.map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join("")}</div>
          <div class="project-actions">
            <button type="button" class="btn btn-secondary btn-sm open-case-study" data-project-id="${escapeHtml(project.id)}">Case Study</button>
            <div class="project-links">
              <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Live &nearr;</a>
              <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </article>`).join("");
    grid.querySelectorAll(".open-case-study").forEach((btn) => {
      btn.addEventListener("click", () => {
        const project = data.projects.find((p) => p.id === btn.dataset.projectId);
        if (project) openProjectModal(project, btn);
      });
    });
  }

  const projectFilters = document.getElementById("project-filters");
  if (projectFilters) {
    projectFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      projectFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.filter || "all");
    });
  }

  const modalBackdrop = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusedTrigger = null;

  function openProjectModal(project, triggerEl) {
    if (!modalBackdrop) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    document.getElementById("modal-meta").textContent = `${project.categoryLabel} · ${project.year}`;
    document.getElementById("modal-title").textContent = project.title;
    const img = document.getElementById("modal-image");
    img.src = project.image;
    img.alt = `${project.title} full interface preview`;
    document.getElementById("modal-description").textContent = project.shortDescription;
    document.getElementById("modal-metrics").innerHTML = project.metrics.map((m) => `<div class="modal-metric"><dt>${escapeHtml(m.label)}</dt><dd>${escapeHtml(m.value)}</dd></div>`).join("");
    document.getElementById("modal-highlights").innerHTML = project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    document.getElementById("modal-tech").innerHTML = project.tech.map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join("");
    document.getElementById("modal-live-link").href = project.liveUrl;
    document.getElementById("modal-repo-link").href = project.repoUrl;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") lastFocusedTrigger.focus();
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeProjectModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeProjectModal(); });

  function renderTimeline(filter = "all") {
    const list = document.getElementById("timeline-list");
    if (!list) return;
    const entries = filter === "all" ? data.timeline : data.timeline.filter((item) => item.type === filter);
    list.innerHTML = entries.map((entry) => `
      <li class="timeline-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-card">
          <div class="timeline-top"><h3 class="timeline-role">${escapeHtml(entry.role)}</h3><span class="timeline-period">${escapeHtml(entry.period)}</span></div>
          <p class="timeline-org">${escapeHtml(entry.organization)} &middot; ${escapeHtml(entry.location)}</p>
          <p class="timeline-summary">${escapeHtml(entry.summary)}</p>
          <ul class="timeline-points">${entry.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
        </div>
      </li>`).join("");
  }

  const timelineFilters = document.getElementById("timeline-filters");
  if (timelineFilters) {
    timelineFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      timelineFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderTimeline(btn.dataset.timeline || "all");
    });
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid) return;
    grid.innerHTML = data.testimonials.map((item) => `
      <figure class="testimonial-card reveal">
        <div><span class="quote-mark" aria-hidden="true">&ldquo;</span><blockquote class="testimonial-text">${escapeHtml(item.quote)}</blockquote></div>
        <figcaption class="testimonial-author">
          <span class="author-avatar" aria-hidden="true">${escapeHtml(item.initials)}</span>
          <div><p class="author-name">${escapeHtml(item.author)}</p><p class="author-role">${escapeHtml(item.role)}, ${escapeHtml(item.company)}</p></div>
        </figcaption>
      </figure>`).join("");
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
        showToast("Email copied to clipboard");
        setTimeout(() => { copyEmailBtn.textContent = "Copy Email"; }, 2000);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;
    const field = input.closest(".form-field");
    if (field) field.classList.toggle("has-error", Boolean(message));
    errorEl.textContent = message;
  }

  function validateForm() {
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    let valid = true;
    if (name.length < 2) { setFieldError("contact-name", "error-name", "Please enter your name (at least 2 characters)."); valid = false; } else { setFieldError("contact-name", "error-name", ""); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError("contact-email", "error-email", "Please enter a valid email address."); valid = false; } else { setFieldError("contact-email", "error-email", ""); }
    if (message.length < 10) { setFieldError("contact-message", "error-message", "Please share a short message (at least 10 characters)."); valid = false; } else { setFieldError("contact-message", "error-message", ""); }
    return valid;
  }

  if (contactForm) {
    ["contact-name", "contact-email", "contact-message"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", () => { if (el.closest(".form-field")?.classList.contains("has-error")) validateForm(); });
    });
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm()) return;
      const name = document.getElementById("contact-name").value.trim();
      const topic = document.getElementById("contact-topic").value;
      if (formStatus) {
        formStatus.textContent = `Thanks, ${name}! Your "${topic}" message is ready. Saeed will get back to you shortly.`;
        formStatus.hidden = false;
      }
      showToast("Message sent successfully");
      contactForm.reset();
    });
  }

  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const sections = Array.from(document.querySelectorAll("main section[id]")).filter((s) => s.id !== "top");
    const navLinks = Array.from(document.querySelectorAll(".main-nav .nav-link"));
    if (sections.length && navLinks.length) {
      const updateActiveNav = () => {
        const scrollMarker = window.scrollY + 140;
        let currentId = "";
        sections.forEach((section) => { if (section.offsetTop <= scrollMarker) currentId = section.id; });
        navLinks.forEach((link) => { link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`); });
      };
      window.addEventListener("scroll", updateActiveNav, { passive: true });
      updateActiveNav();
    }
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  renderSkills();
  renderProjects("all");
  renderTimeline("all");
  renderTestimonials();
  initObservers();
})();
