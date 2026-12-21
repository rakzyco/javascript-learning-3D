/**
 * Dashboard & Workspace Interactions Module
 * Handles category filtering, lesson/practice filtering, modal previews,
 * interactive CSS 3D cube controls, and toast notifications.
 */

import { t } from './language.js';
import { navigateTo } from './navigation.js';

const MOTION_STORAGE_KEY = 'js3d_reduced_motion';

let toastTimer = null;
let cubePaused = false;
let cubeWireframe = false;

export function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* ---------- Modal Preview ---------- */
function openPreviewModal({ badgeKey, titleKey, descKey }) {
  const modal = document.getElementById('preview-modal');
  const badge = document.getElementById('modal-badge');
  const title = document.getElementById('modal-title');
  const desc = document.getElementById('modal-desc');

  if (!modal || !badge || !title || !desc) return;

  badge.setAttribute('data-i18n', badgeKey);
  badge.textContent = t(badgeKey);
  title.setAttribute('data-i18n', titleKey);
  title.textContent = t(titleKey);
  desc.setAttribute('data-i18n', descKey);
  desc.textContent = t(descKey);

  modal.hidden = false;
}

function closePreviewModal() {
  const modal = document.getElementById('preview-modal');
  if (modal) modal.hidden = true;
}

/* ---------- Category & Catalog Filters ---------- */
function filterDashboardCategories(group) {
  document.querySelectorAll('#dashboard-category-filters .filter-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.categoryFilter === group);
  });

  document.querySelectorAll('#dashboard-category-grid .category-card').forEach((card) => {
    const match = group === 'all' || card.dataset.categoryGroup === group;
    card.hidden = !match;
  });
}

export function filterLessons(category) {
  document.querySelectorAll('#lessons-filter-bar .filter-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lessonFilter === category);
  });

  document.querySelectorAll('#lessons-grid .lesson-card').forEach((card) => {
    const match = category === 'all' || card.dataset.lessonCategory === category;
    card.hidden = !match;
  });
}

function filterPractice(difficulty) {
  document.querySelectorAll('#practice-filter-bar .filter-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.practiceFilter === difficulty);
  });

  document.querySelectorAll('#practice-grid .practice-card').forEach((card) => {
    const match = difficulty === 'all' || card.dataset.difficulty === difficulty;
    card.hidden = !match;
  });
}

/* ---------- 3D CSS Preview Cube Controls ---------- */
export function syncCubeControlsUI() {
  const cubes = [
    document.getElementById('dashboard-cube'),
    document.getElementById('playground-cube')
  ].filter(Boolean);

  cubes.forEach((cube) => {
    cube.classList.toggle('paused', cubePaused);
    cube.classList.toggle('wireframe', cubeWireframe);
  });

  const spinKey = cubePaused ? 'playground.resumeMotion' : 'playground.pauseMotion';
  const wireKey = cubeWireframe ? 'playground.solid' : 'playground.wireframe';

  const dashToggle = document.getElementById('dashboard-cube-toggle');
  const pgSpinToggle = document.getElementById('pg-toggle-spin');
  const pgWireToggle = document.getElementById('pg-toggle-wireframe');
  const codeSpinVal = document.getElementById('code-spin-val');
  const codeWireVal = document.getElementById('code-wireframe-val');
  const motionSwitch = document.getElementById('setting-reduced-motion');

  if (dashToggle) {
    dashToggle.setAttribute('data-i18n', spinKey);
    dashToggle.textContent = t(spinKey);
  }
  if (pgSpinToggle) {
    pgSpinToggle.setAttribute('data-i18n', spinKey);
    pgSpinToggle.textContent = t(spinKey);
  }
  if (pgWireToggle) {
    pgWireToggle.setAttribute('data-i18n', wireKey);
    pgWireToggle.textContent = t(wireKey);
  }
  if (codeSpinVal) codeSpinVal.textContent = String(!cubePaused);
  if (codeWireVal) codeWireVal.textContent = String(cubeWireframe);
  if (motionSwitch) motionSwitch.checked = cubePaused;
}

export function setReducedMotion(paused) {
  cubePaused = Boolean(paused);
  localStorage.setItem(MOTION_STORAGE_KEY, String(cubePaused));
  syncCubeControlsUI();
}

