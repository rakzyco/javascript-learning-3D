/**
 * Dashboard & Workspace Interactions Module
 * Connects Dashboard & Progress views to the single shared progress store (js/progress-store.js),
 * handles category/practice filtering, CSS preview cube toggle on Dashboard, and toast notifications.
 */

import { getCurrentLanguage, t } from './language.js';
import { navigateTo } from './navigation.js';
import { setLessonCategoryFilter, selectLesson } from './lessons.js';
import { LESSONS_STAGE_01_04 } from './data/lessons-stage-01-04.js';
import { getProgressSnapshot, subscribeProgress } from './progress-store.js';

const MOTION_STORAGE_KEY = 'js3d_reduced_motion';

let toastTimer = null;
let cubePaused = false;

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

/* ---------- Real Shared Progress Sync (Dashboard + Progress View) ---------- */
export function syncDashboardProgress(snapshot = getProgressSnapshot()) {
  const lang = getCurrentLanguage();
  const activeLesson = LESSONS_STAGE_01_04[snapshot.activeLessonId] || LESSONS_STAGE_01_04['stage-01'];

  // 1. Dashboard Stat Cards (100% Real Data from progress-store.js)
  const overallBadge = document.getElementById('dash-overall-badge');
  const overallVal = document.getElementById('dash-overall-value');
  const overallBar = document.getElementById('dash-overall-bar');
  const overallTrack = document.getElementById('dash-overall-track');

  if (overallBadge) overallBadge.textContent = `${snapshot.lessonsPercent}%`;
  if (overallVal) overallVal.textContent = `${snapshot.lessonsPercent}%`;
  if (overallBar) overallBar.style.width = `${snapshot.lessonsPercent}%`;
  if (overallTrack) overallTrack.setAttribute('aria-valuenow', String(snapshot.lessonsPercent));

  const lessonsVal = document.getElementById('dash-lessons-value');
  const lessonsBadge = document.getElementById('dash-lessons-badge');
  if (lessonsVal) {
    lessonsVal.innerHTML = `${snapshot.lessonsCompleted} <span class="stat-muted">/ ${snapshot.lessonsAvailable}</span>`;
  }
  if (lessonsBadge) {
    lessonsBadge.textContent = `${snapshot.lessonsCompleted}/${snapshot.lessonsAvailable}`;
  }

  const practiceVal = document.getElementById('dash-practice-value');
  const practiceBadge = document.getElementById('dash-practice-badge');
  if (practiceVal) {
    practiceVal.innerHTML = `${snapshot.practicesSolved} <span class="stat-muted">/ ${snapshot.practicesAvailable}</span>`;
  }
  if (practiceBadge) {
    practiceBadge.textContent = `${snapshot.practicesSolved}/${snapshot.practicesAvailable}`;
  }

  const threeVal = document.getElementById('dash-3d-value');
  if (threeVal) {
    threeVal.innerHTML = `${snapshot.threeDCompleted} <span class="stat-muted">/ ${snapshot.threeDAvailable}</span>`;
  }

  // 2. Continue Learning Card (reflects real active lesson & real completion %)
  const continueMeta = document.getElementById('dash-continue-meta');
  const continueTitle = document.getElementById('dash-continue-title');
  const continuePct = document.getElementById('dash-continue-pct');
  const continueBar = document.getElementById('dash-continue-bar');
  const continueTrack = document.getElementById('dash-continue-track');

  if (continueMeta && activeLesson) {
    continueMeta.textContent = `${t('lessonsUI.stageLabel')} ${activeLesson.stageNumber} · ${activeLesson.duration[lang] || activeLesson.duration.en}`;
  }
  if (continueTitle && activeLesson) {
    continueTitle.textContent = activeLesson.title[lang] || activeLesson.title.en;
  }
  if (continuePct) continuePct.textContent = `${snapshot.lessonsPercent}%`;
  if (continueBar) continueBar.style.width = `${snapshot.lessonsPercent}%`;
  if (continueTrack) continueTrack.setAttribute('aria-valuenow', String(snapshot.lessonsPercent));

  // 3. Progress View — Live Real Progress Bars
  const practicePct = snapshot.practicesAvailable > 0
    ? Math.round((snapshot.practicesSolved / snapshot.practicesAvailable) * 100)
    : 0;
  const threePct = snapshot.threeDAvailable > 0
    ? Math.round((snapshot.threeDCompleted / snapshot.threeDAvailable) * 100)
    : 0;

  const setBar = (valId, barId, trackId, label, pct) => {
    const v = document.getElementById(valId);
    const b = document.getElementById(barId);
    const tr = document.getElementById(trackId);
    if (v) v.textContent = label;
    if (b) b.style.width = `${pct}%`;
    if (tr) tr.setAttribute('aria-valuenow', String(pct));
  };

  setBar(
    'prog-real-lessons',
    'prog-real-lessons-bar',
    'prog-real-lessons-track',
    `${snapshot.lessonsCompleted} / ${snapshot.lessonsAvailable} (${snapshot.lessonsPercent}%)`,
    snapshot.lessonsPercent
  );
  setBar(
    'prog-real-practices',
    'prog-real-practices-bar',
    'prog-real-practices-track',
    `${snapshot.practicesSolved} / ${snapshot.practicesAvailable} (${practicePct}%)`,
    practicePct
  );
  setBar(
    'prog-real-3d',
    'prog-real-3d-bar',
    'prog-real-3d-track',
    `${snapshot.threeDCompleted} / ${snapshot.threeDAvailable} (${threePct}%)`,
    threePct
  );

  const streakEl = document.getElementById('prog-real-streak');
  if (streakEl) {
    streakEl.textContent = `${snapshot.streakDays} ${t('stats.daysUnit')}`;
  }
}

