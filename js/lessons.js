/**
 * Stage 2 Interactive JavaScript Learning System
 * Manages 20-stage curriculum navigation, search, category filters,
 * bilingual 11-section lesson rendering, syntax-highlighted code editor,
 * isolated sandbox execution, Three.js 3D visual demos, and completion tracking.
 */

import { CURRICULUM_STAGES } from './data/curriculum.js';
import { LESSONS_STAGE_01_04 } from './data/lessons-stage-01-04.js';
import { getCurrentLanguage, t } from './language.js';
import { highlightJavaScript } from './highlighter.js';
import { runCodeInSandbox } from './sandbox.js';
import { LessonThreeStage } from './three-preview.js';

const COMPLETED_STORAGE_KEY = 'js3d_completed_lessons';
const ACTIVE_LESSON_STORAGE_KEY = 'js3d_active_lesson';

const AVAILABLE_STAGE_IDS = CURRICULUM_STAGES.filter((s) => s.available).map((s) => s.id);

let activeLessonId = 'stage-01';
let activeCategory = 'all';
let searchQuery = '';
let editorMode = 'example'; // 'example' | 'exercise'
let completedLessons = new Set();
let threeStage = null;
let onProgressChangedCallback = null;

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

function loadCompletedLessons() {
  const raw = readStorage(COMPLETED_STORAGE_KEY);
  if (!raw) return new Set();
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id) => AVAILABLE_STAGE_IDS.includes(id)));
    }
  } catch {
    // Ignore malformed JSON
  }
  return new Set();
}

function saveCompletedLessons() {
  writeStorage(COMPLETED_STORAGE_KEY, JSON.stringify([...completedLessons]));
  if (typeof onProgressChangedCallback === 'function') {
    onProgressChangedCallback(getLessonProgressSummary());
  }
}

export function getLessonProgressSummary() {
  const completedCount = completedLessons.size;
  const availableCount = AVAILABLE_STAGE_IDS.length;
  const totalStages = CURRICULUM_STAGES.length;
  const percent = availableCount > 0 ? Math.round((completedCount / availableCount) * 100) : 0;
  return { completedCount, availableCount, totalStages, percent };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

  const filtered = CURRICULUM_STAGES.filter((stage) => {
    const categoryMatch = activeCategory === 'all' || stage.category === activeCategory;
    if (!categoryMatch) return false;
    if (!query) return true;

    const hay = `${stage.number} ${stage.title.en} ${stage.title.km} ${stage.summary.en} ${stage.summary.km}`.toLowerCase();
    return hay.includes(query);
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<li class="curriculum-empty">${escapeHtml(t('lessonsUI.noMatches'))}</li>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((stage) => {
      const isCurrent = stage.id === activeLessonId;
      const isDone = completedLessons.has(stage.id);
      const statusBadge = !stage.available
        ? `<span class="stage-status-tag locked">${escapeHtml(t('lessonsUI.comingSoon'))}</span>`
        : isDone
          ? `<span class="stage-status-tag done">${escapeHtml(t('status.completed'))}</span>`
          : stage.has3D
            ? `<span class="stage-status-tag three">3D</span>`
            : `<span class="stage-status-tag ready">JS</span>`;

      return `
        <li>
          <button
            type="button"
            class="curriculum-item ${isCurrent ? 'active' : ''} ${!stage.available ? 'locked' : ''}"
            data-stage-id="${stage.id}"
            ${!stage.available ? 'disabled' : ''}
            aria-current="${isCurrent ? 'step' : 'false'}"
          >
            <span class="curriculum-num">${stage.number}</span>
            <span class="curriculum-copy">
              <span class="curriculum-title">${escapeHtml(stage.title[lang] || stage.title.en)}</span>
              <span class="curriculum-meta">${statusBadge}</span>
            </span>
          </button>
        </li>
      `;
    })
    .join('');

  listEl.querySelectorAll('.curriculum-item:not([disabled])').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectLesson(btn.dataset.stageId);
    });
  });
}

function updateCodeHighlight(code) {
  const highlightEl = document.getElementById('lesson-code-highlight');
  if (highlightEl) {
    highlightEl.innerHTML = highlightJavaScript(code);
  }
}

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
    statusEl.className = 'run-status error';
    statusEl.textContent = t('lessonsUI.statusError');
  } else {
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

  if (result.ok && threeStage && result.sceneCommands.length > 0) {
    threeStage.applyCommands(result.sceneCommands);
  }
}

