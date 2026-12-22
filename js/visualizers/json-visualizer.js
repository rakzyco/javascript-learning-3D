/**
 * Stage 12 Interactive JSON Visualizer (Phase 3C.5)
 * Pure testable JSON parser/formatter/tree builder + interactive UI:
 * - Editable JSON / object input
 * - Live JSON.stringify() output (pretty-print & compact modes + indentation control)
 * - Live JSON.parse() interactive nested tree viewer (objects & ordered arrays)
 * - Helpful SyntaxError detection & hints
 * - Copy output, reset example, and curated presets
 * - XSS-safe rendering, syncFromCode(), live EN/KM switching (updateLanguage()),
 *   and synchronized 3D JSON Explorer payloads.
 */

import { t } from '../language.js';

const MAX_TREE_NODES = 48;

const DEFAULT_OBJ = {
  app: 'JS3D Studio',
  stage: 12,
  active: true,
  author: {
    name: 'Dara',
    city: 'Phnom Penh'
  },
  tags: ['json', 'api', '3d']
};

const DEFAULT_RAW = JSON.stringify(DEFAULT_OBJ, null, 2);

const PRESETS = [
  {
    id: 'profile',
    labelEn: 'User Profile',
    labelKm: 'ព័ត៌មានអ្នកប្រើ',
    raw: DEFAULT_RAW
  },
  {
    id: 'api',
    labelEn: 'API Response',
    labelKm: 'ទិន្នន័យ API',
    raw: JSON.stringify(
      {
        status: 200,
        ok: true,
        meta: { page: 1, total: 2 },
        items: [
          { id: 101, name: 'Cube', scale: 1.5 },
          { id: 102, name: 'Sphere', scale: 0.8 }
        ]
      },
      null,
      2
    )
  },
  {
    id: 'settings',
    labelEn: 'localStorage Config',
    labelKm: 'ការកំណត់ localStorage',
    raw: JSON.stringify(
      {
        theme: 'dark',
        language: 'km',
        autoSpin: true,
        completed: ['stage-11', 'stage-12'],
        lastVisit: null
      },
      null,
      2
    )
  },
  {
    id: 'invalid',
    labelEn: 'Syntax Error Demo',
    labelKm: 'គំរូ SyntaxError',
    raw: `{
  "app": "JS3D Studio",
  'stage': 12,
  "tags": ["json", "api",],
}`
  }
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getJsonValueType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function formatPreviewValue(value, type) {
  if (type === 'string') {
    const trimmed = value.length > 26 ? `${value.slice(0, 23)}...` : value;
    return `"${trimmed}"`;
  }
  if (type === 'number' || type === 'boolean') return String(value);
  if (type === 'null') return 'null';
  if (type === 'array') return `Array(${value.length})`;
  if (type === 'object') return `Object(${Object.keys(value).length})`;
  return String(value);
}

/**
 * Provides beginner-friendly hints for common JSON syntax mistakes.
 */
export function diagnoseJsonError(rawText, errMessage = '') {
  const raw = String(rawText ?? '');
  if (!raw.trim()) {
    return {
      code: 'EMPTY',
      en: 'Input is empty. Enter a valid JSON value like {"name": "JS3D"} or [1, 2, 3].',
      km: 'ប្រអប់ទទេ។ សូមបញ្ចូលទិន្នន័យ JSON ត្រឹមត្រូវ ដូចជា {"name": "JS3D"} ឬ [1, 2, 3]។'
    };
  }
  if (/,\s*[}\]]/.test(raw)) {
    return {
      code: 'TRAILING_COMMA',
      en: 'Trailing comma detected before "}" or "]". JSON does not allow trailing commas.',
      km: 'មានក្បៀសលើសនៅពីមុខ "}" ឬ "]"។ JSON មិនអនុញ្ញាតឱ្យមានក្បៀសចុងក្រោយទេ។'
    };
  }
  if (/'[^']*'/.test(raw)) {
    return {
      code: 'SINGLE_QUOTES',
      en: 'Single quotes found. JSON requires double quotes ("...") for all keys and strings.',
      km: 'មានសញ្ញាដកស្រង់ទោល (\')។ JSON តម្រូវឱ្យប្រើសញ្ញាដកស្រង់ភ្លោះ ("...") សម្រាប់ Key និង String ទាំងអស់។'
    };
  }
  if (/([{,]\s*)([A-Za-z_$][\w$]*)(\s*:)/.test(raw)) {
    return {
      code: 'UNQUOTED_KEY',
      en: 'Unquoted property key detected. Wrap every JSON object key in double quotes ("key").',
      km: 'មាន Key ដែលគ្មានសញ្ញាដកស្រង់។ ត្រូវដាក់ Key ទាំងអស់ក្នុង "..." (ឧ. "key")។'
    };
  }
  if (/\bundefined\b|\bNaN\b|\bInfinity\b/.test(raw)) {
    return {
      code: 'UNSUPPORTED_VALUE',
      en: 'JSON does not support undefined, NaN, or Infinity. Use null or a finite number instead.',
      km: 'JSON មិនគាំទ្រ undefined, NaN ឬ Infinity ទេ។ សូមប្រើ null ឬលេខធម្មតាជំនួស។'
    };
  }
  return {
    code: 'SYNTAX',
    en: errMessage || 'Invalid JSON syntax. Check brackets, colons, commas, and double quotes.',
    km: errMessage || 'ទម្រង់ JSON មិនត្រឹមត្រូវ។ សូមពិនិត្យវង់ក្រចក សញ្ញា : ក្បៀស និងសញ្ញា "..."។'
  };
}