export function resetMotionPreference() {
  localStorage.removeItem(MOTION_STORAGE_KEY);
  cubePaused = false;
  cubeWireframe = false;
  syncCubeControlsUI();
}

/* ---------- Initialize All Dashboard & View Interactions ---------- */
export function initDashboardInteractions() {
  // Restore reduced motion preference
  cubePaused = localStorage.getItem(MOTION_STORAGE_KEY) === 'true';
  syncCubeControlsUI();

  // Dashboard category filter tabs
  document.querySelectorAll('#dashboard-category-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterDashboardCategories(btn.dataset.categoryFilter);
    });
  });

  // Category cards -> navigate to Lessons pre-filtered
  document.querySelectorAll('[data-open-lesson-filter]').forEach((el) => {
    const openFiltered = () => {
      const targetFilter = el.dataset.openLessonFilter;
      navigateTo('lessons');
      filterLessons(targetFilter);
    };

    el.addEventListener('click', openFiltered);
    if (el.getAttribute('tabindex') === '0') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFiltered();
        }
      });
    }
  });

  // Continue / Resume Lesson buttons -> jump to active lesson preview
  document.querySelectorAll('[data-action="continue-lesson"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigateTo('lessons');
      filterLessons('dom');
      openPreviewModal({
        badgeKey: 'modal.lessonBadge',
        titleKey: 'lessons.l5Title',
        descKey: 'lessons.l5Desc'
      });
    });
  });

  // Lessons filter bar
  document.querySelectorAll('#lessons-filter-bar .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterLessons(btn.dataset.lessonFilter);
    });
  });

  // Practice filter bar
  document.querySelectorAll('#practice-filter-bar .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterPractice(btn.dataset.practiceFilter);
    });
  });

  // Lesson preview buttons
  document.querySelectorAll('[data-preview-lesson]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.previewLesson;
      openPreviewModal({
        badgeKey: 'modal.lessonBadge',
        titleKey: `lessons.${id}Title`,
        descKey: `lessons.${id}Desc`
      });
    });
  });

  // Practice challenge preview buttons
  document.querySelectorAll('[data-preview-challenge]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.previewChallenge;
      openPreviewModal({
        badgeKey: 'modal.challengeBadge',
        titleKey: `practicePage.${id}Title`,
        descKey: `practicePage.${id}Desc`
      });
    });
  });

  // Modal close handlers
  const modal = document.getElementById('preview-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const dismissBtn = document.getElementById('modal-dismiss-btn');
  const modalPlaygroundBtn = document.getElementById('modal-playground-btn');

  if (closeBtn) closeBtn.addEventListener('click', closePreviewModal);
  if (dismissBtn) dismissBtn.addEventListener('click', closePreviewModal);
  if (modalPlaygroundBtn) {
    modalPlaygroundBtn.addEventListener('click', () => {
      closePreviewModal();
      navigateTo('playground');
    });
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePreviewModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePreviewModal();
  });

  // 3D Preview Cube controls (Dashboard + Playground)
  const dashToggle = document.getElementById('dashboard-cube-toggle');
  const pgSpinToggle = document.getElementById('pg-toggle-spin');
  const pgWireToggle = document.getElementById('pg-toggle-wireframe');
  const pgResetBtn = document.getElementById('pg-reset-cube');
  const motionSwitch = document.getElementById('setting-reduced-motion');

  if (dashToggle) {
    dashToggle.addEventListener('click', () => setReducedMotion(!cubePaused));
  }
  if (pgSpinToggle) {
    pgSpinToggle.addEventListener('click', () => setReducedMotion(!cubePaused));
  }
  if (pgWireToggle) {
    pgWireToggle.addEventListener('click', () => {
      cubeWireframe = !cubeWireframe;
      syncCubeControlsUI();
    });
  }
  if (pgResetBtn) {
    pgResetBtn.addEventListener('click', () => {
      cubePaused = false;
      cubeWireframe = false;
      localStorage.setItem(MOTION_STORAGE_KEY, 'false');
      syncCubeControlsUI();
      showToast(t('toast.cubeReset'));
    });
  }
  if (motionSwitch) {
    motionSwitch.addEventListener('change', (e) => {
      setReducedMotion(e.target.checked);
    });
  }
}
