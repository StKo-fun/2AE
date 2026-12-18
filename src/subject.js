import { SUBJECTS, getSubjectById } from './data/subjects.js';

const params = new URLSearchParams(window.location.search);
const currentId = params.get('id') || SUBJECTS[0].id;
const subject = getSubjectById(currentId);
const currentIndex = SUBJECTS.findIndex((s) => s.id === subject.id);

const CHEVRON_SVG = `<svg class="chevron-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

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
          <h3 class="glossary-term">${escapeHtml(g.term)}</h3>
          <p class="glossary-desc jp-text">${escapeHtml(g.desc)}</p>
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
 * Escape raw '<' characters for safe innerHTML injection while preserving math text
 */
function escapeHtml(text = '') {
  return String(text).replace(/</g, '&lt;');
}

/**
 * Convert simple **bold** and `inline code` markers for clean readability
 */
function fmt(text = '') {
  return String(text)
    .replace(/<(?!br\s*\/?>)/gi, '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>');
}

/**
 * Render optional structured comparison table inside unit blocks
 */
function renderRichTable(table) {
  if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return '';
  return `
    <div class="unit-table-wrap">
      <table class="rich-table">
        <thead>
          <tr>
            ${table.headers.map((h) => `<th>${fmt(h)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${table.rows
            .map(
              (row) => `
              <tr>
                ${row.map((cell) => `<td class="jp-text">${fmt(cell)}</td>`).join('')}
              </tr>
            `
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

/**
 * Renders rich exam-focused content (exam highlights, essay drills, Maxwell table, units, 4-choice quiz, exercises)
 */
function renderRichContent(container, rc) {
  const hasExam = Array.isArray(rc.examHighlights) && rc.examHighlights.length > 0;
  const hasStrategy = Boolean(rc.examStrategy && (rc.examStrategy.rules?.length || rc.examStrategy.trendTable));
  const hasEssays = Array.isArray(rc.essayDrills) && rc.essayDrills.length > 0;
  const hasMaxwell = Array.isArray(rc.maxwellEquations) && rc.maxwellEquations.length > 0;
  const hasUnits = Array.isArray(rc.units) && rc.units.length > 0;
  const hasQuiz = rc.quiz && Array.isArray(rc.quiz.items) && rc.quiz.items.length > 0;
  const hasExercises = Array.isArray(rc.exercises) && rc.exercises.length > 0;

  // Extract unique categories for 4-choice quiz filter bar
  const quizCategories = [];
  if (hasQuiz) {
    const seen = new Map();
    rc.quiz.items.forEach((item) => {
      if (!seen.has(item.category)) {
        seen.set(item.category, { id: item.category, label: item.categoryLabel, count: 0 });
        quizCategories.push(seen.get(item.category));
      }
      seen.get(item.category).count += 1;
    });
  }

  container.innerHTML = `
    <!-- Sticky Quick Jump Navigation -->
    <nav class="quick-toc" id="quick-toc" aria-label="ページ内目次">
      ${hasExam ? `<a href="#exam-focus" class="toc-pill toc-pill-hot">${rc.examFocusTocLabel || '◎ 定期試験 必出3テーマ'}</a>` : ''}
      ${hasStrategy ? `<a href="#exam-strategy" class="toc-pill toc-pill-hot">${rc.examStrategy.tocLabel || '過去問分析＆減点回避'}</a>` : ''}
      ${hasEssays ? `<a href="#essay-drills" class="toc-pill">${rc.essayTocLabel || '論述対策（単極誘導・スイッチ回路）'}</a>` : ''}
      ${hasMaxwell ? `<a href="#maxwell-table" class="toc-pill">${rc.maxwellTocLabel || 'マクスウェルの方程式'}</a>` : ''}
      ${hasUnits ? `<a href="#unit-notes" class="toc-pill">${rc.unitsTocLabel || '単元別ノート解説'}</a>` : ''}
      ${hasQuiz ? `<a href="#quiz-section" class="toc-pill toc-pill-hot">${rc.quizTocLabel || '4択問題演習'}</a>` : ''}
      ${hasExercises ? `<a href="#exercises" class="toc-pill">${rc.exercisesTocLabel || '演習問題 #09・#11 解答'}</a>` : ''}
      <a href="#glossary-section" class="toc-pill">重要用語</a>
    </nav>

    <div class="source-notice jp-text">
      <span class="notice-badge">NOTE</span>
      <span>${fmt(rc.notice)}</span>
    </div>

    ${
      hasExam
        ? `
    <!-- 1. Exam Focus Highlights (◎) -->
    <section class="subject-section" id="exam-focus">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">${rc.examFocusKicker || 'EXAM PRIORITY — ◎ MARKED IN NOTES'}</p>
          <h2 class="section-heading">${rc.examFocusHeading || '◎ 定期試験 必出ポイント'}</h2>
        </div>
      </div>
      <div class="exam-grid ${rc.examHighlights.length === 4 ? 'exam-grid--2col' : ''}">
        ${rc.examHighlights
          .map(
            (item) => `
            <a href="${item.targetAnchor}" class="exam-card">
              <span class="exam-tag">${item.tag}</span>
              <h3 class="exam-card-title">${fmt(item.title)}</h3>
              <p class="exam-card-summary jp-text">${fmt(item.summary)}</p>
              <div class="formula-box">${escapeHtml(item.keyFormula)}</div>
              <span class="exam-jump">詳しい解説へ ↓</span>
            </a>
          `
          )
          .join('')}
      </div>
    </section>
    `
        : ''
    }

    ${
      hasStrategy
        ? `
    <!-- 1.5 Exam Strategy & Past Exam Trap Guard -->
    <section class="subject-section" id="exam-strategy">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">${rc.examStrategy.kicker || 'PAST EXAM ANALYSIS & SCORING RULES'}</p>
          <h2 class="section-heading">${rc.examStrategy.heading || '過去問分析＆0点・減点回避ルール'}</h2>
        </div>
      </div>

      ${
        Array.isArray(rc.examStrategy.rules) && rc.examStrategy.rules.length > 0
          ? `
        <div class="strategy-rules-grid">
          ${rc.examStrategy.rules
            .map(
              (r) => `
              <article class="strategy-rule-card">
                <span class="strategy-rule-badge ${r.severity === 'danger' ? 'rule-badge-danger' : 'rule-badge-warn'}">${r.badge}</span>
                <h3 class="strategy-rule-title">${fmt(r.title)}</h3>
                <p class="strategy-rule-detail jp-text">${fmt(r.detail)}</p>
              </article>
            `
            )
            .join('')}
        </div>
      `
          : ''
      }

      ${rc.examStrategy.trendTable ? renderRichTable(rc.examStrategy.trendTable) : ''}
    </section>
    `
        : ''
    }

    ${
      hasEssays
        ? `
    <!-- 2. Essay Drills (① Homopolar Induction & ② Switch Circuit) -->
    <section class="subject-section" id="essay-drills">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">${rc.essayKicker || 'LOGICAL EXPLANATION DRILL'}</p>
          <h2 class="section-heading">${rc.essayHeading || '◎ 論述テスト対策：なぜ電流が流れるのか／なぜ発生しないのか'}</h2>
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
    `
        : ''
    }

    ${
      hasMaxwell
        ? `
    <!-- 3. Maxwell's Equations Table (◎) -->
    <section class="subject-section" id="maxwell-table">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">${rc.maxwellKicker || "◎ NOTE P.16 — MAXWELL'S EQUATIONS"}</p>
          <h2 class="section-heading">${rc.maxwellHeading || '◎ マクスウェルの方程式（積分形 ⇔ 微分形）'}</h2>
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
                  <div class="form-math">${escapeHtml(eq.integral)}</div>
                </div>
                <div class="form-row">
                  <span class="form-label">微分形</span>
                  <div class="form-math">${escapeHtml(eq.differential)}</div>
                </div>
              </div>
              <p class="maxwell-meaning jp-text">${fmt(eq.meaning)}</p>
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
      ${rc.maxwellMatterNote ? `<div class="constitutive-note jp-text">${fmt(rc.maxwellMatterNote)}</div>` : ''}
    </section>
    `
        : ''
    }

    ${
      hasUnits
        ? `
    <!-- 4. Chapter-by-Chapter Lecture Notes -->
    <section class="subject-section" id="unit-notes">
      <div class="section-head-row">
        <div>
          <p class="section-kicker">${rc.unitsKicker || 'LECTURE NOTES P.1 – P.16'}</p>
          <h2 class="section-heading">${rc.unitsHeading || '単元別・授業ノート詳細解説'}</h2>
        </div>
        <div class="unit-bulk-actions">
          <button type="button" class="unit-bulk-btn" data-unit-action="open">すべて開く</button>
          <button type="button" class="unit-bulk-btn" data-unit-action="close">すべて閉じる</button>
        </div>
      </div>

      <div class="units-stack">
        ${rc.units
          .map(
            (unit, idx) => `
            <details class="unit-card" id="${unit.id}" ${unit.defaultOpen || idx === 0 || unit.id === 'unit-displacement' ? 'open' : ''}>
              <summary class="unit-summary-head">
                <div class="unit-head-text">
                  <span class="unit-chapter">${unit.chapter}</span>
                  <h3 class="unit-title">${fmt(unit.title)}</h3>
                  <p class="unit-desc jp-text">${fmt(unit.summary)}</p>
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
                      ${b.table ? renderRichTable(b.table) : ''}
                      ${b.formula ? `<div class="formula-box">${escapeHtml(b.formula)}</div>` : ''}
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
    `
        : ''
    }

    ${
      hasQuiz
        ? `
    <!-- 5. Interactive 4-Choice Quiz Drill -->
    <section class="subject-section" id="quiz-section">
      <div class="section-head-row">
        <div>
          <p class="section-kicker kicker-hot">${rc.quiz.kicker || 'INTERACTIVE 4-CHOICE DRILL'}</p>
          <h2 class="section-heading">${rc.quiz.heading || '4択問題演習'}</h2>
          ${rc.quiz.lead ? `<p class="quiz-section-lead jp-text">${fmt(rc.quiz.lead)}</p>` : ''}
        </div>
      </div>

      <!-- Score & Review Toolbar -->
      <div class="quiz-dashboard" id="quiz-dashboard">
        <div class="quiz-stats-group">
          <div class="quiz-stat-item">
            <span class="quiz-stat-label">ANSWERED</span>
            <span class="quiz-stat-value"><strong id="quiz-answered-count">0</strong> / ${rc.quiz.items.length}</span>
          </div>
          <div class="quiz-stat-divider" aria-hidden="true"></div>
          <div class="quiz-stat-item">
            <span class="quiz-stat-label">CORRECT</span>
            <span class="quiz-stat-value quiz-stat-accent"><strong id="quiz-correct-count">0</strong> 問 (<span id="quiz-accuracy-pct">0</span>%)</span>
          </div>
          <div class="quiz-progress-track" aria-hidden="true">
            <div class="quiz-progress-bar" id="quiz-progress-bar"></div>
          </div>
        </div>
        <div class="quiz-action-group">
          <button type="button" class="quiz-util-btn" id="quiz-review-filter-btn" aria-pressed="false">
            未解答・不正解のみ
          </button>
          <button type="button" class="quiz-util-btn quiz-reset-btn" id="quiz-reset-btn">
            解答をリセット
          </button>
        </div>
      </div>

      <!-- Category Filter Chips -->
      <div class="quiz-filter-bar" role="tablist" aria-label="問題の単元絞り込み">
        <button type="button" class="filter-chip quiz-cat-chip active" data-quiz-cat="all">
          すべて (${rc.quiz.items.length})
        </button>
        ${quizCategories
          .map(
            (cat) => `
            <button type="button" class="filter-chip quiz-cat-chip" data-quiz-cat="${cat.id}">
              ${cat.label} (${cat.count})
            </button>
          `
          )
          .join('')}
      </div>

      <p class="quiz-empty-msg" id="quiz-empty-msg" hidden>
        条件に一致する問題はありません（すべて正解済みです！）。
      </p>

      <!-- Question Cards -->
      <div class="quiz-list" id="quiz-list">
        ${rc.quiz.items
          .map(
            (q) => `
            <article
              class="quiz-card"
              id="${q.id}"
              data-quiz-id="${q.id}"
              data-category="${q.category}"
              data-answer="${q.answer}"
            >
              <div class="quiz-card-top">
                <div class="quiz-badges">
                  <span class="quiz-no">${q.no}</span>
                  <span class="quiz-cat-badge">${q.categoryLabel}</span>
                  ${q.lecture ? `<span class="quiz-lec-badge">${q.lecture}</span>` : ''}
                  ${q.tag ? `<span class="quiz-tag-badge">${q.tag}</span>` : ''}
                </div>
                <span class="quiz-result-pill" data-role="result-pill" hidden></span>
              </div>

              <p class="quiz-question jp-text">${fmt(q.question)}</p>

              <div class="quiz-options" role="group" aria-label="${q.no} の選択肢">
                ${q.options
                  .map(
                    (opt, optIdx) => `
                    <button
                      type="button"
                      class="quiz-option-btn"
                      data-opt-index="${optIdx}"
                    >
                      <span class="quiz-opt-letter">${OPTION_LETTERS[optIdx] || optIdx + 1}</span>
                      <span class="quiz-opt-text jp-text">${fmt(opt)}</span>
                      <span class="quiz-opt-mark" aria-hidden="true"></span>
                    </button>
                  `
                  )
                  .join('')}
              </div>

              <div class="quiz-explanation" data-role="explanation" hidden>
                <div class="quiz-exp-head" data-role="exp-head"></div>
                <p class="quiz-exp-body jp-text">${fmt(q.explanation)}</p>
              </div>
            </article>
          `
          )
          .join('')}
      </div>
    </section>
    `
        : ''
    }

    ${
      hasExercises
        ? `
    <!-- 6. Exercises Complete Solutions -->
    <section class="subject-section" id="exercises">
      <div class="section-head-row">
        <div>
          <p class="section-kicker">EXERCISE SOLUTIONS</p>
          <h2 class="section-heading">${rc.exercisesHeading || '演習問題 #09・#11 完全解答と解説'}</h2>
        </div>
      </div>

      <div class="exercise-sets">
        ${rc.exercises
          .map(
            (group) => `
            <div class="exercise-group" ${group.id ? `id="${group.id}"` : ''}>
              <h3 class="exercise-group-title">${group.set}</h3>
              <div class="exercise-list">
                ${group.items
                  .map(
                    (ex) => `
                    <article class="exercise-card">
                      <div class="exercise-q-row">
                        <span class="exercise-no">${ex.no}</span>
                        <div class="exercise-q-wrap">
                          ${ex.badge ? `<span class="exercise-badge">${ex.badge}</span>` : ''}
                          <p class="exercise-q jp-text">${fmt(ex.question)}</p>
                        </div>
                      </div>
                      ${ex.svg ? `<div class="unit-diagram-panel">${ex.svg}</div>` : ''}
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
    `
        : ''
    }
  `;

  // Auto-open target <details class="unit-card"> when jumping from an Exam Highlight card
  container.querySelectorAll('.exam-card').forEach((card) => {
    card.addEventListener('click', () => {
      const href = card.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      const details = target.tagName === 'DETAILS' ? target : target.closest('details');
      if (details) details.open = true;
    });
  });

  // Expand / collapse all unit chapter accordions
  container.querySelectorAll('[data-unit-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shouldOpen = btn.dataset.unitAction === 'open';
      container.querySelectorAll('.unit-card').forEach((d) => {
        d.open = shouldOpen;
      });
    });
  });

  // Frosted-blur flashcard reveal on model answers
  container.querySelectorAll('.toggle-answer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isBlurred = target.classList.toggle('is-blurred');
      btn.textContent = isBlurred ? '模範解答を表示する' : '模範解答を隠す';
    });
  });

  // Interactive 4-Choice Quiz controller
  if (hasQuiz) {
    setupInteractiveQuiz(container, rc.quiz.items);
  }

  // Active section highlight in Quick-TOC via IntersectionObserver
  const tocLinks = Array.from(container.querySelectorAll('.toc-pill'));
  const observedSections = [
    'exam-focus',
    'exam-strategy',
    'essay-drills',
    'maxwell-table',
    'unit-notes',
    'quiz-section',
    'exercises',
    'glossary-section',
  ]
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
 * Wires up 4-choice quiz interactivity, session persistence, category filtering, and score tracking
 */
