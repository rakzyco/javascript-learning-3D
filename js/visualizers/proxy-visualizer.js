/**
 * JS3D Studio — Stage 17 Interactive Proxy & Reflect Visualizer
 * Real JavaScript Proxy + Reflect engine with toggleable traps (get, set, has, deleteProperty),
 * direct-vs-proxy comparison, validation rules, step-by-step execution trace,
 * Before/After snapshots, live code preview, bilingual EN/KM support, and Three.js 3D sync.
 */

import { t } from '../language.js';

const PROTECTED_KEYS = new Set(['_secret']);
const ALL_TRAPS = ['get', 'set', 'has', 'deleteProperty'];

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseValueInput(raw) {
  const s = String(raw ?? '').trim();
  if (s === '') return '';
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null') return null;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

export function createProxyVisualizerEngine() {
  let target = {};
  let enabledTraps = { get: true, set: true, has: true, deleteProperty: true };
  let accessMode = 'proxy'; // 'proxy' | 'direct'
  let lastOp = 'init'; // 'init' | 'get' | 'set' | 'has' | 'deleteProperty' | 'toggle-trap' | 'mode' | 'sync'
  let lastKey = 'scale';
  let lastResult = '';
  let lastBlocked = false;
  let error = null;
  let beforeSnapshot = '';
  let afterSnapshot = '';
  let liveCode = '';
  let executionLog = [];

  function snapshotTarget() {
    return JSON.stringify(target);
  }

  function buildProxy() {
    const handler = {};

    if (enabledTraps.get) {
      handler.get = function getTrap(tObj, prop, receiver) {
        const key = String(prop);
        if (key.startsWith('_')) {
          executionLog.push(`Handler.get("${key}") -> masked private key (returns "[REDACTED]")`);
          return '[REDACTED]';
        }
        if (!(key in tObj)) {
          executionLog.push(`Handler.get("${key}") -> missing on target, returning fallback "N/A"`);
          return 'N/A';
        }
        const val = Reflect.get(tObj, prop, receiver);
        executionLog.push(`Handler.get("${key}") -> Reflect.get(target, "${key}") -> ${JSON.stringify(val)}`);
        return val;
      };
    }

    if (enabledTraps.set) {
      handler.set = function setTrap(tObj, prop, value, receiver) {
        const key = String(prop);
        if (PROTECTED_KEYS.has(key) || key.startsWith('_')) {
          executionLog.push(`Handler.set("${key}", ${JSON.stringify(value)}) -> BLOCKED (protected private key)`);
          throw new TypeError(`Cannot modify protected property "${key}"`);
        }
        if (key === 'scale') {
          if (typeof value !== 'number' || !Number.isFinite(value) || value < 0.2 || value > 5) {
            executionLog.push(`Handler.set("scale", ${JSON.stringify(value)}) -> BLOCKED (must be number 0.2..5)`);
            throw new TypeError('scale must be a number between 0.2 and 5');
          }
        }
        const ok = Reflect.set(tObj, prop, value, receiver);
        executionLog.push(`Handler.set("${key}", ${JSON.stringify(value)}) -> Reflect.set() -> ${ok}`);
        return ok;
      };
    }

    if (enabledTraps.has) {
      handler.has = function hasTrap(tObj, prop) {
        const key = String(prop);
        if (key.startsWith('_')) {
          executionLog.push(`Handler.has("${key}") -> hidden private key -> false`);
          return false;
        }
        const exists = Reflect.has(tObj, prop);
        executionLog.push(`Handler.has("${key}") -> Reflect.has(target, "${key}") -> ${exists}`);
        return exists;
      };
    }

    if (enabledTraps.deleteProperty) {
      handler.deleteProperty = function deleteTrap(tObj, prop) {
        const key = String(prop);
        if (PROTECTED_KEYS.has(key) || key === 'name') {
          executionLog.push(`Handler.deleteProperty("${key}") -> BLOCKED (cannot delete "${key}")`);
          throw new TypeError(`Cannot delete protected property "${key}"`);
        }
        const ok = Reflect.deleteProperty(tObj, prop);
        executionLog.push(`Handler.deleteProperty("${key}") -> Reflect.deleteProperty() -> ${ok}`);
        return ok;
      };
    }

    return new Proxy(target, handler);
  }

  function initDefaults() {
    target = {
      name: 'cubeA',
      scale: 1.2,
      role: '3D-Mesh',
      _secret: 'KEY-17'
    };
    enabledTraps = { get: true, set: true, has: true, deleteProperty: true };
    accessMode = 'proxy';
    lastOp = 'init';
    lastKey = 'scale';
    lastResult = 'Proxy ready (4 traps active)';
    lastBlocked = false;
    error = null;
    beforeSnapshot = snapshotTarget();
    afterSnapshot = beforeSnapshot;
    executionLog = [
      '1. Target initialized: { name: "cubeA", scale: 1.2, role: "3D-Mesh", _secret: "KEY-17" }',
      '2. Proxy(target, handler) active with get, set, has, deleteProperty traps + Reflect.'
    ];
    liveCode = 'const proxy = new Proxy(target, { get, set, has, deleteProperty });';
  }

  function getState() {
    return {
      target: { ...target },
      targetEntries: Object.entries(target).map(([k, v]) => ({
        key: k,
        value: v,
        isPrivate: k.startsWith('_')
      })),
      enabledTraps: { ...enabledTraps },
      activeTrapList: ALL_TRAPS.filter((tr) => enabledTraps[tr]),
      accessMode,
      lastOp,
      lastKey,
      lastResult,
      lastBlocked,
      error,
      beforeSnapshot,
      afterSnapshot,
      liveCode,
      executionLog: [...executionLog]
    };
  }

  function get3DPayload() {
    const st = getState();
    return {
      accessMode: st.accessMode,
      activeTraps: st.activeTrapList,
      lastOp: st.lastOp,
      lastKey: st.lastKey,
      lastResult: st.lastResult,
      lastBlocked: st.lastBlocked,
      targetKeys: Object.keys(st.target),
      targetScale: typeof st.target.scale === 'number' ? st.target.scale : 1.0,
      targetName: String(st.target.name || 'target')
    };
  }

  function setAccessMode(mode) {
    accessMode = mode === 'direct' ? 'direct' : 'proxy';
    error = null;
    lastBlocked = false;
    lastOp = 'mode';
    beforeSnapshot = snapshotTarget();
    afterSnapshot = beforeSnapshot;
    executionLog = [
      accessMode === 'proxy'
        ? 'Mode: Via Proxy -> User Op -> Proxy -> Handler Trap -> Reflect -> Target'
        : 'Mode: Direct Target -> User Op -> Target (bypasses Proxy & traps!)'
    ];
    lastResult = accessMode === 'proxy' ? 'Proxy Layer Active' : 'Direct Target Bypass';
    liveCode = accessMode === 'proxy'
      ? '// Operations run through new Proxy(target, handler)'
      : '// Operations touch target directly (Proxy traps do NOT fire)';
    return getState();
  }

  function toggleTrap(trapName) {
    if (!ALL_TRAPS.includes(trapName)) return getState();
    enabledTraps[trapName] = !enabledTraps[trapName];
    error = null;
    lastBlocked = false;
    lastOp = 'toggle-trap';
    beforeSnapshot = snapshotTarget();
    afterSnapshot = beforeSnapshot;
    const stateLabel = enabledTraps[trapName] ? 'ENABLED' : 'DISABLED';
    executionLog = [
      `Trap "${trapName}" is now ${stateLabel}.`,
      enabledTraps[trapName]
        ? `Future ${trapName} calls on proxy will pass through handler.${trapName} + Reflect.`
        : `Future ${trapName} calls on proxy will forward directly to target.`
    ];
    lastResult = `${trapName}: ${stateLabel}`;
    liveCode = `// Active traps: [${ALL_TRAPS.filter((k) => enabledTraps[k]).join(', ')}]`;
    return getState();
  }

  function runGet(rawKey) {
    const key = String(rawKey ?? '').trim();
    if (!key) {
      error = {
        code: 'EMPTY_KEY',
        en: 'Enter a property key to read (e.g. scale, _secret, or missingKey).',
        km: 'សូមបញ្ចូលឈ្មោះ Property ដើម្បីអាន (ឧ. scale, _secret ឬ missingKey)។'
      };
      return getState();
    }
    error = null;
    lastBlocked = false;
    lastOp = 'get';
    lastKey = key;
    beforeSnapshot = snapshotTarget();
    executionLog = [];

    let val;
    if (accessMode === 'direct') {
      executionLog.push(`User Operation: target[${JSON.stringify(key)}] (Direct Access — Proxy bypassed)`);
      val = target[key];
      executionLog.push(`Target Object -> Result: ${JSON.stringify(val)}`);
      liveCode = `target[${JSON.stringify(key)}]; // ${JSON.stringify(val)} (no trap)`;
    } else {
      executionLog.push(`User Operation: proxy[${JSON.stringify(key)}]`);
      executionLog.push(enabledTraps.get ? 'Proxy -> forwards to Handler.get trap' : 'Proxy -> get trap disabled, forwards directly to Target');
      const proxy = buildProxy();
      val = proxy[key];
      executionLog.push(`Result returned to caller: ${JSON.stringify(val)}`);
      liveCode = `proxy[${JSON.stringify(key)}]; // ${JSON.stringify(val)}`;
    }

    afterSnapshot = snapshotTarget();
    lastResult = `get("${key}") -> ${JSON.stringify(val)}`;
    return getState();
  }

  function runSet(rawKey, rawValue) {
    const key = String(rawKey ?? '').trim();
    if (!key) {
      error = {
        code: 'EMPTY_KEY',
        en: 'Enter a property key to set (e.g. scale, color, or _secret).',
        km: 'សូមបញ្ចូលឈ្មោះ Property ដើម្បីកំណត់តម្លៃ (ឧ. scale, color ឬ _secret)។'
      };
      return getState();
    }
    const val = parseValueInput(rawValue);
    error = null;
    lastBlocked = false;
    lastOp = 'set';
    lastKey = key;
    beforeSnapshot = snapshotTarget();
    executionLog = [];

    if (accessMode === 'direct') {
      executionLog.push(`User Operation: target[${JSON.stringify(key)}] = ${JSON.stringify(val)} (Direct Access — validation bypassed!)`);
      target[key] = val;
      executionLog.push(`Target Object mutated directly without Handler.set validation.`);
      afterSnapshot = snapshotTarget();
      lastResult = `Direct set("${key}") = ${JSON.stringify(val)}`;
      liveCode = `target[${JSON.stringify(key)}] = ${JSON.stringify(val)}; // bypassed Proxy!`;
      return getState();
    }

    executionLog.push(`User Operation: proxy[${JSON.stringify(key)}] = ${JSON.stringify(val)}`);
    executionLog.push(enabledTraps.set ? 'Proxy -> forwards to Handler.set trap' : 'Proxy -> set trap disabled, forwards directly to Target');
    const proxy = buildProxy();
    try {
      proxy[key] = val;
      executionLog.push(`Target Object updated -> Result: true`);
      afterSnapshot = snapshotTarget();
      lastResult = `set("${key}", ${JSON.stringify(val)}) -> OK`;
      liveCode = `proxy[${JSON.stringify(key)}] = ${JSON.stringify(val)}; // Reflect.set -> true`;
    } catch (err) {
      lastBlocked = true;
      afterSnapshot = snapshotTarget();
      error = {
        code: 'SET_REJECTED',
        en: `Validation blocked write: ${err.message}`,
        km: `ការផ្ទៀងផ្ទាត់បានទប់ស្កាត់ការសរសេរ៖ ${err.message}`
      };
      lastResult = `BLOCKED: ${err.message}`;
      liveCode = `proxy[${JSON.stringify(key)}] = ${JSON.stringify(val)}; // throws TypeError`;
    }
    return getState();
  }

  function runHas(rawKey) {
    const key = String(rawKey ?? '').trim();
    if (!key) {
      error = {
        code: 'EMPTY_KEY',
        en: 'Enter a property key to test with `in` (e.g. _secret or role).',
        km: 'សូមបញ្ចូលឈ្មោះ Property ដើម្បីសាកល្បង `in` (ឧ. _secret ឬ role)។'
      };
      return getState();
    }
    error = null;
    lastBlocked = false;
    lastOp = 'has';
    lastKey = key;
    beforeSnapshot = snapshotTarget();
    executionLog = [];

    let exists;
    if (accessMode === 'direct') {
      executionLog.push(`User Operation: ${JSON.stringify(key)} in target (Direct Access)`);
      exists = key in target;
      executionLog.push(`Target Object -> Result: ${exists}`);
      liveCode = `${JSON.stringify(key)} in target; // ${exists} (no trap)`;
    } else {
      executionLog.push(`User Operation: ${JSON.stringify(key)} in proxy`);
      executionLog.push(enabledTraps.has ? 'Proxy -> forwards to Handler.has trap' : 'Proxy -> has trap disabled, forwards directly to Target');
      const proxy = buildProxy();
      exists = key in proxy;
      executionLog.push(`Result returned to caller: ${exists}`);
      liveCode = `${JSON.stringify(key)} in proxy; // ${exists}`;
    }

    afterSnapshot = snapshotTarget();
    lastResult = `("${key}" in ${accessMode === 'proxy' ? 'proxy' : 'target'}) -> ${exists}`;
    return getState();
  }

  function runDelete(rawKey) {
    const key = String(rawKey ?? '').trim();
    if (!key) {
      error = {
        code: 'EMPTY_KEY',
        en: 'Enter a property key to delete (e.g. role or _secret).',
        km: 'សូមបញ្ចូលឈ្មោះ Property ដើម្បីលុប (ឧ. role ឬ _secret)។'
      };
      return getState();
    }
    error = null;
    lastBlocked = false;
    lastOp = 'deleteProperty';
    lastKey = key;
    beforeSnapshot = snapshotTarget();
    executionLog = [];

    if (accessMode === 'direct') {
      executionLog.push(`User Operation: delete target[${JSON.stringify(key)}] (Direct Access — guard bypassed!)`);
      const ok = delete target[key];
      executionLog.push(`Target Object -> Result: ${ok}`);
      afterSnapshot = snapshotTarget();
      lastResult = `Direct delete("${key}") -> ${ok}`;
      liveCode = `delete target[${JSON.stringify(key)}]; // ${ok} (no trap)`;
      return getState();
    }

    executionLog.push(`User Operation: delete proxy[${JSON.stringify(key)}]`);
    executionLog.push(enabledTraps.deleteProperty ? 'Proxy -> forwards to Handler.deleteProperty trap' : 'Proxy -> deleteProperty trap disabled, forwards directly to Target');
    const proxy = buildProxy();
    try {
      const ok = delete proxy[key];
      executionLog.push(`Target Object updated -> Result: ${ok}`);
      afterSnapshot = snapshotTarget();
      lastResult = `delete proxy["${key}"] -> ${ok}`;
      liveCode = `delete proxy[${JSON.stringify(key)}]; // Reflect.deleteProperty -> ${ok}`;
    } catch (err) {
      lastBlocked = true;
      afterSnapshot = snapshotTarget();
      error = {
        code: 'DELETE_REJECTED',
        en: `Delete guard blocked removal: ${err.message}`,
        km: `ប្រព័ន្ធការពារបានទប់ស្កាត់ការលុប៖ ${err.message}`
      };
      lastResult = `BLOCKED: ${err.message}`;
      liveCode = `delete proxy[${JSON.stringify(key)}]; // throws TypeError`;
    }
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    error = null;
    beforeSnapshot = snapshotTarget();

    if (payload.target && typeof payload.target === 'object' && !Array.isArray(payload.target)) {
      const nextTarget = {};
      for (const [k, v] of Object.entries(payload.target).slice(0, 8)) {
        if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
          nextTarget[k] = v;
        }
      }
      if (Object.keys(nextTarget).length > 0) target = nextTarget;
    }

    if (Array.isArray(payload.activeTraps)) {
      ALL_TRAPS.forEach((tr) => {
        enabledTraps[tr] = payload.activeTraps.includes(tr);
      });
    }

    if (payload.accessMode === 'direct' || payload.accessMode === 'proxy') {
      accessMode = payload.accessMode;
    }

    lastOp = typeof payload.lastOp === 'string' ? payload.lastOp : 'sync';
    lastKey = typeof payload.lastKey === 'string' ? payload.lastKey : 'scale';
    lastBlocked = Boolean(payload.lastBlocked);
    lastResult = typeof payload.lastResult === 'string' && payload.lastResult ? payload.lastResult : 'Synced from editor';
    afterSnapshot = snapshotTarget();
    executionLog = Array.isArray(payload.log) && payload.log.length > 0
      ? payload.log.slice(0, 6).map((line) => String(line))
      : [`Synced from editor: ${lastOp}("${lastKey}") -> ${lastResult}`];
    liveCode = `sceneAPI.syncProxy({ lastOp: ${JSON.stringify(lastOp)}, lastKey: ${JSON.stringify(lastKey)} });`;
    return getState();
  }

  function reset() {
    initDefaults();
    return getState();
  }

  initDefaults();

  return {
    getState,
    get3DPayload,
    setAccessMode,
    toggleTrap,
    runGet,
    runSet,
    runHas,
    runDelete,
    syncFromCode,
    reset
  };
}

