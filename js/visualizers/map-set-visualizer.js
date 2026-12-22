/**
 * Stage 13 Interactive Map & Set Visualizer (Phase 3C.6)
 * Pure testable Map & Set engine + interactive UI:
 * - Toggle between Map (key -> value pairs) and Set (unique values)
 * - Add, update, lookup/highlight, delete, deduplicate, clear, and reset controls
 * - Before/After state comparison + return value badge
 * - Live JavaScript code preview
 * - Input validation & helpful bilingual error handling
 * - XSS-safe rendering, syncFromCode(), live EN/KM switching (updateLanguage()),
 *   and synchronized 3D Map/Set Explorer payloads.
 */

import { t } from '../language.js';

const MAX_ITEMS = 12;

const DEFAULT_MAP_ENTRIES = [
  ['cube', 12],
  ['sphere', 8],
  ['light', 5]
];

const DEFAULT_SET_VALUES = ['js', '3d', 'map', 'set'];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMapSnapshot(entries) {
  if (!entries.length) return 'Map(0) {}';
  const body = entries.map(([k, v]) => `${JSON.stringify(k)} => ${JSON.stringify(v)}`).join(', ');
  return `Map(${entries.length}) { ${body} }`;
}

function formatSetSnapshot(values) {
  if (!values.length) return 'Set(0) {}';
  const body = values.map((v) => JSON.stringify(v)).join(', ');
  return `Set(${values.length}) { ${body} }`;
}

function parseSmartValue(raw) {
  const trimmed = String(raw ?? '').trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (trimmed === 'null') return null;
  if (trimmed !== '' && /^-?\d+(?:\.\d+)?$/.test(trimmed)) {
    return Number(trimmed);
  }
  return trimmed;
}

/**
 * Stateful, testable engine for the Stage 13 Map & Set Visualizer & 3D Scene.
 */
