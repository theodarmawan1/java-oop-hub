/* =========================================================
   JavaOOP Hub — Interactive Documentation Engine
   ========================================================= */

(function () {
  const sessions = (window.JAVA_SESSIONS || []).sort((a, b) => a.id - b.id);
  const STORAGE_COMPLETED = "javaoop_completed_sessions_v1";
  const STORAGE_THEME = "javaoop_theme_v1";

  let completedSet = new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED) || "[]"));
  let currentView = "overview"; // "overview" or session id (number)

  // DOM Elements
  const sidebarNav = document.getElementById("sidebarNav");
  const mainContent = document.getElementById("mainContent");
  const tocSidebar = document.getElementById("tocSidebar");
  const tocList = document.getElementById("tocList");
  const navOverview = document.getElementById("navOverview");
  const progressText = document.getElementById("progressText");
  const progressMiniFill = document.getElementById("progressMiniFill");
  const themeToggle = document.getElementById("themeToggle");
  const sunIcon = document.getElementById("sunIcon");
  const moonIcon = document.getElementById("moonIcon");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const menuToggle = document.getElementById("menuToggle");

  /* ================= Java Syntax Highlighter ================= */
  const JAVA_KEYWORDS = new Set([
    "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char",
    "class", "const", "continue", "default", "do", "double", "else", "enum",
    "extends", "final", "finally", "float", "for", "goto", "if", "implements",
    "import", "instanceof", "int", "interface", "long", "native", "new",
    "package", "private", "protected", "public", "record", "return", "short",
    "static", "strictfp", "super", "switch", "synchronized", "this", "throw",
    "throws", "transient", "try", "var", "void", "volatile", "while", "yield",
    "true", "false", "null"
  ]);

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightJava(code) {
    // Tokenizer regex: comments, strings/chars, annotations, numbers, identifiers
    const tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?[lLfFdD]?\b|\b[A-Za-z_]\w*\b)/g;
    let out = "";
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(code)) !== null) {
      out += escapeHtml(code.slice(lastIndex, match.index));
      const token = match[0];

      if (token.startsWith("//") || token.startsWith("/*")) {
        out += `<span class="syn-com">${escapeHtml(token)}</span>`;
      } else if (token.startsWith('"') || token.startsWith("'")) {
        out += `<span class="syn-str">${escapeHtml(token)}</span>`;
      } else if (token.startsWith("@")) {
        out += `<span class="syn-ann">${escapeHtml(token)}</span>`;
      } else if (/^\d/.test(token)) {
        out += `<span class="syn-num">${escapeHtml(token)}</span>`;
      } else if (JAVA_KEYWORDS.has(token)) {
        out += `<span class="syn-kw">${escapeHtml(token)}</span>`;
      } else if (/^[A-Z]/.test(token)) {
        out += `<span class="syn-type">${escapeHtml(token)}</span>`;
      } else {
        // Check if followed by '(' -> method call/declaration
        const nextChar = code[tokenRegex.lastIndex];
        if (nextChar === "(") {
          out += `<span class="syn-fn">${escapeHtml(token)}</span>`;
        } else {
          out += escapeHtml(token);
        }
      }
      lastIndex = tokenRegex.lastIndex;
    }

    out += escapeHtml(code.slice(lastIndex));
    return out;
  }

  function renderCodeBlock(filename, content, output) {
    const id = "code-" + Math.random().toString(36).slice(2, 9);
    const highlighted = highlightJava(content.trim());
    let html = `
      <div class="code-block">
        <div class="code-header">
          <div class="code-lang">
            <span class="code-dots"><span></span><span></span><span></span></span>
            <span>${escapeHtml(filename || "Main.java")}</span>
          </div>
          <button class="copy-btn" data-copy-target="${id}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            <span>Salin</span>
          </button>
        </div>
        <pre><code id="${id}">${highlighted}</code></pre>
      </div>
    `;
    if (output) {
      html += `
        <div class="console-box">
          <div class="console-label">Output Console</div>
          <pre>${escapeHtml(output.trim())}</pre>
        </div>
      `;
    }
    return html;
  }

  /* ================= Theme Management ================= */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    if (theme === "dark") {
      sunIcon.classList.remove("hidden");
      moonIcon.classList.add("hidden");
    } else {
      sunIcon.classList.add("hidden");
      moonIcon.classList.remove("hidden");
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_THEME) || "dark";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  /* ================= Progress Management ================= */
  function saveProgress() {
    localStorage.setItem(STORAGE_COMPLETED, JSON.stringify([...completedSet]));
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = sessions.length;
    const done = completedSet.size;
    progressText.textContent = `${done} / ${total} Sesi`;
    progressMiniFill.style.width = total ? `${(done / total) * 100}%` : "0%";
    renderSidebar();
  }

  function toggleComplete(sessionId) {
    if (completedSet.has(sessionId)) {
      completedSet.delete(sessionId);
    } else {
      completedSet.add(sessionId);
    }
    saveProgress();
    if (currentView === sessionId) {
      const btn = document.getElementById("completeBtn");
      if (btn) {
        const isDone = completedSet.has(sessionId);
        btn.classList.toggle("completed", isDone);
        btn.innerHTML = isDone
          ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Selesai Dipelajari</span>`
          : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg><span>Tandai Selesai</span>`;
      }
    }
  }

  /* ================= Sidebar Rendering ================= */
  function groupByModule() {
    const groups = [];
    const map = new Map();
    for (const s of sessions) {
      if (!map.has(s.module)) {
        const g = { name: s.module, items: [] };
        map.set(s.module, g);
        groups.push(g);
      }
      map.get(s.module).items.push(s);
    }
    return groups;
  }

  function renderSidebar() {
    const groups = groupByModule();
    navOverview.classList.toggle("active", currentView === "overview");

    sidebarNav.innerHTML = groups.map(group => `
      <div class="nav-group">
        <div class="nav-group-title">${escapeHtml(group.name)}</div>
        ${group.items.map(s => {
          const isActive = currentView === s.id;
          const isDone = completedSet.has(s.id);
          return `
            <a href="#session-${s.id}" class="nav-link ${isActive ? "active" : ""}" data-session="${s.id}">
              <span class="nav-link-left">
                <span class="nav-num">${String(s.id).padStart(2, "0")}</span>
                <span class="nav-label">${escapeHtml(s.shortTitle)}</span>
              </span>
              ${isDone ? `<span class="nav-check" title="Selesai"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg></span>` : ""}
            </a>
          `;
        }).join("")}
      </div>
    `).join("");
  }

  /* ================= Overview Page ================= */
  function renderOverview() {
    currentView = "overview";
    tocSidebar.classList.add("hidden");
    renderSidebar();

    const groups = groupByModule();
    const nextUnread = sessions.find(s => !completedSet.has(s.id)) || sessions[0];

    mainContent.innerHTML = `
      <section class="hero">
        <div class="hero-tag">Panduan Lengkap Java &amp; OOP &bull; 14 Sesi</div>
        <h1>Belajar Java dari Sintaks Dasar hingga SOLID Principles</h1>
        <p>Dokumentasi interaktif berbahasa Indonesia yang disusun terstruktur per sesi—dilengkapi contoh kode <em>syntax-highlighted</em>, diagram konsep, studi kasus nyata, dan kuis pemahaman.</p>
        <div class="hero-actions">
          <a href="#session-${nextUnread.id}" class="btn-primary">
            <span>${completedSet.size === 0 ? "Mulai dari Sesi 1" : `Lanjut ke Sesi ${nextUnread.id}`}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </a>
          <a href="#session-4" class="btn-secondary">Langsung ke Konsep OOP (Sesi 4)</a>
        </div>
      </section>

      ${groups.map(group => `
        <section class="module-section">
          <div class="module-section-header">
            <h2>${escapeHtml(group.name)}</h2>
            <span class="module-badge">${group.items.length} Sesi</span>
          </div>
          <div class="session-grid">
            ${group.items.map(s => `
              <a href="#session-${s.id}" class="session-card">
                <div class="session-card-top">
                  <span class="session-pill">Sesi ${s.id}</span>
                  ${completedSet.has(s.id) ? `<span class="done-badge">Selesai</span>` : `<span class="tag-time">${escapeHtml(s.readTime)}</span>`}
                </div>
                <h3>${escapeHtml(s.shortTitle)}</h3>
                <p>${escapeHtml(s.summary)}</p>
              </a>
            `).join("")}
          </div>
        </section>
      `).join("")}
    `;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* ================= Session Detail Page ================= */
  function renderSession(id) {
    const s = sessions.find(item => item.id === id);
    if (!s) {
      renderOverview();
      return;
    }

    currentView = id;
    tocSidebar.classList.remove("hidden");
    renderSidebar();

    const isDone = completedSet.has(s.id);
    const prev = sessions.find(item => item.id === id - 1);
    const next = sessions.find(item => item.id === id + 1);

    const sectionsHtml = s.sections.map(sec => `
      <section class="doc-section" id="${sec.id}">
        <h2>${escapeHtml(sec.title)}</h2>
        ${sec.html || ""}
        ${sec.code ? renderCodeBlock(sec.code.filename, sec.code.content, sec.code.output) : ""}
        ${sec.afterHtml || ""}
      </section>
    `).join("");

    let exerciseHtml = "";
    if (s.exercise) {
      exerciseHtml = `
        <section class="doc-section" id="latihan">
          <div class="exercise-card">
            <span class="exercise-badge">Latihan &amp; Studi Kasus</span>
            <h3>${escapeHtml(s.exercise.title)}</h3>
            <p>${s.exercise.description}</p>
            <button class="solution-toggle" id="solutionToggleBtn">
              <span>Lihat Contoh Solusi Java</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="solution-content hidden" id="solutionContent">
              ${renderCodeBlock(s.exercise.solutionFilename, s.exercise.solutionCode)}
            </div>
          </div>
        </section>
      `;
    }

    let quizHtml = "";
    if (s.quiz && s.quiz.length) {
      quizHtml = `
        <section class="doc-section" id="kuis">
          <div class="quiz-card">
            <span class="quiz-badge">Mini Kuis Pemahaman</span>
            ${s.quiz.map((item, qi) => `
              <div class="quiz-q" data-q-index="${qi}">
                <div class="quiz-q-text">${qi + 1}. ${escapeHtml(item.q)}</div>
                <div class="quiz-options">
                  ${item.options.map((opt, oi) => `
                    <button class="quiz-opt" data-q="${qi}" data-opt="${oi}">${escapeHtml(opt)}</button>
                  `).join("")}
                </div>
                <div class="quiz-feedback hidden" id="quiz-fb-${qi}"></div>
              </div>
            `).join("")}
          </div>
        </section>
      `;
    }

    mainContent.innerHTML = `
      <article>
        <header class="session-header">
          <div class="session-meta-row">
            <div class="session-tags">
              <span class="tag-module">${escapeHtml(s.module)}</span>
              <span class="tag-time">Sesi ${s.id} &bull; ${escapeHtml(s.readTime)} baca</span>
            </div>
            <button id="completeBtn" class="complete-btn ${isDone ? "completed" : ""}">
              ${isDone
                ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg><span>Selesai Dipelajari</span>`
                : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg><span>Tandai Selesai</span>`
              }
            </button>
          </div>
          <h1>${escapeHtml(s.title)}</h1>
          <p class="session-lead">${escapeHtml(s.summary)}</p>
        </header>

        ${sectionsHtml}
        ${exerciseHtml}
        ${quizHtml}

        <nav class="session-footer-nav" aria-label="Navigasi sesi">
          ${prev ? `
            <a href="#session-${prev.id}" class="pager-card">
              <span class="pager-label">&larr; Sesi Sebelumnya</span>
              <span class="pager-title">Sesi ${prev.id}: ${escapeHtml(prev.shortTitle)}</span>
            </a>
          ` : `<div></div>`}
          ${next ? `
            <a href="#session-${next.id}" class="pager-card next">
              <span class="pager-label">Sesi Berikutnya &rarr;</span>
              <span class="pager-title">Sesi ${next.id}: ${escapeHtml(next.shortTitle)}</span>
            </a>
          ` : `
            <a href="#overview" class="pager-card next">
              <span class="pager-label">Selesai! &rarr;</span>
              <span class="pager-title">Kembali ke Roadmap</span>
            </a>
          `}
        </nav>
      </article>
    `;

    // Build Right TOC
    const tocItems = s.sections.map(sec => ({ id: sec.id, title: sec.title }));
    if (s.exercise) tocItems.push({ id: "latihan", title: "Latihan & Studi Kasus" });
    if (s.quiz && s.quiz.length) tocItems.push({ id: "kuis", title: "Mini Kuis" });

    tocList.innerHTML = tocItems.map((item, idx) => `
      <li><a href="#${item.id}" class="toc-link ${idx === 0 ? "active" : ""}" data-toc="${item.id}">${escapeHtml(item.title)}</a></li>
    `).join("");

    // Bind Complete Button
    document.getElementById("completeBtn").addEventListener("click", () => toggleComplete(s.id));

    // Bind Solution Toggle
    const solBtn = document.getElementById("solutionToggleBtn");
    const solBox = document.getElementById("solutionContent");
    if (solBtn && solBox) {
      solBtn.addEventListener("click", () => {
        const isHidden = solBox.classList.toggle("hidden");
        solBtn.querySelector("span").textContent = isHidden ? "Lihat Contoh Solusi Java" : "Sembunyikan Solusi";
      });
    }

    // Bind Quiz Buttons
    if (s.quiz) {
      mainContent.querySelectorAll(".quiz-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          const qi = Number(btn.dataset.q);
          const oi = Number(btn.dataset.opt);
          const qData = s.quiz[qi];
          const group = mainContent.querySelectorAll(`.quiz-opt[data-q="${qi}"]`);
          group.forEach(b => {
            b.disabled = true;
            if (Number(b.dataset.opt) === qData.answer) b.classList.add("correct");
          });
          if (oi !== qData.answer) btn.classList.add("wrong");
          const fb = document.getElementById(`quiz-fb-${qi}`);
          fb.classList.remove("hidden");
          fb.innerHTML = (oi === qData.answer ? "<strong>Benar!</strong> " : "<strong>Kurang tepat.</strong> ") + escapeHtml(qData.explanation);
        });
      });
    }

    // Bind Copy Buttons
    bindCopyButtons();

    // Smooth scroll for TOC links without breaking hash router
    tocList.querySelectorAll(".toc-link").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(link.dataset.toc);
        if (target) target.scrollIntoView({ behavior: "smooth" });
      });
    });

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindCopyButtons() {
    mainContent.querySelectorAll(".copy-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const codeEl = document.getElementById(btn.dataset.copyTarget);
        if (!codeEl) return;
        navigator.clipboard.writeText(codeEl.textContent).then(() => {
          btn.classList.add("copied");
          btn.querySelector("span").textContent = "Tersalin!";
          setTimeout(() => {
            btn.classList.remove("copied");
            btn.querySelector("span").textContent = "Salin";
          }, 1600);
        });
      });
    });
  }

  /* ================= Scroll Spy for TOC ================= */
  window.addEventListener("scroll", () => {
    if (currentView === "overview") return;
    const sections = mainContent.querySelectorAll(".doc-section[id]");
    let activeId = sections[0]?.id;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120) activeId = sec.id;
    }
    tocList.querySelectorAll(".toc-link").forEach(a => {
      a.classList.toggle("active", a.dataset.toc === activeId);
    });
  }, { passive: true });

  /* ================= Search (Ctrl+K) ================= */
  function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add("hidden");
      return;
    }

    const matches = [];
    for (const s of sessions) {
      const haystack = (s.title + " " + s.shortTitle + " " + s.summary + " " + s.sections.map(sec => sec.title + " " + (sec.html || "")).join(" ")).toLowerCase();
      if (haystack.includes(q)) {
        const matchedSec = s.sections.find(sec => (sec.title + " " + (sec.html || "")).toLowerCase().includes(q));
        matches.push({
          sessionId: s.id,
          title: `Sesi ${s.id}: ${s.shortTitle}`,
          meta: matchedSec ? `Bagian: ${matchedSec.title}` : s.summary
        });
      }
    }

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="search-empty">Tidak ditemukan materi untuk "${escapeHtml(query)}"</div>`;
    } else {
      searchResults.innerHTML = matches.slice(0, 8).map(m => `
        <a href="#session-${m.sessionId}" class="search-item">
          <div class="search-item-title">${escapeHtml(m.title)}</div>
          <div class="search-item-meta">${escapeHtml(m.meta)}</div>
        </a>
      `).join("");
    }
    searchResults.classList.remove("hidden");
  }

  searchInput.addEventListener("input", (e) => performSearch(e.target.value));
  searchInput.addEventListener("focus", (e) => { if (e.target.value.trim()) performSearch(e.target.value); });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) searchResults.classList.add("hidden");
  });

  searchResults.addEventListener("click", () => {
    searchResults.classList.add("hidden");
    searchInput.value = "";
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === "Escape") {
      searchResults.classList.add("hidden");
      searchInput.blur();
    }
  });

  /* ================= Mobile Drawer ================= */
  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.add("hidden");
  }
  menuToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("hidden", !isOpen);
  });
  sidebarOverlay.addEventListener("click", closeMobileSidebar);

  /* ================= Hash Router ================= */
  function handleRoute() {
    closeMobileSidebar();
    const hash = window.location.hash || "#overview";
    const match = hash.match(/^#session-(\d+)$/);
    if (match) {
      renderSession(Number(match[1]));
    } else {
      renderOverview();
    }
  }

  window.addEventListener("hashchange", handleRoute);

  // Initialize
  updateProgressUI();
  handleRoute();
})();
