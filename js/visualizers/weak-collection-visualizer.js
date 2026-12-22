/**
 * Stage 14 Interactive WeakMap & WeakSet Visualizer (Phase 3C.7)
 * Real WeakMap & WeakSet backed by live JS object references:
 * - WeakMap & WeakSet mode toggle + side-by-side comparison table
 * - Add / Get / Has / Delete interactions on live object references
 * - Primitive key/value validation demonstrating real TypeError enforcement
 * - Release Strong Reference (obj = null) showing nondeterministic GC eligibility
 *   (explicitly NOT claiming deterministic or manual GC execution)
 * - Before / After snapshots + Live JavaScript code preview
 * - XSS-safe rendering, syncFromCode(), live EN/KM switching (updateLanguage()),
 *   and synchronized 3D Weak Reference Explorer payloads.
 */

import { t } from '../language.js';

const MAX_OBJECTS = 8;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createInitialDemoRecords() {
  return [
    { name: 'cubeObj', obj: { id: 'cubeObj' }, meta: 'owner: Dara', inSet: true, reachable: true },
    { name: 'sphereObj', obj: { id: 'sphereObj' }, meta: 'clicks: 5', inSet: true, reachable: true },
    { name: 'lightObj', obj: { id: 'lightObj' }, meta: 'intensity: 1.2', inSet: false, reachable: true }
  ];
}

/**
 * Stateful, testable engine backed by real WeakMap and WeakSet instances.
 */
