/**
 * Stage 16 Interactive JavaScript Prototypes & Prototype Chain Visualizer (Phase 3C.9)
 * Backed by real JavaScript prototype chains (Object.create() & Constructor Functions):
 * - Create objects & prototypes, add / update / delete own properties
 * - Visualize the live prototype chain (child -> parentProto -> Object.prototype -> null)
 * - Inspect own properties (Object.hasOwn) vs inherited properties
 * - Demonstrate Object.create(), Constructor Functions, method inheritance & overriding, and instanceof
 * - Before / After snapshots, Live JS Code Preview, Reset controls, bilingual error messages,
 *   updateLanguage(), syncFromCode(), XSS-safe rendering, and synchronized 3D Prototype Explorer payloads.
 */

import { t } from '../language.js';

const MAX_CHILDREN = 4;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function parseValue(raw) {
  const s = String(raw ?? '').trim();
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null') return null;
  if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s);
  return s;
}

/**
 * Constructor function demo used when pattern === 'constructor' or for instanceof checks.
 */
export function SceneEntity(name, scale = 1) {
  this.name = String(name || 'entity');
  this.scale = Number(scale) || 1;
}
SceneEntity.prototype.category = '3D-Mesh';
SceneEntity.prototype.renderMode = 'shaded';
SceneEntity.prototype.describe = function describe() {
  return `${this.name} [${this.category}] x${this.scale}`;
};

/**
 * Stateful, testable engine backed by real JavaScript prototypes.
 */