/**
 * Pure, safe JSON.parse() evaluator.
 */
export function parseJsonInput(rawText) {
  const safeRaw = String(rawText ?? '');
  try {
    const data = JSON.parse(safeRaw);
    return {
      valid: true,
      data,
      error: null,
      errorHint: null
    };
  } catch (err) {
    const message = err?.message || 'Invalid JSON';
    return {
      valid: false,
      data: null,
      error: message,
      errorHint: diagnoseJsonError(safeRaw, message)
    };
  }
}

/**
 * Pure JSON.stringify() formatter supporting pretty-print and compact modes.
 */
export function formatJsonOutput(data, { mode = 'pretty', indent = 2 } = {}) {
  const normalizedMode = mode === 'compact' ? 'compact' : 'pretty';
  const safeIndent = normalizedMode === 'compact' ? 0 : Math.min(Math.max(Number(indent) || 2, 1), 8);
  const text = safeIndent > 0 ? JSON.stringify(data, null, safeIndent) : JSON.stringify(data);
  const safeText = typeof text === 'string' ? text : 'null';
  const lines = safeText.split('\n').length;
  return {
    mode: normalizedMode,
    indent: safeIndent,
    text: safeText,
    chars: safeText.length,
    lines
  };
}

/**
 * Builds a bounded hierarchical node tree from parsed JSON data.
 * Used by both the interactive nested tree viewer and the Three.js 3D JSON Explorer.
 */
export function buildJsonTree(value, { maxNodes = MAX_TREE_NODES } = {}) {
  let count = 0;
  let truncated = false;

  function visit(val, key, path, depth, parentPath) {
    if (count >= maxNodes) {
      truncated = true;
      return null;
    }
    count += 1;
    const type = getJsonValueType(val);
    const node = {
      id: path,
      path,
      parentPath,
      key: String(key),
      type,
      valuePreview: formatPreviewValue(val, type),
      depth,
      childCount: 0,
      children: []
    };

    if (type === 'object' && val !== null) {
      const entries = Object.entries(val);
      node.childCount = entries.length;
      for (const [k, v] of entries) {
        const childPath = `${path}.${k}`;
        const child = visit(v, k, childPath, depth + 1, path);
        if (child) node.children.push(child);
      }
    } else if (type === 'array') {
      node.childCount = val.length;
      for (let i = 0; i < val.length; i += 1) {
        const childPath = `${path}[${i}]`;
        const child = visit(val[i], `[${i}]`, childPath, depth + 1, path);
        if (child) node.children.push(child);
      }
    }

    return node;
  }

  const root = visit(value, 'root', '$', 0, null);
  return { root, nodeCount: count, truncated };
}

function findNodeByPath(node, targetPath) {
  if (!node) return null;
  if (node.path === targetPath) return node;
  for (const child of node.children || []) {
    const found = findNodeByPath(child, targetPath);
    if (found) return found;
  }
  return null;
}

/**
 * Stateful, testable engine for the Stage 12 JSON Visualizer & 3D JSON Explorer.
 */