export function createWeakCollectionEngine(initial = {}) {
  let mode = initial.mode === 'weakset' ? 'weakset' : 'weakmap';
  let weakMap = new WeakMap();
  let weakSet = new WeakSet();
  let records = [];
  let highlightName = null;
  let lastAction = 'init';
  let beforeSnapshot = '';
  let afterSnapshot = '';
  let returnValue = '';
  let liveCode = '';
  let error = null;

  function snapshotCurrent() {
    const live = records.filter((r) => r.reachable);
    const released = records.filter((r) => !r.reachable);
    if (mode === 'weakmap') {
      const pairs = live
        .filter((r) => r.obj && weakMap.has(r.obj))
        .map((r) => `${r.name} => ${JSON.stringify(weakMap.get(r.obj))}`);
      const relNote = released.length ? ` | ${released.length} GC-eligible` : '';
      return `WeakMap { ${pairs.length ? pairs.join(', ') : 'empty'} }${relNote}`;
    }
    const members = live.filter((r) => r.obj && weakSet.has(r.obj)).map((r) => r.name);
    const relNote = released.length ? ` | ${released.length} GC-eligible` : '';
    return `WeakSet { ${members.length ? members.join(', ') : 'empty'} }${relNote}`;
  }

  function initDefaults() {
    weakMap = new WeakMap();
    weakSet = new WeakSet();
    records = createInitialDemoRecords();
    for (const r of records) {
      if (r.meta !== null) weakMap.set(r.obj, r.meta);
      if (r.inSet) weakSet.add(r.obj);
    }
    highlightName = 'cubeObj';
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    returnValue = mode === 'weakmap' ? 'WeakMap ready (no .size)' : 'WeakSet ready (no .size)';
    liveCode =
      mode === 'weakmap'
        ? 'const meta = new WeakMap(); meta.set(cubeObj, "owner: Dara");'
        : 'const tracked = new WeakSet(); tracked.add(cubeObj);';
    lastAction = 'init';
  }

  initDefaults();

  function getState() {
    const items = records.map((r) => ({
      name: r.name,
      reachable: r.reachable,
      hasMapEntry: Boolean(r.reachable && r.obj && weakMap.has(r.obj)),
      mapValue: r.reachable && r.obj && weakMap.has(r.obj) ? weakMap.get(r.obj) : null,
      inWeakSet: Boolean(r.reachable && r.obj && weakSet.has(r.obj))
    }));
    return {
      mode,
      items,
      highlightName,
      lastAction,
      beforeSnapshot,
      afterSnapshot,
      returnValue,
      liveCode,
      error
    };
  }

  function get3DPayload() {
    const st = getState();
    return {
      mode: st.mode,
      items: st.items,
      highlightName: st.highlightName,
      lastAction: st.lastAction
    };
  }

  function setMode(nextMode) {
    mode = nextMode === 'weakset' ? 'weakset' : 'weakmap';
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    returnValue = mode === 'weakmap' ? 'WeakMap mode (object keys only)' : 'WeakSet mode (object values only)';
    liveCode =
      mode === 'weakmap'
        ? 'const wm = new WeakMap(); // keys must be objects; non-iterable'
        : 'const ws = new WeakSet(); // values must be objects; non-iterable';
    lastAction = 'mode';
    return getState();
  }

  function ensureRecord(rawName) {
    const name = String(rawName ?? '').trim();
    if (!name) return null;
    let rec = records.find((r) => r.name === name);
    if (!rec) {
      if (records.length >= MAX_OBJECTS) return { limitReached: true };
      rec = { name, obj: { id: name }, meta: null, inSet: false, reachable: true };
      records.push(rec);
    } else if (!rec.reachable) {
      // Recreating a fresh object under the same variable name creates a brand-new reference
      rec.obj = { id: name };
      rec.reachable = true;
    }
    return rec;
  }

  function testPrimitiveRejection(primitiveVal = 'stringKey') {
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    if (mode === 'weakmap') {
      try {
        weakMap.set(primitiveVal, 'nope');
      } catch (err) {
        error = {
          code: 'PRIMITIVE_KEY',
          en: `TypeError: ${err.message} — WeakMap keys MUST be objects (not strings, numbers, or booleans).`,
          km: `TypeError: ${err.message} — Key របស់ WeakMap ត្រូវតែជា Object (មិនអាចប្រើ String, Number ឬ Boolean ទេ)។`
        };
        returnValue = 'TypeError (primitive rejected)';
        liveCode = `weakMap.set(${JSON.stringify(primitiveVal)}, "nope"); // Throws TypeError!`;
        lastAction = 'error';
      }
    } else {
      try {
        weakSet.add(primitiveVal);
      } catch (err) {
        error = {
          code: 'PRIMITIVE_VALUE',
          en: `TypeError: ${err.message} — WeakSet values MUST be objects (not primitives).`,
          km: `TypeError: ${err.message} — តម្លៃក្នុង WeakSet ត្រូវតែជា Object (មិនអាចប្រើ Primitive ទេ)។`
        };
        returnValue = 'TypeError (primitive rejected)';
        liveCode = `weakSet.add(${JSON.stringify(primitiveVal)}); // Throws TypeError!`;
        lastAction = 'error';
      }
    }
    return getState();
  }

  /* ---- WeakMap Operations ---- */
  function weakMapSet(rawName, rawVal) {
    const name = String(rawName ?? '').trim();
    const val = String(rawVal ?? '').trim();
    if (!name) {
      error = { code: 'EMPTY_KEY', en: 'Enter an object variable name (e.g. cameraObj).', km: 'សូមបញ្ចូលឈ្មោះអថេរ Object (ឧ. cameraObj)។' };
      return getState();
    }
    if (!val) {
      error = { code: 'EMPTY_VALUE', en: 'Enter a metadata value to attach to this object.', km: 'សូមបញ្ចូលតម្លៃ Metadata ដើម្បីភ្ជាប់ទៅ Object នេះ។' };
      return getState();
    }
    if (/^['"`].*['"`]$/.test(name) || /^-?\d+(?:\.\d+)?$/.test(name) || name === 'true' || name === 'false') {
      return testPrimitiveRejection(name);
    }

    const rec = ensureRecord(name);
    if (rec?.limitReached) {
      error = { code: 'MAX_OBJECTS', en: `Maximum ${MAX_OBJECTS} demo objects reached. Reset to add more.`, km: `ឈានដល់ដែនកំណត់ ${MAX_OBJECTS} Object ហើយ។ សូមកំណត់ឡើងវិញ។` };
      return getState();
    }

    error = null;
    mode = 'weakmap';
    beforeSnapshot = snapshotCurrent();
    const existed = weakMap.has(rec.obj);
    weakMap.set(rec.obj, val);
    afterSnapshot = snapshotCurrent();
    highlightName = rec.name;
    lastAction = existed ? 'update' : 'add';
    returnValue = existed ? `updated ${rec.name}` : `attached to ${rec.name}`;
    liveCode = `weakMap.set(${rec.name}, ${JSON.stringify(val)});`;
    return getState();
  }

  function weakMapGet(rawName) {
    const name = String(rawName ?? '').trim();
    if (!name) {
      error = { code: 'EMPTY_KEY', en: 'Select or enter an object name to lookup.', km: 'សូមជ្រើសរើស ឬបញ្ចូលឈ្មោះ Object ដើម្បីស្វែងរក។' };
      return getState();
    }
    error = null;
    mode = 'weakmap';
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    const rec = records.find((r) => r.name === name);
    if (!rec || !rec.reachable || !rec.obj) {
      highlightName = rec ? rec.name : null;
      returnValue = 'has: false, get: undefined (no strong ref)';
      liveCode = `weakMap.has(${name}); // false (unreachable / released)`;
      lastAction = 'lookup';
      return getState();
    }
    const exists = weakMap.has(rec.obj);
    const val = weakMap.get(rec.obj);
    highlightName = rec.name;
    returnValue = exists ? `has: true, get: ${JSON.stringify(val)}` : 'has: false, get: undefined';
    liveCode = `weakMap.has(${rec.name}); // ${exists} | weakMap.get(${rec.name}); // ${exists ? JSON.stringify(val) : 'undefined'}`;
    lastAction = 'lookup';
    return getState();
  }

  function weakMapDelete(rawName) {
    const name = String(rawName ?? '').trim();
    if (!name) {
      error = { code: 'EMPTY_KEY', en: 'Select or enter an object name to delete.', km: 'សូមជ្រើសរើស ឬបញ្ចូលឈ្មោះ Object ដើម្បីលុប។' };
      return getState();
    }
    error = null;
    mode = 'weakmap';
    beforeSnapshot = snapshotCurrent();
    const rec = records.find((r) => r.name === name);
    const removed = Boolean(rec && rec.reachable && rec.obj && weakMap.delete(rec.obj));
    afterSnapshot = snapshotCurrent();
    highlightName = rec ? rec.name : null;
    returnValue = `delete(${name}) -> ${removed}`;
    liveCode = `weakMap.delete(${name}); // ${removed}`;
    lastAction = 'delete';
    return getState();
  }

  /* ---- WeakSet Operations ---- */
  function weakSetAdd(rawName) {
    const name = String(rawName ?? '').trim();
    if (!name) {
      error = { code: 'EMPTY_KEY', en: 'Enter an object variable name (e.g. lightObj).', km: 'សូមបញ្ចូលឈ្មោះអថេរ Object (ឧ. lightObj)។' };
      return getState();
    }
    if (/^['"`].*['"`]$/.test(name) || /^-?\d+(?:\.\d+)?$/.test(name) || name === 'true' || name === 'false') {
      return testPrimitiveRejection(name);
    }

    const rec = ensureRecord(name);
    if (rec?.limitReached) {
      error = { code: 'MAX_OBJECTS', en: `Maximum ${MAX_OBJECTS} demo objects reached. Reset to add more.`, km: `ឈានដល់ដែនកំណត់ ${MAX_OBJECTS} Object ហើយ។ សូមកំណត់ឡើងវិញ។` };
      return getState();
    }

    error = null;
    mode = 'weakset';
    beforeSnapshot = snapshotCurrent();
    const already = weakSet.has(rec.obj);
    weakSet.add(rec.obj);
    afterSnapshot = snapshotCurrent();
    highlightName = rec.name;
    returnValue = already ? `${rec.name} already tracked` : `tracked ${rec.name}`;
    liveCode = `weakSet.add(${rec.name}); // has(${rec.name}) === true`;
    lastAction = already ? 'duplicate' : 'add';
    return getState();
  }

  function weakSetHas(rawName) {
    const name = String(rawName ?? '').trim();
    if (!name) {
      error = { code: 'EMPTY_KEY', en: 'Enter an object name to check with has().', km: 'សូមបញ្ចូលឈ្មោះ Object ដើម្បីពិនិត្យដោយ has()។' };
      return getState();
    }
    error = null;
    mode = 'weakset';
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    const rec = records.find((r) => r.name === name);
    const exists = Boolean(rec && rec.reachable && rec.obj && weakSet.has(rec.obj));
    highlightName = rec ? rec.name : null;
    returnValue = `has(${name}) -> ${exists}`;
    liveCode = `weakSet.has(${name}); // ${exists}`;
    lastAction = 'lookup';
    return getState();
  }

  function weakSetDelete(rawName) {
    const name = String(rawName ?? '').trim();
    if (!name) {
      error = { code: 'EMPTY_KEY', en: 'Enter an object name to remove from WeakSet.', km: 'សូមបញ្ចូលឈ្មោះ Object ដើម្បីដកចេញពី WeakSet។' };
      return getState();
    }
    error = null;
    mode = 'weakset';
    beforeSnapshot = snapshotCurrent();
    const rec = records.find((r) => r.name === name);
    const removed = Boolean(rec && rec.reachable && rec.obj && weakSet.delete(rec.obj));
    afterSnapshot = snapshotCurrent();
    highlightName = rec ? rec.name : null;
    returnValue = `delete(${name}) -> ${removed}`;
    liveCode = `weakSet.delete(${name}); // ${removed}`;
    lastAction = 'delete';
    return getState();
  }

  /**
   * Drops our strong reference (rec.obj = null).
   * Accurately models GC eligibility without claiming immediate/deterministic reclamation.
   */
  function releaseStrongRef(rawName) {
    const name = String(rawName ?? '').trim();
    const rec = records.find((r) => r.name === name);
    if (!rec || !rec.reachable) {
      error = {
        code: 'ALREADY_RELEASED',
        en: 'That object has no active strong reference to release.',
        km: 'Object នោះគ្មាន Strong Reference សកម្មសម្រាប់ដោះលែងទៀតទេ។'
      };
      return getState();
    }
    error = null;
    beforeSnapshot = snapshotCurrent();
    rec.obj = null;
    rec.reachable = false;
    afterSnapshot = snapshotCurrent();
    highlightName = rec.name;
    lastAction = 'release';
    returnValue = `${rec.name} = null (eligible for GC — timing nondeterministic)`;
    liveCode = `${rec.name} = null; // Strong ref dropped -> eligible for GC whenever engine runs`;
    return getState();
  }

  function selectObject(name) {
    error = null;
    highlightName = name;
    lastAction = 'select';
    return getState();
  }

  function reset() {
    initDefaults();
    lastAction = 'reset';
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    error = null;
    if (payload.mode === 'weakmap' || payload.mode === 'weakset') {
      mode = payload.mode;
    }
    if (Array.isArray(payload.items)) {
      beforeSnapshot = snapshotCurrent();
      weakMap = new WeakMap();
      weakSet = new WeakSet();
      records = payload.items.slice(0, MAX_OBJECTS).map((item) => {
        const name = String(item.name || 'obj');
        const reachable = item.reachable !== false;
        const obj = reachable ? { id: name } : null;
        if (reachable && obj) {
          if (item.hasMapEntry && item.mapValue !== undefined && item.mapValue !== null) {
            weakMap.set(obj, item.mapValue);
          }
          if (item.inWeakSet) {
            weakSet.add(obj);
          }
        }
        return { name, obj, meta: item.mapValue ?? null, inSet: Boolean(item.inWeakSet), reachable };
      });
      afterSnapshot = snapshotCurrent();
    }
    highlightName = payload.highlightName ?? null;
    lastAction = 'sync';
    returnValue = `synced (${mode})`;
    liveCode = `sceneAPI.syncWeakCollection({ mode: "${mode}", highlightName: ${JSON.stringify(highlightName)} });`;
    return getState();
  }

  return {
    getState,
    get3DPayload,
    setMode,
    weakMapSet,
    weakMapGet,
    weakMapDelete,
    weakSetAdd,
    weakSetHas,
    weakSetDelete,
    testPrimitiveRejection,
    releaseStrongRef,
    selectObject,
    reset,
    syncFromCode
  };
}

/**
 * Mounts the Stage 14 Interactive WeakMap & WeakSet Visualizer into a lesson host element.
 */
export function mountWeakCollectionVisualizer(hostEl, { getLang = () => 'en', onStateChange = null } = {}) {
  if (!hostEl) return null;

  const engine = createWeakCollectionEngine({ mode: 'weakmap' });

  const emitChange = () => {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  };

  function renderShell() {
    const lang = getLang();
    const st = engine.getState();

    hostEl.innerHTML = `
      <div class="wk-viz-card">
        <div class="wk-viz-header">
          <div>
            <h3 class="lesson-block-title" data-wkviz-i18n="weakViz.title">${escapeHtml(t('weakViz.title', lang))}</h3>
            <p class="wk-viz-subtitle" data-wkviz-i18n="weakViz.subtitle">${escapeHtml(t('weakViz.subtitle', lang))}</p>
          </div>
          <div class="wk-viz-header-actions">
            <button type="button" class="btn btn-secondary btn-xs" id="wkviz-prim-btn" data-wkviz-i18n="weakViz.testPrimitiveBtn">${escapeHtml(t('weakViz.testPrimitiveBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="wkviz-reset-btn" data-wkviz-i18n="weakViz.resetBtn">${escapeHtml(t('weakViz.resetBtn', lang))}</button>
          </div>
        </div>

        <div class="wk-viz-gc-note" data-wkviz-i18n="weakViz.gcNotice">${escapeHtml(t('weakViz.gcNotice', lang))}</div>

        <div class="wk-viz-mode-bar">
          <div class="filter-pills" role="group">
            <button type="button" class="filter-pill ${st.mode === 'weakmap' ? 'active' : ''}" data-wkviz-mode="weakmap" aria-pressed="${st.mode === 'weakmap'}" data-wkviz-i18n="weakViz.weakMapTab">${escapeHtml(t('weakViz.weakMapTab', lang))}</button>
            <button type="button" class="filter-pill ${st.mode === 'weakset' ? 'active' : ''}" data-wkviz-mode="weakset" aria-pressed="${st.mode === 'weakset'}" data-wkviz-i18n="weakViz.weakSetTab">${escapeHtml(t('weakViz.weakSetTab', lang))}</button>
          </div>
          <span class="mono-meta" id="wkviz-return-badge">${escapeHtml(st.returnValue)}</span>
        </div>

        <div class="wk-viz-error-banner" id="wkviz-error-banner" role="alert" hidden></div>

        <!-- WeakMap Controls -->
        <div class="wk-viz-controls" id="wkviz-wm-controls">
          <div class="wk-viz-input-row">
            <input type="text" id="wkviz-wm-key" class="wk-viz-input" placeholder="${escapeHtml(t('weakViz.objNamePlaceholder', lang))}" data-wkviz-placeholder="weakViz.objNamePlaceholder" value="cameraObj">
            <input type="text" id="wkviz-wm-val" class="wk-viz-input" placeholder="${escapeHtml(t('weakViz.metaPlaceholder', lang))}" data-wkviz-placeholder="weakViz.metaPlaceholder" value="fov: 75">
            <button type="button" class="btn btn-primary btn-xs" id="wkviz-wm-set-btn">set()</button>
            <button type="button" class="btn btn-secondary btn-xs" id="wkviz-wm-get-btn">has() / get()</button>
            <button type="button" class="btn btn-ghost btn-xs" id="wkviz-wm-del-btn">delete()</button>
          </div>
        </div>

        <!-- WeakSet Controls -->
        <div class="wk-viz-controls" id="wkviz-ws-controls" hidden>
          <div class="wk-viz-input-row">
            <input type="text" id="wkviz-ws-key" class="wk-viz-input" placeholder="${escapeHtml(t('weakViz.objNamePlaceholder', lang))}" data-wkviz-placeholder="weakViz.objNamePlaceholder" value="lightObj">
            <button type="button" class="btn btn-primary btn-xs" id="wkviz-ws-add-btn">add()</button>
            <button type="button" class="btn btn-secondary btn-xs" id="wkviz-ws-has-btn">has()</button>
            <button type="button" class="btn btn-ghost btn-xs" id="wkviz-ws-del-btn">delete()</button>
          </div>
        </div>

        <!-- Object Reference Cards -->
        <div class="wk-viz-stage-panel">
          <div class="wk-viz-panel-head">
            <span class="wk-viz-field-label" data-wkviz-i18n="weakViz.refsLabel">${escapeHtml(t('weakViz.refsLabel', lang))}</span>
            <span class="mono-meta" data-wkviz-i18n="weakViz.clickHint">${escapeHtml(t('weakViz.clickHint', lang))}</span>
          </div>
          <div class="wk-viz-items-grid" id="wkviz-items-grid"></div>
        </div>

        <!-- Compact WeakMap vs WeakSet Comparison -->
        <div class="wk-viz-compare-panel">
          <span class="wk-viz-field-label" data-wkviz-i18n="weakViz.compareTitle">${escapeHtml(t('weakViz.compareTitle', lang))}</span>
          <div class="wk-viz-compare-grid">
            <div class="wk-viz-compare-card">
              <strong>WeakMap</strong>
              <span data-wkviz-i18n="weakViz.compareWeakMap">${escapeHtml(t('weakViz.compareWeakMap', lang))}</span>
            </div>
            <div class="wk-viz-compare-card">
              <strong>WeakSet</strong>
              <span data-wkviz-i18n="weakViz.compareWeakSet">${escapeHtml(t('weakViz.compareWeakSet', lang))}</span>
            </div>
          </div>
        </div>

        <!-- Before / After Comparison -->
        <div class="wk-viz-diff-grid">
          <div class="wk-viz-diff-box">
            <span class="mono-meta" data-wkviz-i18n="weakViz.beforeLabel">${escapeHtml(t('weakViz.beforeLabel', lang))}</span>
            <code class="wk-viz-diff-code" id="wkviz-before-code"></code>
          </div>
          <div class="wk-viz-diff-box">
            <span class="mono-meta" data-wkviz-i18n="weakViz.afterLabel">${escapeHtml(t('weakViz.afterLabel', lang))}</span>
            <code class="wk-viz-diff-code" id="wkviz-after-code"></code>
          </div>
        </div>

        <!-- Live Code Preview -->
        <div class="wk-viz-code-bar">
          <span class="mono-meta" data-wkviz-i18n="weakViz.liveCodeLabel">${escapeHtml(t('weakViz.liveCodeLabel', lang))}</span>
          <code class="wk-viz-live-code" id="wkviz-live-code"></code>
        </div>
      </div>
    `;

    bindEvents();
  }

  function renderState() {
    const lang = getLang();
    const st = engine.getState();

    const returnBadge = hostEl.querySelector('#wkviz-return-badge');
    const errBanner = hostEl.querySelector('#wkviz-error-banner');
    const wmControls = hostEl.querySelector('#wkviz-wm-controls');
    const wsControls = hostEl.querySelector('#wkviz-ws-controls');
    const itemsGrid = hostEl.querySelector('#wkviz-items-grid');
    const beforeEl = hostEl.querySelector('#wkviz-before-code');
    const afterEl = hostEl.querySelector('#wkviz-after-code');
    const liveCodeEl = hostEl.querySelector('#wkviz-live-code');

    hostEl.querySelectorAll('[data-wkviz-mode]').forEach((btn) => {
      const active = btn.dataset.wkvizMode === st.mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (wmControls) wmControls.hidden = st.mode !== 'weakmap';
    if (wsControls) wsControls.hidden = st.mode !== 'weakset';
    if (returnBadge) returnBadge.textContent = st.returnValue;

    if (errBanner) {
      if (st.error) {
        errBanner.hidden = false;
        errBanner.textContent = st.error[lang] || st.error.en;
      } else {
        errBanner.hidden = true;
        errBanner.textContent = '';
      }
    }

    if (itemsGrid) {
      itemsGrid.innerHTML = st.items
        .map((item) => {
          const isSel = st.highlightName === item.name;
          const statusBadge = !item.reachable
            ? `<span class="wk-viz-badge gc">${escapeHtml(t('weakViz.gcEligibleBadge', lang))}</span>`
            : st.mode === 'weakmap'
              ? item.hasMapEntry
                ? `<span class="wk-viz-badge linked">→ ${escapeHtml(String(item.mapValue))}</span>`
                : `<span class="wk-viz-badge unlinked">${escapeHtml(t('weakViz.noMetaBadge', lang))}</span>`
              : item.inWeakSet
                ? `<span class="wk-viz-badge tracked">${escapeHtml(t('weakViz.inSetBadge', lang))}</span>`
                : `<span class="wk-viz-badge unlinked">${escapeHtml(t('weakViz.notInSetBadge', lang))}</span>`;

          const releaseBtn = item.reachable
            ? `<button type="button" class="btn btn-ghost btn-xs wk-viz-release-btn" data-wkviz-release="${escapeHtml(item.name)}">${escapeHtml(t('weakViz.releaseBtn', lang))}</button>`
            : '';

          return `
            <div class="wk-viz-obj-card ${isSel ? 'is-selected' : ''} ${!item.reachable ? 'is-released' : ''}" data-wkviz-select="${escapeHtml(item.name)}">
              <div class="wk-viz-obj-top">
                <span class="wk-viz-obj-name">{ ${escapeHtml(item.name)} }</span>
                ${statusBadge}
              </div>
              <div class="wk-viz-obj-actions">
                ${releaseBtn}
              </div>
            </div>`;
        })
        .join('');
    }

    if (beforeEl) beforeEl.textContent = st.beforeSnapshot;
    if (afterEl) afterEl.textContent = st.afterSnapshot;
    if (liveCodeEl) liveCodeEl.textContent = st.liveCode;
  }

  function bindEvents() {
    hostEl.querySelectorAll('[data-wkviz-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setMode(btn.dataset.wkvizMode);
        renderState();
        emitChange();
      });
    });

    const wmKey = hostEl.querySelector('#wkviz-wm-key');
    const wmVal = hostEl.querySelector('#wkviz-wm-val');
    hostEl.querySelector('#wkviz-wm-set-btn')?.addEventListener('click', () => {
      engine.weakMapSet(wmKey?.value, wmVal?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#wkviz-wm-get-btn')?.addEventListener('click', () => {
      engine.weakMapGet(wmKey?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#wkviz-wm-del-btn')?.addEventListener('click', () => {
      engine.weakMapDelete(wmKey?.value);
      renderState();
      emitChange();
    });

    const wsKey = hostEl.querySelector('#wkviz-ws-key');
    hostEl.querySelector('#wkviz-ws-add-btn')?.addEventListener('click', () => {
      engine.weakSetAdd(wsKey?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#wkviz-ws-has-btn')?.addEventListener('click', () => {
      engine.weakSetHas(wsKey?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#wkviz-ws-del-btn')?.addEventListener('click', () => {
      engine.weakSetDelete(wsKey?.value);
      renderState();
      emitChange();
    });

    hostEl.querySelector('#wkviz-prim-btn')?.addEventListener('click', () => {
      engine.testPrimitiveRejection('stringKey');
      renderState();
      emitChange();
    });

    hostEl.querySelector('#wkviz-reset-btn')?.addEventListener('click', () => {
      engine.reset();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#wkviz-items-grid')?.addEventListener('click', (e) => {
      const relBtn = e.target.closest?.('[data-wkviz-release]');
      if (relBtn) {
        engine.releaseStrongRef(relBtn.dataset.wkvizRelease);
        renderState();
        emitChange();
        return;
      }
      const card = e.target.closest?.('[data-wkviz-select]');
      if (card) {
        engine.selectObject(card.dataset.wkvizSelect);
        renderState();
        emitChange();
      }
    });
  }

  function updateLanguage() {
    const lang = getLang();
    hostEl.querySelectorAll('[data-wkviz-i18n]').forEach((el) => {
      const key = el.getAttribute('data-wkviz-i18n');
      if (key) el.textContent = t(key, lang);
    });
    hostEl.querySelectorAll('[data-wkviz-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-wkviz-placeholder');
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
