(() => {
  "use strict";

  const course = window.COURSE_DATA;
  const lessons = course.lessons;
  const storageKeys = {
    progress: "claude101-ja-progress-v1",
    theme: "claude101-ja-theme-v1",
    current: "claude101-ja-current-v1"
  };

  const state = {
    currentId: location.hash.slice(1) || localStorage.getItem(storageKeys.current) || lessons[0].id,
    completed: new Set(JSON.parse(localStorage.getItem(storageKeys.progress) || "[]")),
    query: ""
  };

  const els = {
    nav: document.querySelector("#course-nav"),
    content: document.querySelector("#lesson-content"),
    crumbs: document.querySelector("#crumbs"),
    progressLabel: document.querySelector("#progress-label"),
    progressBar: document.querySelector("#progress-bar"),
    search: document.querySelector("#search-input"),
    searchResults: document.querySelector("#search-results"),
    themeButton: document.querySelector("#theme-button"),
    themeIcon: document.querySelector("#theme-icon"),
    themeLabel: document.querySelector("#theme-label"),
    menuButton: document.querySelector("#menu-button"),
    sidebar: document.querySelector("#sidebar"),
    backdrop: document.querySelector("#sidebar-backdrop"),
    prev: document.querySelector("#prev-button"),
    next: document.querySelector("#next-button"),
    prevLabel: document.querySelector("#prev-label"),
    nextLabel: document.querySelector("#next-label"),
    toast: document.querySelector("#toast")
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function normalized(value) {
    return String(value).toLocaleLowerCase("ja").normalize("NFKC");
  }

  function lessonText(lesson) {
    return [
      lesson.chapter, lesson.title, lesson.originalTitle, lesson.overview,
      ...lesson.points,
      ...lesson.details.flatMap((item) => [item.heading, item.body]),
      ...lesson.code.flatMap((item) => [item.label, item.code]),
      ...lesson.questions.flatMap((item) => [item.q, item.a]),
      lesson.unavailable, lesson.source
    ].join(" ");
  }

  function groupByChapter() {
    const groups = [];
    lessons.forEach((lesson) => {
      let group = groups.at(-1);
      if (!group || group.name !== lesson.chapter) {
        group = { name: lesson.chapter, lessons: [] };
        groups.push(group);
      }
      group.lessons.push(lesson);
    });
    return groups;
  }

  function renderNav() {
    els.nav.innerHTML = groupByChapter().map((group, chapterIndex) => `
      <section class="nav-chapter">
        <p><span>${String(chapterIndex + 1).padStart(2, "0")}</span>${escapeHtml(group.name)}</p>
        <ul>
          ${group.lessons.map((lesson) => `
            <li>
              <a href="#${lesson.id}" data-lesson-id="${lesson.id}" class="${lesson.id === state.currentId ? "active" : ""}">
                <span class="completion-dot ${state.completed.has(lesson.id) ? "done" : ""}" aria-hidden="true">${state.completed.has(lesson.id) ? "✓" : ""}</span>
                <span>${escapeHtml(lesson.title)}</span>
                <small>${lesson.minutes ? `${lesson.minutes}分` : "修了"}</small>
              </a>
            </li>
          `).join("")}
        </ul>
      </section>
    `).join("");
  }

  function renderProgress() {
    const done = state.completed.size;
    els.progressLabel.textContent = `${done} / ${lessons.length}`;
    els.progressBar.style.width = `${(done / lessons.length) * 100}%`;
  }

  function renderDetails(details) {
    return details.map((item) => `
      <section class="detail-block">
        <h3>${escapeHtml(item.heading)}</h3>
        <p>${escapeHtml(item.body)}</p>
      </section>
    `).join("");
  }

  function renderCode(codeItems) {
    return codeItems.map((item) => `
      <div class="code-wrap">
        <div class="code-toolbar">
          <span>${escapeHtml(item.label)}</span>
          <button class="copy-button" type="button" data-copy="${escapeHtml(item.code)}">コピー</button>
        </div>
        <pre><code class="language-${escapeHtml(item.language)}">${escapeHtml(item.code)}</code></pre>
      </div>
    `).join("");
  }

  function renderQuestions(questions) {
    return questions.map((item, index) => `
      <details class="question">
        <summary><span>Q${index + 1}</span>${escapeHtml(item.q)}</summary>
        <div class="answer"><strong>解答</strong><p>${escapeHtml(item.a)}</p></div>
      </details>
    `).join("");
  }

  function renderLesson() {
    let index = lessons.findIndex((lesson) => lesson.id === state.currentId);
    if (index < 0) {
      index = 0;
      state.currentId = lessons[0].id;
    }
    const lesson = lessons[index];
    localStorage.setItem(storageKeys.current, lesson.id);

    els.crumbs.innerHTML = `<span>${escapeHtml(course.originalTitle)}</span><span aria-hidden="true">/</span><strong>${escapeHtml(lesson.chapter)}</strong>`;
    document.title = `${lesson.title} | ${course.title}`;

    els.content.innerHTML = `
      <article class="lesson">
        <header class="lesson-hero">
          <div class="lesson-meta">
            <span>LESSON ${String(index + 1).padStart(2, "0")}</span>
            <span>${lesson.minutes ? `約 ${lesson.minutes} 分` : "修了ページ"}</span>
          </div>
          <p class="chapter-label">${escapeHtml(lesson.chapter)}</p>
          <h2>${escapeHtml(lesson.title)}</h2>
          <p class="original-title">${escapeHtml(lesson.originalTitle)}</p>
          <p class="lead">${escapeHtml(lesson.overview)}</p>
          <button class="complete-button ${state.completed.has(lesson.id) ? "completed" : ""}" type="button" data-complete="${lesson.id}">
            <span aria-hidden="true">${state.completed.has(lesson.id) ? "✓" : "○"}</span>
            ${state.completed.has(lesson.id) ? "学習済み" : "学習済みにする"}
          </button>
        </header>

        <section class="content-section">
          <div class="section-heading"><span>01</span><h2>概要</h2></div>
          <p>${escapeHtml(lesson.overview)}</p>
        </section>

        <section class="content-section points-section">
          <div class="section-heading"><span>02</span><h2>重要ポイント</h2></div>
          <ul class="key-points">
            ${lesson.points.map((point) => `<li><span aria-hidden="true">✓</span><p>${escapeHtml(point)}</p></li>`).join("")}
          </ul>
        </section>

        <section class="content-section">
          <div class="section-heading"><span>03</span><h2>詳しい解説</h2></div>
          ${renderDetails(lesson.details)}
        </section>

        <section class="content-section">
          <div class="section-heading"><span>04</span><h2>コード例</h2></div>
          ${renderCode(lesson.code)}
        </section>

        <section class="content-section">
          <div class="section-heading"><span>05</span><h2>確認問題</h2></div>
          <p class="section-intro">問題を開くと解答を確認できます。</p>
          ${renderQuestions(lesson.questions)}
        </section>

        <aside class="source-card">
          <div>
            <span class="source-icon" aria-hidden="true">文</span>
            <div><strong>出典ローカルファイル</strong><code>${escapeHtml(lesson.source)}</code></div>
          </div>
          <p>${escapeHtml(lesson.unavailable)}</p>
        </aside>
      </article>
    `;

    const prevLesson = lessons[index - 1];
    const nextLesson = lessons[index + 1];
    setPager(els.prev, els.prevLabel, prevLesson);
    setPager(els.next, els.nextLabel, nextLesson);
    renderNav();
    renderProgress();
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function setPager(button, label, lesson) {
    button.disabled = !lesson;
    button.dataset.target = lesson?.id || "";
    label.textContent = lesson?.title || "—";
  }

  function toggleProgress(id) {
    if (state.completed.has(id)) state.completed.delete(id);
    else state.completed.add(id);
    localStorage.setItem(storageKeys.progress, JSON.stringify([...state.completed]));
    renderLesson();
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => els.toast.classList.remove("show"), 1800);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    showToast("クリップボードへコピーしました");
  }

  function performSearch() {
    const query = normalized(els.search.value.trim());
    state.query = query;
    if (!query) {
      els.searchResults.hidden = true;
      els.searchResults.innerHTML = "";
      return;
    }
    const matches = lessons.filter((lesson) => normalized(lessonText(lesson)).includes(query));
    els.searchResults.hidden = false;
    els.searchResults.innerHTML = matches.length
      ? `<p>${matches.length}件見つかりました</p>${matches.map((lesson) => `<a href="#${lesson.id}" data-search-id="${lesson.id}"><strong>${escapeHtml(lesson.title)}</strong><span>${escapeHtml(lesson.chapter)}</span></a>`).join("")}`
      : `<p class="no-results">「${escapeHtml(els.search.value)}」は見つかりませんでした。</p>`;
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(storageKeys.theme, theme);
    const dark = theme === "dark";
    els.themeIcon.textContent = dark ? "☀" : "☾";
    els.themeLabel.textContent = dark ? "ライト" : "ダーク";
  }

  function toggleTheme() {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  }

  function openSidebar() {
    els.sidebar.classList.add("open");
    els.backdrop.hidden = false;
    els.menuButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("nav-open");
  }

  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.backdrop.hidden = true;
    els.menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  document.addEventListener("click", (event) => {
    const complete = event.target.closest("[data-complete]");
    if (complete) toggleProgress(complete.dataset.complete);

    const copy = event.target.closest("[data-copy]");
    if (copy) copyText(copy.dataset.copy);

    const lessonLink = event.target.closest("[data-lesson-id], [data-search-id]");
    if (lessonLink) {
      state.currentId = lessonLink.dataset.lessonId || lessonLink.dataset.searchId;
      els.search.value = "";
      performSearch();
    }

    const pager = event.target.closest("[data-target]");
    if (pager && pager.dataset.target) location.hash = pager.dataset.target;
  });

  window.addEventListener("hashchange", () => {
    state.currentId = location.hash.slice(1) || lessons[0].id;
    renderLesson();
  });

  els.search.addEventListener("input", performSearch);
  els.themeButton.addEventListener("click", toggleTheme);
  els.menuButton.addEventListener("click", () => els.sidebar.classList.contains("open") ? closeSidebar() : openSidebar());
  els.backdrop.addEventListener("click", closeSidebar);
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== els.search) {
      event.preventDefault();
      els.search.focus();
    }
    if (event.key === "Escape") {
      closeSidebar();
      els.search.value = "";
      performSearch();
    }
  });

  const storedTheme = localStorage.getItem(storageKeys.theme);
  const initialTheme = storedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(initialTheme);
  renderLesson();
})();