export function createJsonVisualizerEngine(initial = {}) {
  let state = {
    rawInput: typeof initial.rawInput === 'string' ? initial.rawInput : DEFAULT_RAW,
    mode: initial.mode === 'compact' ? 'compact' : 'pretty',
    indent: [2, 4].includes(Number(initial.indent)) ? Number(initial.indent) : 2,
    selectedPath: typeof initial.selectedPath === 'string' ? initial.selectedPath : '$'
  };

  function getState() {
    return { ...state };
  }

  function getResult() {
    const parsed = parseJsonInput(state.rawInput);
    if (!parsed.valid) {
      return {
        valid: false,
        rawInput: state.rawInput,
        mode: state.mode,
        indent: state.indent,
        selectedPath: '$',
        data: null,
        formatted: null,
        tree: null,
        selectedNode: null,
        error: parsed.error,
        errorHint: parsed.errorHint
      };
    }

    const formatted = formatJsonOutput(parsed.data, { mode: state.mode, indent: state.indent });
    const tree = buildJsonTree(parsed.data);
    let selectedNode = findNodeByPath(tree.root, state.selectedPath);
    if (!selectedNode) {
      state.selectedPath = '$';
      selectedNode = tree.root;
    }

    return {
      valid: true,
      rawInput: state.rawInput,
      mode: state.mode,
      indent: state.indent,
      selectedPath: state.selectedPath,
      data: parsed.data,
      formatted,
      tree,
      selectedNode,
      error: null,
      errorHint: null
    };
  }

  function get3DPayload() {
    const res = getResult();
    return {
      valid: res.valid,
      root: res.tree ? res.tree.root : null,
      nodeCount: res.tree ? res.tree.nodeCount : 0,
      selectedPath: res.selectedPath,
      mode: res.mode,
      indent: res.indent,
      error: res.error
    };
  }

  function setInput(raw) {
    state.rawInput = String(raw ?? '');
    return getResult();
  }

  function setMode(mode) {
    state.mode = mode === 'compact' ? 'compact' : 'pretty';
    return getResult();
  }

  function setIndent(indent) {
    const n = Number(indent);
    state.indent = n === 4 ? 4 : 2;
    if (state.mode === 'compact') {
      state.mode = 'pretty';
    }
    return getResult();
  }

  function selectNode(path) {
    state.selectedPath = typeof path === 'string' && path ? path : '$';
    return getResult();
  }

  function applyPreset(presetId) {
    const found = PRESETS.find((p) => p.id === presetId);
    if (!found) return getResult();
    state.rawInput = found.raw;
    state.selectedPath = '$';
    return getResult();
  }

  function reset() {
    state = {
      rawInput: DEFAULT_RAW,
      mode: 'pretty',
      indent: 2,
      selectedPath: '$'
    };
    return getResult();
  }

  function syncFromCode(payload) {
    if (payload === undefined || payload === null) return getResult();
    if (typeof payload === 'string') {
      state.rawInput = payload;
      state.selectedPath = '$';
      return getResult();
    }
    if (typeof payload === 'object') {
      if (typeof payload.rawInput === 'string') {
        state.rawInput = payload.rawInput;
      } else if (payload.data !== undefined) {
        try {
          state.rawInput = JSON.stringify(payload.data, null, 2);
        } catch {
          // Ignore unserializable objects
        }
      } else {
        try {
          state.rawInput = JSON.stringify(payload, null, 2);
        } catch {
          // Ignore
        }
      }
      if (payload.mode === 'compact' || payload.mode === 'pretty') {
        state.mode = payload.mode;
      }
      if (payload.indent === 2 || payload.indent === 4) {
        state.indent = payload.indent;
      }
      if (typeof payload.selectedPath === 'string' && payload.selectedPath) {
        state.selectedPath = payload.selectedPath;
      } else {
        state.selectedPath = '$';
      }
    }
    return getResult();
  }

  return {
    getState,
    getResult,
    get3DPayload,
    setInput,
    setMode,
    setIndent,
    selectNode,
    applyPreset,
    reset,
    syncFromCode
  };
}

/**
 * Renders XSS-safe nested HTML tree for parsed JSON data.
 */
