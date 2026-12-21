/**
 * Dashboard & Workspace Interactions Module
 * Handles category filtering, lesson/practice filtering, accessible modal previews,
 * interactive CSS 3D cube controls, and toast notifications.
 */

import { t } from './language.js';
import { navigateTo } from './navigation.js';

const MOTION_STORAGE_KEY = 'js3d_reduced_motion';

let toastTimer = null;
let cubePaused = false;
let cubeWireframe = false;
let lastFocusedElement = null;

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Gracefully ignore storage errors in restricted browsing contexts
  }
}

function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Gracefully ignore storage errors
  }
}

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

/* ---------- Accessible Modal Preview ---------- */
function openPreviewModal({ badgeKey, titleKey, descKey }) {
  const modal = document.getElementById('preview-modal');
  const badge = document.getElementById('modal-badge');
  const title = document.getElementById('modal-title');
  const desc = document.getElementById('modal-desc');
  const closeBtn = document.getElementById('modal-close-btn');

  if (!modal || !badge || !title || !desc) return;

  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  badge.setAttribute('data-i18n', badgeKey);
  badge.textContent = t(badgeKey);
  title.setAttribute('data-i18n', titleKey);
  title.textContent = t(titleKey);
  desc.setAttribute('data-i18n', descKey);
  desc.textContent = t(descKey);

  modal.hidden = false;
  if (closeBtn) closeBtn.focus();
}

function closePreviewModal() {
  const modal = document.getElementById('preview-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

/* ---------- Category & Catalog Filters ---------- */
function filterDashboardCategories(group) {
  document.querySelectorAll('#dashboard-category-filters .filter-pill').forEach((btn) => {
    const isActive = btn.dataset.categoryFilter === group;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('#dashboard-category-grid .category-card').forEach((card) => {
    const match = group === 'all' || card.dataset.categoryGroup === group;
    card.hidden = !match;
  });
}

export function filterLessons(category) {
  document.querySelectorAll('#lessons-filter-bar .filter-pill').forEach((btn) => {
    const isActive = btn.dataset.lessonFilter === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  document.querySelectorAll('#lessons-grid .lesson-card').forEach((card) => {
    const match = category === 'all' || card.dataset.lessonCategory === category;
    card.hidden = !match;
  });
}

function filterPractice(difficulty) {
  document.querySelectorAll('#practice-filter-bar .filter-pill').forEach((btn) => {
    const isActive = btn.dataset.practiceFilter === difficulty;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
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
  writeStorage(MOTION_STORAGE_KEY, String(cubePaused));
  syncCubeControlsUI();
}

export function resetMotionPreference() {
  removeStorage(MOTION_STORAGE_KEY);
  cubePaused = false;
  cubeWireframe = false;
  syncCubeControlsUI();
}

/* ---------- Initialize All Dashboard & View Interactions ---------- */
export function initDashboardInteractions() {
  // Restore reduced motion preference
  cubePaused = readStorage(MOTION_STORAGE_KEY) === 'true';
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

  // Preview Current Lesson buttons -> open active lesson preview directly
  document.querySelectorAll('[data-action="continue-lesson"]').forEach((btn) => {
    btn.addEventListener('click', () => {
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
      writeStorage(MOTION_STORAGE_KEY, 'false');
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
