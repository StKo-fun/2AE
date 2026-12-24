import { WhaleScene } from './scene/WhaleScene.js';
import { SUBJECTS } from './data/subjects.js';

const PHASE_LABELS = {
  scatter: '01 // CONVERGENCE',
  sphere: '01 // LUMINOUS SPHERE',
  collapse: '02 // SINGULARITY',
  explode: '03 // EMERGENCE',
  whale: '04 // COMPLETE',
};

const canvas = document.getElementById('whale-canvas');
const phaseLabelEl = document.getElementById('phase-label');
const progressFillEl = document.getElementById('intro-progress-fill');
const skipBtn = document.getElementById('skip-btn');
const subjectsGrid = document.getElementById('subjects-grid');

const whaleScene = new WhaleScene(canvas, {
  onPhaseChange(phase) {
    if (phaseLabelEl && PHASE_LABELS[phase]) {
      phaseLabelEl.textContent = PHASE_LABELS[phase];
    }
  },
  onProgress(progress) {
    if (progressFillEl) {
      progressFillEl.style.width = `${Math.round(progress * 100)}%`;
    }
  },
  onIntroComplete() {
    document.body.classList.remove('intro-active');
  },
});

skipBtn?.addEventListener('click', () => {
  whaleScene.skipToWhale();
});

// Mobile / tablet dropdown drawer
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');

if (mobileMenuBtn && mobileDrawer) {
  const closeDrawer = () => {
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  };

  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  document.addEventListener('click', (e) => {
    if (!mobileDrawer.hidden && !e.target.closest('.mobile-nav-wrap')) {
      closeDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileDrawer.hidden) {
      closeDrawer();
    }
  });
}

// Render the 8 subject cards in a symmetric 6-column Bento Grid
const BENTO_SPAN_BY_INDEX = [
  'subject-card--featured', // 01: span 4
  'subject-card--span2',    // 02: span 2 (row 1 complete: 4+2 = 6)
  'subject-card--span2',    // 03: span 2
  'subject-card--span2',    // 04: span 2
  'subject-card--span2',    // 05: span 2 (row 2 complete: 2+2+2 = 6)
  'subject-card--span2',    // 06: span 2
  'subject-card--span2',    // 07: span 2
  'subject-card--span2',    // 08: span 2 (row 3 complete: 2+2+2 = 6)
];

const FEATURED_FIELD_ART = `
  <svg class="featured-art" viewBox="0 0 260 170" fill="none" aria-hidden="true">
    <path d="M20 85 C70 20, 190 20, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 45, 175 45, 240 85" stroke="currentColor" stroke-width="1" />
    <path d="M20 85 C70 150, 190 150, 240 85" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
    <path d="M20 85 C85 125, 175 125, 240 85" stroke="currentColor" stroke-width="1" />
    <circle cx="70" cy="85" r="5" fill="currentColor" opacity="0.7" />
    <circle cx="190" cy="85" r="5" fill="currentColor" opacity="0.7" />
  </svg>
`;

if (subjectsGrid) {
  subjectsGrid.innerHTML = SUBJECTS.map((subject, idx) => {
    const spanClass = BENTO_SPAN_BY_INDEX[idx] || 'subject-card--span2';
    const isFeatured = idx === 0;
    return `
      <a
        href="./subject.html?id=${encodeURIComponent(subject.id)}"
        class="subject-card ${spanClass}"
        style="--card-accent: ${subject.accent}; transition-delay: ${Math.min(idx * 65, 360)}ms;"
      >
        <span class="card-watermark" aria-hidden="true">${subject.code}</span>
        ${isFeatured ? FEATURED_FIELD_ART : ''}
        <div class="subject-card-top">
          <div class="subject-badge-group">
            <span class="subject-icon" aria-hidden="true">${subject.iconSvg || ''}</span>
            <span class="subject-code">SUBJECT ${subject.code}</span>
            ${subject.statusBadge ? `<span class="subject-status">${subject.statusBadge}</span>` : ''}
          </div>
          <span class="subject-en">${subject.enName}</span>
        </div>
        <h3 class="subject-name">${subject.name}</h3>
        <p class="subject-desc jp-text">${subject.shortDesc}</p>
        <div class="subject-link-row">
          <span>この教科のページへ</span>
          <span class="subject-arrow" aria-hidden="true">→</span>
        </div>
      </a>
    `;
  }).join('');

  // Cursor-tracking radial spotlight hover
  subjectsGrid.querySelectorAll('.subject-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  // Scroll-reveal entrance animation
  const cards = subjectsGrid.querySelectorAll('.subject-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    cards.forEach((c) => observer.observe(c));
  } else {
    cards.forEach((c) => c.classList.add('is-visible'));
  }
}
