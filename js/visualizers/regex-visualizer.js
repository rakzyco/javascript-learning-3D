/**
 * Stage 11 Interactive Regular Expressions (RegExp) Visualizer (Phase 3C.4)
 * Pure testable RegExp engine + interactive UI (editable pattern, editable test text,
 * flag toggles g/i/m/s, live match highlighting, match index & length table, replace preview,
 * safe SyntaxError handling, presets) with live EN/KM updates and 3D Match Explorer sync.
 */

import { t } from '../language.js';

const ALLOWED_FLAGS = ['g', 'i', 'm', 's'];
const MAX_MATCHES = 100;

const DEFAULT_STATE = {
  pattern: '#[A-Z]\\d{3}',
  flags: 'g',
  text: 'Order #A104 and #B209 ready',
  replaceWith: '#XXXX'
};

const PRESETS = [
  {
    id: 'orders',
    labelEn: 'Order Codes',
    labelKm: 'កូដបញ្ជាទិញ',
    pattern: '#[A-Z]\\d{3}',
    flags: 'g',
    text: 'Order #A104 and #B209 ready',
    replaceWith: '#XXXX'
  },
  {
    id: 'email',
    labelEn: 'Email',
    labelKm: 'អ៊ីមែល',
    pattern: '[\\w.-]+@[\\w.-]+\\.[a-z]{2,}',
    flags: 'gi',
    text: 'Contact dev@js3d.io or info@khmer.edu today',
    replaceWith: '[hidden-email]'
  },
  {
    id: 'hashtags',
    labelEn: 'Hashtags',
    labelKm: 'Hashtags',
    pattern: '#[a-z0-9_]+',
    flags: 'gi',
    text: 'Build #JS3D apps with #RegExp and #WebGL!',
    replaceWith: '[$&]'
  },
  {
    id: 'digits',
    labelEn: 'Numbers',
    labelKm: 'លេខ',
    pattern: '\\b\\d{2,4}\\b',
    flags: 'g',
    text: 'Rooms 101, 2026, and 7 are open at 09:30',
    replaceWith: '***'
  }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function normalizeFlags(flagsStr = '') {
  const raw = String(flagsStr || '');
  return ALLOWED_FLAGS.filter((f) => raw.includes(f)).join('');
}

/**
 * Pure, safe RegExp evaluator.
 * Handles invalid syntax without throwing and guards against zero-length infinite loops.
 */
export function evaluateRegex({ pattern = '', flags = 'g', text = '', replaceWith = '' } = {}) {
  const safePattern = String(pattern ?? '');
  const safeFlags = normalizeFlags(flags);
  const safeText = String(text ?? '');
  const safeReplace = String(replaceWith ?? '');

  if (safePattern.length === 0) {
    return {
      valid: true,
      emptyPattern: true,
      pattern: safePattern,
      flags: safeFlags,
      text: safeText,
      replaceWith: safeReplace,
      matches: [],
      matchCount: 0,
      testResult: true,
      searchIndex: 0,
      replacedText: safeText,
      error: null
    };
  }

  let compiled;
  try {
    compiled = new RegExp(safePattern, safeFlags);
  } catch (err) {
    return {
      valid: false,
      emptyPattern: false,
      pattern: safePattern,
      flags: safeFlags,
      text: safeText,
      replaceWith: safeReplace,
      matches: [],
      matchCount: 0,
      testResult: false,
      searchIndex: -1,
      replacedText: safeText,
      error: err?.message || 'Invalid Regular Expression'
    };
  }

  const matches = [];
  if (safeFlags.includes('g')) {
    const iterRe = new RegExp(safePattern, safeFlags);
    let m;
    while ((m = iterRe.exec(safeText)) !== null && matches.length < MAX_MATCHES) {
      matches.push({
        value: m[0],
        index: m.index,
        length: m[0].length,
        end: m.index + m[0].length,
        groups: m.slice(1).map((g) => (g === undefined ? null : g))
      });
      // Prevent infinite loop on zero-length matches (e.g. /^/g or /a*/g)
      if (m[0].length === 0) {
        iterRe.lastIndex += 1;
        if (iterRe.lastIndex > safeText.length) break;
      }
    }
  } else {
    const m = compiled.exec(safeText);
    if (m) {
      matches.push({
        value: m[0],
        index: m.index,
        length: m[0].length,
        end: m.index + m[0].length,
        groups: m.slice(1).map((g) => (g === undefined ? null : g))
      });
    }
  }

  const testRe = new RegExp(safePattern, safeFlags.replace('g', ''));
  const testResult = testRe.test(safeText);
  const searchIndex = safeText.search(testRe);
  let replacedText = safeText;
  try {
    replacedText = safeText.replace(new RegExp(safePattern, safeFlags), safeReplace);
  } catch {
    replacedText = safeText;
  }

  return {
    valid: true,
    emptyPattern: false,
    pattern: safePattern,
    flags: safeFlags,
    text: safeText,
    replaceWith: safeReplace,
    matches,
    matchCount: matches.length,
    testResult,
    searchIndex,
    replacedText,
    error: null
  };
}

/**
 * Builds highlighted HTML for the test text with exact match spans.
 */
export function buildHighlightedHtml(text, matches = []) {
  const safeText = String(text ?? '');
  if (!Array.isArray(matches) || matches.length === 0) {
    return escapeHtml(safeText);
  }

  let out = '';
  let cursor = 0;
  matches.forEach((m, idx) => {
    if (m.index < cursor) return;
    if (m.index > cursor) {
      out += escapeHtml(safeText.slice(cursor, m.index));
    }
    const cls = idx % 2 === 0 ? 'rx-viz-mark' : 'rx-viz-mark alt';
    if (m.length === 0) {
      out += `<span class="rx-viz-zero-mark" title="Zero-length match @ ${m.index}">|</span>`;
    } else {
      out += `<mark class="${cls}" data-match-idx="${idx}" title="#${idx + 1} @ ${m.index} (len ${m.length})">${escapeHtml(safeText.slice(m.index, m.end))}</mark>`;
    }
    cursor = m.end;
  });

  if (cursor < safeText.length) {
    out += escapeHtml(safeText.slice(cursor));
  }
  return out;
}

/**
 * Stateful testable engine for the Regex Visualizer & 3D Match Explorer.
 */
export function createRegexVisualizerEngine(initial = DEFAULT_STATE) {
  let state = {
    pattern: initial.pattern ?? DEFAULT_STATE.pattern,
    flags: normalizeFlags(initial.flags ?? DEFAULT_STATE.flags),
    text: initial.text ?? DEFAULT_STATE.text,
    replaceWith: initial.replaceWith ?? DEFAULT_STATE.replaceWith
  };

  function getResult() {
    return evaluateRegex(state);
  }

  function get3DPayload() {
    const res = getResult();
    return {
      pattern: res.pattern,
      flags: res.flags,
      text: res.text,
      valid: res.valid,
      error: res.error,
      matchCount: res.matchCount,
      matches: res.matches.map((m) => ({ index: m.index, length: m.length, value: m.value }))
    };
  }

  function getLiveCode() {
    const res = getResult();
    if (!res.valid) {
      return `// SyntaxError: ${res.error}\nnew RegExp(${JSON.stringify(state.pattern)}, ${JSON.stringify(state.flags)});`;
    }
    const lit = state.pattern ? `/${state.pattern.replace(/\//g, '\\/')}/${state.flags}` : `/(?:)/${state.flags}`;
    return `const re = ${lit};\nconst text = ${JSON.stringify(state.text)};\nconsole.log(re.test(text), text.match(re));\nconsole.log(text.replace(re, ${JSON.stringify(state.replaceWith)}));`;
  }

  function getExplanation() {
    const res = getResult();
    if (!res.valid) {
      return {
        en: `Invalid Regular Expression: ${res.error}. Check unclosed brackets [ ], parentheses ( ), or trailing backslashes.`,
        km: `កំហុស Regular Expression៖ ${res.error}។ សូមពិនិត្យវង់ក្រចក [ ], ( ) ដែលមិនទាន់បិទ ឬសញ្ញា \\ ខាងចុង។`
      };
    }
    if (res.emptyPattern) {
      return {
        en: 'Enter any RegExp pattern above (for example \\d+ or #[A-Z]\\d{3}) to highlight live matches.',
        km: 'សូមវាយលំនាំ RegExp ខាងលើ (ឧ. \\d+ ឬ #[A-Z]\\d{3}) ដើម្បីមើលការផ្គូផ្គងផ្ទាល់។'
      };
    }
    if (res.matchCount === 0) {
      return {
        en: `No matches found for /${state.pattern}/${state.flags}. Try toggling the "i" flag or adjusting your pattern.`,
        km: `រកមិនឃើញ Match សម្រាប់ /${state.pattern}/${state.flags} ទេ។ សាកល្បងបើក Flag "i" ឬកែលំនាំ Pattern។`
      };
    }
    return {
      en: `Found ${res.matchCount} match${res.matchCount === 1 ? '' : 'es'} for /${state.pattern}/${state.flags} (first at index ${res.matches[0].index}, length ${res.matches[0].length}).`,
      km: `រកឃើញ ${res.matchCount} Match សម្រាប់ /${state.pattern}/${state.flags} (ទីមួយនៅ Index ${res.matches[0].index}, ប្រវែង ${res.matches[0].length})។`
    };
  }

  return {
    getState() {
      return { ...state };
    },
    getResult,
    get3DPayload,
    getLiveCode,
    getExplanation,
    update(patch = {}) {
      if (patch.pattern !== undefined) state.pattern = String(patch.pattern);
      if (patch.flags !== undefined) state.flags = normalizeFlags(patch.flags);
      if (patch.text !== undefined) state.text = String(patch.text);
      if (patch.replaceWith !== undefined) state.replaceWith = String(patch.replaceWith);
      return getResult();
    },
    toggleFlag(flag) {
      if (!ALLOWED_FLAGS.includes(flag)) return getResult();
      const next = state.flags.includes(flag)
        ? state.flags.replace(flag, '')
        : normalizeFlags(state.flags + flag);
      state.flags = next;
      return getResult();
    },
    applyPreset(presetId) {
      const found = PRESETS.find((p) => p.id === presetId);
      if (found) {
        state = {
          pattern: found.pattern,
          flags: found.flags,
          text: found.text,
          replaceWith: found.replaceWith
        };
      }
      return getResult();
    },
    reset() {
      state = { ...DEFAULT_STATE };
      return getResult();
    }
  };
}

/**
 * Mounts the interactive RegExp Visualizer into a lesson container.
 */
export function mountRegexVisualizer(container, { getLang, onStateChange } = {}) {
  if (!container) {
    return { destroy() {}, refresh() {}, updateLanguage() {}, syncFromCode() {} };
  }

  const engine = createRegexVisualizerEngine();
  let destroyed = false;

  function lang() {
    return typeof getLang === 'function' ? getLang() : 'en';
  }

  function emit3D() {
    if (!destroyed && typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  }

  function render() {
    if (destroyed || !container) return;
    const curLang = lang();
    const state = engine.getState();
    const res = engine.getResult();
    const explanation = engine.getExplanation();
    const liveCode = engine.getLiveCode();

    const statusBadge = !res.valid
      ? `<span class="pill-tag danger">${escapeHtml(t('regexViz.invalidBadge'))}</span>`
      : res.matchCount > 0
        ? `<span class="pill-tag success">${res.matchCount} ${escapeHtml(t('regexViz.matchesFound'))}</span>`
        : `<span class="pill-tag warning">${escapeHtml(t('regexViz.noMatches'))}</span>`;

    const flagButtons = ALLOWED_FLAGS.map((flag) => {
      const active = state.flags.includes(flag);
      return `<label class="rx-viz-flag-chip ${active ? 'active' : ''}">
        <input type="checkbox" data-rx-flag="${flag}" ${active ? 'checked' : ''} />
        <code>${flag}</code>
        <span>${escapeHtml(t(`regexViz.flag_${flag}`))}</span>
      </label>`;
    }).join('');

    const presetButtons = PRESETS.map((p) => {
      const label = curLang === 'km' ? p.labelKm : p.labelEn;
      return `<button type="button" class="btn btn-ghost btn-xs" data-rx-preset="${p.id}">${escapeHtml(label)}</button>`;
    }).join('');

    const matchRows = res.matches.length
      ? res.matches
          .map(
            (m, i) => `
          <div class="rx-viz-match-item">
            <span class="pill-tag accent">#${i + 1}</span>
            <code class="rx-viz-match-val">${escapeHtml(m.value === '' ? '(empty)' : m.value)}</code>
            <span class="mono-meta">${escapeHtml(t('regexViz.indexLabel'))}: <strong>${m.index}</strong></span>
            <span class="mono-meta">${escapeHtml(t('regexViz.lengthLabel'))}: <strong>${m.length}</strong></span>
            ${
              m.groups.length > 0
                ? `<span class="mono-meta">${escapeHtml(t('regexViz.groupsLabel'))}: <code>${escapeHtml(JSON.stringify(m.groups))}</code></span>`
                : ''
            }
          </div>`
          )
          .join('')
      : `<p class="mono-meta">${escapeHtml(res.valid ? t('regexViz.noMatches') : res.error)}</p>`;

    container.innerHTML = `
      <div class="arr-viz-card rx-viz-card">
        <div class="arr-viz-header">
          <div>
            <h3 class="lesson-block-title">${escapeHtml(t('regexViz.title'))}</h3>
            <p class="visual3d-desc">${escapeHtml(t('regexViz.subtitle'))}</p>
          </div>
          <div class="arr-viz-header-actions">
            ${statusBadge}
            <button type="button" class="btn btn-ghost btn-xs" id="rx-reset-btn">${escapeHtml(t('regexViz.resetBtn'))}</button>
          </div>
        </div>

        <!-- Presets -->
        <div class="rx-viz-presets-row">
          <span class="mono-meta">${escapeHtml(t('regexViz.presetsLabel'))}:</span>
          <div class="array-viz-btn-group">${presetButtons}</div>
        </div>

        <!-- Pattern & Flags -->
        <div class="rx-viz-pattern-box">
          <label class="array-viz-field rx-viz-grow">
            <span>${escapeHtml(t('regexViz.patternLabel'))}</span>
            <div class="rx-viz-slash-wrap">
              <span class="rx-viz-slash">/</span>
              <input type="text" id="rx-pattern-input" class="rx-viz-text-input" value="${escapeHtml(state.pattern)}" placeholder="\\d+" spellcheck="false" autocomplete="off" />
              <span class="rx-viz-slash">/${escapeHtml(state.flags)}</span>
            </div>
          </label>
          <div class="rx-viz-flags-row" role="group" aria-label="${escapeHtml(t('regexViz.flagsLabel'))}">
            ${flagButtons}
          </div>
        </div>

        ${
          !res.valid
            ? `<div class="array-viz-error" role="alert"><strong>SyntaxError:</strong> ${escapeHtml(res.error)}</div>`
            : ''
        }

        <!-- Editable Test Text + Live Match Highlighting -->
        <div class="rx-viz-two-col">
          <div class="rx-viz-panel">
            <label class="arr-viz-group-label" for="rx-text-input">${escapeHtml(t('regexViz.testTextLabel'))}</label>
            <textarea id="rx-text-input" class="rx-viz-textarea" rows="3" spellcheck="false">${escapeHtml(state.text)}</textarea>
          </div>
          <div class="rx-viz-panel">
            <span class="arr-viz-group-label">${escapeHtml(t('regexViz.highlightLabel'))}</span>
            <div class="rx-viz-highlight-box" id="rx-highlight-box">${buildHighlightedHtml(state.text, res.matches)}</div>
          </div>
        </div>

        <!-- Match Results & Replace Preview -->
        <div class="rx-viz-two-col">
          <div class="rx-viz-panel">
            <div class="date-viz-cd-header">
              <span class="arr-viz-group-label">${escapeHtml(t('regexViz.matchesLabel'))}</span>
              <span class="mono-meta">test(): <strong>${String(res.testResult)}</strong> · search(): <strong>${res.searchIndex}</strong></span>
            </div>
            <div class="rx-viz-match-list" id="rx-match-list">${matchRows}</div>
          </div>

          <div class="rx-viz-panel">
            <label class="arr-viz-group-label" for="rx-replace-input">${escapeHtml(t('regexViz.replaceLabel'))}</label>
            <input type="text" id="rx-replace-input" class="rx-viz-text-input" value="${escapeHtml(state.replaceWith)}" placeholder="#XXXX" spellcheck="false" />
            <span class="mono-meta">${escapeHtml(t('regexViz.replacePreviewLabel'))}</span>
            <pre class="expected-output-box rx-viz-replace-out" id="rx-replace-preview"><code>${escapeHtml(res.replacedText)}</code></pre>
          </div>
        </div>

        <!-- Live Code & Bilingual Explanation -->
        <div class="arr-viz-code-box">
          <span class="mono-meta">${escapeHtml(t('regexViz.liveCodeLabel'))}</span>
          <pre class="syntax-box"><code>${escapeHtml(liveCode)}</code></pre>
        </div>
        <p class="arr-viz-explanation">${escapeHtml(explanation[curLang] || explanation.en)}</p>
      </div>
    `;

    bindEvents();
  }

  function updateDynamicOutputOnly() {
    if (destroyed || !container) return;
    const curLang = lang();
    const state = engine.getState();
    const res = engine.getResult();
    const explanation = engine.getExplanation();
    const liveCode = engine.getLiveCode();

    const hlBox = container.querySelector('#rx-highlight-box');
    if (hlBox) hlBox.innerHTML = buildHighlightedHtml(state.text, res.matches);

    const repOut = container.querySelector('#rx-replace-preview');
    if (repOut) repOut.innerHTML = `<code>${escapeHtml(res.replacedText)}</code>`;

    const matchList = container.querySelector('#rx-match-list');
    if (matchList) {
      matchList.innerHTML = res.matches.length
        ? res.matches
            .map(
              (m, i) => `
          <div class="rx-viz-match-item">
            <span class="pill-tag accent">#${i + 1}</span>
            <code class="rx-viz-match-val">${escapeHtml(m.value === '' ? '(empty)' : m.value)}</code>
            <span class="mono-meta">${escapeHtml(t('regexViz.indexLabel'))}: <strong>${m.index}</strong></span>
            <span class="mono-meta">${escapeHtml(t('regexViz.lengthLabel'))}: <strong>${m.length}</strong></span>
            ${
              m.groups.length > 0
                ? `<span class="mono-meta">${escapeHtml(t('regexViz.groupsLabel'))}: <code>${escapeHtml(JSON.stringify(m.groups))}</code></span>`
                : ''
            }
          </div>`
            )
            .join('')
        : `<p class="mono-meta">${escapeHtml(res.valid ? t('regexViz.noMatches') : res.error)}</p>`;
    }

    const codeBox = container.querySelector('.arr-viz-code-box code');
    if (codeBox) codeBox.textContent = liveCode;

    const expEl = container.querySelector('.arr-viz-explanation');
    if (expEl) expEl.textContent = explanation[curLang] || explanation.en;

    const headerActions = container.querySelector('.arr-viz-header-actions .pill-tag');
    if (headerActions) {
      if (!res.valid) {
        headerActions.className = 'pill-tag danger';
        headerActions.textContent = t('regexViz.invalidBadge');
      } else if (res.matchCount > 0) {
        headerActions.className = 'pill-tag success';
        headerActions.textContent = `${res.matchCount} ${t('regexViz.matchesFound')}`;
      } else {
        headerActions.className = 'pill-tag warning';
        headerActions.textContent = t('regexViz.noMatches');
      }
    }

    const errBox = container.querySelector('.array-viz-error');
    if (!res.valid && !errBox) {
      render();
      return;
    }
    if (res.valid && errBox) {
      render();
      return;
    }
  }

  function bindEvents() {
    container.querySelector('#rx-pattern-input')?.addEventListener('input', (e) => {
      engine.update({ pattern: e.target.value });
      updateDynamicOutputOnly();
      emit3D();
    });

    container.querySelector('#rx-text-input')?.addEventListener('input', (e) => {
      engine.update({ text: e.target.value });
      updateDynamicOutputOnly();
      emit3D();
    });

    container.querySelector('#rx-replace-input')?.addEventListener('input', (e) => {
      engine.update({ replaceWith: e.target.value });
      updateDynamicOutputOnly();
    });

    container.querySelectorAll('[data-rx-flag]').forEach((cb) => {
      cb.addEventListener('change', () => {
        engine.toggleFlag(cb.dataset.rxFlag);
        render();
        emit3D();
      });
    });

    container.querySelectorAll('[data-rx-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.applyPreset(btn.dataset.rxPreset);
        render();
        emit3D();
      });
    });

    container.querySelector('#rx-reset-btn')?.addEventListener('click', () => {
      engine.reset();
      render();
      emit3D();
    });
  }

  render();
  emit3D();

  return {
    getEngine() {
      return engine;
    },
    refresh() {
      if (!destroyed) render();
    },
    updateLanguage() {
      if (!destroyed) render();
    },
    syncFromCode(payload) {
      if (destroyed || !payload) return;
      engine.update(payload);
      render();
      emit3D();
    },
    destroy() {
      destroyed = true;
      if (container) container.innerHTML = '';
    }
  };
}
