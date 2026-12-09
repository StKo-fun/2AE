import { WhaleScene } from './scene/WhaleScene.js';
import { SUBJECTS } from './data/subjects.js';

const PHASE_LABELS = {
  scatter: 'PARTICLES SCATTERED',
  sphere: 'FORMING LUMINOUS SPHERE',
  collapse: 'SINGULARITY IMPLOSION',
  explode: 'EXPLOSION — WEAVING WHALE',
  whale: 'WHALE EMERGED',
};

const canvas = document.getElementById('whale-canvas');
const phaseLabelEl = document.getElementById('phase-label');
const skipBtn = document.getElementById('skip-btn');
const subjectsGrid = document.getElementById('subjects-grid');

const whaleScene = new WhaleScene(canvas, {
  onPhaseChange(phase) {
    if (phaseLabelEl && PHASE_LABELS[phase]) {
      phaseLabelEl.textContent = PHASE_LABELS[phase];
    }
  },
  onIntroComplete() {
    document.body.classList.remove('intro-active');
  },
});

skipBtn?.addEventListener('click', () => {
  whaleScene.skipToWhale();
});

// Render the 6 subject cards linking to each subject page
if (subjectsGrid) {
  subjectsGrid.innerHTML = SUBJECTS.map(
    (subject) => `
      <a
        href="./subject.html?id=${encodeURIComponent(subject.id)}"
        class="subject-card"
        style="--card-accent: ${subject.accent};"
      >
        <div class="subject-card-top">
          <span class="subject-code">SUBJECT ${subject.code}</span>
          <span class="subject-en">${subject.enName}</span>
        </div>
        <h3 class="subject-name">${subject.name}</h3>
        <p class="subject-desc jp-text">${subject.shortDesc}</p>
        <div class="subject-link-row">
          <span>この教科のページへ</span>
          <span class="subject-arrow" aria-hidden="true">→</span>
        </div>
      </a>
    `
  ).join('');
}