function setupInteractiveQuiz(container, items) {
  const storageKey = `lumina_quiz_v1_${subject.id}`;
  let userAnswers = {};
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) userAnswers = JSON.parse(saved) || {};
  } catch {
    userAnswers = {};
  }

  let activeCat = 'all';
  let reviewOnly = false;

  const answeredEl = container.querySelector('#quiz-answered-count');
  const correctEl = container.querySelector('#quiz-correct-count');
  const accuracyEl = container.querySelector('#quiz-accuracy-pct');
  const progressBarEl = container.querySelector('#quiz-progress-bar');
  const reviewBtn = container.querySelector('#quiz-review-filter-btn');
  const resetBtn = container.querySelector('#quiz-reset-btn');
  const emptyMsgEl = container.querySelector('#quiz-empty-msg');
  const cards = Array.from(container.querySelectorAll('.quiz-card'));
  const catChips = Array.from(container.querySelectorAll('.quiz-cat-chip'));

  const saveState = () => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(userAnswers));
    } catch {
      // Ignore storage quota / private mode errors
    }
  };

  const applyCardState = (card) => {
    const qId = card.dataset.quizId;
    const correctIdx = Number(card.dataset.answer);
    const chosenIdx = userAnswers[qId];
    const isAnswered = typeof chosenIdx === 'number';
    const isCorrect = isAnswered && chosenIdx === correctIdx;

    card.classList.toggle('is-answered', isAnswered);
    card.classList.toggle('is-correct-card', isAnswered && isCorrect);
    card.classList.toggle('is-wrong-card', isAnswered && !isCorrect);

    const pill = card.querySelector('[data-role="result-pill"]');
    if (pill) {
      if (!isAnswered) {
        pill.hidden = true;
        pill.textContent = '';
        pill.className = 'quiz-result-pill';
      } else {
        pill.hidden = false;
        pill.textContent = isCorrect ? '✓ 正解' : '✕ 不正解';
        pill.className = `quiz-result-pill ${isCorrect ? 'pill-correct' : 'pill-wrong'}`;
      }
    }

    card.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      const idx = Number(btn.dataset.optIndex);
      const markEl = btn.querySelector('.quiz-opt-mark');
      btn.classList.remove('is-selected', 'is-correct', 'is-wrong', 'is-dimmed');
      if (markEl) markEl.textContent = '';

      if (isAnswered) {
        if (idx === correctIdx) {
          btn.classList.add('is-correct');
          if (markEl) markEl.textContent = '✓ 正解';
        } else if (idx === chosenIdx) {
          btn.classList.add('is-wrong', 'is-selected');
          if (markEl) markEl.textContent = '✕ 選択';
        } else {
          btn.classList.add('is-dimmed');
        }
      }
    });

    const expBox = card.querySelector('[data-role="explanation"]');
    const expHead = card.querySelector('[data-role="exp-head"]');
    if (expBox && expHead) {
      if (!isAnswered) {
        expBox.hidden = true;
      } else {
        expBox.hidden = false;
        const correctLetter = OPTION_LETTERS[correctIdx] || correctIdx + 1;
        expHead.className = `quiz-exp-head ${isCorrect ? 'exp-head-correct' : 'exp-head-wrong'}`;
        expHead.textContent = isCorrect
          ? `✓ 正解！（${correctLetter}）`
          : `✕ 不正解 — 正解は ${correctLetter} です`;
      }
    }
  };

  const updateDashboardAndVisibility = () => {
    let answeredCount = 0;
    let correctCount = 0;

    items.forEach((q) => {
      const chosen = userAnswers[q.id];
      if (typeof chosen === 'number') {
        answeredCount += 1;
        if (chosen === q.answer) correctCount += 1;
      }
    });

    if (answeredEl) answeredEl.textContent = String(answeredCount);
    if (correctEl) correctEl.textContent = String(correctCount);
    const pct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    if (accuracyEl) accuracyEl.textContent = String(pct);
    if (progressBarEl) {
      const progressPct = items.length > 0 ? (answeredCount / items.length) * 100 : 0;
      progressBarEl.style.width = `${progressPct.toFixed(1)}%`;
    }

    let visibleCount = 0;
    cards.forEach((card) => {
      const qId = card.dataset.quizId;
      const correctIdx = Number(card.dataset.answer);
      const chosenIdx = userAnswers[qId];
      const isCorrect = typeof chosenIdx === 'number' && chosenIdx === correctIdx;

      const catMatch = activeCat === 'all' || card.dataset.category === activeCat;
      const reviewMatch = !reviewOnly || !isCorrect;
      const show = catMatch && reviewMatch;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount += 1;
    });

    if (emptyMsgEl) {
      emptyMsgEl.hidden = visibleCount > 0;
    }
  };

  cards.forEach((card) => {
    applyCardState(card);
    card.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = card.dataset.quizId;
        const idx = Number(btn.dataset.optIndex);
        userAnswers[qId] = idx;
        saveState();
        applyCardState(card);
        updateDashboardAndVisibility();
      });
    });
  });

  catChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCat = chip.dataset.quizCat || 'all';
      catChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      updateDashboardAndVisibility();
    });
  });

  if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
      reviewOnly = !reviewOnly;
      reviewBtn.classList.toggle('is-active', reviewOnly);
      reviewBtn.setAttribute('aria-pressed', String(reviewOnly));
      updateDashboardAndVisibility();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      userAnswers = {};
      saveState();
      reviewOnly = false;
      if (reviewBtn) {
        reviewBtn.classList.remove('is-active');
        reviewBtn.setAttribute('aria-pressed', 'false');
      }
      cards.forEach((card) => applyCardState(card));
      updateDashboardAndVisibility();
    });
  }

  updateDashboardAndVisibility();
}

/**
 * Trigger KaTeX auto-render once KaTeX scripts finish loading
 */
let mathRendered = false;
function renderAllMath() {
  if (mathRendered) return;
  if (typeof window.renderMathInElement === 'function') {
    mathRendered = true;
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
  }
}

renderAllMath();
if (!mathRendered) {
  document.addEventListener('DOMContentLoaded', renderAllMath, { once: true });
  window.addEventListener('load', renderAllMath, { once: true });
}