export function buildJsonTreeHtml(root, selectedPath = '$') {
  if (!root) return '';

  function renderNode(node) {
    const isSelected = node.path === selectedPath;
    const isRelated =
      !isSelected &&
      selectedPath &&
      (node.path.startsWith(`${selectedPath}.`) ||
        node.path.startsWith(`${selectedPath}[`) ||
        selectedPath.startsWith(`${node.path}.`) ||
        selectedPath.startsWith(`${node.path}[`));
    const cls = [
      'json-viz-node-btn',
      `type-${node.type}`,
      isSelected ? 'is-selected' : '',
      isRelated ? 'is-related' : ''
    ]
      .filter(Boolean)
      .join(' ');

    const childrenHtml =
      node.children && node.children.length > 0
        ? `<ul class="json-viz-children">${node.children.map((c) => renderNode(c)).join('')}</ul>`
        : '';

    return `
      <li class="json-viz-tree-item">
        <button type="button" class="${cls}" data-json-path="${escapeHtml(node.path)}" aria-pressed="${isSelected}">
          <span class="json-viz-node-key">${escapeHtml(node.key)}</span>
          <span class="json-viz-type-badge type-${node.type}">${escapeHtml(node.type)}</span>
          <span class="json-viz-node-val">${escapeHtml(node.valuePreview)}</span>
        </button>
        ${childrenHtml}
      </li>`;
  }

  return `<ul class="json-viz-tree-root">${renderNode(root)}</ul>`;
}

/**
 * Mounts the Stage 12 Interactive JSON Visualizer into a lesson host element.
 */
