/**
 * JS3D Studio — Stage 18 Interactive Iterators & Generators Visualizer
 * Real JavaScript execution across 4 modes:
 *   1. Custom Iterator ([Symbol.iterator]() + next())
 *   2. Generator Function (function* + yield pause/resume)
 *   3. Delegation (yield* into sub-generator)
 *   4. Async Iterator (async function* + await next() / for await...of)
 * Includes Before/After snapshots, live { value, done } display, execution log,
 * live code preview, bilingual EN/KM support, syncFromCode(), and 3D payload sync.
 */

import { t } from '../language.js';

const DEFAULT_ITEMS = ['cube', 'orb', 'cone', 'ring'];

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function parseItemList(raw) {
  const parts = String(raw ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);
  return parts.length > 0 ? parts : DEFAULT_ITEMS.slice();
}

export function createIteratorVisualizerEngine() {
  let mode = 'custom'; // 'custom' | 'generator' | 'delegate' | 'async'
  let sourceItems = DEFAULT_ITEMS.slice();
  let activeIterator = null;
  let stepCount = 0;
  let currentValue = undefined;
  let done = false;
  let status = 'ready'; // 'ready' | 'suspended' | 'completed'
  let emitted = [];
  let error = null;
  let beforeSnapshot = '';
  let afterSnapshot = '';
  let liveCode = '';
  let executionLog = [];

  function snapshotState() {
    return JSON.stringify({
      mode,
      step: stepCount,
      value: currentValue === undefined ? 'undefined' : currentValue,
      done,
      status,
      emitted
    });
  }

  function buildIterator() {
    const items = sourceItems.slice();

    if (mode === 'custom') {
      const iterable = {
        [Symbol.iterator]() {
          let idx = 0;
          return {
            next() {
              if (idx < items.length) {
                const value = items[idx++];
                return { value, done: false };
              }
              return { value: undefined, done: true };
            }
          };
        }
      };
      return iterable[Symbol.iterator]();
    }

    if (mode === 'generator') {
      function* sceneGenerator(list) {
        for (let i = 0; i < list.length; i += 1) {
          yield `${list[i]}#${i + 1}`;
        }
      }
      return sceneGenerator(items);
    }

    if (mode === 'delegate') {
      const mid = Math.max(1, Math.ceil(items.length / 2));
      const firstHalf = items.slice(0, mid);
      const secondHalf = items.slice(mid);

      function* subGen(list) {
        for (const item of list) {
          yield `sub:${item}`;
        }
      }
      function* mainGen() {
        for (const item of firstHalf) {
          yield `main:${item}`;
        }
        yield* subGen(secondHalf);
      }
      return mainGen();
    }

    // Async Iterator (async function*)
    async function* asyncSceneStream(list) {
      for (let i = 0; i < list.length; i += 1) {
        const val = await Promise.resolve(`async:${list[i]}`);
        yield val;
      }
    }
    return asyncSceneStream(items);
  }

  function initMode(nextMode = mode, nextItems = sourceItems) {
    mode = ['custom', 'generator', 'delegate', 'async'].includes(nextMode) ? nextMode : 'custom';
    sourceItems = Array.isArray(nextItems) && nextItems.length > 0 ? nextItems.slice(0, 6) : DEFAULT_ITEMS.slice();
    activeIterator = buildIterator();
    stepCount = 0;
    currentValue = undefined;
    done = false;
    status = 'ready';
    emitted = [];
    error = null;
    beforeSnapshot = snapshotState();
    afterSnapshot = beforeSnapshot;

    const codeByMode = {
      custom: `const iter = customIterable[Symbol.iterator](); // ready (${sourceItems.length} items)`,
      generator: `const gen = sceneGenerator(${JSON.stringify(sourceItems)}); // suspended before 1st yield`,
      delegate: `function* mainGen() { yield "main:..."; yield* subGen(...); }`,
      async: `const stream = asyncSceneStream(${JSON.stringify(sourceItems)}); // await stream.next()`
    };
    liveCode = codeByMode[mode];
    executionLog = [
      `Initialized "${mode}" iterator for [${sourceItems.join(', ')}].`,
      'Click "Step next()" to pull one { value, done } result at a time.'
    ];
  }

  function getState() {
    return {
      mode,
      sourceItems: sourceItems.slice(),
      stepCount,
      currentValue,
      done,
      status,
      emitted: emitted.slice(),
      error,
      beforeSnapshot,
      afterSnapshot,
      liveCode,
      executionLog: executionLog.slice()
    };
  }

  function get3DPayload() {
    const st = getState();
    return {
      mode: st.mode,
      sourceItems: st.sourceItems,
      stepCount: st.stepCount,
      currentValue: st.currentValue === undefined ? null : String(st.currentValue),
      done: st.done,
      status: st.status,
      emitted: st.emitted.map((v) => String(v))
    };
  }

  function setMode(nextMode) {
    initMode(nextMode, sourceItems);
    return getState();
  }

  function setSourceFromInput(rawText) {
    const parsed = parseItemList(rawText);
    initMode(mode, parsed);
    return getState();
  }

  function stepNextSync() {
    if (mode === 'async') {
      return stepNextAsync();
    }
    error = null;
    beforeSnapshot = snapshotState();
    const res = activeIterator.next();
    stepCount += 1;
    currentValue = res.value;
    done = Boolean(res.done);

    if (done) {
      status = 'completed';
      executionLog.push(`Step ${stepCount}: next() -> { value: undefined, done: true } (Completed)`);
      liveCode = `iter.next(); // { value: undefined, done: true }`;
    } else {
      status = 'suspended';
      emitted.push(res.value);
      const verb = mode === 'delegate' && String(res.value).startsWith('sub:')
        ? 'yield* delegated'
        : (mode === 'generator' ? 'yield paused' : 'next() returned');
      executionLog.push(`Step ${stepCount}: ${verb} -> { value: ${JSON.stringify(res.value)}, done: false }`);
      liveCode = `iter.next(); // { value: ${JSON.stringify(res.value)}, done: false }`;
    }

    afterSnapshot = snapshotState();
    return getState();
  }

  async function stepNextAsync() {
    error = null;
    beforeSnapshot = snapshotState();
    const res = await activeIterator.next();
    stepCount += 1;
    currentValue = res.value;
    done = Boolean(res.done);

    if (done) {
      status = 'completed';
      executionLog.push(`Step ${stepCount}: await stream.next() -> { value: undefined, done: true } (Stream Done)`);
      liveCode = `await stream.next(); // { value: undefined, done: true }`;
    } else {
      status = 'suspended';
      emitted.push(res.value);
      executionLog.push(`Step ${stepCount}: await stream.next() -> { value: ${JSON.stringify(res.value)}, done: false }`);
      liveCode = `await stream.next(); // { value: ${JSON.stringify(res.value)}, done: false }`;
    }

    afterSnapshot = snapshotState();
    return getState();
  }

  async function runAll() {
    error = null;
    beforeSnapshot = snapshotState();

    if (done) {
      initMode(mode, sourceItems);
      beforeSnapshot = snapshotState();
    }

    if (mode === 'async') {
      executionLog.push('Running: for await (const item of asyncStream) { ... }');
      for await (const val of activeIterator) {
        stepCount += 1;
        currentValue = val;
        done = false;
        emitted.push(val);
        executionLog.push(`for await -> received ${JSON.stringify(val)}`);
      }
      stepCount += 1;
      currentValue = undefined;
      done = true;
      status = 'completed';
      executionLog.push('for await...of completed -> { value: undefined, done: true }');
      liveCode = `for await (const x of asyncStream) { out.push(x); } // [${emitted.map((v) => JSON.stringify(v)).join(', ')}]`;
    } else {
      executionLog.push('Running: for (const item of iterable) { ... }');
      let safety = 0;
      while (!done && safety < 20) {
        safety += 1;
        const res = activeIterator.next();
        stepCount += 1;
        currentValue = res.value;
        done = Boolean(res.done);
        if (!done) {
          emitted.push(res.value);
          executionLog.push(`for...of -> received ${JSON.stringify(res.value)}`);
        }
      }
      status = 'completed';
      executionLog.push('for...of completed -> { value: undefined, done: true }');
      liveCode = `[...iterable]; // [${emitted.map((v) => JSON.stringify(v)).join(', ')}]`;
    }

    afterSnapshot = snapshotState();
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    error = null;
    beforeSnapshot = snapshotState();

    if (['custom', 'generator', 'delegate', 'async'].includes(payload.mode)) {
      mode = payload.mode;
    }
    if (Array.isArray(payload.sourceItems) && payload.sourceItems.length > 0) {
      sourceItems = payload.sourceItems.slice(0, 6).map((v) => String(v));
    }
    activeIterator = buildIterator();
    emitted = Array.isArray(payload.emitted) ? payload.emitted.slice(0, 8).map((v) => String(v)) : [];
    stepCount = Number.isFinite(Number(payload.stepCount)) ? Number(payload.stepCount) : emitted.length;
    currentValue = payload.currentValue !== undefined && payload.currentValue !== null ? payload.currentValue : (emitted.length ? emitted[emitted.length - 1] : undefined);
    done = Boolean(payload.done);
    status = payload.status || (done ? 'completed' : (emitted.length > 0 ? 'suspended' : 'ready'));
    afterSnapshot = snapshotState();
    executionLog = Array.isArray(payload.log) && payload.log.length > 0
      ? payload.log.slice(0, 6).map((l) => String(l))
      : [`Synced from editor (${mode}): emitted [${emitted.join(', ')}], done=${done}`];
    liveCode = `sceneAPI.syncIterator({ mode: ${JSON.stringify(mode)}, done: ${done} });`;
    return getState();
  }

  function reset() {
    initMode(mode, sourceItems);
    return getState();
  }

  initMode('custom', DEFAULT_ITEMS);

  return {
    getState,
    get3DPayload,
    setMode,
    setSourceFromInput,
    stepNextSync,
    stepNextAsync,
    runAll,
    syncFromCode,
    reset
  };
}

