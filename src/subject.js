import { SUBJECTS, getSubjectById } from './data/subjects.js';

const params = new URLSearchParams(window.location.search);
const currentId = params.get('id') || SUBJECTS[0].id;
const subject = getSubjectById(currentId);
const currentIndex = SUBJECTS.findIndex((s) => s.id === subject.id);

// Update page title & theme accent color
document.title = `${subject.name} — Lumina Notes`;
document.documentElement.style.setProperty('--subject-accent', subject.accent);

// Render subject switcher tabs
const tabsEl = document.getElementById('subject-tabs');
if (tabsEl) {
  tabsEl.innerHTML = SUBJECTS.map(
    (s) => `
      <a
        href="./subject.html?id=${encodeURIComponent(s.id)}"
        class="subject-tab ${s.id === subject.id ? 'active' : ''}"
      >
        ${s.name}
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

// Render lecture cards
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
            <summary>補足解説を開く</summary>
            <div class="lecture-details-body jp-text">
              <p>${item.supplement}</p>
            </div>
          </details>
        </article>
      `
    )
    .join('');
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

// Filter chips for lecture cards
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