export function createPrototypeVisualizerEngine() {
  let pattern = 'object-create'; // 'object-create' | 'constructor'
  let parentProto = null;
  let children = []; // Array<{ varName: string, obj: object, isConstructor: boolean }>
  let selectedVar = null;
  let selectedProp = 'describe';
  let lastAction = 'init';
  let lastResult = '';
  let beforeSnapshot = '';
  let afterSnapshot = '';
  let liveCode = '';
  let lookupTrace = [];
  let error = null;

  function buildParentProto() {
    if (pattern === 'constructor') {
      return SceneEntity.prototype;
    }
    return {
      category: '3D-Mesh',
      renderMode: 'shaded',
      describe() {
        return `${this.name || 'node'} [${this.category}] x${this.scale ?? 1}`;
      }
    };
  }

  function snapshotCurrent() {
    const protoKeys = Object.keys(parentProto);
    const childSummaries = children.map((c) => `${c.varName}{${Object.keys(c.obj).join(',')}}`);
    return `proto(${protoKeys.join(',')}) <- [${childSummaries.join(', ')}]`;
  }

  function initDefaults(nextPattern = pattern) {
    pattern = nextPattern === 'constructor' ? 'constructor' : 'object-create';
    parentProto = buildParentProto();
    if (pattern === 'constructor') {
      const cube = new SceneEntity('cubeA', 1.2);
      const orb = new SceneEntity('orbB', 1.0);
      orb.describe = function describe() {
        return `${this.name} [Overridden Glow] x${this.scale}`;
      };
      children = [
        { varName: 'cubeA', obj: cube, isConstructor: true },
        { varName: 'orbB', obj: orb, isConstructor: true }
      ];
      liveCode = 'const cubeA = new SceneEntity("cubeA", 1.2); // Object.getPrototypeOf(cubeA) === SceneEntity.prototype';
    } else {
      const cube = Object.create(parentProto);
      cube.name = 'cubeA';
      cube.scale = 1.2;
      const orb = Object.create(parentProto);
      orb.name = 'orbB';
      orb.scale = 1.0;
      orb.describe = function describe() {
        return `${this.name} [Overridden Glow] x${this.scale}`;
      };
      children = [
        { varName: 'cubeA', obj: cube, isConstructor: false },
        { varName: 'orbB', obj: orb, isConstructor: false }
      ];
      liveCode = 'const cubeA = Object.create(meshProto); cubeA.name = "cubeA";';
    }
    selectedVar = 'cubeA';
    selectedProp = 'category';
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    lastResult = children[0].obj.describe();
    lookupTrace = [
      '1. Created parent prototype with category, renderMode, and describe().',
      '2. Linked cubeA and orbB to parent prototype (orbB overrides describe()).',
      '3. Prototype chain: child -> parentProto -> Object.prototype -> null.'
    ];
    lastAction = 'init';
  }

  initDefaults('object-create');

  function getSelectedRecord(varName = selectedVar) {
    return children.find((c) => c.varName === varName) || children[0] || null;
  }

  function inspectChild(rec) {
    const obj = rec.obj;
    const proto = Object.getPrototypeOf(obj);
    const ownKeys = Object.keys(obj);
    const ownProps = ownKeys.map((k) => ({
      key: k,
      isMethod: typeof obj[k] === 'function',
      isOverride: proto ? Object.hasOwn(proto, k) : false,
      valuePreview: typeof obj[k] === 'function' ? 'fn()' : String(obj[k])
    }));
    const inheritedKeys = proto
      ? Object.keys(proto).filter((k) => !Object.hasOwn(obj, k))
      : [];
    const inheritedProps = inheritedKeys.map((k) => ({
      key: k,
      isMethod: typeof proto[k] === 'function',
      valuePreview: typeof proto[k] === 'function' ? 'fn()' : String(proto[k])
    }));
    const hasOverriddenMethod = Boolean(
      Object.hasOwn(obj, 'describe') && typeof obj.describe === 'function'
    );
    return {
      varName: rec.varName,
      isConstructor: rec.isConstructor,
      ownProps,
      inheritedProps,
      hasOverriddenMethod,
      instanceofEntity: obj instanceof SceneEntity,
      instanceofObject: obj instanceof Object,
      describeOutput: typeof obj.describe === 'function' ? obj.describe() : String(obj.name || rec.varName)
    };
  }

  function getState() {
    const protoOwnProps = Object.keys(parentProto).map((k) => ({
      key: k,
      isMethod: typeof parentProto[k] === 'function',
      valuePreview: typeof parentProto[k] === 'function' ? 'fn()' : String(parentProto[k])
    }));
    return {
      pattern,
      protoName: pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto',
      protoOwnProps,
      chainNodes: [
        selectedVar || 'child',
        pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto',
        'Object.prototype',
        'null'
      ],
      children: children.map(inspectChild),
      selectedVar,
      selectedProp,
      lastAction,
      lastResult,
      beforeSnapshot,
      afterSnapshot,
      liveCode,
      lookupTrace: [...lookupTrace],
      error
    };
  }

  function get3DPayload() {
    const st = getState();
    return {
      pattern: st.pattern,
      protoName: st.protoName,
      protoOwnProps: st.protoOwnProps,
      children: st.children,
      selectedVar: st.selectedVar,
      selectedProp: st.selectedProp,
      lastAction: st.lastAction
    };
  }

  function setPattern(nextPattern) {
    initDefaults(nextPattern);
    lastAction = 'pattern';
    return getState();
  }

  function createChildObject(rawName, rawScale = 1) {
    const varName = String(rawName ?? '').trim();
    if (!varName) {
      error = {
        code: 'EMPTY_NAME',
        en: 'Enter an object name (e.g. prismC).',
        km: 'សូមបញ្ចូលឈ្មោះ Object (ឧ. prismC)។'
      };
      return getState();
    }
    if (children.some((c) => c.varName === varName)) {
      error = {
        code: 'DUPLICATE_NAME',
        en: `Object "${varName}" already exists. Choose a different name.`,
        km: `Object "${varName}" មានរួចហើយ។ សូមជ្រើសឈ្មោះផ្សេង។`
      };
      return getState();
    }
    if (children.length >= MAX_CHILDREN) {
      error = {
        code: 'MAX_CHILDREN',
        en: `Maximum ${MAX_CHILDREN} child objects reached. Reset to create more.`,
        km: `ឈានដល់ដែនកំណត់ ${MAX_CHILDREN} Object ហើយ។ សូមកំណត់ឡើងវិញ។`
      };
      return getState();
    }

    const scale = Number.isFinite(Number(rawScale)) && Number(rawScale) > 0 ? Number(rawScale) : 1;
    error = null;
    beforeSnapshot = snapshotCurrent();
    let obj;
    if (pattern === 'constructor') {
      obj = new SceneEntity(varName, scale);
    } else {
      obj = Object.create(parentProto);
      obj.name = varName;
      obj.scale = scale;
    }
    children.push({ varName, obj, isConstructor: pattern === 'constructor' });
    selectedVar = varName;
    afterSnapshot = snapshotCurrent();
    lastAction = 'create-child';
    lastResult = obj.describe();
    liveCode =
      pattern === 'constructor'
        ? `const ${varName} = new SceneEntity(${JSON.stringify(varName)}, ${scale});`
        : `const ${varName} = Object.create(meshProto); ${varName}.name = ${JSON.stringify(varName)}; ${varName}.scale = ${scale};`;
    lookupTrace = [
      `1. Created ${varName} linked to ${pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto'}.`,
      `2. Own properties on ${varName}: name, scale.`,
      `3. Inherited from prototype: category, renderMode, describe().`
    ];
    return getState();
  }

  function setProperty({ target = 'child', key, value } = {}) {
    const propKey = String(key ?? '').trim();
    if (!propKey) {
      error = {
        code: 'EMPTY_KEY',
        en: 'Enter a property name (e.g. color or renderMode).',
        km: 'សូមបញ្ចូលឈ្មោះ Property (ឧ. color ឬ renderMode)។'
      };
      return getState();
    }
    if (FORBIDDEN_KEYS.has(propKey)) {
      error = {
        code: 'PROTOTYPE_POLLUTION_BLOCKED',
        en: `Blocked unsafe key "${propKey}" to prevent Prototype Pollution! Always reject "__proto__", "constructor", and "prototype".`,
        km: `បានទប់ស្កាត់ Key គ្មានសុវត្ថិភាព "${propKey}" ដើម្បីការពារ Prototype Pollution! ត្រូវបដិសេធ "__proto__", "constructor" និង "prototype" ជានិច្ច។`
      };
      lastAction = 'security-block';
      liveCode = `// Blocked unsafe assignment to "${propKey}" (Prototype Pollution guard)`;
      return getState();
    }

    const parsed = parseValue(value);
    error = null;
    beforeSnapshot = snapshotCurrent();
    selectedProp = propKey;

    if (target === 'proto') {
      parentProto[propKey] = parsed;
      afterSnapshot = snapshotCurrent();
      lastAction = 'set-proto-prop';
      lastResult = `Prototype.${propKey} = ${JSON.stringify(parsed)} (inherited by all children)`;
      liveCode = `${pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto'}.${propKey} = ${JSON.stringify(parsed)};`;
      lookupTrace = [
        `1. Set own property "${propKey}" on parent prototype.`,
        `2. Every linked child without its own "${propKey}" now inherits ${JSON.stringify(parsed)} immediately.`
      ];
    } else {
      const rec = getSelectedRecord();
      if (!rec) return getState();
      const shadows = Object.hasOwn(parentProto, propKey);
      rec.obj[propKey] = parsed;
      afterSnapshot = snapshotCurrent();
      lastAction = shadows ? 'shadow-prop' : 'set-own-prop';
      lastResult = shadows
        ? `${rec.varName}.${propKey} = ${JSON.stringify(parsed)} (shadows prototype!)`
        : `${rec.varName}.${propKey} = ${JSON.stringify(parsed)} (own property)`;
      liveCode = `${rec.varName}.${propKey} = ${JSON.stringify(parsed)}; // Object.hasOwn(${rec.varName}, ${JSON.stringify(propKey)}) === true`;
      lookupTrace = shadows
        ? [
            `1. Assigned own property "${propKey}" on ${rec.varName}.`,
            `2. "${propKey}" now shadows the inherited prototype property on ${rec.varName}, while parent prototype stays unchanged.`
          ]
        : [
            `1. Added own property "${propKey}" directly on ${rec.varName}.`,
            `2. Object.hasOwn(${rec.varName}, "${propKey}") is now true.`
          ];
    }
    return getState();
  }

  function deleteOwnProperty(key, varName = selectedVar) {
    const rec = getSelectedRecord(varName);
    const propKey = String(key ?? '').trim();
    if (!rec || !propKey) {
      error = {
        code: 'EMPTY_KEY',
        en: 'Enter an own property name to delete from the selected child.',
        km: 'សូមបញ្ចូលឈ្មោះ Own Property ដើម្បីលុបពី Object ដែលបានជ្រើស។'
      };
      return getState();
    }
    error = null;
    beforeSnapshot = snapshotCurrent();
    const hadOwn = Object.hasOwn(rec.obj, propKey);
    const inheritedAfter = Object.hasOwn(parentProto, propKey);
    if (hadOwn) {
      delete rec.obj[propKey];
    }
    afterSnapshot = snapshotCurrent();
    selectedProp = propKey;
    lastAction = 'delete-prop';
    lastResult = hadOwn
      ? inheritedAfter
        ? `Deleted own "${propKey}" -> falls back to inherited prototype value!`
        : `Deleted own "${propKey}" from ${rec.varName}`
      : `"${propKey}" is not an own property on ${rec.varName} (delete does not touch prototype)`;
    liveCode = `delete ${rec.varName}.${propKey}; // Object.hasOwn(${rec.varName}, ${JSON.stringify(propKey)}) === false`;
    lookupTrace = hadOwn
      ? [
          `1. Deleted own property "${propKey}" from ${rec.varName}.`,
          inheritedAfter
            ? `2. Lookup now walks up the prototype chain and finds inherited "${propKey}" on parent prototype!`
            : `2. Property "${propKey}" is no longer found on ${rec.varName} or its prototype.`
        ]
      : [
          `1. "${propKey}" was not an own property of ${rec.varName}.`,
          `2. Note: \`delete child.prop\` never deletes inherited properties on the prototype.`
        ];
    return getState();
  }

  function toggleOverrideDescribe(varName = selectedVar) {
    const rec = getSelectedRecord(varName);
    if (!rec) return getState();
    error = null;
    beforeSnapshot = snapshotCurrent();
    selectedProp = 'describe';
    const isCurrentlyOverridden = Object.hasOwn(rec.obj, 'describe');
    if (isCurrentlyOverridden) {
      delete rec.obj.describe;
      lastAction = 'restore-method';
      lastResult = `Restored inherited describe() -> "${rec.obj.describe()}"`;
      liveCode = `delete ${rec.varName}.describe; ${rec.varName}.describe(); // Uses prototype method`;
      lookupTrace = [
        `1. Removed own override describe() from ${rec.varName}.`,
        `2. ${rec.varName}.describe() now inherits directly from parent prototype.`
      ];
    } else {
      rec.obj.describe = function describe() {
        return `${this.name} [Overridden Glow] x${this.scale}`;
      };
      lastAction = 'override-method';
      lastResult = `Overridden describe() -> "${rec.obj.describe()}"`;
      liveCode = `${rec.varName}.describe = function() { return this.name + " [Overridden Glow] x" + this.scale; };`;
      lookupTrace = [
        `1. Defined own method describe() directly on ${rec.varName}.`,
        `2. Calling ${rec.varName}.describe() stops at ${rec.varName} without climbing to parent prototype.`
      ];
    }
    afterSnapshot = snapshotCurrent();
    return getState();
  }

  function inspectPropertyLookup(key, varName = selectedVar) {
    const rec = getSelectedRecord(varName);
    const propKey = String(key ?? '').trim();
    if (!rec || !propKey) return getState();
    error = null;
    selectedProp = propKey;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    const isOwn = Object.hasOwn(rec.obj, propKey);
    const onParent = Object.hasOwn(parentProto, propKey);
    const onObjProto = propKey in Object.prototype;
    lastAction = 'lookup';

    if (isOwn) {
      lastResult = `FOUND on ${rec.varName} (Own Property) -> ${typeof rec.obj[propKey] === 'function' ? 'fn()' : JSON.stringify(rec.obj[propKey])}`;
      lookupTrace = [
        `Step 1: Check ${rec.varName} -> Object.hasOwn(${rec.varName}, "${propKey}") === true!`,
        `Result: Found immediately on child object (stopped before checking prototype).`
      ];
    } else if (onParent) {
      lastResult = `INHERITED from ${pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto'} -> ${typeof parentProto[propKey] === 'function' ? 'fn()' : JSON.stringify(parentProto[propKey])}`;
      lookupTrace = [
        `Step 1: Check ${rec.varName} -> not an own property.`,
        `Step 2: Walk up [[Prototype]] to ${pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto'} -> FOUND!`
      ];
    } else if (onObjProto) {
      lastResult = `INHERITED from Object.prototype (${propKey})`;
      lookupTrace = [
        `Step 1: Check ${rec.varName} -> not found.`,
        `Step 2: Check parent prototype -> not found.`,
        `Step 3: Walk up to Object.prototype -> FOUND "${propKey}"!`
      ];
    } else {
      lastResult = `NOT FOUND -> reached null (returns undefined)`;
      lookupTrace = [
        `Step 1: Check ${rec.varName} -> not found.`,
        `Step 2: Check parent prototype -> not found.`,
        `Step 3: Check Object.prototype -> not found.`,
        `Step 4: Reached null -> lookup returns undefined.`
      ];
    }
    liveCode = `Object.hasOwn(${rec.varName}, ${JSON.stringify(propKey)}); // ${isOwn} | ${JSON.stringify(propKey)} in ${rec.varName}; // ${propKey in rec.obj}`;
    return getState();
  }

  function checkInstanceof(varName = selectedVar) {
    const rec = getSelectedRecord(varName);
    if (!rec) return getState();
    error = null;
    const isEntity = rec.obj instanceof SceneEntity;
    const isObj = rec.obj instanceof Object;
    const protoMatch = Object.getPrototypeOf(rec.obj) === parentProto;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    lastAction = 'instanceof';
    lastResult = `instanceof SceneEntity: ${isEntity} | instanceof Object: ${isObj} | getPrototypeOf match: ${protoMatch}`;
    liveCode = `${rec.varName} instanceof SceneEntity; // ${isEntity} | Object.getPrototypeOf(${rec.varName}) === ${pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto'}; // ${protoMatch}`;
    lookupTrace = [
      `1. Object.getPrototypeOf(${rec.varName}) === ${pattern === 'constructor' ? 'SceneEntity.prototype' : 'meshProto'} -> ${protoMatch}.`,
      `2. ${rec.varName} instanceof SceneEntity -> ${isEntity}.`,
      `3. ${rec.varName} instanceof Object -> ${isObj}.`
    ];
    return getState();
  }

  function selectChild(varName) {
    const rec = children.find((c) => c.varName === varName);
    if (!rec) return getState();
    error = null;
    selectedVar = rec.varName;
    lastAction = 'select';
    lastResult = rec.obj.describe();
    return getState();
  }

  function reset() {
    initDefaults(pattern);
    lastAction = 'reset';
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    error = null;
    beforeSnapshot = snapshotCurrent();
    if (payload.pattern === 'constructor' || payload.pattern === 'object-create') {
      pattern = payload.pattern;
    }
    parentProto = buildParentProto();
    if (payload.protoProps && typeof payload.protoProps === 'object') {
      for (const [k, v] of Object.entries(payload.protoProps)) {
        if (!FORBIDDEN_KEYS.has(k)) parentProto[k] = v;
      }
    }
    if (Array.isArray(payload.children) && payload.children.length > 0) {
      children = payload.children.slice(0, MAX_CHILDREN).map((item, idx) => {
        const varName = String(item?.varName || item?.name || `obj${idx + 1}`).trim();
        const obj = pattern === 'constructor' ? new SceneEntity(varName, item?.scale ?? 1) : Object.create(parentProto);
        if (pattern !== 'constructor') {
          obj.name = varName;
          obj.scale = Number(item?.scale) || 1;
        }
        if (item?.ownProps && typeof item.ownProps === 'object' && !Array.isArray(item.ownProps)) {
          for (const [k, v] of Object.entries(item.ownProps)) {
            if (!FORBIDDEN_KEYS.has(k)) obj[k] = v;
          }
        }
        if (item?.hasOverriddenMethod) {
          obj.describe = function describe() {
            return `${this.name} [Overridden] x${this.scale}`;
          };
        }
        return { varName, obj, isConstructor: pattern === 'constructor' };
      });
    }
    if (payload.selectedVar && children.some((c) => c.varName === payload.selectedVar)) {
      selectedVar = payload.selectedVar;
    } else if (children.length > 0) {
      selectedVar = children[0].varName;
    }
    if (payload.selectedProp) {
      selectedProp = String(payload.selectedProp);
    }
    afterSnapshot = snapshotCurrent();
    lastAction = payload.lastAction || 'sync';
    const sel = getSelectedRecord();
    lastResult = sel ? sel.obj.describe() : 'Synced';
    liveCode = 'sceneAPI.syncPrototype({ ... }); // Synced from editor';
    return getState();
  }

  return {
    getState,
    get3DPayload,
    setPattern,
    createChildObject,
    setProperty,
    deleteOwnProperty,
    toggleOverrideDescribe,
    inspectPropertyLookup,
    checkInstanceof,
    selectChild,
    reset,
    syncFromCode
  };
}