/* ---------- Category & Practice Filters ---------- */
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

/* ---------- Dashboard Preview Cube Controls ---------- */
export function syncCubeControlsUI() {
  const dashCube = document.getElementById('dashboard-cube');
  if (dashCube) {
    dashCube.classList.toggle('paused', cubePaused);
  }

  const spinKey = cubePaused ? 'playground.resumeMotion' : 'playground.pauseMotion';
  const dashToggle = document.getElementById('dashboard-cube-toggle');
  const motionSwitch = document.getElementById('setting-reduced-motion');

  if (dashToggle) {
    dashToggle.setAttribute('data-i18n', spinKey);
    dashToggle.textContent = t(spinKey);
  }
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
  syncCubeControlsUI();
}

/* ---------- Initialize All Dashboard & View Interactions ---------- */
export function initDashboardInteractions() {
  cubePaused = readStorage(MOTION_STORAGE_KEY) === 'true';
  syncCubeControlsUI();

  // Subscribe Dashboard & Progress View to real shared progress store
  subscribeProgress((snap) => syncDashboardProgress(snap));
  syncDashboardProgress();

  // Dashboard category filter tabs
  document.querySelectorAll('#dashboard-category-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterDashboardCategories(btn.dataset.categoryFilter);
    });
  });

  // Category & Learning Path cards -> navigate to Stage 2 Lessons pre-filtered
  document.querySelectorAll('[data-open-lesson-filter]').forEach((el) => {
    const openFiltered = () => {
      const targetFilter = el.dataset.openLessonFilter;
      navigateTo('lessons');
      setLessonCategoryFilter(targetFilter);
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

  // Continue / Open Interactive Lessons buttons -> jump directly into active Stage 2 Lesson
  document.querySelectorAll('[data-action="continue-lesson"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const snap = getProgressSnapshot();
      navigateTo('lessons');
      selectLesson(snap.activeLessonId);
    });
  });

  // Practice filter bar
  document.querySelectorAll('#practice-filter-bar .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterPractice(btn.dataset.practiceFilter);
    });
  });

  // Dashboard preview cube toggle & Reduced Motion setting
  const dashToggle = document.getElementById('dashboard-cube-toggle');
  const motionSwitch = document.getElementById('setting-reduced-motion');

  if (dashToggle) {
    dashToggle.addEventListener('click', () => setReducedMotion(!cubePaused));
  }
  if (motionSwitch) {
    motionSwitch.addEventListener('change', (e) => {
      setReducedMotion(e.target.checked);
    });
  }
}
