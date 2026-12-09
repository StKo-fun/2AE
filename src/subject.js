import { SUBJECTS, getSubjectById } from './data/subjects.js';

const params = new URLSearchParams(window.location.search);
const currentId = params.get('id') || SUBJECTS[0].id;
const subject = getSubjectById(currentId);
const currentIndex = SUBJECTS.findIndex((s) => s.id === subject.id);

const CHEVRON_SVG = `<svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;

// Update page title & theme accent color
document.title = `${subject.name} — Lumina Notes`;
document.documentElement.style.setProperty('--subject-accent', subject.accent);

// Top reading progress hairline
const readingProgressEl = document.getElementById('reading-progress');
if (readingProgressEl) {
  const updateProgress = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    readingProgressEl.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();
}

// Render subject switcher tabs
const tabsEl = document.getElementById('subject-tabs');
if (tabsEl) {
  tabsEl.innerHTML = SUBJECTS.map(
    (s) => `
      <a
        href="./subject.html?id=${encodeURIComponent(s.id)}"
        class="subject-tab ${s.id === subject.id ? 'active' : ''}"
      >
        <span class="tab-code">${s.code}</span>
        <span>${s.name}</span>
      </a>
    `
  ).join('');
}

// Render subject hero
const codeEl = document.getElementById('subject-code');
const enEl = document.getElementById('subject-en');
const titleEl = document.getElementById('subject-title');
const overviewEl = document.getElementById('subject-overview');

if (codeEl) codeEl.textContent = `SUBJECT ${subject.code}`;
if (enEl) enEl.textContent = subject.enName;
if (titleEl) titleEl.textContent = subject.name;
if (overviewEl) overviewEl.textContent = subject.overview;

// Render either Rich Content (Electromagnetics etc.) or Standard Lecture Cards
const richRoot = document.getElementById('rich-content-root');
const standardSection = document.getElementById('standard-lectures-section');

if (subject.richContent && richRoot) {
  if (standardSection) standardSection.style.display = 'none';
  renderRichContent(richRoot, subject.richContent);
} else {
  const lectureListEl = document.getElementById('lecture-list');
  if (lectureListEl) {
    lectureListEl.innerHTML = subject.lectures
      .map(
        (item) => `
          <article class="lecture-card" data-category="${item.category}">
            <div class="lecture-meta">
              <span class="lecture-badge">${item.categoryLabel}</span>
              <span class="lecture-num">${item.number}</span>
            </div>
            <h3 class="lecture-title">${item.title}</h3>
            <p class="lecture-summary jp-text">${item.summary}</p>
            <details class="lecture-details">
              <summary>
                <span>補足解説を開く</span>
                ${CHEVRON_SVG}
              </summary>
              <div class="lecture-details-body jp-text">
                <p>${item.supplement}</p>
              </div>
            </details>
          </article>
        `
      )
      .join('');
  }

  const filterChips = document.querySelectorAll('.filter-chip');
  const lectureCards = document.querySelectorAll('.lecture-card');
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      lectureCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });
}

// Render glossary cards
const glossaryGridEl = document.getElementById('glossary-grid');
if (glossaryGridEl) {
  glossaryGridEl.innerHTML = subject.glossary
    .map(
      (g) => `
        <div class="glossary-card">
          <h3 class="glossary-term">${g.term}</h3>
          <p class="glossary-desc jp-text">${g.desc}</p>
        </div>
      `
    )
    .join('');
}

// Render prev / next subject navigation
const pagerNavEl = document.getElementById('pager-nav');
if (pagerNavEl) {
  const prevSubject = SUBJECTS[(currentIndex - 1 + SUBJECTS.length) % SUBJECTS.length];
  const nextSubject = SUBJECTS[(currentIndex + 1) % SUBJECTS.length];

  pagerNavEl.innerHTML = `
    <a href="./subject.html?id=${encodeURIComponent(prevSubject.id)}" class="pager-link">
      <span class="pager-dir">← 前の教科</span>
      <span class="pager-title">${prevSubject.name}</span>
    </a>
    <a href="./subject.html?id=${encodeURIComponent(nextSubject.id)}" class="pager-link align-right">
      <span class="pager-dir">次の教科 →</span>
      <span class="pager-title">${nextSubject.name}</span>
    </a>
  `;
}

/**
 * Convert simple **bold** markers to <strong> for clean readability
 */
function fmt(text = '') {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/**
 * Renders rich exam-focused content (exam highlights, essay drills, Maxwell table, units, exercises)
 */
function renderRichContent(container, rc) {
  container.innerHTML = `
    <!-- Sticky Quick Jump Navigation -->
    <nav class="quick-toc" id="quick-toc" aria-label="ページ内目次">
      <a href="#exam-focus" class="toc-pill toc-pill-hot">◎ 定期試験 必出3テーマ</a>
      <a href="#essay-drills" class="toc-pill">論述対策（単極誘導・スイッチ回路）</a>
      <a href="#maxwell-table" class="toc-pill">マクスウェルの方程式</a>
      <a href="#unit-notes" class="toc-pill">単元別ノート解説</a>
      <a href="#exercises" class="toc-pill">演習問題 #09・#11 解答</a>
      <a href="#glossary-section" class="toc-pill">重要用語</a>
    </nav>

    <div class="source-notice jp-text">
      <span class="notice-badge">NOTE</span>
      <span>${rc.notice}</span>
    </div>

    <!-- 1. Exam Focus Highlights (◎) -->
    <section class="subject-section" id="exam-focus">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">EXAM PRIORITY — ◎ MARKED IN NOTES</p>
          <h2 class="section-heading">◎ 定期試験 必出ポイント</h2>
        </div>
      </div>
      <div class="exam-grid">
        ${rc.examHighlights
          .map(
            (item) => `
            <a href="${item.targetAnchor}" class="exam-card">
              <span class="exam-tag">${item.tag}</span>
              <h3 class="exam-card-title">${fmt(item.title)}</h3>
              <p class="exam-card-summary jp-text">${fmt(item.summary)}</p>
              <div class="formula-box">${item.keyFormula}</div>
              <span class="exam-jump">詳しい解説へ ↓</span>
            </a>
          `
          )
          .join('')}
      </div>
    </section>

    <!-- 2. Essay Drills (① Homopolar Induction & ② Switch Circuit) -->
    <section class="subject-section" id="essay-drills">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">LOGICAL EXPLANATION DRILL</p>
          <h2 class="section-heading">◎ 論述テスト対策：「なぜ誘導電流が発生しないか」を論理的に説明する</h2>
        </div>
      </div>

      <div class="drill-stack">
        ${rc.essayDrills
          .map(
            (drill) => `
            <article class="drill-card" id="drill-${drill.id}">
              <div class="drill-header">
                <span class="exam-tag">${drill.badge}</span>
                <h3 class="drill-title">${fmt(drill.title)}</h3>
                <p class="drill-situation jp-text">${fmt(drill.situation)}</p>
              </div>

              <div class="drill-body">
                <div class="diagram-panel">
                  ${drill.svg}
                </div>

                <div class="logic-steps">
                  ${drill.logicSteps
                    .map(
                      (s) => `
                      <div class="logic-step">
                        <h4 class="logic-step-title">${fmt(s.step)}</h4>
                        <p class="logic-step-detail jp-text">${fmt(s.detail)}</p>
                      </div>
                    `
                    )
                    .join('')}
                </div>
              </div>

              <div class="model-answer-box">
                <div class="model-answer-head">
                  <span class="model-answer-label">テスト本番で使える模範解答（セルフチェック）</span>
                  <button type="button" class="toggle-answer-btn" data-target="ans-${drill.id}">
                    模範解答を表示する
                  </button>
                </div>
                <div class="model-answer-body is-blurred jp-text" id="ans-${drill.id}">
                  <p>${fmt(drill.modelAnswer)}</p>
                </div>
              </div>
            </article>
          `
          )
          .join('')}
      </div>
    </section>

    <!-- 3. Maxwell's Equations Table (◎) -->
    <section class="subject-section" id="maxwell-table">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">◎ NOTE P.16 — MAXWELL'S EQUATIONS</p>
          <h2 class="section-heading">◎ マクスウェルの方程式（積分形 ⇔ 微分形）</h2>
        </div>
      </div>

      <div class="maxwell-grid">
        ${rc.maxwellEquations
          .map(
            (eq) => `
            <div class="maxwell-card">
              <div class="maxwell-card-head">
                <span class="maxwell-num">${eq.num}</span>
                <h3 class="maxwell-name">${eq.name}</h3>
              </div>
              <div class="maxwell-forms">
                <div class="form-row">
                  <span class="form-label">積分形</span>
                  <div class="form-math">${eq.integral}</div>
                </div>
                <div class="form-row">
                  <span class="form-label">微分形</span>
                  <div class="form-math">${eq.differential}</div>
                </div>
              </div>
              <p class="maxwell-meaning jp-text">${eq.meaning}</p>
            </div>
          `
          )
          .join('')}
      </div>

      <div class="constitutive-bar">
        <span class="constitutive-label">構成方程式（真空中）</span>
        <span class="constitutive-math">$\\boldsymbol{D} = \\varepsilon_0 \\boldsymbol{E}$</span>
        <span class="constitutive-math">$\\boldsymbol{H} = \\dfrac{\\boldsymbol{B}}{\\mu_0}$</span>
      </div>
    </section>

    <!-- 4. Chapter-by-Chapter Lecture Notes -->
    <section class="subject-section" id="unit-notes">
      <div class="section-head-row">
        <div>
          <p class="section-kicker">LECTURE NOTES P.1 – P.16</p>
          <h2 class="section-heading">単元別・授業ノート詳細解説</h2>
        </div>
      </div>

      <div class="units-stack">
        ${rc.units
          .map(
            (unit, idx) => `
            <details class="unit-card" id="${unit.id}" ${idx === 0 || unit.id === 'unit-displacement' ? 'open' : ''}>
              <summary class="unit-summary-head">
                <div class="unit-head-text">
                  <span class="unit-chapter">${unit.chapter}</span>
                  <h3 class="unit-title">${unit.title}</h3>
                  <p class="unit-desc jp-text">${unit.summary}</p>
                </div>
                <span class="unit-toggle-icon" aria-hidden="true">${CHEVRON_SVG}</span>
              </summary>
              <div class="unit-content">
                ${unit.blocks
                  .map(
                    (b) => `
                    <div class="unit-block">
                      <h4 class="unit-block-heading">${fmt(b.heading)}</h4>
                      <p class="unit-block-body jp-text">${fmt(b.body)}</p>
                      ${b.formula ? `<div class="formula-box">${b.formula}</div>` : ''}
                      ${b.svg ? `<div class="unit-diagram-panel">${b.svg}</div>` : ''}
                    </div>
                  `
                  )
                  .join('')}
              </div>
            </details>
          `
          )
          .join('')}
      </div>
    </section>

    <!-- 5. Exercises #09 & #11 Complete Solutions -->
    <section class="subject-section" id="exercises">
      <div class="section-head-row">
        <div>
          <p class="section-kicker">EXERCISE SOLUTIONS</p>
          <h2 class="section-heading">演習問題 #09・#11 完全解答と解説</h2>
        </div>
      </div>

      <div class="exercise-sets">
        ${rc.exercises
          .map(
            (group) => `
            <div class="exercise-group">
              <h3 class="exercise-group-title">${group.set}</h3>
              <div class="exercise-list">
                ${group.items
                  .map(
                    (ex) => `
                    <article class="exercise-card">
                      <div class="exercise-q-row">
                        <span class="exercise-no">${ex.no}</span>
                        <p class="exercise-q jp-text">${ex.question}</p>
                      </div>
                      <div class="exercise-accordions">
                        <details class="mini-accordion">
                          <summary><span>ヒント（使う公式）</span>${CHEVRON_SVG}</summary>
                          <div class="mini-accordion-body jp-text">${fmt(ex.hint)}</div>
                        </details>
                        <details class="mini-accordion solution-accordion">
                          <summary><span>解答と途中計算を開く</span>${CHEVRON_SVG}</summary>
                          <div class="mini-accordion-body jp-text">${fmt(ex.solution)}</div>
                        </details>
                      </div>
                    </article>
                  `
                  )
                  .join('')}
              </div>
            </div>
          `
          )
          .join('')}
      </div>
    </section>
  `;

  // Frosted-blur flashcard reveal on model answers
  container.querySelectorAll('.toggle-answer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isBlurred = target.classList.toggle('is-blurred');
      btn.textContent = isBlurred ? '模範解答を表示する' : '模範解答を隠す';
    });
  });

  // Active section highlight in Quick-TOC via IntersectionObserver
  const tocLinks = Array.from(container.querySelectorAll('.toc-pill'));
  const observedSections = ['exam-focus', 'essay-drills', 'maxwell-table', 'unit-notes', 'exercises', 'glossary-section']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length === 0) return;
        visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const activeId = `#${visible[0].target.id}`;
        tocLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === activeId);
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.01 }
    );
    observedSections.forEach((sec) => observer.observe(sec));
  }
}

/**
 * Trigger KaTeX auto-render once KaTeX scripts finish loading
 */
function renderAllMath() {
  if (typeof window.renderMathInElement === 'function') {
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }
}

if (document.readyState === 'complete') {
  renderAllMath();
} else {
  window.addEventListener('load', renderAllMath);
}