export function mountJsonVisualizer(hostEl, { getLang = () => 'en', onStateChange = null } = {}) {
  if (!hostEl) return null;

  const engine = createJsonVisualizerEngine();
  let copyTimer = null;
  let copiedFlag = false;

  const emitChange = () => {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  };

  function renderShell() {
    const lang = getLang();
    const st = engine.getState();

    hostEl.innerHTML = `
      <div class="json-viz-card">
        <div class="json-viz-header">
          <div>
            <h3 class="lesson-block-title" data-jviz-i18n="jsonViz.title">${escapeHtml(t('jsonViz.title', lang))}</h3>
            <p class="json-viz-subtitle" data-jviz-i18n="jsonViz.subtitle">${escapeHtml(t('jsonViz.subtitle', lang))}</p>
          </div>
          <div class="json-viz-header-actions">
            <span class="pill-tag accent" id="jviz-status-badge">Valid JSON</span>
            <button type="button" class="btn btn-ghost btn-xs" id="jviz-reset-btn" data-jviz-i18n="jsonViz.resetBtn">${escapeHtml(t('jsonViz.resetBtn', lang))}</button>
          </div>
        </div>

        <div class="json-viz-presets-bar">
          <span class="mono-meta" data-jviz-i18n="jsonViz.presetsLabel">${escapeHtml(t('jsonViz.presetsLabel', lang))}</span>
          <div class="json-viz-presets-list">
            ${PRESETS.map(
              (p) =>
                `<button type="button" class="btn btn-secondary btn-xs json-viz-preset-btn" data-jviz-preset="${p.id}">${escapeHtml(
                  lang === 'km' ? p.labelKm : p.labelEn
                )}</button>`
            ).join('')}
          </div>
        </div>

        <div class="json-viz-controls-row">
          <div class="json-viz-control-group">
            <span class="json-viz-field-label" data-jviz-i18n="jsonViz.modeLabel">${escapeHtml(t('jsonViz.modeLabel', lang))}</span>
            <div class="filter-pills" role="group">
              <button type="button" class="filter-pill ${st.mode === 'pretty' ? 'active' : ''}" data-jviz-mode="pretty" aria-pressed="${st.mode === 'pretty'}" data-jviz-i18n="jsonViz.prettyMode">${escapeHtml(t('jsonViz.prettyMode', lang))}</button>
              <button type="button" class="filter-pill ${st.mode === 'compact' ? 'active' : ''}" data-jviz-mode="compact" aria-pressed="${st.mode === 'compact'}" data-jviz-i18n="jsonViz.compactMode">${escapeHtml(t('jsonViz.compactMode', lang))}</button>
            </div>
          </div>

          <div class="json-viz-control-group">
            <span class="json-viz-field-label" data-jviz-i18n="jsonViz.indentLabel">${escapeHtml(t('jsonViz.indentLabel', lang))}</span>
            <div class="filter-pills" role="group">
              <button type="button" class="filter-pill ${st.indent === 2 && st.mode === 'pretty' ? 'active' : ''}" data-jviz-indent="2" aria-pressed="${st.indent === 2 && st.mode === 'pretty'}">2 spaces</button>
              <button type="button" class="filter-pill ${st.indent === 4 && st.mode === 'pretty' ? 'active' : ''}" data-jviz-indent="4" aria-pressed="${st.indent === 4 && st.mode === 'pretty'}">4 spaces</button>
            </div>
          </div>
        </div>

        <div class="json-viz-error-banner" id="jviz-error-banner" role="alert" hidden></div>

        <div class="json-viz-grid">
          <div class="json-viz-panel">
            <div class="json-viz-panel-head">
              <label for="jviz-input" class="json-viz-field-label" data-jviz-i18n="jsonViz.inputLabel">${escapeHtml(t('jsonViz.inputLabel', lang))}</label>
              <span class="mono-meta" id="jviz-input-meta">JSON</span>
            </div>
            <textarea id="jviz-input" class="json-viz-textarea" rows="10" spellcheck="false">${escapeHtml(st.rawInput)}</textarea>
          </div>

          <div class="json-viz-panel">
            <div class="json-viz-panel-head">
              <span class="json-viz-field-label" data-jviz-i18n="jsonViz.stringifyLabel">${escapeHtml(t('jsonViz.stringifyLabel', lang))}</span>
              <div class="json-viz-panel-actions">
                <span class="mono-meta" id="jviz-output-meta">0 chars</span>
                <button type="button" class="btn btn-secondary btn-xs" id="jviz-copy-btn" data-jviz-i18n="jsonViz.copyBtn">${escapeHtml(t('jsonViz.copyBtn', lang))}</button>
              </div>
            </div>
            <pre class="json-viz-output-pre" id="jviz-stringify-output"></pre>
          </div>
        </div>

        <div class="json-viz-tree-panel">
          <div class="json-viz-panel-head">
            <span class="json-viz-field-label" data-jviz-i18n="jsonViz.treeLabel">${escapeHtml(t('jsonViz.treeLabel', lang))}</span>
            <span class="mono-meta" id="jviz-selected-meta">$</span>
          </div>
          <div class="json-viz-tree-host" id="jviz-tree-host"></div>
        </div>

        <div class="json-viz-code-bar">
          <span class="mono-meta" data-jviz-i18n="jsonViz.liveCodeLabel">${escapeHtml(t('jsonViz.liveCodeLabel', lang))}</span>
          <code class="json-viz-live-code" id="jviz-live-code"></code>
        </div>
      </div>
    `;

    bindEvents();
  }

  function renderResults({ syncInputEl = false } = {}) {
    const lang = getLang();
    const res = engine.getResult();

    const inputEl = hostEl.querySelector('#jviz-input');
    const outputEl = hostEl.querySelector('#jviz-stringify-output');
    const outputMetaEl = hostEl.querySelector('#jviz-output-meta');
    const statusBadge = hostEl.querySelector('#jviz-status-badge');
    const errBanner = hostEl.querySelector('#jviz-error-banner');
    const treeHost = hostEl.querySelector('#jviz-tree-host');
    const selectedMeta = hostEl.querySelector('#jviz-selected-meta');
    const liveCodeEl = hostEl.querySelector('#jviz-live-code');
    const copyBtn = hostEl.querySelector('#jviz-copy-btn');

    if (syncInputEl && inputEl && inputEl.value !== res.rawInput) {
      inputEl.value = res.rawInput;
    }

    hostEl.querySelectorAll('[data-jviz-mode]').forEach((btn) => {
      const isAct = btn.dataset.jvizMode === res.mode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
    hostEl.querySelectorAll('[data-jviz-indent]').forEach((btn) => {
      const isAct = res.mode === 'pretty' && Number(btn.dataset.jvizIndent) === res.indent;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    if (copyBtn) {
      copyBtn.disabled = !res.valid;
      copyBtn.textContent = copiedFlag ? t('jsonViz.copiedBtn', lang) : t('jsonViz.copyBtn', lang);
    }

    if (!res.valid) {
      if (statusBadge) {
        statusBadge.className = 'pill-tag danger';
        statusBadge.textContent = t('jsonViz.invalidBadge', lang);
      }
      if (errBanner) {
        const hintText = res.errorHint ? res.errorHint[lang] || res.errorHint.en : res.error;
        errBanner.hidden = false;
        errBanner.innerHTML = `<strong>SyntaxError:</strong> ${escapeHtml(res.error)}<br><span class="json-viz-error-hint">${escapeHtml(hintText)}</span>`;
      }
      if (outputEl) {
        outputEl.textContent = `// ${t('jsonViz.invalidBadge', lang)}`;
      }
      if (outputMetaEl) {
        outputMetaEl.textContent = '0 chars';
      }
      if (treeHost) {
        treeHost.innerHTML = `<p class="json-viz-empty">${escapeHtml(t('jsonViz.fixSyntaxHint', lang))}</p>`;
      }
      if (selectedMeta) {
        selectedMeta.textContent = '—';
      }
      if (liveCodeEl) {
        liveCodeEl.textContent = 'try { JSON.parse(raw); } catch (err) { console.error(err.message); }';
      }
      return;
    }

    if (errBanner) {
      errBanner.hidden = true;
      errBanner.textContent = '';
    }
    if (statusBadge) {
      statusBadge.className = 'pill-tag success';
      statusBadge.textContent = `${t('jsonViz.validBadge', lang)} (${res.tree.nodeCount})`;
    }
    if (outputEl) {
      outputEl.textContent = res.formatted.text;
    }
    if (outputMetaEl) {
      outputMetaEl.textContent = `${res.formatted.chars} chars · ${res.formatted.lines}L`;
    }
    if (treeHost) {
      treeHost.innerHTML = buildJsonTreeHtml(res.tree.root, res.selectedPath);
    }
    if (selectedMeta && res.selectedNode) {
      selectedMeta.textContent = `${res.selectedNode.path} (${res.selectedNode.type}) = ${res.selectedNode.valuePreview}`;
    }
    if (liveCodeEl) {
      const spaceArg = res.mode === 'compact' ? '' : `, null, ${res.indent}`;
      liveCodeEl.textContent = `const data = JSON.parse(raw); const out = JSON.stringify(data${spaceArg});`;
    }
  }

  function bindEvents() {
    const inputEl = hostEl.querySelector('#jviz-input');
    const resetBtn = hostEl.querySelector('#jviz-reset-btn');
    const copyBtn = hostEl.querySelector('#jviz-copy-btn');
    const treeHost = hostEl.querySelector('#jviz-tree-host');

    if (inputEl) {
      inputEl.addEventListener('input', () => {
        engine.setInput(inputEl.value);
        renderResults();
        emitChange();
      });
    }

    hostEl.querySelectorAll('[data-jviz-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setMode(btn.dataset.jvizMode);
        renderResults();
        emitChange();
      });
    });

    hostEl.querySelectorAll('[data-jviz-indent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setIndent(Number(btn.dataset.jvizIndent));
        renderResults();
        emitChange();
      });
    });

    hostEl.querySelectorAll('[data-jviz-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.applyPreset(btn.dataset.jvizPreset);
        renderResults({ syncInputEl: true });
        emitChange();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        engine.reset();
        renderResults({ syncInputEl: true });
        emitChange();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const res = engine.getResult();
        if (!res.valid || !res.formatted) return;
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(res.formatted.text);
          }
          copiedFlag = true;
          renderResults();
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            copiedFlag = false;
            renderResults();
          }, 1500);
        } catch {
          // Ignore clipboard permission errors in restricted contexts
        }
      });
    }

    if (treeHost) {
      treeHost.addEventListener('click', (e) => {
        const btn = e.target.closest?.('[data-json-path]');
        if (!btn) return;
        engine.selectNode(btn.dataset.jsonPath);
        renderResults();
        emitChange();
      });
    }
  }

  function updateLanguage() {
    const lang = getLang();
    hostEl.querySelectorAll('[data-jviz-i18n]').forEach((el) => {
      const key = el.getAttribute('data-jviz-i18n');
      if (key) el.textContent = t(key, lang);
    });
    hostEl.querySelectorAll('[data-jviz-preset]').forEach((btn) => {
      const preset = PRESETS.find((p) => p.id === btn.dataset.jvizPreset);
      if (preset) btn.textContent = lang === 'km' ? preset.labelKm : preset.labelEn;
    });
    renderResults();
  }

  function syncFromCode(payload) {
    engine.syncFromCode(payload);
    renderResults({ syncInputEl: true });
    emitChange();
  }

  function destroy() {
    clearTimeout(copyTimer);
    hostEl.innerHTML = '';
  }

  renderShell();
  renderResults();
  emitChange();

  return {
    engine,
    syncFromCode,
    updateLanguage,
    destroy
  };
}
