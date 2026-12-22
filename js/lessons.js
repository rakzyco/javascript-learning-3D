/**
 * Stage 2 Interactive JavaScript Learning System (Quality Upgrade)
 * Manages 20-stage curriculum navigation (with mobile drawer), search, category & bookmark filters,
 * bilingual 11-section lesson rendering, Visual Code Execution Stepper, XYZ Coordinate Visualizer,
 * Editor Layout Controls (Split / Larger Editor / Larger 3D + draggable resizer),
 * syntax-highlighted code editor with line numbers, isolated sandbox execution,
 * Three.js 3D visual demos, personal notes, bookmarks, and completion tracking.
 */

import {
  getCurriculumStages,
  getLessonMeta,
  getAdjacentLessonIds,
  isLessonAvailable,
  resolveLessonId,
  loadLesson,
  getCachedLesson,
  getCachedVisualSteps
} from './data/lessons-registry.js';
import { getCurrentLanguage, t } from './language.js';
import { getActiveSection, syncLocationHash } from './navigation.js';
import { highlightJavaScript } from './highlighter.js';
import { runCodeInSandbox } from './sandbox.js';
import { LessonThreeStage } from './three-preview.js';
import {
  getBookmarkedLessons,
  isLessonBookmarked,
  toggleLessonBookmark,
  getLessonNote,
  saveLessonNote,
  clearLessonNote
} from './notes-bookmarks.js';
import {
  AVAILABLE_LESSON_IDS,
  getProgressSnapshot,
  isLessonCompleted,
  toggleLessonCompleted,
  getActiveLessonId,
  setActiveLessonId
} from './progress-store.js';

const LAYOUT_STORAGE_KEY = 'js3d_workbench_layout';
const AVAILABLE_STAGE_IDS = AVAILABLE_LESSON_IDS;

let activeLessonId = 'stage-01';
let activeCategory = 'all';
let searchQuery = '';
let editorMode = 'example'; // 'example' | 'exercise'
let workbenchLayout = 'split'; // 'split' | 'editor' | 'preview'
let splitRatio = 50; // percentage for left column in split mode
let activeStepIndex = 0;
let stepPlayTimer = null;
let threeStage = null;
let threeStageLessonId = null;
let activeVisualizer = null;
let activeVisualizerLessonId = null;
let renderedLessonId = null;
let consoleStatusKey = null; // null | 'ok' | 'error'
let visualizerMountSeq = 0;
let noteSaveTimer = null;
let lessonLoadState = 'idle'; // 'idle' | 'loading' | 'ready' | 'error'
let lastLoadError = null;
let loadRequestSeq = 0;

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
    // Gracefully ignore storage errors
  }
}

export function getLessonProgressSummary() {
  const snap = getProgressSnapshot();
  return {
    completedCount: snap.lessonsCompleted,
    availableCount: snap.lessonsAvailable,
    totalStages: snap.totalCurriculumStages,
    percent: snap.lessonsPercent
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ---------- Mobile Curriculum Drawer ---------- */
function openCurriculumDrawer() {
  const sidebar = document.getElementById('curriculum-sidebar');
  const backdrop = document.getElementById('curriculum-drawer-backdrop');
  const openBtn = document.getElementById('curriculum-drawer-open-btn');
  const closeBtn = document.getElementById('curriculum-drawer-close-btn');

  if (sidebar) sidebar.classList.add('drawer-open');
  if (backdrop) backdrop.classList.add('open');
  if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

function closeCurriculumDrawer() {
  const sidebar = document.getElementById('curriculum-sidebar');
  const backdrop = document.getElementById('curriculum-drawer-backdrop');
  const openBtn = document.getElementById('curriculum-drawer-open-btn');

  if (!sidebar || !sidebar.classList.contains('drawer-open')) return;
  sidebar.classList.remove('drawer-open');
  if (backdrop) backdrop.classList.remove('open');
  if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function updateMobileCurrentStageLabel() {
  const el = document.getElementById('curriculum-mobile-current');
  const meta = getLessonMeta(activeLessonId);
  if (el && meta) {
    el.textContent = `${t('lessonsUI.stageLabel')} ${meta.number}`;
  }
}

function updateProgressBanner() {
  const { completedCount, availableCount, percent } = getLessonProgressSummary();
  const countEl = document.getElementById('lessons-progress-count');
  const fillEl = document.getElementById('lessons-progress-fill');
  const trackEl = document.getElementById('lessons-progress-track');

  if (countEl) {
    countEl.textContent = `${completedCount} / ${availableCount} (${percent}%)`;
  }
  if (fillEl) {
    fillEl.style.width = `${percent}%`;
  }
  if (trackEl) {
    trackEl.setAttribute('aria-valuenow', String(percent));
  }
}

function renderCurriculumList() {
  const listEl = document.getElementById('curriculum-stage-list');
  if (!listEl) return;

  const lang = getCurrentLanguage();
  const query = searchQuery.trim().toLowerCase();
  const bookmarks = getBookmarkedLessons();

  const normalizedCategory = activeCategory === 'motion' ? 'css' : activeCategory;
  const filtered = getCurriculumStages().filter((stage) => {
    const stageTrack = stage.track || 'core';
    if (normalizedCategory === 'bookmarked') {
      if (!bookmarks.has(stage.id)) return false;
    } else if (normalizedCategory === 'core') {
      if (stageTrack !== 'core') return false;
    } else if (normalizedCategory !== 'all' && stage.category !== normalizedCategory && stageTrack !== normalizedCategory) {
      return false;
    }

    if (!query) return true;
    const hay = `${stage.id} ${stage.canonicalId || ''} ${stageTrack} ${stage.number} ${stage.title.en} ${stage.title.km} ${stage.summary.en} ${stage.summary.km}`.toLowerCase();
    return hay.includes(query);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<li class="curriculum-empty">${escapeHtml(t('lessonsUI.noMatches'))}</li>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((stage) => {
      const isCurrent = stage.id === activeLessonId;
      const isDone = isLessonCompleted(stage.id);
      const isSaved = bookmarks.has(stage.id);
      const statusBadge = !stage.available
        ? `<span class="stage-status-tag locked">${escapeHtml(t('lessonsUI.comingSoon'))}</span>`
        : isDone
          ? `<span class="stage-status-tag done">${escapeHtml(t('status.completed'))}</span>`
          : stage.has3D
            ? `<span class="stage-status-tag three">3D</span>`
            : `<span class="stage-status-tag ready">JS</span>`;

      const bookmarkIcon = isSaved ? `<span class="stage-bookmark-star" aria-label="${escapeHtml(t('lessonsUI.bookmarkedBtn'))}">★</span>` : '';
      const stageTrack = stage.track || 'core';
      const trackBadgeMap = {
        core: t('tracks.coreShort'),
        dom: t('tracks.domShort'),
        css: t('tracks.cssShort'),
        threejs: t('tracks.threeShort')
      };
      const trackPill = `<span class="stage-track-pill is-${escapeHtml(stageTrack)}">${escapeHtml(trackBadgeMap[stageTrack] || stageTrack)}</span>`;

      return `
        <li>
          <button
            type="button"
            class="curriculum-item ${isCurrent ? 'active' : ''} ${!stage.available ? 'locked' : ''}"
            data-stage-id="${stage.id}"
            data-track-id="${stageTrack}"
            ${!stage.available ? 'disabled' : ''}
            aria-current="${isCurrent ? 'step' : 'false'}"
          >
            <span class="curriculum-num">${stage.number}</span>
            <span class="curriculum-copy">
              <span class="curriculum-title">${escapeHtml(stage.title[lang] || stage.title.en)}</span>
              <span class="curriculum-meta">${trackPill}${statusBadge}${bookmarkIcon}</span>
            </span>
          </button>
        </li>
      `;
    })
    .join('');

  listEl.querySelectorAll('.curriculum-item:not([disabled])').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLesson(btn.dataset.stageId);
      closeCurriculumDrawer();
    });
  });
}

/* ---------- Code Editor Highlight & Line Gutter ---------- */
function updateCodeHighlight(code) {
  const highlightEl = document.getElementById('lesson-code-highlight');
  const gutterEl = document.getElementById('lesson-code-gutter');
  if (highlightEl) {
    // Trailing newline ensures last empty line scrolls symmetrically with textarea
    highlightEl.innerHTML = `${highlightJavaScript(code)}\n`;
  }
  if (gutterEl) {
    const lineCount = Math.max(code.split('\n').length, 1);
    const numbers = Array.from({ length: lineCount }, (_, idx) => idx + 1).join('\n');
    gutterEl.textContent = `${numbers}\n`;
  }
}

/* ---------- Console Output ---------- */
function renderConsoleOutput(result) {
  const outputEl = document.getElementById('lesson-console-output');
  const statusEl = document.getElementById('lesson-run-status');
  if (!outputEl || !statusEl) return;

  if (result.timedOut) {
    statusEl.className = 'run-status error';
    statusEl.textContent = t('lessonsUI.statusError');
    outputEl.innerHTML = `<div class="console-line error">${escapeHtml(t('lessonsUI.timeoutError'))}</div>`;
    return;
  }

  const lines = result.logs.map(
    (entry) => `<div class="console-line ${entry.type}">${escapeHtml(entry.text)}</div>`
  );

  if (!result.ok && result.error) {
    lines.push(`<div class="console-line error">${escapeHtml(result.error)}</div>`);
    consoleStatusKey = 'error';
    statusEl.className = 'run-status error';
    statusEl.textContent = t('lessonsUI.statusError');
  } else {
    consoleStatusKey = 'ok';
    statusEl.className = 'run-status ok';
    statusEl.textContent = t('lessonsUI.statusSuccess');
    if (lines.length === 0) {
      lines.push(`<div class="console-line muted">${escapeHtml(t('lessonsUI.noConsoleOutput'))}</div>`);
    }
  }

  outputEl.innerHTML = lines.join('');
}

async function executeCurrentCode() {
  const textarea = document.getElementById('lesson-code-input');
  if (!textarea) return;

  const result = await runCodeInSandbox(textarea.value);
  renderConsoleOutput(result);

  if (result.ok && result.sceneCommands.length > 0) {
    if (threeStage) {
      threeStage.applyCommands(result.sceneCommands);
    }
    const lastArrayCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncArray');
    if (lastArrayCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastArrayCmd.items);
    }
    const lastObjectCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncObject');
    if (lastObjectCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastObjectCmd.payload);
    }
    const lastStringCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncString');
    if (lastStringCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastStringCmd.text, lastStringCmd.highlightIndices || []);
    }
    const lastNumberCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncNumber');
    if (lastNumberCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastNumberCmd.value, lastNumberCmd.label, lastNumberCmd.secondary);
    }
    const lastDateCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncDate');
    if (lastDateCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastDateCmd.payload);
    }
    const lastRegexCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncRegex');
    if (lastRegexCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastRegexCmd.payload);
    }
    const lastJsonCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncJson');
    if (lastJsonCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastJsonCmd.payload);
    }
    const lastMapSetCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncMapSet');
    if (lastMapSetCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastMapSetCmd.payload);
    }
    const lastWeakCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncWeakCollection');
    if (lastWeakCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastWeakCmd.payload);
    }
    const lastClassCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncClass');
    if (lastClassCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastClassCmd.payload);
    }
    const lastProtoCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncPrototype');
    if (lastProtoCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastProtoCmd.payload);
    }
    const lastProxyCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncProxy');
    if (lastProxyCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastProxyCmd.payload);
    }
    const lastIterCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncIterator');
    if (lastIterCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastIterCmd.payload);
    }
    const lastEvLoopCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncEventLoop');
    if (lastEvLoopCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastEvLoopCmd.payload);
    }
    const lastWorkerCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncWorker');
    if (lastWorkerCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastWorkerCmd.payload);
    }
    const lastDomCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncDom');
    if (lastDomCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastDomCmd.payload);
    }
    const lastCssCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncCss');
    if (lastCssCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastCssCmd.payload);
    }
    const lastThreeCmd = [...result.sceneCommands].reverse().find((c) => c.action === 'syncThree');
    if (lastThreeCmd && activeVisualizer && typeof activeVisualizer.syncFromCode === 'function') {
      activeVisualizer.syncFromCode(lastThreeCmd.payload);
    }
  }
}

