/**
 * Priority 5 — Interactive Practice Challenge Runner
 * Connects the existing Practice cards directly to a working code editor,
 * sandboxed validation tests, error hints, bilingual explanations, and shared progress persistence.
 */

import { PRACTICE_CHALLENGES } from './data/practice-challenges.js';
import { getCurrentLanguage, t } from './language.js';
import { highlightJavaScript } from './highlighter.js';
import { runCodeInSandbox } from './sandbox.js';
import { isPracticeSolved, markPracticeSolved } from './progress-store.js';

let activeChallengeId = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function updatePracticeHighlight(code) {
  const highlightEl = document.getElementById('practice-code-highlight');
  const gutterEl = document.getElementById('practice-code-gutter');
  if (highlightEl) {
    highlightEl.innerHTML = `${highlightJavaScript(code)}\n`;
  }
  if (gutterEl) {
    const count = Math.max(code.split('\n').length, 1);
    gutterEl.textContent = `${Array.from({ length: count }, (_, i) => i + 1).join('\n')}\n`;
  }
}

export function syncPracticeCardBadges() {
  document.querySelectorAll('#practice-grid .practice-card').forEach((card) => {
    const id = card.dataset.challengeId;
    if (!id) return;
    const solved = isPracticeSolved(id);
    const badge = card.querySelector('.practice-solved-badge');
    if (badge) {
      badge.hidden = !solved;
      badge.textContent = t('practicePage.solvedBadge');
    }
    const btn = card.querySelector('[data-start-challenge]');
    if (btn) {
      btn.textContent = solved ? t('practicePage.reviewChallenge') : t('practicePage.startChallenge');
    }
  });
}