export function createMapSetVisualizerEngine(initial = {}) {
  let mode = initial.mode === 'set' ? 'set' : 'map';
  let map = new Map(
    Array.isArray(initial.mapEntries)
      ? initial.mapEntries.slice(0, MAX_ITEMS).map(([k, v]) => [String(k), v])
      : DEFAULT_MAP_ENTRIES.map(([k, v]) => [k, v])
  );
  let set = new Set(
    Array.isArray(initial.setValues)
      ? initial.setValues.slice(0, MAX_ITEMS).map((v) => String(v))
      : [...DEFAULT_SET_VALUES]
  );

  let highlightKey = initial.highlightKey ?? null;
  let highlightValue = initial.highlightValue ?? null;
  let lastAction = 'init';
  let beforeSnapshot = mode === 'map' ? formatMapSnapshot([...map.entries()]) : formatSetSnapshot([...set.values()]);
  let afterSnapshot = beforeSnapshot;
  let returnValue = mode === 'map' ? `size: ${map.size}` : `size: ${set.size}`;
  let liveCode =
    mode === 'map'
      ? `const inventory = new Map(${JSON.stringify([...map.entries()])});`
      : `const tags = new Set(${JSON.stringify([...set.values()])});`;
  let error = null;

  function getState() {
    const mapEntries = [...map.entries()];
    const setValues = [...set.values()];
    return {
      mode,
      mapEntries,
      mapSize: map.size,
      setValues,
      setSize: set.size,
      highlightKey,
      highlightValue,
      lastAction,
      beforeSnapshot,
      afterSnapshot,
      returnValue,
      liveCode,
      error
    };
  }

  function get3DPayload() {
    return {
      mode,
      mapEntries: [...map.entries()],
      setValues: [...set.values()],
      highlightKey,
      highlightValue,
      lastAction
    };
  }

  function setMode(nextMode) {
    mode = nextMode === 'set' ? 'set' : 'map';
    error = null;
    beforeSnapshot = mode === 'map' ? formatMapSnapshot([...map.entries()]) : formatSetSnapshot([...set.values()]);
    afterSnapshot = beforeSnapshot;
    returnValue = mode === 'map' ? `size: ${map.size}` : `size: ${set.size}`;
    liveCode =
      mode === 'map'
        ? `inventory.size; // ${map.size}`
        : `tags.size; // ${set.size}`;
    lastAction = 'mode';
    return getState();
  }

  /* ---- Map Operations ---- */
  function mapSet(rawKey, rawVal) {
    const key = String(rawKey ?? '').trim();
    const valStr = String(rawVal ?? '').trim();
    if (!key) {
      error = { code: 'EMPTY_KEY', en: 'Please enter a non-empty Map key.', km: 'សូមបញ្ចូល Key សម្រាប់ Map (កុំទុកទទេ)។' };
      return getState();
    }
    if (!valStr) {
      error = { code: 'EMPTY_VALUE', en: 'Please enter a value for this key.', km: 'សូមបញ្ចូលតម្លៃ (Value) សម្រាប់ Key នេះ។' };
      return getState();
    }
    if (!map.has(key) && map.size >= MAX_ITEMS) {
      error = { code: 'MAX_ITEMS', en: `Maximum ${MAX_ITEMS} Map entries reached. Delete one first.`, km: `ឈានដល់ដែនកំណត់ ${MAX_ITEMS} ធាតុហើយ។ សូមលុបធាតុមួយសិន។` };
      return getState();
    }

    error = null;
    mode = 'map';
    const existed = map.has(key);
    const parsedVal = parseSmartValue(valStr);
    beforeSnapshot = formatMapSnapshot([...map.entries()]);
    map.set(key, parsedVal);
    afterSnapshot = formatMapSnapshot([...map.entries()]);
    highlightKey = key;
    lastAction = existed ? 'update' : 'add';
    returnValue = existed ? `updated (size: ${map.size})` : `added (size: ${map.size})`;
    liveCode = `inventory.set(${JSON.stringify(key)}, ${JSON.stringify(parsedVal)}); // size: ${map.size}`;
    return getState();
  }

  function mapLookup(rawKey) {
    const key = String(rawKey ?? '').trim();
    if (!key) {
      error = { code: 'EMPTY_KEY', en: 'Enter a key to check with has() / get().', km: 'សូមបញ្ចូល Key ដើម្បីពិនិត្យដោយ has() / get()។' };
      return getState();
    }
    error = null;
    mode = 'map';
    beforeSnapshot = formatMapSnapshot([...map.entries()]);
    afterSnapshot = beforeSnapshot;
    const exists = map.has(key);
    const val = map.get(key);
    highlightKey = exists ? key : null;
    lastAction = 'lookup';
    returnValue = exists ? `has: true, get: ${JSON.stringify(val)}` : 'has: false, get: undefined';
    liveCode = `inventory.has(${JSON.stringify(key)}); // ${exists} | inventory.get(${JSON.stringify(key)}); // ${exists ? JSON.stringify(val) : 'undefined'}`;
    return getState();
  }

  function mapDelete(rawKey) {
    const key = String(rawKey ?? '').trim();
    if (!key) {
      error = { code: 'EMPTY_KEY', en: 'Enter or select a key to delete.', km: 'សូមបញ្ចូល ឬជ្រើសរើស Key ដើម្បីលុប។' };
      return getState();
    }
    error = null;
    mode = 'map';
    beforeSnapshot = formatMapSnapshot([...map.entries()]);
    const removed = map.delete(key);
    afterSnapshot = formatMapSnapshot([...map.entries()]);
    if (highlightKey === key) highlightKey = null;
    lastAction = 'delete';
    returnValue = `delete -> ${removed} (size: ${map.size})`;
    liveCode = `inventory.delete(${JSON.stringify(key)}); // ${removed}`;
    return getState();
  }

  function selectMapKey(key) {
    mode = 'map';
    error = null;
    highlightKey = map.has(key) ? key : null;
    lastAction = 'select';
    beforeSnapshot = formatMapSnapshot([...map.entries()]);
    afterSnapshot = beforeSnapshot;
    returnValue = highlightKey ? `get(${JSON.stringify(key)}) => ${JSON.stringify(map.get(key))}` : 'none';
    liveCode = highlightKey ? `inventory.get(${JSON.stringify(key)}); // ${JSON.stringify(map.get(key))}` : '';
    return getState();
  }

  /* ---- Set Operations ---- */
  function setAdd(rawVal) {
    const val = String(rawVal ?? '').trim();
    if (!val) {
      error = { code: 'EMPTY_VALUE', en: 'Please enter a non-empty value for the Set.', km: 'សូមបញ្ចូលតម្លៃសម្រាប់ Set (កុំទុកទទេ)។' };
      return getState();
    }
    if (!set.has(val) && set.size >= MAX_ITEMS) {
      error = { code: 'MAX_ITEMS', en: `Maximum ${MAX_ITEMS} Set values reached. Delete one first.`, km: `ឈានដល់ដែនកំណត់ ${MAX_ITEMS} តម្លៃហើយ។ សូមលុបមួយសិន។` };
      return getState();
    }

    error = null;
    mode = 'set';
    const isDuplicate = set.has(val);
    beforeSnapshot = formatSetSnapshot([...set.values()]);
    set.add(val);
    afterSnapshot = formatSetSnapshot([...set.values()]);
    highlightValue = val;
    lastAction = isDuplicate ? 'duplicate' : 'add';
    returnValue = isDuplicate ? `duplicate ignored (size: ${set.size})` : `added (size: ${set.size})`;
    liveCode = `tags.add(${JSON.stringify(val)}); // ${isDuplicate ? 'duplicate ignored, ' : ''}size: ${set.size}`;
    return getState();
  }

  function setHas(rawVal) {
    const val = String(rawVal ?? '').trim();
    if (!val) {
      error = { code: 'EMPTY_VALUE', en: 'Enter a value to check with set.has().', km: 'សូមបញ្ចូលតម្លៃដើម្បីពិនិត្យដោយ set.has()។' };
      return getState();
    }
    error = null;
    mode = 'set';
    beforeSnapshot = formatSetSnapshot([...set.values()]);
    afterSnapshot = beforeSnapshot;
    const found = set.has(val);
    highlightValue = found ? val : null;
    lastAction = 'lookup';
    returnValue = `has(${JSON.stringify(val)}) -> ${found}`;
    liveCode = `tags.has(${JSON.stringify(val)}); // ${found}`;
    return getState();
  }

  function setDelete(rawVal) {
    const val = String(rawVal ?? '').trim();
    if (!val) {
      error = { code: 'EMPTY_VALUE', en: 'Enter or select a value to delete.', km: 'សូមបញ្ចូល ឬជ្រើសរើសតម្លៃដើម្បីលុប។' };
      return getState();
    }
    error = null;
    mode = 'set';
    beforeSnapshot = formatSetSnapshot([...set.values()]);
    const removed = set.delete(val);
    afterSnapshot = formatSetSnapshot([...set.values()]);
    if (highlightValue === val) highlightValue = null;
    lastAction = 'delete';
    returnValue = `delete -> ${removed} (size: ${set.size})`;
    liveCode = `tags.delete(${JSON.stringify(val)}); // ${removed}`;
    return getState();
  }

  function setDeduplicateList(csvText) {
    const rawItems = String(csvText ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (rawItems.length === 0) {
      error = { code: 'EMPTY_LIST', en: 'Enter comma-separated values like "js, 3d, js, api".', km: 'សូមបញ្ចូលតម្លៃខណ្ឌដោយក្បៀស ដូចជា "js, 3d, js, api"។' };
      return getState();
    }
    error = null;
    mode = 'set';
    beforeSnapshot = `Array(${rawItems.length}) ${JSON.stringify(rawItems)}`;
    const unique = [...new Set(rawItems)].slice(0, MAX_ITEMS);
    set = new Set(unique);
    highlightValue = unique[unique.length - 1] ?? null;
    afterSnapshot = formatSetSnapshot(unique);
    lastAction = 'dedupe';
    returnValue = `removed ${rawItems.length - unique.length} duplicate(s) -> size: ${set.size}`;
    liveCode = `const unique = [...new Set(${JSON.stringify(rawItems)})]; // ${JSON.stringify(unique)}`;
    return getState();
  }

  function selectSetValue(val) {
    mode = 'set';
    error = null;
    highlightValue = set.has(val) ? val : null;
    lastAction = 'select';
    beforeSnapshot = formatSetSnapshot([...set.values()]);
    afterSnapshot = beforeSnapshot;
    returnValue = highlightValue ? `has(${JSON.stringify(val)}) => true` : 'none';
    liveCode = highlightValue ? `tags.has(${JSON.stringify(val)}); // true` : '';
    return getState();
  }

  /* ---- Clear, Reset, Code Sync ---- */
  function clearCurrent() {
    error = null;
    if (mode === 'map') {
      beforeSnapshot = formatMapSnapshot([...map.entries()]);
      map.clear();
      highlightKey = null;
      afterSnapshot = formatMapSnapshot([]);
      returnValue = 'size: 0';
      liveCode = 'inventory.clear(); // size: 0';
    } else {
      beforeSnapshot = formatSetSnapshot([...set.values()]);
      set.clear();
      highlightValue = null;
      afterSnapshot = formatSetSnapshot([]);
      returnValue = 'size: 0';
      liveCode = 'tags.clear(); // size: 0';
    }
    lastAction = 'clear';
    return getState();
  }

  function reset() {
    error = null;
    if (mode === 'map') {
      beforeSnapshot = formatMapSnapshot([...map.entries()]);
      map = new Map(DEFAULT_MAP_ENTRIES.map(([k, v]) => [k, v]));
      highlightKey = 'cube';
      afterSnapshot = formatMapSnapshot([...map.entries()]);
      returnValue = `size: ${map.size}`;
      liveCode = `const inventory = new Map(${JSON.stringify([...map.entries()])});`;
    } else {
      beforeSnapshot = formatSetSnapshot([...set.values()]);
      set = new Set([...DEFAULT_SET_VALUES]);
      highlightValue = 'js';
      afterSnapshot = formatSetSnapshot([...set.values()]);
      returnValue = `size: ${set.size}`;
      liveCode = `const tags = new Set(${JSON.stringify([...set.values()])});`;
    }
    lastAction = 'reset';
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    error = null;
    if (payload.mode === 'map' || payload.mode === 'set') {
      mode = payload.mode;
    }
    if (Array.isArray(payload.mapEntries)) {
      beforeSnapshot = formatMapSnapshot([...map.entries()]);
      map = new Map(payload.mapEntries.slice(0, MAX_ITEMS).map(([k, v]) => [String(k), v]));
    }
    if (Array.isArray(payload.setValues)) {
      if (mode === 'set') beforeSnapshot = formatSetSnapshot([...set.values()]);
      set = new Set(payload.setValues.slice(0, MAX_ITEMS).map((v) => String(v)));
    }
    highlightKey = payload.highlightKey !== undefined ? payload.highlightKey : null;
    highlightValue = payload.highlightValue !== undefined ? payload.highlightValue : null;
    afterSnapshot = mode === 'map' ? formatMapSnapshot([...map.entries()]) : formatSetSnapshot([...set.values()]);
    returnValue = mode === 'map' ? `size: ${map.size}` : `size: ${set.size}`;
    liveCode =
      mode === 'map'
        ? `sceneAPI.syncMapSet({ mode: "map", mapEntries: ${JSON.stringify([...map.entries()])} });`
        : `sceneAPI.syncMapSet({ mode: "set", setValues: ${JSON.stringify([...set.values()])} });`;
    lastAction = 'sync';
    return getState();
  }

  return {
    getState,
    get3DPayload,
    setMode,
    mapSet,
    mapLookup,
    mapDelete,
    selectMapKey,
    setAdd,
    setHas,
    setDelete,
    setDeduplicateList,
    selectSetValue,
    clearCurrent,
    reset,
    syncFromCode
  };
}

/**
 * Mounts the Stage 13 Interactive Map & Set Visualizer into a lesson host element.
 */
export function mountMapSetVisualizer(hostEl, { getLang = () => 'en', onStateChange = null } = {}) {
  if (!hostEl) return null;

  const engine = createMapSetVisualizerEngine({ mode: 'map', highlightKey: 'cube' });

  const emitChange = () => {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  };

  function renderShell() {
    const lang = getLang();
    const st = engine.getState();

    hostEl.innerHTML = `
      <div class="ms-viz-card">
        <div class="ms-viz-header">
          <div>
            <h3 class="lesson-block-title" data-msviz-i18n="mapSetViz.title">${escapeHtml(t('mapSetViz.title', lang))}</h3>
            <p class="ms-viz-subtitle" data-msviz-i18n="mapSetViz.subtitle">${escapeHtml(t('mapSetViz.subtitle', lang))}</p>
          </div>
          <div class="ms-viz-header-actions">
            <span class="pill-tag accent" id="msviz-size-badge">size: ${st.mapSize}</span>
            <button type="button" class="btn btn-ghost btn-xs" id="msviz-clear-btn" data-msviz-i18n="mapSetViz.clearBtn">${escapeHtml(t('mapSetViz.clearBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="msviz-reset-btn" data-msviz-i18n="mapSetViz.resetBtn">${escapeHtml(t('mapSetViz.resetBtn', lang))}</button>
          </div>
        </div>

        <div class="ms-viz-mode-bar">
          <div class="filter-pills" role="group">
            <button type="button" class="filter-pill ${st.mode === 'map' ? 'active' : ''}" data-msviz-mode="map" aria-pressed="${st.mode === 'map'}" data-msviz-i18n="mapSetViz.mapTab">${escapeHtml(t('mapSetViz.mapTab', lang))}</button>
            <button type="button" class="filter-pill ${st.mode === 'set' ? 'active' : ''}" data-msviz-mode="set" aria-pressed="${st.mode === 'set'}" data-msviz-i18n="mapSetViz.setTab">${escapeHtml(t('mapSetViz.setTab', lang))}</button>
          </div>
          <span class="mono-meta" id="msviz-return-badge">${escapeHtml(st.returnValue)}</span>
        </div>

        <div class="ms-viz-error-banner" id="msviz-error-banner" role="alert" hidden></div>

        <!-- Map Controls -->
        <div class="ms-viz-controls" id="msviz-map-controls">
          <div class="ms-viz-input-row">
            <input type="text" id="msviz-map-key" class="ms-viz-input" placeholder="${escapeHtml(t('mapSetViz.keyPlaceholder', lang))}" data-msviz-placeholder="mapSetViz.keyPlaceholder" value="camera">
            <input type="text" id="msviz-map-val" class="ms-viz-input" placeholder="${escapeHtml(t('mapSetViz.valuePlaceholder', lang))}" data-msviz-placeholder="mapSetViz.valuePlaceholder" value="3">
            <button type="button" class="btn btn-primary btn-xs" id="msviz-map-set-btn" data-msviz-i18n="mapSetViz.setBtn">${escapeHtml(t('mapSetViz.setBtn', lang))}</button>
            <button type="button" class="btn btn-secondary btn-xs" id="msviz-map-get-btn" data-msviz-i18n="mapSetViz.lookupBtn">${escapeHtml(t('mapSetViz.lookupBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="msviz-map-del-btn" data-msviz-i18n="mapSetViz.deleteBtn">${escapeHtml(t('mapSetViz.deleteBtn', lang))}</button>
          </div>
        </div>

        <!-- Set Controls -->
        <div class="ms-viz-controls" id="msviz-set-controls" hidden>
          <div class="ms-viz-input-row">
            <input type="text" id="msviz-set-val" class="ms-viz-input" placeholder="${escapeHtml(t('mapSetViz.setValuePlaceholder', lang))}" data-msviz-placeholder="mapSetViz.setValuePlaceholder" value="webgl">
            <button type="button" class="btn btn-primary btn-xs" id="msviz-set-add-btn" data-msviz-i18n="mapSetViz.addBtn">${escapeHtml(t('mapSetViz.addBtn', lang))}</button>
            <button type="button" class="btn btn-secondary btn-xs" id="msviz-set-has-btn" data-msviz-i18n="mapSetViz.hasBtn">${escapeHtml(t('mapSetViz.hasBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="msviz-set-del-btn" data-msviz-i18n="mapSetViz.deleteBtn">${escapeHtml(t('mapSetViz.deleteBtn', lang))}</button>
          </div>
          <div class="ms-viz-input-row">
            <input type="text" id="msviz-set-csv" class="ms-viz-input ms-viz-input-wide" value="js, 3d, js, map, 3d, set">
            <button type="button" class="btn btn-secondary btn-xs" id="msviz-set-dedupe-btn" data-msviz-i18n="mapSetViz.dedupeBtn">${escapeHtml(t('mapSetViz.dedupeBtn', lang))}</button>
          </div>
        </div>

        <!-- Visual Entries Stage -->
        <div class="ms-viz-stage-panel">
          <div class="ms-viz-panel-head">
            <span class="ms-viz-field-label" id="msviz-stage-label" data-msviz-i18n="mapSetViz.mapEntriesLabel">${escapeHtml(t('mapSetViz.mapEntriesLabel', lang))}</span>
            <span class="mono-meta" data-msviz-i18n="mapSetViz.clickHint">${escapeHtml(t('mapSetViz.clickHint', lang))}</span>
          </div>
          <div class="ms-viz-items-grid" id="msviz-items-grid"></div>
        </div>

        <!-- Before / After Comparison -->
        <div class="ms-viz-diff-grid">
          <div class="ms-viz-diff-box">
            <span class="mono-meta" data-msviz-i18n="mapSetViz.beforeLabel">${escapeHtml(t('mapSetViz.beforeLabel', lang))}</span>
            <code class="ms-viz-diff-code" id="msviz-before-code"></code>
          </div>
          <div class="ms-viz-diff-box">
            <span class="mono-meta" data-msviz-i18n="mapSetViz.afterLabel">${escapeHtml(t('mapSetViz.afterLabel', lang))}</span>
            <code class="ms-viz-diff-code" id="msviz-after-code"></code>
          </div>
        </div>

        <!-- Live Code Preview -->
        <div class="ms-viz-code-bar">
          <span class="mono-meta" data-msviz-i18n="mapSetViz.liveCodeLabel">${escapeHtml(t('mapSetViz.liveCodeLabel', lang))}</span>
          <code class="ms-viz-live-code" id="msviz-live-code"></code>
        </div>
      </div>
    `;

    bindEvents();
  }

  function renderState() {
    const lang = getLang();
    const st = engine.getState();

    const sizeBadge = hostEl.querySelector('#msviz-size-badge');
    const returnBadge = hostEl.querySelector('#msviz-return-badge');
    const errBanner = hostEl.querySelector('#msviz-error-banner');
    const mapControls = hostEl.querySelector('#msviz-map-controls');
    const setControls = hostEl.querySelector('#msviz-set-controls');
    const stageLabel = hostEl.querySelector('#msviz-stage-label');
    const itemsGrid = hostEl.querySelector('#msviz-items-grid');
    const beforeEl = hostEl.querySelector('#msviz-before-code');
    const afterEl = hostEl.querySelector('#msviz-after-code');
    const liveCodeEl = hostEl.querySelector('#msviz-live-code');

    hostEl.querySelectorAll('[data-msviz-mode]').forEach((btn) => {
      const active = btn.dataset.msvizMode === st.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (mapControls) mapControls.hidden = st.mode !== 'map';
    if (setControls) setControls.hidden = st.mode !== 'set';

    if (sizeBadge) {
      sizeBadge.textContent = st.mode === 'map' ? `Map.size: ${st.mapSize}` : `Set.size: ${st.setSize}`;
    }
    if (returnBadge) {
      returnBadge.textContent = st.returnValue;
    }
    if (errBanner) {
      if (st.error) {
        errBanner.hidden = false;
        errBanner.textContent = st.error[lang] || st.error.en;
      } else {
        errBanner.hidden = true;
        errBanner.textContent = '';
      }
    }

    if (stageLabel) {
      const labelKey = st.mode === 'map' ? 'mapSetViz.mapEntriesLabel' : 'mapSetViz.setValuesLabel';
      stageLabel.setAttribute('data-msviz-i18n', labelKey);
      stageLabel.textContent = t(labelKey, lang);
    }

    if (itemsGrid) {
      if (st.mode === 'map') {
        if (st.mapEntries.length === 0) {
          itemsGrid.innerHTML = `<p class="ms-viz-empty">${escapeHtml(t('mapSetViz.emptyMap', lang))}</p>`;
        } else {
          itemsGrid.innerHTML = st.mapEntries
            .map(([k, v]) => {
              const isSel = st.highlightKey === k;
              return `
                <div class="ms-viz-entry-card ${isSel ? 'is-selected' : ''}" data-msviz-select-key="${escapeHtml(k)}">
                  <span class="ms-viz-key-pill">${escapeHtml(k)}</span>
                  <span class="ms-viz-arrow">→</span>
                  <span class="ms-viz-val-pill">${escapeHtml(JSON.stringify(v))}</span>
                  <button type="button" class="ms-viz-remove-x" data-msviz-del-key="${escapeHtml(k)}" aria-label="Delete ${escapeHtml(k)}">×</button>
                </div>`;
            })
            .join('');
        }
      } else {
        if (st.setValues.length === 0) {
          itemsGrid.innerHTML = `<p class="ms-viz-empty">${escapeHtml(t('mapSetViz.emptySet', lang))}</p>`;
        } else {
          itemsGrid.innerHTML = st.setValues
            .map((v, i) => {
              const isSel = st.highlightValue === v;
              return `
                <div class="ms-viz-set-card ${isSel ? 'is-selected' : ''}" data-msviz-select-val="${escapeHtml(v)}">
                  <span class="ms-viz-idx">#${i}</span>
                  <span class="ms-viz-val-pill">${escapeHtml(v)}</span>
                  <button type="button" class="ms-viz-remove-x" data-msviz-del-val="${escapeHtml(v)}" aria-label="Delete ${escapeHtml(v)}">×</button>
                </div>`;
            })
            .join('');
        }
      }
    }

    if (beforeEl) beforeEl.textContent = st.beforeSnapshot;
    if (afterEl) afterEl.textContent = st.afterSnapshot;
    if (liveCodeEl) liveCodeEl.textContent = st.liveCode;
  }

  function bindEvents() {
    hostEl.querySelectorAll('[data-msviz-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setMode(btn.dataset.msvizMode);
        renderState();
        emitChange();
      });
    });

    const mapKeyInput = hostEl.querySelector('#msviz-map-key');
    const mapValInput = hostEl.querySelector('#msviz-map-val');
    hostEl.querySelector('#msviz-map-set-btn')?.addEventListener('click', () => {
      engine.mapSet(mapKeyInput?.value, mapValInput?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#msviz-map-get-btn')?.addEventListener('click', () => {
      engine.mapLookup(mapKeyInput?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#msviz-map-del-btn')?.addEventListener('click', () => {
      engine.mapDelete(mapKeyInput?.value);
      renderState();
      emitChange();
    });

    const setValInput = hostEl.querySelector('#msviz-set-val');
    const setCsvInput = hostEl.querySelector('#msviz-set-csv');
    hostEl.querySelector('#msviz-set-add-btn')?.addEventListener('click', () => {
      engine.setAdd(setValInput?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#msviz-set-has-btn')?.addEventListener('click', () => {
      engine.setHas(setValInput?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#msviz-set-del-btn')?.addEventListener('click', () => {
      engine.setDelete(setValInput?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#msviz-set-dedupe-btn')?.addEventListener('click', () => {
      engine.setDeduplicateList(setCsvInput?.value);
      renderState();
      emitChange();
    });

    hostEl.querySelector('#msviz-clear-btn')?.addEventListener('click', () => {
      engine.clearCurrent();
      renderState();
      emitChange();
    });
    hostEl.querySelector('#msviz-reset-btn')?.addEventListener('click', () => {
      engine.reset();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#msviz-items-grid')?.addEventListener('click', (e) => {
      const delKeyBtn = e.target.closest?.('[data-msviz-del-key]');
      if (delKeyBtn) {
        engine.mapDelete(delKeyBtn.dataset.msvizDelKey);
        renderState();
        emitChange();
        return;
      }
      const delValBtn = e.target.closest?.('[data-msviz-del-val]');
      if (delValBtn) {
        engine.setDelete(delValBtn.dataset.msvizDelVal);
        renderState();
        emitChange();
        return;
      }
      const keyCard = e.target.closest?.('[data-msviz-select-key]');
      if (keyCard) {
        engine.selectMapKey(keyCard.dataset.msvizSelectKey);
        renderState();
        emitChange();
        return;
      }
      const valCard = e.target.closest?.('[data-msviz-select-val]');
      if (valCard) {
        engine.selectSetValue(valCard.dataset.msvizSelectVal);
        renderState();
        emitChange();
      }
    });
  }

  function updateLanguage() {
    const lang = getLang();
    hostEl.querySelectorAll('[data-msviz-i18n]').forEach((el) => {
      const key = el.getAttribute('data-msviz-i18n');
      if (key) el.textContent = t(key, lang);
    });
    hostEl.querySelectorAll('[data-msviz-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-msviz-placeholder');
      if (key) el.setAttribute('placeholder', t(key, lang));
    });
    renderState();
  }

  function syncFromCode(payload) {
    engine.syncFromCode(payload);
    renderState();
    emitChange();
  }

  function destroy() {
    hostEl.innerHTML = '';
  }

  renderShell();
  renderState();
  emitChange();

  return {
    engine,
    syncFromCode,
    updateLanguage,
    destroy
  };
}