/**
 * Mounts the Stage 16 Prototype Visualizer into `hostEl`.
 */
export function mountPrototypeVisualizer(hostEl, { getLang = () => 'en', onStateChange } = {}) {
  const engine = createPrototypeVisualizerEngine();

  function emitChange() {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  }

  function renderShell() {
    const lang = getLang();
    hostEl.innerHTML = `
      <div class="proto-viz-card">
        <div class="proto-viz-header">
          <div>
            <h3 class="proto-viz-title" data-protoviz-i18n="protoViz.title">${escapeHtml(t('protoViz.title', lang))}</h3>
            <p class="proto-viz-subtitle" data-protoviz-i18n="protoViz.subtitle">${escapeHtml(t('protoViz.subtitle', lang))}</p>
          </div>
          <div class="proto-viz-header-actions">
            <button type="button" class="btn btn-secondary btn-xs" id="protoviz-override-btn" data-protoviz-i18n="protoViz.overrideBtn">${escapeHtml(t('protoViz.overrideBtn', lang))}</button>
            <button type="button" class="btn btn-secondary btn-xs" id="protoviz-instof-btn">instanceof</button>
            <button type="button" class="btn btn-ghost btn-xs" id="protoviz-reset-btn" data-protoviz-i18n="protoViz.resetBtn">${escapeHtml(t('protoViz.resetBtn', lang))}</button>
          </div>
        </div>

        <!-- Pattern Toggle: Object.create() vs Constructor Function -->
        <div class="proto-viz-tabs-row">
          <div class="proto-viz-tabs" role="tablist">
            <button type="button" class="proto-viz-tab active" data-protoviz-pattern="object-create" role="tab" aria-pressed="true" data-protoviz-i18n="protoViz.createTab">${escapeHtml(t('protoViz.createTab', lang))}</button>
            <button type="button" class="proto-viz-tab" data-protoviz-pattern="constructor" role="tab" aria-pressed="false" data-protoviz-i18n="protoViz.ctorTab">${escapeHtml(t('protoViz.ctorTab', lang))}</button>
          </div>
          <span class="proto-viz-return-badge" id="protoviz-result-badge"></span>
        </div>

        <div class="proto-viz-error" id="protoviz-error-banner" hidden></div>

        <!-- Create Child Object -->
        <div class="proto-viz-controls">
          <input type="text" class="proto-viz-input" id="protoviz-child-name" value="prismC" data-protoviz-placeholder="protoViz.childNamePlaceholder" placeholder="${escapeHtml(t('protoViz.childNamePlaceholder', lang))}">
          <button type="button" class="btn btn-primary btn-xs" id="protoviz-create-child-btn" data-protoviz-i18n="protoViz.createChildBtn">${escapeHtml(t('protoViz.createChildBtn', lang))}</button>
        </div>

        <!-- Property Controls (Add / Update / Delete / Lookup) -->
        <div class="proto-viz-controls">
          <input type="text" class="proto-viz-input" id="protoviz-prop-key" value="renderMode" data-protoviz-placeholder="protoViz.propKeyPlaceholder" placeholder="${escapeHtml(t('protoViz.propKeyPlaceholder', lang))}">
          <input type="text" class="proto-viz-input" id="protoviz-prop-val" value="wireframe" data-protoviz-placeholder="protoViz.propValPlaceholder" placeholder="${escapeHtml(t('protoViz.propValPlaceholder', lang))}">
          <div class="proto-viz-btn-group">
            <button type="button" class="btn btn-secondary btn-xs" id="protoviz-set-own-btn" data-protoviz-i18n="protoViz.setOwnBtn">${escapeHtml(t('protoViz.setOwnBtn', lang))}</button>
            <button type="button" class="btn btn-secondary btn-xs" id="protoviz-set-proto-btn" data-protoviz-i18n="protoViz.setProtoBtn">${escapeHtml(t('protoViz.setProtoBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="protoviz-del-own-btn" data-protoviz-i18n="protoViz.delOwnBtn">${escapeHtml(t('protoViz.delOwnBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="protoviz-lookup-btn" data-protoviz-i18n="protoViz.lookupBtn">${escapeHtml(t('protoViz.lookupBtn', lang))}</button>
          </div>
        </div>

        <!-- Prototype Chain Bar -->
        <div class="proto-viz-chain-bar" id="protoviz-chain-bar"></div>

        <!-- Own vs Inherited Properties Panel -->
        <div class="proto-viz-stage-panel">
          <div class="proto-viz-panel-head">
            <span class="proto-viz-field-label" data-protoviz-i18n="protoViz.objectsLabel">${escapeHtml(t('protoViz.objectsLabel', lang))}</span>
            <span class="mono-meta" id="protoviz-proto-meta"></span>
          </div>
          <div class="proto-viz-items-grid" id="protoviz-items-grid"></div>
        </div>

        <!-- Lookup Trace -->
        <div class="proto-viz-trace-panel">
          <span class="proto-viz-field-label" data-protoviz-i18n="protoViz.traceLabel">${escapeHtml(t('protoViz.traceLabel', lang))}</span>
          <ol class="proto-viz-trace-list" id="protoviz-trace-list"></ol>
        </div>

        <!-- Before / After Comparison -->
        <div class="proto-viz-diff-grid">
          <div class="proto-viz-diff-box">
            <span class="mono-meta" data-protoviz-i18n="protoViz.beforeLabel">${escapeHtml(t('protoViz.beforeLabel', lang))}</span>
            <code class="proto-viz-diff-code" id="protoviz-before-code"></code>
          </div>
          <div class="proto-viz-diff-box">
            <span class="mono-meta" data-protoviz-i18n="protoViz.afterLabel">${escapeHtml(t('protoViz.afterLabel', lang))}</span>
            <code class="proto-viz-diff-code" id="protoviz-after-code"></code>
          </div>
        </div>

        <!-- Live Code Preview -->
        <div class="proto-viz-code-bar">
          <span class="mono-meta" data-protoviz-i18n="protoViz.liveCodeLabel">${escapeHtml(t('protoViz.liveCodeLabel', lang))}</span>
          <code class="proto-viz-live-code" id="protoviz-live-code"></code>
        </div>
      </div>
    `;

    bindEvents();
  }

  function renderState() {
    const lang = getLang();
    const st = engine.getState();

    const resultBadge = hostEl.querySelector('#protoviz-result-badge');
    const errBanner = hostEl.querySelector('#protoviz-error-banner');
    const chainBar = hostEl.querySelector('#protoviz-chain-bar');
    const protoMeta = hostEl.querySelector('#protoviz-proto-meta');
    const itemsGrid = hostEl.querySelector('#protoviz-items-grid');
    const traceList = hostEl.querySelector('#protoviz-trace-list');
    const beforeEl = hostEl.querySelector('#protoviz-before-code');
    const afterEl = hostEl.querySelector('#protoviz-after-code');
    const liveCodeEl = hostEl.querySelector('#protoviz-live-code');

    hostEl.querySelectorAll('[data-protoviz-pattern]').forEach((btn) => {
      const active = btn.dataset.protovizPattern === st.pattern;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (resultBadge) resultBadge.textContent = st.lastResult;
    if (protoMeta) {
      protoMeta.textContent = `${st.protoName} { ${st.protoOwnProps.map((p) => p.key).join(', ')} }`;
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

    if (chainBar) {
      chainBar.innerHTML = st.chainNodes
        .map((node, idx) => {
          const arrow = idx < st.chainNodes.length - 1 ? '<span class="proto-viz-arrow">→</span>' : '';
          return `<span class="proto-viz-chain-node">${escapeHtml(node)}</span>${arrow}`;
        })
        .join('');
    }

    if (itemsGrid) {
      itemsGrid.innerHTML = st.children
        .map((child) => {
          const isSel = st.selectedVar === child.varName;
          const ownBadges = child.ownProps
            .map((p) => `<span class="proto-viz-prop-pill own ${p.isOverride ? 'override' : ''}">${escapeHtml(p.key)}: ${escapeHtml(p.valuePreview)}</span>`)
            .join('');
          const inhBadges = child.inheritedProps
            .map((p) => `<span class="proto-viz-prop-pill inherited">${escapeHtml(p.key)}: ${escapeHtml(p.valuePreview)}</span>`)
            .join('');
          return `
            <div class="proto-viz-obj-card ${isSel ? 'is-selected' : ''}" data-protoviz-select="${escapeHtml(child.varName)}">
              <div class="proto-viz-obj-top">
                <span class="proto-viz-obj-name">${escapeHtml(child.varName)}</span>
                <span class="proto-viz-badge ${child.hasOverriddenMethod ? 'override' : 'inherited'}">
                  ${escapeHtml(child.hasOverriddenMethod ? t('protoViz.overrideBadge', lang) : t('protoViz.inheritedBadge', lang))}
                </span>
              </div>
              <div class="proto-viz-prop-group">
                <span class="mono-meta">${escapeHtml(t('protoViz.ownLabel', lang))}</span>
                <div class="proto-viz-prop-row">${ownBadges}</div>
              </div>
              <div class="proto-viz-prop-group">
                <span class="mono-meta">${escapeHtml(t('protoViz.inheritedLabel', lang))}</span>
                <div class="proto-viz-prop-row">${inhBadges}</div>
              </div>
            </div>`;
        })
        .join('');
    }

    if (traceList) {
      traceList.innerHTML = st.lookupTrace.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
    }

    if (beforeEl) beforeEl.textContent = st.beforeSnapshot;
    if (afterEl) afterEl.textContent = st.afterSnapshot;
    if (liveCodeEl) liveCodeEl.textContent = st.liveCode;
  }

  function bindEvents() {
    hostEl.querySelectorAll('[data-protoviz-pattern]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setPattern(btn.dataset.protovizPattern);
        renderState();
        emitChange();
      });
    });

    const childNameInput = hostEl.querySelector('#protoviz-child-name');
    hostEl.querySelector('#protoviz-create-child-btn')?.addEventListener('click', () => {
      engine.createChildObject(childNameInput?.value, 1.3);
      renderState();
      emitChange();
    });

    const propKey = hostEl.querySelector('#protoviz-prop-key');
    const propVal = hostEl.querySelector('#protoviz-prop-val');
    hostEl.querySelector('#protoviz-set-own-btn')?.addEventListener('click', () => {
      engine.setProperty({ target: 'child', key: propKey?.value, value: propVal?.value });
      renderState();
      emitChange();
    });
    hostEl.querySelector('#protoviz-set-proto-btn')?.addEventListener('click', () => {
      engine.setProperty({ target: 'proto', key: propKey?.value, value: propVal?.value });
      renderState();
      emitChange();
    });
    hostEl.querySelector('#protoviz-del-own-btn')?.addEventListener('click', () => {
      engine.deleteOwnProperty(propKey?.value);
      renderState();
      emitChange();
    });
    hostEl.querySelector('#protoviz-lookup-btn')?.addEventListener('click', () => {
      engine.inspectPropertyLookup(propKey?.value);
      renderState();
      emitChange();
    });

    hostEl.querySelector('#protoviz-override-btn')?.addEventListener('click', () => {
      engine.toggleOverrideDescribe();
      renderState();
      emitChange();
    });
    hostEl.querySelector('#protoviz-instof-btn')?.addEventListener('click', () => {
      engine.checkInstanceof();
      renderState();
      emitChange();
    });
    hostEl.querySelector('#protoviz-reset-btn')?.addEventListener('click', () => {
      engine.reset();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#protoviz-items-grid')?.addEventListener('click', (e) => {
      const card = e.target.closest?.('[data-protoviz-select]');
      if (card) {
        engine.selectChild(card.dataset.protovizSelect);
        renderState();
        emitChange();
      }
    });
  }

  function updateLanguage() {
    const lang = getLang();
    hostEl.querySelectorAll('[data-protoviz-i18n]').forEach((el) => {
      const key = el.getAttribute('data-protoviz-i18n');
      if (key) el.textContent = t(key, lang);
    });
    hostEl.querySelectorAll('[data-protoviz-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-protoviz-placeholder');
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