/* ---------- XYZ Coordinate Visualizer Sync ---------- */
function syncXYZReadouts({ x, y, z }) {
  const fx = Number(x || 0).toFixed(1);
  const fy = Number(y || 0).toFixed(1);
  const fz = Number(z || 0).toFixed(1);

  const sx = document.getElementById('xyz-slider-x');
  const sy = document.getElementById('xyz-slider-y');
  const sz = document.getElementById('xyz-slider-z');
  const vx = document.getElementById('xyz-val-x');
  const vy = document.getElementById('xyz-val-y');
  const vz = document.getElementById('xyz-val-z');
  const codeEl = document.getElementById('xyz-live-code');

  if (sx) sx.value = fx;
  if (sy) sy.value = fy;
  if (sz) sz.value = fz;
  if (vx) vx.textContent = fx;
  if (vy) vy.textContent = fy;
  if (vz) vz.textContent = fz;
  if (codeEl) codeEl.textContent = `sceneAPI.setPosition(${fx}, ${fy}, ${fz});`;
}

/* ---------- Optional Interactive Data Visualizer Mounting (Phase 3B) ---------- */
function destroyActiveVisualizer() {
  visualizerMountSeq += 1;
  if (activeVisualizer && typeof activeVisualizer.destroy === 'function') {
    activeVisualizer.destroy();
  }
  activeVisualizer = null;
  activeVisualizerLessonId = null;
}

