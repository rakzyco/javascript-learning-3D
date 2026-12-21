/**
 * Interactive Object Visualizer (Phase 3B — Milestone 3B.3)
 *
 * Exports:
 *  - DEFAULT_OBJECT_STATE
 *  - DEFAULT_OBJECT_ITEMS
 *  - parseObjectInputValue(raw)
 *  - createObjectVisualizerEngine(initialObj, initialList)  (pure state machine, testable in Node.js)
 *  - mountObjectVisualizer(container, { getLang, onStateChange })
 */

import { t } from '../language.js';
import { highlightJavaScript } from '../highlighter.js';

export const DEFAULT_OBJECT_STATE = {
  shape: 'torus',
  color: '#38bdf8',
  scale: 1.2,
  speed: 1.0,
  material: {
    wireframe: false,
    theme: 'neon'
  }
};

export const DEFAULT_OBJECT_ITEMS = [
  { id: 1, name: 'CubeBot', shape: 'box', color: '#38bdf8', scale: 1.0, active: true },
  { id: 2, name: 'Orbiter', shape: 'sphere', color: '#6366f1', scale: 1.2, active: true },
  { id: 3, name: 'Prism', shape: 'cone', color: '#10b981', scale: 0.9, active: false },
  { id: 4, name: 'Ring3D', shape: 'torus', color: '#f59e0b', scale: 1.1, active: true }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function formatObjValue(val) {
  if (typeof val === 'string') return `"${val}"`;
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
}

export function parseObjectInputValue(raw) {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return { ok: false, value: null };
  if (trimmed === 'true') return { ok: true, value: true };
  if (trimmed === 'false') return { ok: true, value: false };
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return { ok: true, value: Number(trimmed) };
  const unquoted = trimmed.replace(/^["'](.*)["']$/, '$1');
  return { ok: true, value: unquoted };
}

function sanitizePlainObject(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return deepClone(DEFAULT_OBJECT_STATE);
  const out = {};
  for (const [k, v] of Object.entries(input)) {
    if (typeof v === 'function' || v === undefined) continue;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      const nested = {};
      for (const [nk, nv] of Object.entries(v)) {
        if (typeof nv !== 'function' && nv !== undefined) nested[nk] = nv;
      }
      out[k] = nested;
    } else {
      out[k] = v;
    }
  }
  return Object.keys(out).length > 0 ? out : deepClone(DEFAULT_OBJECT_STATE);
}

/**
 * Pure state engine for the Object Visualizer.
 */
export function createObjectVisualizerEngine(
  initialObj = DEFAULT_OBJECT_STATE,
  initialList = DEFAULT_OBJECT_ITEMS
) {
  const seedObj = deepClone(initialObj);
  const seedList = deepClone(initialList);
  let state = deepClone(seedObj);
  let listItems = deepClone(seedList);

  let lastResult = {
    operation: 'init',
    before: deepClone(seedObj),
    after: deepClone(seedObj),
    returnValue: Object.keys(seedObj).length,
    mutates: false,
    highlightKeys: [],
    highlightMode: 'none', // 'none' | 'keys' | 'values' | 'entries' | 'changed'
    inspectOutput: null,
    listOutput: null,
    scenePayload: deepClone(seedObj),
    code: `const config = ${JSON.stringify(seedObj, null, 2)};`,
    explanation: {
      en: `Object initialized with ${Object.keys(seedObj).length} properties (including nested object "material"). Edit properties or inspect keys/values below to update the 3D scene live.`,
      km: `បានបង្កើត Object ដំបូងដែលមាន ${Object.keys(seedObj).length} លក្ខណៈសម្បត្តិ (រួមទាំង Nested Object "material")។ សាកល្បងកែប្រែ ឬពិនិត្យ keys/values ខាងក្រោម ដើម្បីមើលឈុត 3D ផ្លាស់ប្តូរផ្ទាល់។`
    },
    error: null
  };

  function makeError(en, km, code = '') {
    lastResult = {
      ...lastResult,
      operation: 'error',
      before: deepClone(state),
      after: deepClone(state),
      highlightKeys: [],
      code: code || lastResult.code,
      error: { en, km }
    };
    return lastResult;
  }

  function commit(payload) {
    lastResult = {
      operation: payload.operation,
      before: deepClone(payload.before),
      after: deepClone(payload.after),
      returnValue: payload.returnValue,
      mutates: Boolean(payload.mutates),
      highlightKeys: [...(payload.highlightKeys || [])],
      highlightMode: payload.highlightMode || 'changed',
      inspectOutput: payload.inspectOutput ?? null,
      listOutput: payload.listOutput ?? null,
      scenePayload: payload.scenePayload !== undefined ? deepClone(payload.scenePayload) : deepClone(state),
      code: payload.code,
      explanation: payload.explanation,
      error: null
    };
    return lastResult;
  }

  return {
    getState() {
      return deepClone(state);
    },
    getListItems() {
      return deepClone(listItems);
    },
    getLastResult() {
      return lastResult;
    },
    syncExternal(newObj) {
      const clean = sanitizePlainObject(newObj);
      const before = deepClone(state);
      state = clean;
      return commit({
        operation: 'sync',
        before,
        after: state,
        returnValue: Object.keys(state).length,
        mutates: true,
        highlightKeys: Object.keys(state),
        highlightMode: 'changed',
        scenePayload: state,
        code: `// Synced from code editor\nconst sceneConfig = ${JSON.stringify(state)};`,
        explanation: {
          en: `Synchronized object properties (${Object.keys(state).join(', ')}) from the Lesson Sandbox into both the Object Visualizer and 3D scene.`,
          km: `បានភ្ជាប់លក្ខណៈសម្បត្តិ Object (${Object.keys(state).join(', ')}) ពីប្រអប់កូដ ទៅកាន់ទាំង Object Visualizer និងឈុត 3D។`
        }
      });
    },
    setProperty(rawKey, rawVal) {
      const key = String(rawKey ?? '').trim();
      if (!key) {
        return makeError('Enter a property name (e.g. color, scale, or material.wireframe).', 'សូមបញ្ចូលឈ្មោះ Property ជាមុនសិន (ឧ. color, scale ឬ material.wireframe)។');
      }
      const parsed = parseObjectInputValue(rawVal);
      if (!parsed.ok) {
        return makeError('Enter a value for the property.', 'សូមបញ្ចូលតម្លៃសម្រាប់ Property នោះ។');
      }

      const before = deepClone(state);
      let isUpdate = false;
      let code = '';
      let highlightKey = key;

      if (key.includes('.')) {
        const parts = key.split('.').map((p) => p.trim()).filter(Boolean);
        if (parts.length !== 2) {
          return makeError('Use one dot level for nested keys (e.g. material.wireframe).', 'សូមប្រើកម្រិត Nested មួយជាន់ (ឧ. material.wireframe)។');
        }
        const [parentKey, childKey] = parts;
        if (!state[parentKey] || typeof state[parentKey] !== 'object' || Array.isArray(state[parentKey])) {
          state[parentKey] = {};
        }
        isUpdate = Object.prototype.hasOwnProperty.call(state[parentKey], childKey);
        state[parentKey][childKey] = parsed.value;
        highlightKey = parentKey;
        code = `config.${parentKey}.${childKey} = ${formatObjValue(parsed.value)};`;
      } else {
        isUpdate = Object.prototype.hasOwnProperty.call(state, key);
        state[key] = parsed.value;
        code = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)
          ? `config.${key} = ${formatObjValue(parsed.value)};`
          : `config[${formatObjValue(key)}] = ${formatObjValue(parsed.value)};`;
      }

      return commit({
        operation: isUpdate ? 'update' : 'add',
        before,
        after: state,
        returnValue: parsed.value,
        mutates: true,
        highlightKeys: [highlightKey],
        highlightMode: 'changed',
        scenePayload: state,
        code,
        explanation: isUpdate
          ? {
              en: `Updated existing property "${key}" to ${formatObjValue(parsed.value)} and synchronized the 3D scene.`,
              km: `បានកែប្រែ Property "${key}" ទៅជា ${formatObjValue(parsed.value)} ហើយធ្វើបច្ចុប្បន្នភាពឈុត 3D ផ្ទាល់។`
            }
          : {
              en: `Added new property "${key}": ${formatObjValue(parsed.value)} to the object.`,
              km: `បានបន្ថែម Property ថ្មី "${key}": ${formatObjValue(parsed.value)} ទៅក្នុង Object។`
            }
      });
    },
    deleteProperty(rawKey) {
      const key = String(rawKey ?? '').trim();
      if (!key) {
        return makeError('Enter a property name to delete.', 'សូមបញ្ចូលឈ្មោះ Property ដែលចង់លុប។');
      }
      const before = deepClone(state);

      if (key.includes('.')) {
        const [parentKey, childKey] = key.split('.').map((p) => p.trim());
        if (!state[parentKey] || typeof state[parentKey] !== 'object' || !Object.prototype.hasOwnProperty.call(state[parentKey], childKey)) {
          return makeError(`Nested property "${key}" does not exist.`, `រកមិនឃើញ Nested Property "${key}" ទេ។`);
        }
        delete state[parentKey][childKey];
        return commit({
          operation: 'delete',
          before,
          after: state,
          returnValue: true,
          mutates: true,
          highlightKeys: [parentKey],
          highlightMode: 'changed',
          scenePayload: state,
          code: `delete config.${parentKey}.${childKey}; // returns true`,
          explanation: {
            en: `Deleted nested property "${key}" using the delete operator.`,
            km: `បានលុប Nested Property "${key}" ដោយប្រើពាក្យគន្លឹះ delete។`
          }
        });
      }

      if (!Object.prototype.hasOwnProperty.call(state, key)) {
        return makeError(`Property "${key}" does not exist on this object.`, `រកមិនឃើញ Property "${key}" នៅក្នុង Object នេះទេ។`);
      }

      delete state[key];
      return commit({
        operation: 'delete',
        before,
        after: state,
        returnValue: true,
        mutates: true,
        highlightKeys: [],
        highlightMode: 'changed',
        scenePayload: state,
        code: `delete config.${key}; // returns true`,
        explanation: {
          en: `Deleted property "${key}". Total keys decreased from ${Object.keys(before).length} to ${Object.keys(state).length}.`,
          km: `បានលុប Property "${key}"។ ចំនួន Key សរុបថយពី ${Object.keys(before).length} មក ${Object.keys(state).length}។`
        }
      });
    },
    inspect(method) {
      const before = deepClone(state);
      if (method === 'keys') {
        const res = Object.keys(state);
        return commit({
          operation: 'keys',
          before,
          after: state,
          returnValue: res,
          mutates: false,
          highlightKeys: res,
          highlightMode: 'keys',
          inspectOutput: { method: 'Object.keys(config)', result: res },
          scenePayload: state,
          code: `const keys = Object.keys(config); // ${JSON.stringify(res)}`,
          explanation: {
            en: `Object.keys() returned an array of all ${res.length} top-level property names without modifying the object.`,
            km: `Object.keys() ត្រឡប់ជា Array នៃឈ្មោះ Key ទាំង ${res.length} ដោយមិនកែប្រែ Object ដើមទេ។`
          }
        });
      }
      if (method === 'values') {
        const res = Object.values(state);
        return commit({
          operation: 'values',
          before,
          after: state,
          returnValue: res,
          mutates: false,
          highlightKeys: Object.keys(state),
          highlightMode: 'values',
          inspectOutput: { method: 'Object.values(config)', result: res },
          scenePayload: state,
          code: `const values = Object.values(config);`,
          explanation: {
            en: `Object.values() returned an array of all ${res.length} property values in key order.`,
            km: `Object.values() ត្រឡប់ជា Array នៃតម្លៃទាំង ${res.length} តាមលំដាប់ Key។`
          }
        });
      }
      const res = Object.entries(state);
      return commit({
        operation: 'entries',
        before,
        after: state,
        returnValue: res,
        mutates: false,
        highlightKeys: Object.keys(state),
        highlightMode: 'entries',
        inspectOutput: { method: 'Object.entries(config)', result: res },
        scenePayload: state,
        code: `const entries = Object.entries(config); // [key, value] pairs`,
        explanation: {
          en: `Object.entries() returned ${res.length} [key, value] pairs — ideal for looping with for (const [k, v] of Object.entries(obj)).`,
          km: `Object.entries() ត្រឡប់ជាគូ [key, value] ចំនួន ${res.length} — ងាយស្រួលប្រើជាមួយ for (const [k, v] of Object.entries(obj))។`
        }
      });
    },
    runListQuery(mode) {
      const before = deepClone(state);
      if (mode === 'filterActive') {
        const activeItems = listItems.filter((item) => item.active);
        return commit({
          operation: 'listFilter',
          before,
          after: state,
          returnValue: activeItems.map((i) => i.name),
          mutates: false,
          listOutput: { mode, matchedIds: activeItems.map((i) => i.id), result: activeItems },
          scenePayload: activeItems,
          code: `const active = items.filter((item) => item.active); // ${activeItems.length} objects`,
          explanation: {
            en: `filter() kept ${activeItems.length} active objects (${activeItems.map((i) => i.name).join(', ')}) and rendered them in the 3D scene.`,
            km: `filter() ជ្រើសយក Object សកម្មចំនួន ${activeItems.length} (${activeItems.map((i) => i.name).join(', ')}) ហើយបង្ហាញក្នុងឈុត 3D។`
          }
        });
      }
      if (mode === 'mapNames') {
        const names = listItems.map((item) => item.name);
        return commit({
          operation: 'listMap',
          before,
          after: state,
          returnValue: names,
          mutates: false,
          listOutput: { mode, matchedIds: listItems.map((i) => i.id), result: names },
          scenePayload: listItems,
          code: `const names = items.map((item) => item.name); // ${JSON.stringify(names)}`,
          explanation: {
            en: `map() extracted the .name property from every object into a clean string array: ${JSON.stringify(names)}.`,
            km: `map() ទាញយក .name ពី Object នីមួយៗបង្កើតជា Array អក្សរ៖ ${JSON.stringify(names)}។`
          }
        });
      }
      if (mode === 'findTorus') {
        const found = listItems.find((item) => item.shape === 'torus');
        return commit({
          operation: 'listFind',
          before,
          after: state,
          returnValue: found || undefined,
          mutates: false,
          listOutput: { mode, matchedIds: found ? [found.id] : [], result: found },
          scenePayload: found || state,
          code: `const match = items.find((item) => item.shape === "torus"); // ${found ? found.name : 'undefined'}`,
          explanation: {
            en: `find() located the first object with shape === "torus" (${found?.name}) and focused it in the 3D scene.`,
            km: `find() រកឃើញ Object ដំបូងដែលមាន shape === "torus" (${found?.name}) ហើយបង្ហាញវាក្នុងឈុត 3D។`
          }
        });
      }
      return commit({
        operation: 'listAll',
        before,
        after: state,
        returnValue: listItems.length,
        mutates: false,
        listOutput: { mode: 'all', matchedIds: listItems.map((i) => i.id), result: listItems },
        scenePayload: listItems,
        code: `// Render all ${listItems.length} objects from the array in 3D\nsceneAPI.syncObject(items);`,
        explanation: {
          en: `Displayed all ${listItems.length} objects from the array as synchronized 3D shapes.`,
          km: `បានបង្ហាញ Object ទាំង ${listItems.length} ពី Array ជារូបរាង 3D ព្រមគ្នា។`
        }
      });
    },
    reset() {
      const before = deepClone(state);
      state = deepClone(seedObj);
      return commit({
        operation: 'reset',
        before,
        after: state,
        returnValue: Object.keys(state).length,
        mutates: true,
        highlightKeys: [],
        highlightMode: 'none',
        scenePayload: state,
        code: `const config = ${JSON.stringify(seedObj)}; // reset`,
        explanation: {
          en: `Reset object back to its default 3D configuration and re-synchronized the Three.js scene.`,
          km: `បានកំណត់ Object ត្រឡប់ទៅតម្លៃលំនាំដើម និងធ្វើបច្ចុប្បន្នភាពឈុត Three.js ឡើងវិញ។`
        }
      });
    }
  };
}

function renderObjectSnapshot(obj) {
  const entries = Object.entries(obj || {});
  if (entries.length === 0) return `<span class="array-viz-empty">{} (empty)</span>`;
  return entries
    .map(
      ([k, v]) => `
      <span class="array-mini-cell">
        <span class="array-mini-idx">${escapeHtml(k)}:</span>
        <span class="array-mini-val">${escapeHtml(formatObjValue(v))}</span>
      </span>`
    )
    .join('');
}

/**
 * Mounts the interactive Object Visualizer inside a lesson container.
 * Returns { getEngine(), syncFromCode(obj), updateLanguage(), destroy() }.
 */
export function mountObjectVisualizer(container, { getLang, onStateChange } = {}) {
  if (!container) return null;

  const engine = createObjectVisualizerEngine();
  let activeTab = 'edit'; // 'edit' | 'inspect' | 'list'
  let destroyed = false;

  function notify3D(result) {
    if (typeof onStateChange === 'function' && result?.scenePayload) {
      onStateChange({
        payload: result.scenePayload,
        operation: result.operation
      });
    }
  }

  function render() {
    if (destroyed || !container) return;
    const lang = typeof getLang === 'function' ? getLang() : 'en';
    const current = engine.getState();
    const listItems = engine.getListItems();
    const res = engine.getLastResult();
    const hlKeys = new Set(res.highlightKeys || []);
    const matchedIds = new Set(res.listOutput?.matchedIds || []);

    const returnDisplay =
      typeof res.returnValue === 'object' && res.returnValue !== null
        ? JSON.stringify(res.returnValue)
        : formatObjValue(res.returnValue);

    container.innerHTML = `
      <div class="array-viz-card obj-viz-card">
        <div class="array-viz-header">
          <div>
            <div class="lesson-meta-row">
              <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.objVizTitle'))}</h3>
              <span class="pill-tag accent">keys: ${Object.keys(current).length}</span>
              <span class="code-chip">${escapeHtml(t('lessonsUI.objVizSynced3D'))}</span>
            </div>
            <p class="visual3d-desc">${escapeHtml(t('lessonsUI.objVizDesc'))}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" id="obj-viz-reset-btn">
            ${escapeHtml(t('lessonsUI.objVizReset'))}
          </button>
        </div>

        <!-- Operation Mode Tabs -->
        <div class="filter-pills array-viz-tabs" role="tablist">
          <button type="button" class="filter-pill ${activeTab === 'edit' ? 'active' : ''}" data-obj-tab="edit" role="tab" aria-selected="${activeTab === 'edit'}">
            ${escapeHtml(t('lessonsUI.objVizTabEdit'))}
          </button>
          <button type="button" class="filter-pill ${activeTab === 'inspect' ? 'active' : ''}" data-obj-tab="inspect" role="tab" aria-selected="${activeTab === 'inspect'}">
            ${escapeHtml(t('lessonsUI.objVizTabInspect'))}
          </button>
          <button type="button" class="filter-pill ${activeTab === 'list' ? 'active' : ''}" data-obj-tab="list" role="tab" aria-selected="${activeTab === 'list'}">
            ${escapeHtml(t('lessonsUI.objVizTabList'))}
          </button>
        </div>

        ${
          activeTab === 'list'
            ? `
          <!-- Arrays of Objects Interactive View -->
          <div class="obj-list-grid" aria-live="polite">
            ${listItems
              .map(
                (item) => `
              <div class="obj-prop-card ${matchedIds.has(item.id) ? 'is-highlighted' : ''}">
                <div class="obj-prop-head">
                  <span class="obj-prop-key">${escapeHtml(item.name)}</span>
                  <span class="array-cell-type">${escapeHtml(item.shape)}</span>
                </div>
                <div class="obj-nested-list">
                  <span class="mono-meta">color: <strong>${escapeHtml(item.color)}</strong></span>
                  <span class="mono-meta">scale: <strong>${item.scale}</strong></span>
                  <span class="mono-meta">active: <strong>${item.active}</strong></span>
                </div>
              </div>`
              )
              .join('')}
          </div>
          <div class="array-viz-btn-group">
            <button type="button" class="btn btn-primary btn-xs" data-obj-list="filterActive">filter(o =&gt; o.active)</button>
            <button type="button" class="btn btn-secondary btn-xs" data-obj-list="mapNames">map(o =&gt; o.name)</button>
            <button type="button" class="btn btn-secondary btn-xs" data-obj-list="findTorus">find(shape === "torus")</button>
            <button type="button" class="btn btn-ghost btn-xs" data-obj-list="all">${escapeHtml(t('lessonsUI.objVizShowAll'))}</button>
          </div>`
            : `
          <!-- Property / Value Cards + Nested Explorer -->
          <div class="obj-props-grid" aria-live="polite">
            ${
              Object.keys(current).length === 0
                ? `<div class="array-viz-empty-box">${escapeHtml(t('lessonsUI.objVizEmpty'))}</div>`
                : Object.entries(current)
                    .map(([k, v]) => {
                      const isNested = v && typeof v === 'object' && !Array.isArray(v);
                      const isHl = hlKeys.has(k);
                      return `
                  <div class="obj-prop-card ${isHl ? 'is-highlighted' : ''}">
                    <div class="obj-prop-head">
                      <span class="obj-prop-key ${res.highlightMode === 'keys' ? 'is-accent' : ''}">${escapeHtml(k)}</span>
                      <span class="array-cell-type">${escapeHtml(isNested ? 'object' : typeof v)}</span>
                    </div>
                    ${
                      isNested
                        ? `<details class="obj-nested-details" open>
                            <summary class="mono-meta">{ ${Object.keys(v).length} ${escapeHtml(t('lessonsUI.objVizNestedLabel'))} }</summary>
                            <div class="obj-nested-list">
                              ${Object.entries(v)
                                .map(
                                  ([nk, nv]) => `
                                <div class="obj-nested-row">
                                  <span class="obj-nested-key">${escapeHtml(k)}.${escapeHtml(nk)}</span>
                                  <span class="obj-nested-val">${escapeHtml(formatObjValue(nv))}</span>
                                </div>`
                                )
                                .join('')}
                            </div>
                          </details>`
                        : `<div class="obj-prop-val ${res.highlightMode === 'values' ? 'is-accent' : ''}">${escapeHtml(formatObjValue(v))}</div>`
                    }
                  </div>`;
                    })
                    .join('')
            }
          </div>

          ${
            activeTab === 'edit'
              ? `
            <div class="array-viz-controls">
              <div class="array-viz-input-row">
                <label class="array-viz-field">
                  <span>${escapeHtml(t('lessonsUI.objVizKeyLabel'))}</span>
                  <input type="text" id="obj-viz-key-input" class="array-viz-input" value="color" placeholder="e.g. shape or material.wireframe" />
                </label>
                <label class="array-viz-field">
                  <span>${escapeHtml(t('lessonsUI.objVizValLabel'))}</span>
                  <input type="text" id="obj-viz-val-input" class="array-viz-input" value="#10b981" placeholder="e.g. sphere, 1.5, true" />
                </label>
                <div class="array-viz-btn-group">
                  <button type="button" class="btn btn-primary btn-xs" data-obj-action="set">${escapeHtml(t('lessonsUI.objVizSetBtn'))}</button>
                  <button type="button" class="btn btn-ghost btn-xs" data-obj-action="delete">${escapeHtml(t('lessonsUI.objVizDelBtn'))}</button>
                </div>
              </div>
              <div class="array-viz-btn-group">
                <button type="button" class="btn btn-secondary btn-xs" data-obj-preset="shape:sphere">shape: "sphere"</button>
                <button type="button" class="btn btn-secondary btn-xs" data-obj-preset="shape:cone">shape: "cone"</button>
                <button type="button" class="btn btn-secondary btn-xs" data-obj-preset="scale:1.6">scale: 1.6</button>
                <button type="button" class="btn btn-secondary btn-xs" data-obj-preset="speed:2.5">speed: 2.5</button>
                <button type="button" class="btn btn-secondary btn-xs" data-obj-preset="material.wireframe:true">material.wireframe: true</button>
              </div>
            </div>`
              : `
            <div class="array-viz-btn-group">
              <button type="button" class="btn btn-primary btn-xs" data-obj-inspect="keys">Object.keys()</button>
              <button type="button" class="btn btn-primary btn-xs" data-obj-inspect="values">Object.values()</button>
              <button type="button" class="btn btn-secondary btn-xs" data-obj-inspect="entries">Object.entries()</button>
            </div>
            ${
              res.inspectOutput
                ? `<div class="array-compare-box">
                    <span class="mono-meta">${escapeHtml(res.inspectOutput.method)}</span>
                    <pre class="expected-output-box"><code>${escapeHtml(JSON.stringify(res.inspectOutput.result))}</code></pre>
                  </div>`
                : ''
            }`
          }`
        }

        ${
          res.error
            ? `<div class="array-viz-error" role="alert">${escapeHtml(res.error[lang] || res.error.en)}</div>`
            : ''
        }

        <!-- Before / After Comparison -->
        <div class="array-viz-compare">
          <div class="array-compare-box">
            <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizBefore'))}</span>
            <div class="array-mini-strip">${renderObjectSnapshot(res.before)}</div>
          </div>
          <div class="array-compare-box">
            <div class="array-compare-head">
              <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizAfter'))}</span>
              <span class="array-mut-badge ${res.mutates ? 'is-mutating' : 'is-pure'}">
                ${escapeHtml(res.mutates ? t('lessonsUI.arrayVizMutates') : t('lessonsUI.arrayVizNonMutating'))}
              </span>
            </div>
            <div class="array-mini-strip">${renderObjectSnapshot(res.after)}</div>
          </div>
        </div>

        <!-- Live JS Code + Explanation -->
        <div class="array-viz-footer">
          <div class="array-viz-code-block">
            <div class="array-compare-head">
              <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizLiveCode'))}</span>
              <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizReturn'))}: <strong>${escapeHtml(returnDisplay)}</strong></span>
            </div>
            <pre class="syntax-box"><code>${highlightJavaScript(res.code)}</code></pre>
          </div>
          <p class="array-viz-explanation">${escapeHtml(res.explanation[lang] || res.explanation.en)}</p>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    const resetBtn = container.querySelector('#obj-viz-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const res = engine.reset();
        render();
        notify3D(res);
      });
    }

    container.querySelectorAll('[data-obj-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeTab = tabBtn.dataset.objTab;
        render();
      });
    });

    container.querySelectorAll('[data-obj-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = container.querySelector('#obj-viz-key-input')?.value;
        const val = container.querySelector('#obj-viz-val-input')?.value;
        const res = btn.dataset.objAction === 'delete' ? engine.deleteProperty(key) : engine.setProperty(key, val);
        render();
        if (res && !res.error) notify3D(res);
      });
    });

    container.querySelectorAll('[data-obj-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [k, v] = btn.dataset.objPreset.split(':');
        const res = engine.setProperty(k, v);
        render();
        if (res && !res.error) notify3D(res);
      });
    });

    container.querySelectorAll('[data-obj-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = engine.inspect(btn.dataset.objInspect);
        render();
        if (res && !res.error) notify3D(res);
      });
    });

    container.querySelectorAll('[data-obj-list]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const res = engine.runListQuery(btn.dataset.objList);
        render();
        if (res && !res.error) notify3D(res);
      });
    });
  }

  render();

  return {
    getEngine() {
      return engine;
    },
    syncFromCode(obj) {
      if (destroyed) return;
      engine.syncExternal(obj);
      render();
    },
    updateLanguage() {
      if (!destroyed) render();
    },
    destroy() {
      destroyed = true;
      if (container) container.innerHTML = '';
    }
  };
}