async function mountThreeVisual(lesson) {
  if (threeStage) {
    threeStage.dispose();
    threeStage = null;
  }

  const host = document.getElementById('lesson-three-canvas-host');
  if (!lesson.visual3d || !host) return;

  host.innerHTML = `<div class="three-loading">${escapeHtml(t('lessonsUI.loading3D'))}</div>`;
  const stage = new LessonThreeStage(host);
  threeStage = stage;

  try {
    await stage.init(lesson.visual3d.mode);
    // Run the starter example immediately so the 3D scene reflects the real code
    const initialRun = await runCodeInSandbox(lesson.starterCode);
    if (threeStage === stage && initialRun.ok && initialRun.sceneCommands.length > 0) {
      stage.applyCommands(initialRun.sceneCommands);
    }
  } catch {
    if (threeStage === stage && host) {
      host.innerHTML = `<div class="three-loading error">${escapeHtml(t('lessonsUI.threeLoadError'))}</div>`;
    }
  }
}

function renderActiveLesson() {
  const container = document.getElementById('lesson-detail-container');
  const lesson = LESSONS_STAGE_01_04[activeLessonId];
  if (!container || !lesson) return;

  const lang = getCurrentLanguage();
  const isDone = completedLessons.has(lesson.id);
  const currentIdx = AVAILABLE_STAGE_IDS.indexOf(lesson.id);
  const prevId = currentIdx > 0 ? AVAILABLE_STAGE_IDS[currentIdx - 1] : null;
  const nextId = currentIdx < AVAILABLE_STAGE_IDS.length - 1 ? AVAILABLE_STAGE_IDS[currentIdx + 1] : null;
  const activeCode = editorMode === 'exercise' ? lesson.exercise.starterCode : lesson.starterCode;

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
        </div>
      </header>

      <!-- 1. Learning Objectives -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">1. ${escapeHtml(t('lessonsUI.secObjectives'))}</h3>
        <ul class="lesson-bullet-list">
          ${(lesson.objectives[lang] || lesson.objectives.en).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </section>

      <!-- 2. What is this concept? -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">2. ${escapeHtml(t('lessonsUI.secConcept'))}</h3>
        <p class="lesson-prose">${escapeHtml(lesson.concept[lang] || lesson.concept.en)}</p>
      </section>

      <!-- 3. Khmer Explanation -->
      <section class="lesson-block khmer-callout">
        <h3 class="lesson-block-title">3. ${escapeHtml(t('lessonsUI.secKhmer'))}</h3>
        <p class="lesson-prose khmer-text">${escapeHtml(lesson.khmerExplanation)}</p>
      </section>

      <!-- 4. English Technical Terms -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">4. ${escapeHtml(t('lessonsUI.secTerms'))}</h3>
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
        <h3 class="lesson-block-title">5. ${escapeHtml(t('lessonsUI.secSyntax'))}</h3>
        <pre class="syntax-box"><code>${highlightJavaScript(lesson.syntax)}</code></pre>
      </section>

      <!-- 6. Interactive Code Example & 10. Practice Exercise Switcher -->
      <section class="lesson-block">
        <div class="section-header wrap-header">
          <h3 class="lesson-block-title">6. ${escapeHtml(t('lessonsUI.secInteractiveCode'))}</h3>
          <div class="filter-pills" role="group" aria-label="${escapeHtml(t('lessonsUI.codeModeAria'))}">
            <button type="button" class="filter-pill ${editorMode === 'example' ? 'active' : ''}" data-editor-mode="example" aria-pressed="${editorMode === 'example'}">
              ${escapeHtml(t('lessonsUI.tabExample'))}
            </button>
            <button type="button" class="filter-pill ${editorMode === 'exercise' ? 'active' : ''}" data-editor-mode="exercise" aria-pressed="${editorMode === 'exercise'}">
              ${escapeHtml(t('lessonsUI.tabExercise'))}
            </button>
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

        <div class="interactive-workbench ${lesson.visual3d ? 'with-3d' : ''}">
          <!-- Code Editor + Console Output -->
          <div class="editor-column">
            <div class="editor-toolbar">
              <span class="mono-meta">${editorMode === 'exercise' ? 'exercise.js' : 'example.js'}</span>
              <div class="editor-actions">
                <button type="button" class="btn btn-ghost btn-xs" id="lesson-reset-code-btn">${escapeHtml(t('lessonsUI.resetCode'))}</button>
                <button type="button" class="btn btn-primary btn-xs" id="lesson-run-code-btn">${escapeHtml(t('lessonsUI.runCode'))}</button>
              </div>
            </div>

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

          <!-- 11. Optional Three.js 3D Visual Example -->
          ${
            lesson.visual3d
              ? `
            <div class="visual3d-column">
              <div class="editor-toolbar">
                <span class="mono-meta">Three.js WebGL</span>
                <span class="pill-tag accent">${escapeHtml(t('lessonsUI.live3DTag'))}</span>
              </div>
              <div class="three-canvas-host" id="lesson-three-canvas-host"></div>
              <div class="visual3d-caption">
                <p class="visual3d-title">${escapeHtml(lesson.visual3d.title[lang] || lesson.visual3d.title.en)}</p>
                <p class="visual3d-desc">${escapeHtml(lesson.visual3d.caption[lang] || lesson.visual3d.caption.en)}</p>
              </div>
            </div>`
              : ''
          }
        </div>
      </section>

      <!-- 7. Step-by-step Code Explanation -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">7. ${escapeHtml(t('lessonsUI.secSteps'))}</h3>
        <ol class="lesson-numbered-list">
          ${(lesson.steps[lang] || lesson.steps.en).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
        </ol>
      </section>

      <!-- 8. Expected Output -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">8. ${escapeHtml(t('lessonsUI.secExpectedOutput'))}</h3>
        <pre class="expected-output-box"><code>${escapeHtml(lesson.expectedOutput)}</code></pre>
      </section>

      <!-- 9. Common Mistakes -->
      <section class="lesson-block">
        <h3 class="lesson-block-title">9. ${escapeHtml(t('lessonsUI.secMistakes'))}</h3>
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
      <section class="lesson-block exercise-summary-block">
        <h3 class="lesson-block-title">10. ${escapeHtml(t('lessonsUI.secExercise'))}</h3>
        <p class="lesson-prose">${escapeHtml(lesson.exercise.prompt[lang] || lesson.exercise.prompt.en)}</p>
        <button type="button" class="btn btn-secondary btn-sm" id="lesson-try-exercise-btn">
          ${escapeHtml(t('lessonsUI.loadExerciseBtn'))}
        </button>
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

  // Wire editable code overlay + scroll sync
  const textarea = document.getElementById('lesson-code-input');
  const highlightPre = container.querySelector('.code-editor-highlight');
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

  const tryExerciseBtn = document.getElementById('lesson-try-exercise-btn');
  if (tryExerciseBtn) {
    tryExerciseBtn.addEventListener('click', () => {
      editorMode = 'exercise';
      renderActiveLesson();
      document.getElementById('lesson-code-input')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  // Mark Completed toggle
  const completeBtn = document.getElementById('lesson-complete-btn');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      if (completedLessons.has(lesson.id)) {
        completedLessons.delete(lesson.id);
      } else {
        completedLessons.add(lesson.id);
      }
      saveCompletedLessons();
      updateProgressBanner();
      renderCurriculumList();
      renderActiveLesson();
    });
  }

  // Previous / Next navigation
  const prevBtn = document.getElementById('lesson-prev-btn');
  const nextBtn = document.getElementById('lesson-next-btn');
  if (prevBtn && prevId) prevBtn.addEventListener('click', () => selectLesson(prevId));
  if (nextBtn && nextId) nextBtn.addEventListener('click', () => selectLesson(nextId));

  // Mount Three.js scene if this lesson includes a 3D visual demo
  mountThreeVisual(lesson);
}

export function selectLesson(lessonId) {
  if (!LESSONS_STAGE_01_04[lessonId]) return;
  activeLessonId = lessonId;
  editorMode = 'example';
  writeStorage(ACTIVE_LESSON_STORAGE_KEY, lessonId);
  renderCurriculumList();
  renderActiveLesson();
}

export function setLessonCategoryFilter(category) {
  activeCategory = category;
  document.querySelectorAll('#lessons-filter-bar .filter-pill').forEach((btn) => {
    const isActive = btn.dataset.lessonFilter === category;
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
  renderActiveLesson();
}

export function refreshLessonsTheme() {
  if (threeStage) {
    threeStage.syncThemeBackground();
  }
}

export function initLessons(onProgressChange) {
  onProgressChangedCallback = onProgressChange;
  completedLessons = loadCompletedLessons();

  const savedActive = readStorage(ACTIVE_LESSON_STORAGE_KEY);
  if (savedActive && LESSONS_STAGE_01_04[savedActive]) {
    activeLessonId = savedActive;
  }

  // Category filter buttons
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

  updateProgressBanner();
  renderCurriculumList();
  renderActiveLesson();

  if (typeof onProgressChangedCallback === 'function') {
    onProgressChangedCallback(getLessonProgressSummary());
  }
}