async function mountDataVisualizer(lesson) {
  destroyActiveVisualizer();
  if (!lesson || !lesson.dataVisualizer) return;

  const host = document.getElementById('sec-data-visualizer');
  if (!host) return;

  const seq = ++visualizerMountSeq;
  try {
    if (lesson.dataVisualizer === 'array') {
      const mod = await import('./visualizers/array-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountArrayVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: ({ items, highlightIndices }) => {
          if (threeStage && typeof threeStage.renderArrayCubes === 'function') {
            threeStage.renderArrayCubes(items, { highlightIndices });
          }
        }
      });
    } else if (lesson.dataVisualizer === 'object') {
      const mod = await import('./visualizers/object-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountObjectVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: ({ payload }) => {
          if (threeStage && typeof threeStage.renderObjectScene === 'function') {
            threeStage.renderObjectScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'string') {
      const mod = await import('./visualizers/string-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountStringVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: ({ text, highlightIndices }) => {
          if (threeStage && typeof threeStage.renderStringBlocks === 'function') {
            threeStage.renderStringBlocks(text, { highlightIndices });
          }
        }
      });
    } else if (lesson.dataVisualizer === 'number') {
      const mod = await import('./visualizers/number-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountNumberVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: ({ value, secondary, label, bars }) => {
          if (threeStage && typeof threeStage.renderNumberScene === 'function') {
            threeStage.renderNumberScene({ value, secondary, label, bars });
          }
        }
      });
    } else if (lesson.dataVisualizer === 'date') {
      const mod = await import('./visualizers/date-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountDateVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderDateTimeline === 'function') {
            threeStage.renderDateTimeline(payload);
          }
        }
      });    } else if (lesson.dataVisualizer === 'regex') {
      const mod = await import('./visualizers/regex-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountRegexVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderRegexExplorer === 'function') {
            threeStage.renderRegexExplorer(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'json') {
      const mod = await import('./visualizers/json-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountJsonVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderJsonExplorer === 'function') {
            threeStage.renderJsonExplorer(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'map-set') {
      const mod = await import('./visualizers/map-set-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountMapSetVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderMapSetScene === 'function') {
            threeStage.renderMapSetScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'weak-collection') {
      const mod = await import('./visualizers/weak-collection-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountWeakCollectionVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderWeakCollectionScene === 'function') {
            threeStage.renderWeakCollectionScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'class') {
      const mod = await import('./visualizers/class-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountClassVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderClassScene === 'function') {
            threeStage.renderClassScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'prototype') {
      const mod = await import('./visualizers/prototype-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountPrototypeVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderPrototypeScene === 'function') {
            threeStage.renderPrototypeScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'proxy') {
      const mod = await import('./visualizers/proxy-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountProxyVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderProxyScene === 'function') {
            threeStage.renderProxyScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'iterator') {
      const mod = await import('./visualizers/iterator-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountIteratorVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderIteratorScene === 'function') {
            threeStage.renderIteratorScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'event-loop') {
      const mod = await import('./visualizers/event-loop-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountEventLoopVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderEventLoopScene === 'function') {
            threeStage.renderEventLoopScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'worker') {
      const mod = await import('./visualizers/worker-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountWorkerVisualizer(host, {
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderWorkerScene === 'function') {
            threeStage.renderWorkerScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'dom') {
      const mod = await import('./visualizers/dom-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountDomVisualizer(host, {
        lessonId: lesson.id,
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderDomScene === 'function') {
            threeStage.renderDomScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'css') {
      const mod = await import('./visualizers/css-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountCssVisualizer(host, {
        lessonId: lesson.id,
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderCssScene === 'function') {
            threeStage.renderCssScene(payload);
          }
        }
      });
    } else if (lesson.dataVisualizer === 'three') {
      const mod = await import('./visualizers/three-visualizer.js');
      if (seq !== visualizerMountSeq || lesson.id !== activeLessonId || !host.isConnected) return;
      activeVisualizer = mod.mountThreeVisualizer(host, {
        lessonId: lesson.id,
        getLang: getCurrentLanguage,
        onStateChange: (payload) => {
          if (threeStage && typeof threeStage.renderThreeTrackScene === 'function') {
            threeStage.renderThreeTrackScene(payload);
          }
        }
      });
    }
    if (seq === visualizerMountSeq && lesson.id === activeLessonId && host.isConnected && activeVisualizer) {
      activeVisualizerLessonId = lesson.id;
    }
  } catch {
    if (seq === visualizerMountSeq && host) {
      host.innerHTML = `<p class="lesson-error-detail">${escapeHtml(t('lessonsUI.loadErrorDesc'))}</p>`;
    }
  }
}

/* ---------- Three.js Mounting ---------- */
async function mountThreeVisual(lesson) {
  if (threeStage) {
    threeStage.dispose();
    threeStage = null;
    threeStageLessonId = null;
  }

  const host = document.getElementById('lesson-three-canvas-host');
  if (!lesson.visual3d || !host) return;

  host.innerHTML = `<div class="three-loading">${escapeHtml(t('lessonsUI.loading3D'))}</div>`;
  const stage = new LessonThreeStage(host, {
    onPositionChange: (pos) => syncXYZReadouts(pos)
  });
  threeStage = stage;
  threeStageLessonId = lesson.id;

  try {
    await stage.init(lesson.visual3d.mode);
    if (threeStage !== stage || lesson.id !== activeLessonId || !host.isConnected) return;
    const initialRun = await runCodeInSandbox(lesson.starterCode);
    if (threeStage !== stage || lesson.id !== activeLessonId || !host.isConnected) return;
    if (initialRun.ok && initialRun.sceneCommands.length > 0) {
      stage.applyCommands(initialRun.sceneCommands);
    }
    syncXYZReadouts(stage.getObjectPosition());
  } catch {
    if (threeStage === stage && host) {
      host.innerHTML = `<div class="three-loading error">${escapeHtml(t('lessonsUI.threeLoadError'))}</div>`;
    }
  }
}

/* ---------- Visual Code Execution Stepper ---------- */
function stopStepPlayback() {
  if (stepPlayTimer) {
    clearInterval(stepPlayTimer);
    stepPlayTimer = null;
  }
  const playBtn = document.getElementById('stepper-play-btn');
  if (playBtn) playBtn.textContent = t('lessonsUI.playSteps');
}

function renderVisualStepperBody(lessonId) {
  const steps = getCachedVisualSteps(lessonId);
  if (steps.length === 0) return;

  if (activeStepIndex >= steps.length) activeStepIndex = 0;
  const lang = getCurrentLanguage();
  const step = steps[activeStepIndex];
  if (!step || typeof step !== 'object') return;

  const counterEl = document.getElementById('stepper-counter');
  const codeLineEl = document.getElementById('stepper-line-badge');
  const codeSnippetEl = document.getElementById('stepper-code-snippet');
  const explainEl = document.getElementById('stepper-explanation');
  const varsEl = document.getElementById('stepper-vars-list');
  const prevBtn = document.getElementById('stepper-prev-btn');
  const nextBtn = document.getElementById('stepper-next-btn');

  if (counterEl) {
    counterEl.textContent = `${t('lessonsUI.stepOf')} ${activeStepIndex + 1} / ${steps.length}`;
  }
  if (codeLineEl) {
    codeLineEl.textContent = `${t('lessonsUI.lineLabel')} ${step.line ?? activeStepIndex + 1}`;
  }
  if (codeSnippetEl) {
    codeSnippetEl.innerHTML = highlightJavaScript(typeof step.code === 'string' ? step.code : '');
  }
  if (explainEl) {
    explainEl.textContent = step[lang] || step.en || '';
  }
  if (varsEl) {
    const entries = Object.entries(step.vars || {});
    if (entries.length === 0) {
      varsEl.innerHTML = `<span class="mono-meta">${escapeHtml(t('lessonsUI.noVarsAtStep'))}</span>`;
    } else {
      varsEl.innerHTML = entries
        .map(
          ([k, v]) => `
          <span class="var-chip">
            <span class="var-chip-name">${escapeHtml(k)}</span>
            <span>=</span>
            <span class="var-chip-val">${escapeHtml(v)}</span>
          </span>`
        )
        .join('');
    }
  }

  document.querySelectorAll('.stepper-dot').forEach((dot) => {
    const idx = Number(dot.dataset.stepIndex);
    dot.classList.toggle('active', idx === activeStepIndex);
    dot.setAttribute('aria-current', idx === activeStepIndex ? 'step' : 'false');
  });

  if (prevBtn) prevBtn.disabled = activeStepIndex === 0;
  if (nextBtn) nextBtn.disabled = activeStepIndex === steps.length - 1;
}

/* ---------- Workbench Layout Controls ---------- */
function applyWorkbenchLayout(layout) {
  workbenchLayout = layout === 'editor' || layout === 'preview' ? layout : 'split';
  writeStorage(LAYOUT_STORAGE_KEY, workbenchLayout);

  const wb = document.getElementById('lesson-workbench');
  if (wb) {
    wb.classList.remove('layout-split', 'layout-editor', 'layout-preview');
    wb.classList.add(`layout-${workbenchLayout}`);
    if (workbenchLayout === 'split') {
      wb.style.setProperty('--split-left', `${splitRatio}%`);
    }
  }

  document.querySelectorAll('[data-workbench-layout]').forEach((btn) => {
    const isActive = btn.dataset.workbenchLayout === workbenchLayout;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function bindWorkbenchResizer() {
  const resizer = document.getElementById('workbench-resizer');
  const wb = document.getElementById('lesson-workbench');
  if (!resizer || !wb) return;

  let dragging = false;

  resizer.addEventListener('pointerdown', (e) => {
    dragging = true;
    resizer.classList.add('dragging');
    resizer.setPointerCapture?.(e.pointerId);
  });

  resizer.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const rect = wb.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    splitRatio = Math.min(Math.max(Math.round(pct), 32), 68);
    wb.style.setProperty('--split-left', `${splitRatio}%`);
  });

  const endDrag = () => {
    dragging = false;
    resizer.classList.remove('dragging');
  };
  resizer.addEventListener('pointerup', endDrag);
  resizer.addEventListener('pointercancel', endDrag);
}

/* ---------- Loading & Error States (Dynamic Lesson Modules) ---------- */
function renderLessonLoadingState(lessonId = activeLessonId) {
  const container = document.getElementById('lesson-detail-container');
  if (!container) return;
  const lang = getCurrentLanguage();
  const meta = getLessonMeta(lessonId);
  const stageBadge = meta
    ? `<span class="pill-tag accent">${escapeHtml(t('lessonsUI.stageLabel'))} ${escapeHtml(meta.number)}</span>`
    : '';
  const stageTitle = meta ? escapeHtml(meta.title[lang] || meta.title.en) : '';

  updateMobileCurrentStageLabel();
  container.innerHTML = `
    <article class="card lesson-state-card" role="status" aria-live="polite">
      <div class="lesson-loading-spinner" aria-hidden="true"></div>
      ${stageBadge}
      <h2 class="lesson-state-title">${escapeHtml(t('lessonsUI.loadingTitle'))}</h2>
      ${stageTitle ? `<p class="lesson-state-desc"><strong>${stageTitle}</strong></p>` : ''}
      <p class="lesson-state-desc">${escapeHtml(t('lessonsUI.loadingDesc'))}</p>
    </article>
  `;
}

function renderLessonErrorState(lessonId = activeLessonId, error = lastLoadError) {
  const container = document.getElementById('lesson-detail-container');
  if (!container) return;
  const isUnavailable = error?.code === 'UNAVAILABLE' || error?.code === 'NOT_FOUND';
  const detailText = isUnavailable
    ? t('lessonsUI.unavailableError')
    : (error?.message || '');

  updateMobileCurrentStageLabel();
  container.innerHTML = `
    <article class="card lesson-state-card lesson-error-card" role="alert">
      <h2 class="lesson-state-title">${escapeHtml(t('lessonsUI.loadErrorTitle'))}</h2>
      <p class="lesson-state-desc">${escapeHtml(t('lessonsUI.loadErrorDesc'))}</p>
      ${detailText ? `<p class="lesson-error-detail">${escapeHtml(detailText)}</p>` : ''}
      <button type="button" class="btn btn-primary btn-sm" id="lesson-retry-btn">
        ${escapeHtml(t('lessonsUI.retryLoadBtn'))}
      </button>
    </article>
  `;

  const retryBtn = document.getElementById('lesson-retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      selectLesson(lessonId, { forceRetry: true, scrollTop: false });
    });
  }
}

/* ---------- Render Active Lesson ---------- */
function renderActiveLesson({ preserveState = false } = {}) {
  stopStepPlayback();
  const container = document.getElementById('lesson-detail-container');
  if (!container) return;

  if (lessonLoadState === 'loading') {
    destroyActiveVisualizer();
    renderLessonLoadingState(activeLessonId);
    return;
  }
  if (lessonLoadState === 'error') {
    destroyActiveVisualizer();
    renderLessonErrorState(activeLessonId, lastLoadError);
    return;
  }

  const lesson = getCachedLesson(activeLessonId);
  if (!lesson) return;

  const canPreserve = Boolean(preserveState && renderedLessonId === lesson.id);
  const prevScrollX = canPreserve && typeof window !== 'undefined' ? window.scrollX || 0 : 0;
  const prevScrollY = canPreserve && typeof window !== 'undefined' ? window.scrollY || 0 : 0;
  const savedCode = canPreserve ? document.getElementById('lesson-code-input')?.value ?? null : null;
  const savedNoteDraft = canPreserve ? document.getElementById('lesson-notes-input')?.value ?? null : null;
  const savedConsoleHtml = canPreserve && consoleStatusKey
    ? document.getElementById('lesson-console-output')?.innerHTML ?? null
    : null;
  const savedStatusKey = canPreserve ? consoleStatusKey : null;
  const solutionWasOpen = canPreserve
    ? Boolean(document.getElementById('lesson-model-solution-panel') && !document.getElementById('lesson-model-solution-panel').hidden)
    : false;
  const preservedVizHost =
    canPreserve && activeVisualizer && activeVisualizerLessonId === lesson.id
      ? document.getElementById('sec-data-visualizer')
      : null;
  const preserveThree = Boolean(
    canPreserve && threeStage && !threeStage.disposed && threeStageLessonId === lesson.id && lesson.visual3d
  );

  if (!preservedVizHost) {
    destroyActiveVisualizer();
  }
  if (!canPreserve) {
    consoleStatusKey = null;
  }

  const lang = getCurrentLanguage();
  const isDone = isLessonCompleted(lesson.id);
  const isSaved = isLessonBookmarked(lesson.id);
  const savedNote = getLessonNote(lesson.id);
  const visualSteps = getCachedVisualSteps(lesson.id);
  const { prevId, nextId } = getAdjacentLessonIds(lesson.id);
  const activeCode = savedCode !== null
    ? savedCode
    : editorMode === 'exercise'
      ? lesson.exercise.starterCode
      : lesson.starterCode;
  const effectiveLayout = lesson.visual3d ? workbenchLayout : workbenchLayout === 'editor' ? 'editor' : 'split';
  renderedLessonId = lesson.id;

  updateMobileCurrentStageLabel();

  container.innerHTML = `
    <article class="card lesson-article">
      <!-- Lesson Header -->
      <header class="lesson-article-header">
        <div class="lesson-meta-row">
          <span class="pill-tag accent">${escapeHtml(t('lessonsUI.stageLabel'))} ${lesson.stageNumber}</span>
          <span class="mono-meta">${escapeHtml(lesson.duration[lang] || lesson.duration.en)}</span>
          ${lesson.visual3d ? `<span class="code-chip">Three.js 3D</span>` : `<span class="code-chip">JavaScript Core</span>`}
        </div>
        <h2 class="lesson-main-title">${escapeHtml(lesson.title[lang] || lesson.title.en)}</h2>
        <div class="lesson-header-actions">
          <button type="button" class="btn ${isDone ? 'btn-secondary' : 'btn-primary'} btn-sm" id="lesson-complete-btn">
            ${escapeHtml(isDone ? t('lessonsUI.completedBtn') : t('lessonsUI.markCompleteBtn'))}
          </button>
          <button
            type="button"
            class="btn btn-secondary btn-sm bookmark-btn ${isSaved ? 'is-bookmarked' : ''}"
            id="lesson-bookmark-btn"
            aria-pressed="${isSaved}"
          >
            ${isSaved ? '★' : '☆'} ${escapeHtml(isSaved ? t('lessonsUI.bookmarkedBtn') : t('lessonsUI.bookmarkBtn'))}
          </button>
        </div>

        <!-- Quick Section Jump Bar -->
        <nav class="lesson-jump-bar" aria-label="Lesson sections">
          <a href="#sec-concept" class="jump-pill">${escapeHtml(t('lessonsUI.jumpConcept'))}</a>
          <a href="#sec-workbench" class="jump-pill">${escapeHtml(t('lessonsUI.jumpCode'))}</a>
          <a href="#sec-visual-stepper" class="jump-pill">${escapeHtml(t('lessonsUI.jumpVisualSteps'))}</a>
          <a href="#sec-mistakes" class="jump-pill">${escapeHtml(t('lessonsUI.jumpMistakes'))}</a>
          <a href="#sec-exercise" class="jump-pill">${escapeHtml(t('lessonsUI.jumpExercise'))}</a>
          <a href="#sec-notes" class="jump-pill">${escapeHtml(t('lessonsUI.jumpNotes'))}</a>
        </nav>
      </header>

      <!-- 1. Learning Objectives -->
      <section class="lesson-block" id="sec-objectives">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secObjectives'))}</h3>
        <ul class="lesson-bullet-list">
          ${(lesson.objectives[lang] || lesson.objectives.en).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </section>

      <!-- 2. What is this concept? -->
      <section class="lesson-block" id="sec-concept">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secConcept'))}</h3>
        <p class="lesson-prose">${escapeHtml(lesson.concept[lang] || lesson.concept.en)}</p>
      </section>

      <!-- 3. Khmer Explanation -->
      <section class="lesson-block khmer-callout">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secKhmer'))}</h3>
        <p class="lesson-prose khmer-text">${escapeHtml(lesson.khmerExplanation)}</p>
      </section>

      <!-- 4. English Technical Terms -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secTerms'))}</h3>
        <div class="terms-grid">
          ${lesson.terms
            .map(
              (item) => `
            <div class="term-card">
              <span class="code-chip">${escapeHtml(item.term)}</span>
              <p class="term-desc">${escapeHtml(item[lang] || item.en)}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <!-- 5. Syntax -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secSyntax'))}</h3>
        <pre class="syntax-box"><code>${highlightJavaScript(lesson.syntax)}</code></pre>
      </section>

      <!-- 6. Interactive Code Example, Layout Controls & 11. Real Three.js 3D -->
      <section class="lesson-block" id="sec-workbench">
        <div class="section-header wrap-header">
          <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secInteractiveCode'))}</h3>
          <div class="workbench-header-controls">
            <div class="filter-pills" role="group" aria-label="${escapeHtml(t('lessonsUI.codeModeAria'))}">
              <button type="button" class="filter-pill ${editorMode === 'example' ? 'active' : ''}" data-editor-mode="example" aria-pressed="${editorMode === 'example'}">
                ${escapeHtml(t('lessonsUI.tabExample'))}
              </button>
              <button type="button" class="filter-pill ${editorMode === 'exercise' ? 'active' : ''}" data-editor-mode="exercise" aria-pressed="${editorMode === 'exercise'}">
                ${escapeHtml(t('lessonsUI.tabExercise'))}
              </button>
            </div>

            <div class="filter-pills" role="group" aria-label="${escapeHtml(t('lessonsUI.layoutModeAria'))}">
              <button type="button" class="filter-pill ${effectiveLayout === 'split' ? 'active' : ''}" data-workbench-layout="split" aria-pressed="${effectiveLayout === 'split'}">
                ${escapeHtml(t('lessonsUI.layoutSplit'))}
              </button>
              <button type="button" class="filter-pill ${effectiveLayout === 'editor' ? 'active' : ''}" data-workbench-layout="editor" aria-pressed="${effectiveLayout === 'editor'}">
                ${escapeHtml(t('lessonsUI.layoutEditor'))}
              </button>
              ${
                lesson.visual3d
                  ? `<button type="button" class="filter-pill ${effectiveLayout === 'preview' ? 'active' : ''}" data-workbench-layout="preview" aria-pressed="${effectiveLayout === 'preview'}">
                      ${escapeHtml(t('lessonsUI.layoutPreview'))}
                    </button>`
                  : ''
              }
            </div>
          </div>
        </div>

        ${
          editorMode === 'exercise'
            ? `<div class="exercise-prompt-box">
                <p class="exercise-prompt-text"><strong>${escapeHtml(t('lessonsUI.secExercise'))}:</strong> ${escapeHtml(lesson.exercise.prompt[lang] || lesson.exercise.prompt.en)}</p>
                <p class="exercise-hint"><em>${escapeHtml(t('lessonsUI.hintLabel'))}:</em> ${escapeHtml(lesson.exercise.hint[lang] || lesson.exercise.hint.en)}</p>
              </div>`
            : ''
        }

        <div class="interactive-workbench ${lesson.visual3d ? 'with-3d' : ''} layout-${effectiveLayout}" id="lesson-workbench" style="--split-left: ${splitRatio}%;">
          <!-- Code Editor + Console Output -->
          <div class="editor-column">
            <div class="editor-toolbar">
              <span class="mono-meta">${editorMode === 'exercise' ? 'exercise.js' : 'example.js'} · Ctrl+Enter</span>
              <div class="editor-actions">
                <button type="button" class="btn btn-ghost btn-xs" id="lesson-reset-code-btn">${escapeHtml(t('lessonsUI.resetCode'))}</button>
                <button type="button" class="btn btn-primary btn-xs" id="lesson-run-code-btn">${escapeHtml(t('lessonsUI.runCode'))}</button>
              </div>
            </div>

            <div class="code-editor-shell">
              <pre class="code-editor-gutter" id="lesson-code-gutter" aria-hidden="true">1</pre>
              <div class="code-editor-wrap">
                <pre class="code-editor-highlight" aria-hidden="true"><code id="lesson-code-highlight"></code></pre>
                <textarea
                  id="lesson-code-input"
                  class="code-editor-textarea"
                  spellcheck="false"
                  autocapitalize="off"
                  autocomplete="off"
                  aria-label="${escapeHtml(t('lessonsUI.editorAria'))}"
                >${escapeHtml(activeCode)}</textarea>
              </div>
            </div>

            <div class="console-panel">
              <div class="console-header">
                <span class="mono-meta">${escapeHtml(t('lessonsUI.consoleOutput'))}</span>
                <span class="run-status" id="lesson-run-status">${escapeHtml(t('lessonsUI.statusReady'))}</span>
              </div>
              <div class="console-body" id="lesson-console-output" role="log" aria-live="polite">
                <div class="console-line muted">${escapeHtml(t('lessonsUI.clickRunHint'))}</div>
              </div>
            </div>
          </div>

          ${
            lesson.visual3d
              ? `
            <div class="workbench-resizer" id="workbench-resizer" role="separator" aria-orientation="vertical" aria-label="${escapeHtml(t('lessonsUI.layoutResizeAria'))}"></div>

            <!-- 11. Real Three.js 3D Visual Example + XYZ Coordinate Visualizer -->
            <div class="visual3d-column">
              <div class="editor-toolbar">
                <span class="mono-meta">Three.js WebGL</span>
                <div class="editor-actions">
                  <button type="button" class="btn btn-ghost btn-xs" id="three-spin-btn">${escapeHtml(t('lessonsUI.autoSpinOn'))}</button>
                  <button type="button" class="btn btn-ghost btn-xs" id="three-reset-view-btn">${escapeHtml(t('lessonsUI.resetViewBtn'))}</button>
                  <span class="pill-tag accent">${escapeHtml(t('lessonsUI.live3DTag'))}</span>
                </div>
              </div>
              <div class="three-canvas-host" id="lesson-three-canvas-host"></div>

              <!-- XYZ Coordinate Visualizer -->
              <div class="xyz-visualizer" id="xyz-visualizer">
                <div class="xyz-header">
                  <span class="xyz-title">${escapeHtml(t('lessonsUI.xyzTitle'))}</span>
                  <div class="xyz-toolbar">
                    <label class="xyz-axes-toggle">
                      <input type="checkbox" id="xyz-axes-checkbox" checked>
                      <span>${escapeHtml(t('lessonsUI.xyzShowAxes'))}</span>
                    </label>
                    <button type="button" class="btn btn-ghost btn-xs" id="xyz-center-btn">${escapeHtml(t('lessonsUI.xyzCenterBtn'))}</button>
                  </div>
                </div>

                <div class="xyz-sliders">
                  <label class="xyz-slider-group">
                    <span class="xyz-label-row"><span class="axis-tag-x">X</span><span id="xyz-val-x">0.0</span></span>
                    <input type="range" class="xyz-range" id="xyz-slider-x" min="-3" max="3" step="0.2" value="0">
                  </label>
                  <label class="xyz-slider-group">
                    <span class="xyz-label-row"><span class="axis-tag-y">Y</span><span id="xyz-val-y">0.0</span></span>
                    <input type="range" class="xyz-range" id="xyz-slider-y" min="-2" max="3" step="0.2" value="0">
                  </label>
                  <label class="xyz-slider-group">
                    <span class="xyz-label-row"><span class="axis-tag-z">Z</span><span id="xyz-val-z">0.0</span></span>
                    <input type="range" class="xyz-range" id="xyz-slider-z" min="-3" max="3" step="0.2" value="0">
                  </label>
                </div>

                <div class="xyz-code-preview">
                  <span>${escapeHtml(t('lessonsUI.xyzCodeHint'))}</span>
                  <code id="xyz-live-code">sceneAPI.setPosition(0.0, 0.0, 0.0);</code>
                </div>
              </div>

              <div class="visual3d-caption">
                <p class="visual3d-title">${escapeHtml(lesson.visual3d.title[lang] || lesson.visual3d.title.en)}</p>
                <p class="visual3d-desc">${escapeHtml(lesson.visual3d.caption[lang] || lesson.visual3d.caption.en)}</p>
              </div>
            </div>`
              : ''
          }
        </div>
      </section>

      ${
        lesson.dataVisualizer
          ? `<!-- Interactive Data Visualizer (Phase 3B) -->
      <section class="lesson-block" id="sec-data-visualizer"></section>`
          : ''
      }

      ${
        Array.isArray(lesson.topicGuide) && lesson.topicGuide.length > 0
          ? `<!-- Complete Topic-by-Topic Guide (Phase 3B) -->
      <section class="lesson-block" id="sec-topic-guide">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secTopicGuide'))}</h3>
        <p class="visual3d-desc">${escapeHtml(t('lessonsUI.secTopicGuideDesc'))}</p>
        <div class="topic-guide-list">
          ${lesson.topicGuide
            .map(
              (topic) => `
            <details class="topic-guide-card">
              <summary class="topic-guide-summary">
                <span class="pill-tag accent">${escapeHtml(topic.num)}</span>
                <span class="topic-guide-title">${escapeHtml(topic.title[lang] || topic.title.en)}</span>
                <span class="topic-guide-terms">
                  ${(topic.terms || []).map((term) => `<span class="code-chip">${escapeHtml(term)}</span>`).join('')}
                </span>
              </summary>
              <div class="topic-guide-body">
                <p class="lesson-prose">${escapeHtml(topic.explanation[lang] || topic.explanation.en)}</p>
                ${
                  topic.useCase
                    ? `<p class="topic-guide-usecase"><strong>${escapeHtml(t('lessonsUI.topicUseCaseLabel'))}:</strong> ${escapeHtml(topic.useCase[lang] || topic.useCase.en)}</p>`
                    : ''
                }
                <div class="topic-guide-grid">
                  <div>
                    <span class="mono-meta">${escapeHtml(t('lessonsUI.topicSyntaxLabel'))}</span>
                    <pre class="syntax-box"><code>${highlightJavaScript(topic.syntax)}</code></pre>
                  </div>
                  <div>
                    <span class="mono-meta">${escapeHtml(t('lessonsUI.topicOutputLabel'))}</span>
                    <pre class="expected-output-box"><code>${escapeHtml(topic.output)}</code></pre>
                  </div>
                </div>
                <div class="mistake-compare">
                  <div class="mistake-col bad">
                    <span class="mistake-label">${escapeHtml(t('lessonsUI.avoidLabel'))}</span>
                    <pre><code>${escapeHtml(topic.mistake.bad)}</code></pre>
                  </div>
                  <div class="mistake-col good">
                    <span class="mistake-label">${escapeHtml(t('lessonsUI.correctLabel'))}</span>
                    <pre><code>${escapeHtml(topic.mistake.good)}</code></pre>
                  </div>
                </div>
                <p class="topic-guide-exercise">
                  <strong>${escapeHtml(t('lessonsUI.topicExerciseLabel'))}:</strong>
                  ${escapeHtml(topic.exercise[lang] || topic.exercise.en)}
                </p>
              </div>
            </details>`
            )
            .join('')}
        </div>
      </section>`
          : ''
      }

      <!-- 7. Visual Code Execution Stepper + Step-by-Step Explanation -->
      <section class="lesson-block" id="sec-visual-stepper">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secSteps'))}</h3>

        ${
          visualSteps.length > 0
            ? `
          <div class="visual-stepper-card" id="visual-stepper-card">
            <div class="stepper-top-row">
              <div>
                <div class="lesson-meta-row">
                  <p class="visual3d-title">${escapeHtml(t('lessonsUI.visualStepperTitle'))}</p>
                  <span class="demo-badge">${escapeHtml(t('lessonsUI.simulationBadge'))}</span>
                </div>
                <p class="visual3d-desc">${escapeHtml(t('lessonsUI.visualStepperDesc'))}</p>
              </div>
              <div class="stepper-controls">
                <span class="mono-meta" id="stepper-counter"></span>
                <button type="button" class="btn btn-ghost btn-xs" id="stepper-prev-btn">${escapeHtml(t('lessonsUI.prevStep'))}</button>
                <button type="button" class="btn btn-primary btn-xs" id="stepper-next-btn">${escapeHtml(t('lessonsUI.nextStep'))}</button>
                <button type="button" class="btn btn-secondary btn-xs" id="stepper-play-btn">${escapeHtml(t('lessonsUI.playSteps'))}</button>
                <button type="button" class="btn btn-ghost btn-xs" id="stepper-reset-btn">${escapeHtml(t('lessonsUI.resetSteps'))}</button>
              </div>
            </div>

            <div class="stepper-dots" role="tablist">
              ${visualSteps
                .map(
                  (_, idx) => `
                <button type="button" class="stepper-dot ${idx === activeStepIndex ? 'active' : ''}" data-step-index="${idx}">
                  #${idx + 1}
                </button>`
                )
                .join('')}
            </div>

            <div class="stepper-active-code">
              <span class="stepper-line-badge" id="stepper-line-badge"></span>
              <code id="stepper-code-snippet"></code>
            </div>

            <p class="stepper-explanation" id="stepper-explanation"></p>

            <div class="stepper-vars-box">
              <span class="stepper-vars-label">${escapeHtml(t('lessonsUI.variablesWatch'))}</span>
              <div class="stepper-vars-list" id="stepper-vars-list"></div>
            </div>
          </div>`
            : ''
        }

        <ol class="lesson-numbered-list">
          ${(lesson.steps[lang] || lesson.steps.en).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>
      </section>

      <!-- 8. Expected Output -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secExpectedOutput'))}</h3>
        <pre class="expected-output-box"><code>${escapeHtml(lesson.expectedOutput)}</code></pre>
      </section>

      <!-- 9. Common Mistakes -->
      <section class="lesson-block" id="sec-mistakes">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secMistakes'))}</h3>
        <div class="mistakes-list">
          ${lesson.mistakes
            .map(
              (m) => `
            <div class="mistake-card">
              <div class="mistake-compare">
                <div class="mistake-col bad">
                  <span class="mistake-label">${escapeHtml(t('lessonsUI.avoidLabel'))}</span>
                  <pre><code>${escapeHtml(m.bad)}</code></pre>
                </div>
                <div class="mistake-col good">
                  <span class="mistake-label">${escapeHtml(t('lessonsUI.correctLabel'))}</span>
                  <pre><code>${escapeHtml(m.good)}</code></pre>
                </div>
              </div>
              <p class="lesson-prose">${escapeHtml(m.explanation[lang] || m.explanation.en)}</p>
            </div>`
            )
            .join('')}
        </div>
      </section>

      <!-- 10. Practice Exercise Summary -->
      <section class="lesson-block exercise-summary-block" id="sec-exercise">
        <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.secExercise'))}</h3>
        <p class="lesson-prose">${escapeHtml(lesson.exercise.prompt[lang] || lesson.exercise.prompt.en)}</p>
        <div class="exercise-summary-actions">
          <button type="button" class="btn btn-secondary btn-sm" id="lesson-try-exercise-btn">
            ${escapeHtml(t('lessonsUI.loadExerciseBtn'))}
          </button>
          ${
            lesson.exercise.modelSolution
              ? `<button type="button" class="btn btn-ghost btn-sm" id="lesson-toggle-solution-btn" aria-expanded="false" aria-controls="lesson-model-solution-panel">
                  ${escapeHtml(t('lessonsUI.showSolutionBtn'))}
                </button>`
              : ''
          }
        </div>
        ${
          lesson.exercise.modelSolution
            ? `<div class="model-solution-panel" id="lesson-model-solution-panel" hidden>
                <div class="model-solution-header">
                  <span class="mono-meta">${escapeHtml(t('lessonsUI.modelSolutionTitle'))}</span>
                  <button type="button" class="btn btn-ghost btn-xs" id="lesson-load-solution-btn">
                    ${escapeHtml(t('lessonsUI.loadSolutionBtn'))}
                  </button>
                </div>
                <pre class="syntax-box"><code>${highlightJavaScript(lesson.exercise.modelSolution.code)}</code></pre>
                ${
                  lesson.exercise.modelSolution.explanation
                    ? `<p class="lesson-prose">${escapeHtml(lesson.exercise.modelSolution.explanation[lang] || lesson.exercise.modelSolution.explanation.en)}</p>`
                    : ''
                }
              </div>`
            : ''
        }
      </section>

      <!-- Personal Learning Notes (Persisted in localStorage) -->
      <section class="lesson-block lesson-notes-block" id="sec-notes">
        <div class="notes-header-row">
          <div>
            <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.notesTitle'))}</h3>
            <p class="visual3d-desc">${escapeHtml(t('lessonsUI.notesDesc'))}</p>
          </div>
          <span class="mono-meta" id="lesson-note-status">
            ${escapeHtml(savedNote.text ? t('lessonsUI.noteSaved') : t('lessonsUI.noteEmpty'))}
          </span>
        </div>
        <textarea
          id="lesson-notes-input"
          class="notes-textarea"
          placeholder="${escapeHtml(t('lessonsUI.notesPlaceholder'))}"
        >${escapeHtml(savedNote.text)}</textarea>
        <div class="notes-footer-row">
          <div class="notes-actions">
            <button type="button" class="btn btn-primary btn-xs" id="lesson-save-note-btn">${escapeHtml(t('lessonsUI.saveNoteBtn'))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="lesson-clear-note-btn">${escapeHtml(t('lessonsUI.clearNoteBtn'))}</button>
          </div>
        </div>
      </section>

      <!-- Bottom Lesson Navigation -->
      <footer class="lesson-footer-nav">
        <button type="button" class="btn btn-secondary btn-sm" id="lesson-prev-btn" ${!prevId ? 'disabled' : ''}>
          ← ${escapeHtml(t('lessonsUI.prevLesson'))}
        </button>
        <button type="button" class="btn btn-primary btn-sm" id="lesson-next-btn" ${!nextId ? 'disabled' : ''}>
          ${escapeHtml(t('lessonsUI.nextLesson'))} →
        </button>
      </footer>
    </article>
  `;

  // Wire editable code overlay + line gutter + scroll sync
  const textarea = document.getElementById('lesson-code-input');
  const highlightPre = container.querySelector('.code-editor-highlight');
  const gutterPre = document.getElementById('lesson-code-gutter');
  if (textarea) {
    updateCodeHighlight(textarea.value);
    textarea.addEventListener('input', () => {
      updateCodeHighlight(textarea.value);
    });
    textarea.addEventListener('scroll', () => {
      if (highlightPre) {
        highlightPre.scrollTop = textarea.scrollTop;
        highlightPre.scrollLeft = textarea.scrollLeft;
      }
      if (gutterPre) {
        gutterPre.scrollTop = textarea.scrollTop;
      }
    });
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = `${textarea.value.slice(0, start)}  ${textarea.value.slice(end)}`;
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        updateCodeHighlight(textarea.value);
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        executeCurrentCode();
      }
    });
  }

  // Run & Reset buttons
  const runBtn = document.getElementById('lesson-run-code-btn');
  const resetBtn = document.getElementById('lesson-reset-code-btn');
  if (runBtn) runBtn.addEventListener('click', executeCurrentCode);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      const targetCode = editorMode === 'exercise' ? lesson.exercise.starterCode : lesson.starterCode;
      if (textarea) {
        textarea.value = targetCode;
        updateCodeHighlight(targetCode);
      }
      if (threeStage && lesson.visual3d) {
        threeStage.resetScene(lesson.visual3d.mode);
      }
      executeCurrentCode();
    });
  }

  // Example / Exercise mode tabs
  container.querySelectorAll('[data-editor-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      editorMode = btn.dataset.editorMode;
      renderActiveLesson();
    });
  });

  // Editor Layout Controls (Split / Larger Editor / Larger 3D)
  container.querySelectorAll('[data-workbench-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyWorkbenchLayout(btn.dataset.workbenchLayout);
    });
  });
  bindWorkbenchResizer();

  // Three.js toolbar & XYZ Coordinate Visualizer controls
  if (lesson.visual3d) {
    const spinBtn = document.getElementById('three-spin-btn');
    const resetViewBtn = document.getElementById('three-reset-view-btn');
    const axesCheckbox = document.getElementById('xyz-axes-checkbox');
    const centerBtn = document.getElementById('xyz-center-btn');
    const sx = document.getElementById('xyz-slider-x');
    const sy = document.getElementById('xyz-slider-y');
    const sz = document.getElementById('xyz-slider-z');

    if (spinBtn) {
      spinBtn.addEventListener('click', () => {
        if (!threeStage) return;
        const spinning = threeStage.toggleAutoSpin();
        spinBtn.textContent = spinning ? t('lessonsUI.autoSpinOn') : t('lessonsUI.autoSpinOff');
      });
    }
    if (resetViewBtn) {
      resetViewBtn.addEventListener('click', () => {
        if (threeStage) threeStage.resetView();
      });
    }
    if (axesCheckbox) {
      axesCheckbox.addEventListener('change', (e) => {
        if (threeStage) threeStage.setAxesVisible(e.target.checked);
      });
    }
    const handleXYZInput = () => {
      const pos = {
        x: Number(sx?.value || 0),
        y: Number(sy?.value || 0),
        z: Number(sz?.value || 0)
      };
      syncXYZReadouts(pos);
      if (threeStage) threeStage.setObjectPosition(pos.x, pos.y, pos.z, false);
    };
    [sx, sy, sz].forEach((slider) => {
      if (slider) slider.addEventListener('input', handleXYZInput);
    });
    if (centerBtn) {
      centerBtn.addEventListener('click', () => {
        syncXYZReadouts({ x: 0, y: 0, z: 0 });
        if (threeStage) threeStage.setObjectPosition(0, 0, 0, false);
      });
    }
  }

  // Visual Code Execution Stepper wiring
  if (visualSteps.length > 0) {
    renderVisualStepperBody(lesson.id);

    const stepPrevBtn = document.getElementById('stepper-prev-btn');
    const stepNextBtn = document.getElementById('stepper-next-btn');
    const stepPlayBtn = document.getElementById('stepper-play-btn');
    const stepResetBtn = document.getElementById('stepper-reset-btn');

    if (stepPrevBtn) {
      stepPrevBtn.addEventListener('click', () => {
        stopStepPlayback();
        if (activeStepIndex > 0) {
          activeStepIndex -= 1;
          renderVisualStepperBody(lesson.id);
        }
      });
    }
    if (stepNextBtn) {
      stepNextBtn.addEventListener('click', () => {
        stopStepPlayback();
        if (activeStepIndex < visualSteps.length - 1) {
          activeStepIndex += 1;
          renderVisualStepperBody(lesson.id);
        }
      });
    }
    if (stepResetBtn) {
      stepResetBtn.addEventListener('click', () => {
        stopStepPlayback();
        activeStepIndex = 0;
        renderVisualStepperBody(lesson.id);
      });
    }
    if (stepPlayBtn) {
      stepPlayBtn.addEventListener('click', () => {
        if (stepPlayTimer) {
          stopStepPlayback();
          return;
        }
        if (activeStepIndex >= visualSteps.length - 1) {
          activeStepIndex = 0;
          renderVisualStepperBody(lesson.id);
        }
        stepPlayBtn.textContent = t('lessonsUI.pauseSteps');
        stepPlayTimer = setInterval(() => {
          if (activeStepIndex < visualSteps.length - 1) {
            activeStepIndex += 1;
            renderVisualStepperBody(lesson.id);
          } else {
            stopStepPlayback();
          }
        }, 1600);
      });
    }
    container.querySelectorAll('.stepper-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        stopStepPlayback();
        activeStepIndex = Number(dot.dataset.stepIndex);
        renderVisualStepperBody(lesson.id);
      });
    });
  }

  // Try Exercise shortcut
  const tryExerciseBtn = document.getElementById('lesson-try-exercise-btn');
  if (tryExerciseBtn) {
    tryExerciseBtn.addEventListener('click', () => {
      editorMode = 'exercise';
      renderActiveLesson();
      document.getElementById('lesson-code-input')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Optional Model Solution toggle (Phase 3B+, backwards-compatible with Stage 01-04)
  const toggleSolutionBtn = document.getElementById('lesson-toggle-solution-btn');
  const solutionPanel = document.getElementById('lesson-model-solution-panel');
  if (toggleSolutionBtn && solutionPanel) {
    toggleSolutionBtn.addEventListener('click', () => {
      const willShow = solutionPanel.hidden;
      solutionPanel.hidden = !willShow;
      toggleSolutionBtn.setAttribute('aria-expanded', String(willShow));
      toggleSolutionBtn.textContent = willShow
        ? t('lessonsUI.hideSolutionBtn')
        : t('lessonsUI.showSolutionBtn');
    });
  }

  const loadSolutionBtn = document.getElementById('lesson-load-solution-btn');
  if (loadSolutionBtn && lesson.exercise.modelSolution?.code) {
    loadSolutionBtn.addEventListener('click', () => {
      const solutionCode = lesson.exercise.modelSolution.code;
      editorMode = 'exercise';
      renderActiveLesson();
      const updatedTextarea = document.getElementById('lesson-code-input');
      if (updatedTextarea) {
        updatedTextarea.value = solutionCode;
        updateCodeHighlight(solutionCode);
        updatedTextarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      executeCurrentCode();
    });
  }

  // Mark Completed toggle
  const completeBtn = document.getElementById('lesson-complete-btn');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      toggleLessonCompleted(lesson.id);
      updateProgressBanner();
      renderCurriculumList();
      renderActiveLesson({ preserveState: true });
    });
  }

  // Bookmark toggle
  const bookmarkBtn = document.getElementById('lesson-bookmark-btn');
  if (bookmarkBtn) {
    bookmarkBtn.addEventListener('click', () => {
      toggleLessonBookmark(lesson.id);
      renderCurriculumList();
      renderActiveLesson({ preserveState: true });
    });
  }

  // Personal Learning Notes (auto-save + manual save/clear)
  const noteInput = document.getElementById('lesson-notes-input');
  const noteStatus = document.getElementById('lesson-note-status');
  const saveNoteBtn = document.getElementById('lesson-save-note-btn');
  const clearNoteBtn = document.getElementById('lesson-clear-note-btn');

  const persistNote = () => {
    if (!noteInput) return;
    const saved = saveLessonNote(lesson.id, noteInput.value);
    if (noteStatus) {
      noteStatus.textContent = saved.text ? t('lessonsUI.noteSaved') : t('lessonsUI.noteEmpty');
    }
  };

  if (noteInput) {
    noteInput.addEventListener('input', () => {
      clearTimeout(noteSaveTimer);
      noteSaveTimer = setTimeout(persistNote, 500);
    });
  }
  if (saveNoteBtn) {
    saveNoteBtn.addEventListener('click', () => {
      clearTimeout(noteSaveTimer);
      persistNote();
    });
  }
  if (clearNoteBtn) {
    clearNoteBtn.addEventListener('click', () => {
      clearTimeout(noteSaveTimer);
      clearLessonNote(lesson.id);
      if (noteInput) noteInput.value = '';
      if (noteStatus) noteStatus.textContent = t('lessonsUI.noteEmpty');
    });
  }

  // Previous / Next navigation
  const prevBtn = document.getElementById('lesson-prev-btn');
  const nextBtn = document.getElementById('lesson-next-btn');
  if (prevBtn && prevId) prevBtn.addEventListener('click', () => selectLesson(prevId));
  if (nextBtn && nextId) nextBtn.addEventListener('click', () => selectLesson(nextId));

  // Restore preserved interactive state when re-rendering in-place (e.g. live language switch)
  if (canPreserve) {
    if (savedNoteDraft !== null && noteInput) {
      noteInput.value = savedNoteDraft;
    }
    if (savedConsoleHtml !== null) {
      const consoleEl = document.getElementById('lesson-console-output');
      const statusEl = document.getElementById('lesson-run-status');
      if (consoleEl) consoleEl.innerHTML = savedConsoleHtml;
      if (statusEl && savedStatusKey) {
        statusEl.className = savedStatusKey === 'error' ? 'run-status error' : 'run-status ok';
        statusEl.textContent = savedStatusKey === 'error'
          ? t('lessonsUI.statusError')
          : t('lessonsUI.statusSuccess');
      }
    }
    if (solutionWasOpen && solutionPanel && toggleSolutionBtn) {
      solutionPanel.hidden = false;
      toggleSolutionBtn.setAttribute('aria-expanded', 'true');
      toggleSolutionBtn.textContent = t('lessonsUI.hideSolutionBtn');
    }
  }

  // Mount or preserve interactive data visualizer
  if (preservedVizHost) {
    const newVizHost = document.getElementById('sec-data-visualizer');
    if (newVizHost && typeof newVizHost.replaceWith === 'function') {
      newVizHost.replaceWith(preservedVizHost);
      if (typeof activeVisualizer.updateLanguage === 'function') {
        activeVisualizer.updateLanguage();
      } else if (typeof activeVisualizer.refresh === 'function') {
        activeVisualizer.refresh();
      }
    } else {
      mountDataVisualizer(lesson);
    }
  } else {
    mountDataVisualizer(lesson);
  }

  // Mount or preserve Three.js scene
  if (preserveThree) {
    const newThreeHost = document.getElementById('lesson-three-canvas-host');
    const reattached = newThreeHost && typeof threeStage.reattach === 'function'
      ? threeStage.reattach(newThreeHost)
      : false;
    if (reattached) {
      const spinBtn = document.getElementById('three-spin-btn');
      if (spinBtn) {
        spinBtn.textContent = threeStage.autoSpin ? t('lessonsUI.autoSpinOn') : t('lessonsUI.autoSpinOff');
      }
      const axesCheckbox = document.getElementById('xyz-axes-checkbox');
      if (axesCheckbox) {
        axesCheckbox.checked = Boolean(threeStage.axesVisible);
      }
      syncXYZReadouts(threeStage.getObjectPosition());
    } else {
      mountThreeVisual(lesson);
    }
  } else {
    mountThreeVisual(lesson);
  }

  if (canPreserve && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    window.scrollTo(prevScrollX, prevScrollY);
  }
}

export async function selectLesson(
  rawLessonId,
  { forceRetry = false, syncHash = true, replaceHash = false, scrollTop = true } = {}
) {
  const lessonId = resolveLessonId(rawLessonId);
  if (!isLessonAvailable(lessonId)) return null;

  const changedLesson = activeLessonId !== lessonId;
  activeLessonId = lessonId;
  if (changedLesson) {
    editorMode = 'example';
    activeStepIndex = 0;
  }

  setActiveLessonId(lessonId);
  if (syncHash && getActiveSection() === 'lessons') {
    syncLocationHash('lessons', lessonId, { replace: replaceHash });
  }
  renderCurriculumList();

  // Increment sequence up front so cached selections also cancel stale in-flight loads
  const requestId = ++loadRequestSeq;

  // Fast path: already cached and not forcing retry (uses the same safe render/error pipeline)
  if (!forceRetry && getCachedLesson(lessonId)) {
    try {
      lessonLoadState = 'ready';
      lastLoadError = null;
      renderActiveLesson();
      if (scrollTop && typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return getCachedLesson(lessonId);
    } catch (err) {
      if (requestId !== loadRequestSeq) return null;
      lessonLoadState = 'error';
      lastLoadError = err;
      renderLessonErrorState(lessonId, err);
      return null;
    }
  }

  lessonLoadState = 'loading';
  lastLoadError = null;
  renderLessonLoadingState(lessonId);

  try {
    const result = await loadLesson(lessonId, { forceRetry });
    if (requestId !== loadRequestSeq) return null; // Discard stale async resolution
    lessonLoadState = 'ready';
    lastLoadError = null;
    renderActiveLesson();
    if (scrollTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return result.lesson;
  } catch (err) {
    if (requestId !== loadRequestSeq) return null;
    lessonLoadState = 'error';
    lastLoadError = err;
    renderLessonErrorState(lessonId, err);
    return null;
  }
}

export function ensureActiveLessonLoaded(preferredLessonId = null) {
  const hasInvalidPreferred = Boolean(preferredLessonId && !isLessonAvailable(preferredLessonId));
  const targetId = preferredLessonId && isLessonAvailable(preferredLessonId)
    ? preferredLessonId
    : activeLessonId;
  return selectLesson(targetId, {
    syncHash: true,
    replaceHash: hasInvalidPreferred,
    scrollTop: false
  });
}

export function setLessonCategoryFilter(category) {
  const normalized = category === 'motion' ? 'css' : category;
  activeCategory = normalized;
  document.querySelectorAll('#lessons-filter-bar .filter-pill').forEach((btn) => {
    const isActive = btn.dataset.lessonFilter === normalized;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  renderCurriculumList();
}

export function refreshLessonsLanguage() {
  const searchInput = document.getElementById('lesson-search-input');
  if (searchInput) {
    searchInput.placeholder = t('lessonsUI.searchPlaceholder');
  }
  updateProgressBanner();
  renderCurriculumList();
  updateMobileCurrentStageLabel();

  if (lessonLoadState === 'loading') {
    renderLessonLoadingState(activeLessonId);
  } else if (lessonLoadState === 'error') {
    renderLessonErrorState(activeLessonId, lastLoadError);
  } else if (getCachedLesson(activeLessonId)) {
    renderActiveLesson({ preserveState: true });
  }
}

export function refreshLessonsTheme() {
  if (threeStage) {
    threeStage.syncThemeBackground();
  }
}

export function initLessons() {
  const savedLayout = readStorage(LAYOUT_STORAGE_KEY);
  if (savedLayout === 'split' || savedLayout === 'editor' || savedLayout === 'preview') {
    workbenchLayout = savedLayout;
  }

  activeLessonId = getActiveLessonId();

  // Category & Bookmark filter buttons
  document.querySelectorAll('#lessons-filter-bar .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLessonCategoryFilter(btn.dataset.lessonFilter);
    });
  });

  // Real-time lesson search
  const searchInput = document.getElementById('lesson-search-input');
  if (searchInput) {
    searchInput.placeholder = t('lessonsUI.searchPlaceholder');
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCurriculumList();
    });
  }

  // Mobile / Tablet Curriculum Drawer wiring
  const drawerOpenBtn = document.getElementById('curriculum-drawer-open-btn');
  const drawerCloseBtn = document.getElementById('curriculum-drawer-close-btn');
  const drawerBackdrop = document.getElementById('curriculum-drawer-backdrop');

  if (drawerOpenBtn) drawerOpenBtn.addEventListener('click', openCurriculumDrawer);
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', () => {
      closeCurriculumDrawer();
      if (drawerOpenBtn) drawerOpenBtn.focus();
    });
  }
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeCurriculumDrawer);

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120) {
      closeCurriculumDrawer();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCurriculumDrawer();
    }
  });

  updateProgressBanner();
  renderCurriculumList();
  renderActiveLesson();

}