export function mountIteratorVisualizer(hostEl, { getLang = () => 'en', onStateChange = null } = {}) {
  const engine = createIteratorVisualizerEngine();

  function emitChange() {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  }

  function renderShell() {
    hostEl.innerHTML = `
      <div class="iter-viz-card" data-iter-viz>
        <div class="iter-viz-header">
          <div>
            <h4 class="iter-viz-title" data-i18n="iterViz.title">${escapeHtml(t('iterViz.title'))}</h4>
            <p class="iter-viz-subtitle" data-i18n="iterViz.subtitle">${escapeHtml(t('iterViz.subtitle'))}</p>
          </div>
          <div class="iter-viz-header-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-iv-action="reset" data-i18n="iterViz.resetBtn">${escapeHtml(t('iterViz.resetBtn'))}</button>
          </div>
        </div>

        <div class="iter-viz-tabs-row">
          <div class="iter-viz-tabs" role="tablist">
            <button type="button" class="iter-viz-tab active" data-iv-mode="custom" data-i18n="iterViz.customTab">${escapeHtml(t('iterViz.customTab'))}</button>
            <button type="button" class="iter-viz-tab" data-iv-mode="generator" data-i18n="iterViz.genTab">${escapeHtml(t('iterViz.genTab'))}</button>
            <button type="button" class="iter-viz-tab" data-iv-mode="delegate" data-i18n="iterViz.delegateTab">${escapeHtml(t('iterViz.delegateTab'))}</button>
            <button type="button" class="iter-viz-tab" data-iv-mode="async" data-i18n="iterViz.asyncTab">${escapeHtml(t('iterViz.asyncTab'))}</button>
          </div>
          <span class="iter-viz-status-badge" data-iv-status></span>
        </div>

        <div class="iter-viz-controls">
          <input type="text" class="iter-viz-input" data-iv-items placeholder="${escapeHtml(t('iterViz.itemsPlaceholder'))}" value="cube, orb, cone, ring" />
          <div class="iter-viz-btn-group">
            <button type="button" class="btn btn-secondary btn-sm" data-iv-action="apply" data-i18n="iterViz.applyBtn">${escapeHtml(t('iterViz.applyBtn'))}</button>
            <button type="button" class="btn btn-primary btn-sm" data-iv-action="next" data-i18n="iterViz.nextBtn">${escapeHtml(t('iterViz.nextBtn'))}</button>
            <button type="button" class="btn btn-primary btn-sm" data-iv-action="runAll" data-i18n="iterViz.runAllBtn">${escapeHtml(t('iterViz.runAllBtn'))}</button>
          </div>
        </div>

        <div class="iter-viz-result-bar" data-iv-result-bar>
          <span class="iter-viz-field-label" data-i18n="iterViz.resultLabel">${escapeHtml(t('iterViz.resultLabel'))}</span>
          <code class="iter-viz-result-code" data-iv-result></code>
        </div>

        <div class="iter-viz-panels-grid">
          <div class="iter-viz-panel">
            <span class="iter-viz-field-label" data-i18n="iterViz.sequenceLabel">${escapeHtml(t('iterViz.sequenceLabel'))}</span>
            <div class="iter-viz-pills" data-iv-emitted></div>
          </div>
          <div class="iter-viz-panel">
            <span class="iter-viz-field-label" data-i18n="iterViz.logLabel">${escapeHtml(t('iterViz.logLabel'))}</span>
            <ol class="iter-viz-log-list" data-iv-log></ol>
          </div>
        </div>

        <div class="iter-viz-diff-grid">
          <div class="iter-viz-diff-box">
            <span class="iter-viz-field-label" data-i18n="iterViz.beforeLabel">${escapeHtml(t('iterViz.beforeLabel'))}</span>
            <code class="iter-viz-diff-code" data-iv-before></code>
          </div>
          <div class="iter-viz-diff-box">
            <span class="iter-viz-field-label" data-i18n="iterViz.afterLabel">${escapeHtml(t('iterViz.afterLabel'))}</span>
            <code class="iter-viz-diff-code" data-iv-after></code>
          </div>
        </div>

        <div class="iter-viz-code-bar">
          <span class="iter-viz-field-label" data-i18n="iterViz.liveCodeLabel">${escapeHtml(t('iterViz.liveCodeLabel'))}</span>
          <code class="iter-viz-live-code" data-iv-code></code>
        </div>
      </div>
    `;

    hostEl.addEventListener('click', async (e) => {
      const modeBtn = e.target.closest('[data-iv-mode]');
      if (modeBtn) {
        engine.setMode(modeBtn.dataset.ivMode);
        renderState();
        emitChange();
        return;
      }

      const actionBtn = e.target.closest('[data-iv-action]');
      if (!actionBtn) return;
      const action = actionBtn.dataset.ivAction;
      const itemsInput = hostEl.querySelector('[data-iv-items]');

      if (action === 'reset') {
        engine.reset();
      } else if (action === 'apply') {
        engine.setSourceFromInput(itemsInput?.value ?? '');
      } else if (action === 'next') {
        await engine.stepNextSync();
      } else if (action === 'runAll') {
        await engine.runAll();
      }

      renderState();
      emitChange();
    });
  }

  function renderState() {
    const st = engine.getState();

    hostEl.querySelectorAll('[data-iv-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.ivMode === st.mode);
    });

    const statusEl = hostEl.querySelector('[data-iv-status]');
    if (statusEl) {
      const keyMap = {
        ready: 'iterViz.statusReady',
        suspended: 'iterViz.statusSuspended',
        completed: 'iterViz.statusCompleted'
      };
      statusEl.textContent = t(keyMap[st.status] || 'iterViz.statusReady');
      statusEl.className = `iter-viz-status-badge is-${st.status}`;
    }

    const resEl = hostEl.querySelector('[data-iv-result]');
    if (resEl) {
      const valText = st.currentValue === undefined ? 'undefined' : JSON.stringify(st.currentValue);
      resEl.textContent = `{ value: ${valText}, done: ${st.done} }  (step #${st.stepCount})`;
    }

    const emittedEl = hostEl.querySelector('[data-iv-emitted]');
    if (emittedEl) {
      if (st.emitted.length === 0) {
        emittedEl.innerHTML = `<span class="iter-viz-empty">${escapeHtml(t('iterViz.emptyEmitted'))}</span>`;
      } else {
        emittedEl.innerHTML = st.emitted
          .map(
            (item, idx) =>
              `<span class="iter-viz-pill ${idx === st.emitted.length - 1 ? 'is-latest' : ''}">${escapeHtml(item)}</span>`
          )
          .join('');
      }
    }

    const logEl = hostEl.querySelector('[data-iv-log]');
    if (logEl) {
      logEl.innerHTML = st.executionLog.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
    }

    const beforeEl = hostEl.querySelector('[data-iv-before]');
    if (beforeEl) beforeEl.textContent = st.beforeSnapshot;

    const afterEl = hostEl.querySelector('[data-iv-after]');
    if (afterEl) afterEl.textContent = st.afterSnapshot;

    const codeEl = hostEl.querySelector('[data-iv-code]');
    if (codeEl) codeEl.textContent = st.liveCode;
  }

  function updateLanguage() {
    hostEl.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    const itemsInput = hostEl.querySelector('[data-iv-items]');
    if (itemsInput) itemsInput.placeholder = t('iterViz.itemsPlaceholder');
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
