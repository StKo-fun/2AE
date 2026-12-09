import './style.css';
import { WhaleScene } from './scene/WhaleScene.js';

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
const replayBtn = document.getElementById('replay-btn');
const heroReplayBtn = document.getElementById('hero-replay-btn');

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

const triggerReplay = () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.body.classList.add('intro-active');
  whaleScene.replay();
};

skipBtn?.addEventListener('click', () => {
  whaleScene.skipToWhale();
});

replayBtn?.addEventListener('click', triggerReplay);
heroReplayBtn?.addEventListener('click', triggerReplay);

// Category filtering for lecture cards
const filterChips = document.querySelectorAll('.filter-chip');
const noteCards = document.querySelectorAll('.note-card');

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const filter = chip.dataset.filter;
    filterChips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');

    noteCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
  });
});