function renderChallengeRunner(challengeId, { scrollIntoView = true } = {}) {
  const host = document.getElementById('practice-runner-host');
  const challenge = PRACTICE_CHALLENGES[challengeId];
  if (!host || !challenge) return;

  activeChallengeId = challengeId;
  const lang = getCurrentLanguage();
  const solved = isPracticeSolved(challenge.id);

  host.hidden = false;
  host.innerHTML = `
    <article class="card practice-runner-card">
      <div class="practice-runner-header">
        <div>
          <div class="lesson-meta-row">
            <span class="pill-tag accent">${escapeHtml(t(challenge.metaKey))}</span>
            ${solved ? `<span class="status-pill completed">${escapeHtml(t('practicePage.solvedBadge'))}</span>` : ''}
          </div>
          <h3 class="card-title-lg">${escapeHtml(challenge.title[lang] || challenge.title.en)}</h3>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="practice-close-runner-btn">${escapeHtml(t('common.close'))}</button>
      </div>

      <p class="lesson-prose">${escapeHtml(challenge.instructions[lang] || challenge.instructions.en)}</p>

      <details class="practice-hint-details">
        <summary>${escapeHtml(t('lessonsUI.hintLabel'))}</summary>
        <p class="lesson-prose">${escapeHtml(challenge.hint[lang] || challenge.hint.en)}</p>
      </details>

      ${
        challenge.modelSolution
          ? `<div class="practice-solution-wrap">
              <button type="button" class="btn btn-ghost btn-xs" id="practice-toggle-solution-btn" aria-expanded="false" aria-controls="practice-model-solution-panel">
                ${escapeHtml(t('practicePage.showSolutionBtn'))}
              </button>
              <div class="model-solution-panel" id="practice-model-solution-panel" hidden>
                <div class="model-solution-header">
                  <span class="mono-meta">${escapeHtml(t('practicePage.modelSolutionLabel'))}</span>
                  <button type="button" class="btn btn-ghost btn-xs" id="practice-load-solution-btn">
                    ${escapeHtml(t('practicePage.loadSolutionBtn'))}
                  </button>
                </div>
                <pre class="syntax-box"><code>${highlightJavaScript(challenge.modelSolution)}</code></pre>
              </div>
            </div>`
          : ''
      }

      <div class="editor-toolbar">
        <span class="mono-meta">${challenge.id}.js · Ctrl+Enter</span>
        <div class="editor-actions">
          <button type="button" class="btn btn-ghost btn-xs" id="practice-reset-btn">${escapeHtml(t('lessonsUI.resetCode'))}</button>
          <button type="button" class="btn btn-secondary btn-xs" id="practice-run-btn">${escapeHtml(t('lessonsUI.runCode'))}</button>
          <button type="button" class="btn btn-primary btn-xs" id="practice-submit-btn">${escapeHtml(t('practicePage.submitSolution'))}</button>
        </div>
      </div>

      <div class="code-editor-shell">
        <pre class="code-editor-gutter" id="practice-code-gutter" aria-hidden="true">1</pre>
        <div class="code-editor-wrap">
          <pre class="code-editor-highlight" id="practice-code-highlight-pre" aria-hidden="true"><code id="practice-code-highlight"></code></pre>
          <textarea
            id="practice-code-input"
            class="code-editor-textarea"
            spellcheck="false"
            autocapitalize="off"
            autocomplete="off"
            aria-label="${escapeHtml(t('lessonsUI.editorAria'))}"
          >${escapeHtml(challenge.starterCode)}</textarea>
        </div>
      </div>

      <div class="practice-feedback" id="practice-feedback" hidden></div>

      <div class="console-panel">
        <div class="console-header">
          <span class="mono-meta">${escapeHtml(t('lessonsUI.consoleOutput'))}</span>
          <span class="run-status" id="practice-run-status">${escapeHtml(t('lessonsUI.statusReady'))}</span>
        </div>
        <div class="console-body" id="practice-console-output" role="log" aria-live="polite">
          <div class="console-line muted">${escapeHtml(t('lessonsUI.clickRunHint'))}</div>
        </div>
      </div>
    </article>
  `;

  const textarea = document.getElementById('practice-code-input');
  const highlightPre = document.getElementById('practice-code-highlight-pre');
  const gutterPre = document.getElementById('practice-code-gutter');

  if (textarea) {
    updatePracticeHighlight(textarea.value);
    textarea.addEventListener('input', () => updatePracticeHighlight(textarea.value));
    textarea.addEventListener('scroll', () => {
      if (highlightPre) {
        highlightPre.scrollTop = textarea.scrollTop;
        highlightPre.scrollLeft = textarea.scrollLeft;
      }
      if (gutterPre) gutterPre.scrollTop = textarea.scrollTop;
    });
    textarea.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.value = `${textarea.value.slice(0, start)}  ${textarea.value.slice(end)}`;
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        updatePracticeHighlight(textarea.value);
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        executePractice(false);
      }
    });
  }

  document.getElementById('practice-close-runner-btn')?.addEventListener('click', () => {
    host.hidden = true;
    activeChallengeId = null;
  });

  document.getElementById('practice-reset-btn')?.addEventListener('click', () => {
    if (textarea) {
      textarea.value = challenge.starterCode;
      updatePracticeHighlight(challenge.starterCode);
    }
    const fb = document.getElementById('practice-feedback');
    if (fb) fb.hidden = true;
  });

  document.getElementById('practice-run-btn')?.addEventListener('click', () => executePractice(false));
  document.getElementById('practice-submit-btn')?.addEventListener('click', () => executePractice(true));

  const toggleSolBtn = document.getElementById('practice-toggle-solution-btn');
  const solPanel = document.getElementById('practice-model-solution-panel');
  if (toggleSolBtn && solPanel) {
    toggleSolBtn.addEventListener('click', () => {
      const opening = solPanel.hidden;
      solPanel.hidden = !opening;
      toggleSolBtn.setAttribute('aria-expanded', String(opening));
      toggleSolBtn.textContent = opening
        ? t('practicePage.hideSolutionBtn')
        : t('practicePage.showSolutionBtn');
    });
  }

  document.getElementById('practice-load-solution-btn')?.addEventListener('click', () => {
    if (textarea && challenge.modelSolution) {
      textarea.value = challenge.modelSolution;
      updatePracticeHighlight(challenge.modelSolution);
      textarea.focus();
    }
  });

  if (scrollIntoView) {
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

async function executePractice(validate) {
  const challenge = PRACTICE_CHALLENGES[activeChallengeId];
  const textarea = document.getElementById('practice-code-input');
  const outputEl = document.getElementById('practice-console-output');
  const statusEl = document.getElementById('practice-run-status');
  const feedbackEl = document.getElementById('practice-feedback');
  if (!challenge || !textarea || !outputEl || !statusEl) return;

  const lang = getCurrentLanguage();
  const codeToRun = validate ? `${textarea.value}\n${challenge.validationHarness}` : textarea.value;
  const result = await runCodeInSandbox(codeToRun);

  if (result.timedOut) {
    statusEl.className = 'run-status error';
    statusEl.textContent = t('lessonsUI.statusError');
    outputEl.innerHTML = `<div class="console-line error">${escapeHtml(t('lessonsUI.timeoutError'))}</div>`;
    if (feedbackEl) feedbackEl.hidden = true;
    return;
  }

  // Separate internal test markers from user console output
  const userLogs = [];
  let passed = false;
  let failCode = null;

  for (const entry of result.logs) {
    if (entry.text === '__TEST_PASS__') {
      passed = true;
    } else if (entry.text.startsWith('__TEST_FAIL__:')) {
      failCode = entry.text.replace('__TEST_FAIL__:', '');
    } else {
      userLogs.push(entry);
    }
  }

  const lines = userLogs.map(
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

  if (validate && feedbackEl) {
    feedbackEl.hidden = false;
    if (!result.ok && result.error) {
      feedbackEl.className = 'practice-feedback fail';
      feedbackEl.innerHTML = `<strong>${escapeHtml(t('practicePage.validationFailed'))}</strong><p>${escapeHtml(result.error)}</p>`;
    } else if (passed) {
      markPracticeSolved(challenge.id);
      syncPracticeCardBadges();
      feedbackEl.className = 'practice-feedback pass';
      feedbackEl.innerHTML = `
        <strong>${escapeHtml(t('practicePage.validationPassed'))}</strong>
        <p>${escapeHtml(challenge.explanation[lang] || challenge.explanation.en)}</p>
      `;
    } else {
      const hintObj = (failCode && challenge.failHints[failCode]) || challenge.hint;
      feedbackEl.className = 'practice-feedback fail';
      feedbackEl.innerHTML = `
        <strong>${escapeHtml(t('practicePage.validationFailed'))}</strong>
        <p>${escapeHtml(hintObj[lang] || hintObj.en)}</p>
      `;
    }
  }
}

export function refreshPracticeLanguage() {
  syncPracticeCardBadges();
  if (activeChallengeId) {
    const prevScrollX = typeof window !== 'undefined' ? window.scrollX || 0 : 0;
    const prevScrollY = typeof window !== 'undefined' ? window.scrollY || 0 : 0;
    const textarea = document.getElementById('practice-code-input');
    const savedCode = textarea ? textarea.value : null;
    const solPanel = document.getElementById('practice-model-solution-panel');
    const solutionWasOpen = Boolean(solPanel && !solPanel.hidden);
    const hintDetails = document.querySelector('#practice-runner-host .practice-hint-details');
    const hintWasOpen = Boolean(hintDetails && hintDetails.open);

    renderChallengeRunner(activeChallengeId, { scrollIntoView: false });

    const nextTextarea = document.getElementById('practice-code-input');
    if (nextTextarea && savedCode !== null) {
      nextTextarea.value = savedCode;
      updatePracticeHighlight(savedCode);
    }
    if (solutionWasOpen) {
      const nextSolPanel = document.getElementById('practice-model-solution-panel');
      const nextToggleBtn = document.getElementById('practice-toggle-solution-btn');
      if (nextSolPanel) nextSolPanel.hidden = false;
      if (nextToggleBtn) {
        nextToggleBtn.setAttribute('aria-expanded', 'true');
        nextToggleBtn.textContent = t('practicePage.hideSolutionBtn');
      }
    }
    if (hintWasOpen) {
      const nextHintDetails = document.querySelector('#practice-runner-host .practice-hint-details');
      if (nextHintDetails) nextHintDetails.open = true;
    }
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(prevScrollX, prevScrollY);
    }
  }
}

export function initPractice() {
  syncPracticeCardBadges();

  document.querySelectorAll('[data-start-challenge]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderChallengeRunner(btn.dataset.startChallenge);
    });
  });
}