export function mountProxyVisualizer(hostEl, { getLang = () => 'en', onStateChange = null } = {}) {
  const engine = createProxyVisualizerEngine();

  function emitChange() {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  }

  function renderShell() {
    hostEl.innerHTML = `
      <div class="proxy-viz-card" data-proxy-viz>
        <div class="proxy-viz-header">
          <div>
            <h4 class="proxy-viz-title" data-i18n="proxyViz.title">${escapeHtml(t('proxyViz.title'))}</h4>
            <p class="proxy-viz-subtitle" data-i18n="proxyViz.subtitle">${escapeHtml(t('proxyViz.subtitle'))}</p>
          </div>
          <div class="proxy-viz-header-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-pv-action="reset" data-i18n="proxyViz.resetBtn">${escapeHtml(t('proxyViz.resetBtn'))}</button>
          </div>
        </div>

        <div class="proxy-viz-tabs-row">
          <div class="proxy-viz-tabs" role="tablist">
            <button type="button" class="proxy-viz-tab active" data-pv-mode="proxy" data-i18n="proxyViz.proxyModeTab">${escapeHtml(t('proxyViz.proxyModeTab'))}</button>
            <button type="button" class="proxy-viz-tab" data-pv-mode="direct" data-i18n="proxyViz.directModeTab">${escapeHtml(t('proxyViz.directModeTab'))}</button>
          </div>
          <span class="proxy-viz-return-badge" data-pv-result></span>
        </div>

        <div class="proxy-viz-traps-bar">
          <span class="proxy-viz-field-label" data-i18n="proxyViz.trapsLabel">${escapeHtml(t('proxyViz.trapsLabel'))}</span>
          <div class="proxy-viz-trap-toggles" data-pv-traps>
            <button type="button" class="proxy-viz-trap-chip active" data-pv-trap="get">get</button>
            <button type="button" class="proxy-viz-trap-chip active" data-pv-trap="set">set</button>
            <button type="button" class="proxy-viz-trap-chip active" data-pv-trap="has">has</button>
            <button type="button" class="proxy-viz-trap-chip active" data-pv-trap="deleteProperty">deleteProperty</button>
          </div>
        </div>

        <div class="proxy-viz-controls">
          <input type="text" class="proxy-viz-input" data-pv-key placeholder="${escapeHtml(t('proxyViz.keyPlaceholder'))}" value="scale" />
          <input type="text" class="proxy-viz-input" data-pv-val placeholder="${escapeHtml(t('proxyViz.valPlaceholder'))}" value="2.5" />
          <div class="proxy-viz-btn-group">
            <button type="button" class="btn btn-primary btn-sm" data-pv-action="get" data-i18n="proxyViz.getBtn">${escapeHtml(t('proxyViz.getBtn'))}</button>
            <button type="button" class="btn btn-primary btn-sm" data-pv-action="set" data-i18n="proxyViz.setBtn">${escapeHtml(t('proxyViz.setBtn'))}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-pv-action="has" data-i18n="proxyViz.hasBtn">${escapeHtml(t('proxyViz.hasBtn'))}</button>
            <button type="button" class="btn btn-secondary btn-sm" data-pv-action="delete" data-i18n="proxyViz.deleteBtn">${escapeHtml(t('proxyViz.deleteBtn'))}</button>
          </div>
        </div>

        <div class="proxy-viz-error" data-pv-error hidden></div>

        <div class="proxy-viz-pipeline" data-pv-pipeline></div>

        <div class="proxy-viz-panels-grid">
          <div class="proxy-viz-panel">
            <span class="proxy-viz-field-label" data-i18n="proxyViz.targetLabel">${escapeHtml(t('proxyViz.targetLabel'))}</span>
            <div class="proxy-viz-kv-list" data-pv-target></div>
          </div>
          <div class="proxy-viz-panel">
            <span class="proxy-viz-field-label" data-i18n="proxyViz.logLabel">${escapeHtml(t('proxyViz.logLabel'))}</span>
            <ol class="proxy-viz-log-list" data-pv-log></ol>
          </div>
        </div>

        <div class="proxy-viz-diff-grid">
          <div class="proxy-viz-diff-box">
            <span class="proxy-viz-field-label" data-i18n="proxyViz.beforeLabel">${escapeHtml(t('proxyViz.beforeLabel'))}</span>
            <code class="proxy-viz-diff-code" data-pv-before></code>
          </div>
          <div class="proxy-viz-diff-box">
            <span class="proxy-viz-field-label" data-i18n="proxyViz.afterLabel">${escapeHtml(t('proxyViz.afterLabel'))}</span>
            <code class="proxy-viz-diff-code" data-pv-after></code>
          </div>
        </div>

        <div class="proxy-viz-code-bar">
          <span class="proxy-viz-field-label" data-i18n="proxyViz.liveCodeLabel">${escapeHtml(t('proxyViz.liveCodeLabel'))}</span>
          <code class="proxy-viz-live-code" data-pv-code></code>
        </div>
      </div>
    `;

    hostEl.addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-pv-mode]');
      if (modeBtn) {
        engine.setAccessMode(modeBtn.dataset.pvMode);
        renderState();
        emitChange();
        return;
      }

      const trapBtn = e.target.closest('[data-pv-trap]');
      if (trapBtn) {
        engine.toggleTrap(trapBtn.dataset.pvTrap);
        renderState();
        emitChange();
        return;
      }

      const actionBtn = e.target.closest('[data-pv-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.pvAction;
      const keyInput = hostEl.querySelector('[data-pv-key]');
      const valInput = hostEl.querySelector('[data-pv-val]');

      if (action === 'reset') {
        engine.reset();
      } else if (action === 'get') {
        engine.runGet(keyInput?.value ?? '');
      } else if (action === 'set') {
        engine.runSet(keyInput?.value ?? '', valInput?.value ?? '');
      } else if (action === 'has') {
        engine.runHas(keyInput?.value ?? '');
      } else if (action === 'delete') {
        engine.runDelete(keyInput?.value ?? '');
      }

      renderState();
      emitChange();
    });
  }

  function renderState() {
    const st = engine.getState();
    const lang = getLang();

    hostEl.querySelectorAll('[data-pv-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pvMode === st.accessMode);
    });

    hostEl.querySelectorAll('[data-pv-trap]').forEach((btn) => {
      const trapName = btn.dataset.pvTrap;
      btn.classList.toggle('active', Boolean(st.enabledTraps[trapName]));
    });

    const resultEl = hostEl.querySelector('[data-pv-result]');
    if (resultEl) {
      resultEl.textContent = st.lastResult;
      resultEl.classList.toggle('is-blocked', st.lastBlocked);
    }

    const errEl = hostEl.querySelector('[data-pv-error]');
    if (errEl) {
      if (st.error) {
        errEl.hidden = false;
        errEl.textContent = st.error[lang] || st.error.en;
      } else {
        errEl.hidden = true;
        errEl.textContent = '';
      }
    }

    const pipeEl = hostEl.querySelector('[data-pv-pipeline]');
    if (pipeEl) {
      const steps = st.accessMode === 'proxy'
        ? [
            { label: `Op: ${st.lastOp}`, active: true },
            { label: 'Proxy', active: true },
            { label: st.enabledTraps[st.lastOp] ? `Handler.${st.lastOp}` : 'Handler (pass-through)', active: Boolean(st.enabledTraps[st.lastOp]) },
            { label: st.lastBlocked ? 'Blocked!' : 'Reflect', active: !st.lastBlocked, blocked: st.lastBlocked },
            { label: 'Target', active: !st.lastBlocked }
          ]
        : [
            { label: `Op: ${st.lastOp}`, active: true },
            { label: 'Direct Target (Proxy Bypassed)', active: true }
          ];

      pipeEl.innerHTML = steps
        .map(
          (step, i) =>
            `<span class="proxy-viz-pipe-node ${step.active ? 'is-active' : ''} ${step.blocked ? 'is-blocked' : ''}">${escapeHtml(step.label)}</span>` +
            (i < steps.length - 1 ? '<span class="proxy-viz-arrow">-&gt;</span>' : '')
        )
        .join('');
    }

    const targetEl = hostEl.querySelector('[data-pv-target]');
    if (targetEl) {
      targetEl.innerHTML = st.targetEntries
        .map(
          (entry) => `
            <div class="proxy-viz-kv-row ${entry.isPrivate ? 'is-private' : ''}">
              <span class="proxy-viz-kv-key">${escapeHtml(entry.key)}</span>
              <span class="proxy-viz-kv-val">${escapeHtml(JSON.stringify(entry.value))}</span>
            </div>
          `
        )
        .join('');
    }

    const logEl = hostEl.querySelector('[data-pv-log]');
    if (logEl) {
      logEl.innerHTML = st.executionLog
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join('');
    }

    const beforeEl = hostEl.querySelector('[data-pv-before]');
    if (beforeEl) beforeEl.textContent = st.beforeSnapshot;

    const afterEl = hostEl.querySelector('[data-pv-after]');
    if (afterEl) afterEl.textContent = st.afterSnapshot;

    const codeEl = hostEl.querySelector('[data-pv-code]');
    if (codeEl) codeEl.textContent = st.liveCode;
  }

  function updateLanguage() {
    hostEl.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    const keyInput = hostEl.querySelector('[data-pv-key]');
    if (keyInput) keyInput.placeholder = t('proxyViz.keyPlaceholder');
    const valInput = hostEl.querySelector('[data-pv-val]');
    if (valInput) valInput.placeholder = t('proxyViz.valPlaceholder');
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
