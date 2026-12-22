/**
 * JS3D Studio — Phase 4.2 Interactive DOM & Browser Visualizer
 * Supports 4 integrated tabs matching the 12 DOM & Browser stages:
 *   1. tree    — Interactive DOM Tree Explorer + live HTML/CSS/selector playground
 *   2. events  — Event Bubbling, Capturing & Event Delegation visualizer
 *   3. storage — Browser Storage (localStorage/sessionStorage JSON) & Form Validation playground
 *   4. fetch   — Fetch API & HTTP Request/Response + AbortController demonstration
 * Synchronizes with the shared Three.js LessonThreeStage via onStateChange(payload).
 */

import { t } from '../language.js';

export const DOM_VIZ_MODES = ['tree', 'events', 'storage', 'fetch'];

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function getDefaultDomModeForLesson(lessonId = '') {
  if (lessonId === 'dom-stage-06' || lessonId === 'dom-stage-07') return 'events';
  if (lessonId === 'dom-stage-08' || lessonId === 'dom-stage-10') return 'storage';
  if (lessonId === 'dom-stage-11') return 'fetch';
  return 'tree';
}

export function createDomVisualizerEngine(initialMode = 'tree') {
  let mode = DOM_VIZ_MODES.includes(initialMode) ? initialMode : 'tree';
  let nextNodeId = 4;
  let nodes = [
    { id: 'n1', tag: 'h2', className: 'title', text: 'JS3D Studio', parentId: 'root', highlight: false },
    { id: 'n2', tag: 'p', className: 'desc', text: 'Interactive DOM Tree', parentId: 'root', highlight: false },
    { id: 'n3', tag: 'button', className: 'btn-primary', text: 'Click Me', parentId: 'root', highlight: false }
  ];
  let selectedId = 'n1';
  let selectorQuery = '.btn-primary';
  let eventStopPropagation = false;
  let eventPhaseLog = [];
  let activeEventPhase = 'idle'; // 'idle' | 'capture' | 'target' | 'bubble'
  let delegatedClicks = 0;

  let storageEntries = {
    theme: 'dark',
    lang: 'en',
    lastStage: 'dom-stage-10'
  };
  let fetchMethod = 'GET';
  let fetchStatus = 'idle'; // 'idle' | 'ok' | 'error' | 'aborted'
  let fetchResponse = null;
  let log = ['DOM Visualizer ready. Inspect nodes, test selectors, or switch tabs.'];

  function addLog(msg) {
    log.push(msg);
    if (log.length > 12) log = log.slice(-12);
  }

  function setMode(nextMode) {
    if (DOM_VIZ_MODES.includes(nextMode)) {
      mode = nextMode;
      addLog(`Switched DOM Visualizer tab to "${mode}".`);
    }
    return getState();
  }

  function addNode(tag = 'div', text = 'New Element', className = 'item') {
    const cleanTag = ['div', 'p', 'span', 'li', 'button', 'h3'].includes(String(tag).toLowerCase())
      ? String(tag).toLowerCase()
      : 'div';
    const cleanText = String(text ?? '').trim() || 'New Element';
    const cleanClass = String(className ?? '').trim().replace(/[^a-zA-Z0-9_-]/g, '') || 'item';
    const node = {
      id: `n${nextNodeId++}`,
      tag: cleanTag,
      className: cleanClass,
      text: cleanText,
      parentId: 'root',
      highlight: true
    };
    nodes.forEach((n) => { n.highlight = false; });
    nodes.push(node);
    selectedId = node.id;
    addLog(`document.createElement("${cleanTag}") -> appended #${node.id} (.${cleanClass}).`);
    return getState();
  }

  function removeSelectedNode() {
    if (nodes.length <= 1) {
      addLog('Kept last remaining child node so the tree stays visible.');
      return getState();
    }
    const idx = nodes.findIndex((n) => n.id === selectedId);
    if (idx === -1) return getState();
    const [removed] = nodes.splice(idx, 1);
    selectedId = nodes[Math.max(0, idx - 1)].id;
    addLog(`Removed <${removed.tag} class="${removed.className}"> from #app container.`);
    return getState();
  }

  function selectNode(id) {
    const target = nodes.find((n) => n.id === id);
    if (!target) return getState();
    selectedId = target.id;
    nodes.forEach((n) => { n.highlight = n.id === target.id; });
    addLog(`Selected <${target.tag} class="${target.className}"> ("${target.text}").`);
    return getState();
  }

  function updateSelectedText(nextText) {
    const target = nodes.find((n) => n.id === selectedId);
    if (!target) return getState();
    target.text = String(nextText ?? '').trim() || target.text;
    addLog(`el.textContent = "${target.text}" on <${target.tag}>.`);
    return getState();
  }

  function querySelectorMatch(selector) {
    selectorQuery = String(selector ?? '').trim();
    let matchCount = 0;
    nodes.forEach((n) => {
      let matched = false;
      if (selectorQuery.startsWith('.')) {
        matched = n.className === selectorQuery.slice(1);
      } else if (selectorQuery.startsWith('#')) {
        matched = n.id === selectorQuery.slice(1);
      } else if (selectorQuery) {
        matched = n.tag === selectorQuery.toLowerCase();
      }
      n.highlight = matched;
      if (matched) matchCount += 1;
    });
    addLog(`document.querySelectorAll("${selectorQuery}") -> ${matchCount} match(es).`);
    return getState();
  }

  function triggerEventFlow(targetName = 'button', stopProp = eventStopPropagation) {
    eventStopPropagation = Boolean(stopProp);
    delegatedClicks += 1;
    eventPhaseLog = [
      '1. Capturing: document -> #app-parent',
      `2. Target: <${targetName}> fired (click #${delegatedClicks})`
    ];
    if (eventStopPropagation) {
      activeEventPhase = 'target';
      eventPhaseLog.push('3. Bubbling stopped via event.stopPropagation()');
      addLog(`Click on <${targetName}> stopped at Target phase.`);
    } else {
      activeEventPhase = 'bubble';
      eventPhaseLog.push('3. Bubbling: <card> -> #app-parent (delegated handler matched!)');
      addLog(`Click on <${targetName}> bubbled through #app-parent.`);
    }
    return getState();
  }

  function setStorageItem(key, value) {
    const k = String(key ?? '').trim();
    if (!k) {
      addLog('Storage key cannot be empty.');
      return getState();
    }
    storageEntries[k] = String(value ?? '');
    addLog(`localStorage.setItem("${k}", ${JSON.stringify(storageEntries[k])});`);
    return getState();
  }

  function removeStorageItem(key) {
    const k = String(key ?? '').trim();
    if (k in storageEntries) {
      delete storageEntries[k];
      addLog(`localStorage.removeItem("${k}");`);
    }
    return getState();
  }

  function runFetchDemo(scenario = 'ok') {
    if (scenario === 'abort') {
      fetchStatus = 'aborted';
      fetchResponse = { ok: false, status: 0, error: 'AbortError: Request cancelled by AbortController' };
      addLog('fetch("/api/lessons", { signal }) -> AbortError (cancelled cleanly).');
    } else if (scenario === '404') {
      fetchStatus = 'error';
      fetchResponse = { ok: false, status: 404, statusText: 'Not Found', body: { error: 'Stage not found' } };
      addLog('fetch("/api/missing") -> HTTP 404 (remember: fetch only rejects on network failure; check response.ok!).');
    } else {
      fetchStatus = 'ok';
      fetchResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
        headers: { 'content-type': 'application/json' },
        body: { track: 'dom', stages: 12, status: 'unlocked' }
      };
      addLog(`fetch("/api/dom-track", { method: "${fetchMethod}" }) -> 200 OK JSON parsed.`);
    }
    return getState();
  }

  function reset() {
    nextNodeId = 4;
    nodes = [
      { id: 'n1', tag: 'h2', className: 'title', text: 'JS3D Studio', parentId: 'root', highlight: false },
      { id: 'n2', tag: 'p', className: 'desc', text: 'Interactive DOM Tree', parentId: 'root', highlight: false },
      { id: 'n3', tag: 'button', className: 'btn-primary', text: 'Click Me', parentId: 'root', highlight: false }
    ];
    selectedId = 'n1';
    activeEventPhase = 'idle';
    eventPhaseLog = [];
    delegatedClicks = 0;
    fetchStatus = 'idle';
    fetchResponse = null;
    log = ['DOM Visualizer reset to initial tree.'];
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    if (DOM_VIZ_MODES.includes(payload.mode)) mode = payload.mode;
    if (Array.isArray(payload.nodes) && payload.nodes.length > 0) {
      nodes = payload.nodes.slice(0, 8).map((n, idx) => ({
        id: String(n.id || `c${idx + 1}`),
        tag: String(n.tag || 'div'),
        className: String(n.className || 'node'),
        text: String(n.text || n.tag || 'Node'),
        parentId: 'root',
        highlight: Boolean(n.highlight)
      }));
      selectedId = nodes[0].id;
    }
    if (typeof payload.eventPhase === 'string') {
      activeEventPhase = payload.eventPhase;
    }
    if (Array.isArray(payload.log) && payload.log.length > 0) {
      log = payload.log.slice(-10).map(String);
    } else {
      addLog('Synced from lesson code via sceneAPI.syncDom().');
    }
    return getState();
  }

  function get3DPayload() {
    return {
      mode,
      nodes: nodes.map((n) => ({
        id: n.id,
        tag: n.tag,
        className: n.className,
        text: n.text,
        highlight: n.highlight || n.id === selectedId
      })),
      selectedId,
      eventPhase: activeEventPhase,
      nodeCount: nodes.length
    };
  }

  function getState() {
    return {
      mode,
      nodes: nodes.map((n) => ({ ...n })),
      selectedId,
      selectorQuery,
      eventStopPropagation,
      eventPhaseLog: eventPhaseLog.slice(),
      activeEventPhase,
      delegatedClicks,
      storageEntries: { ...storageEntries },
      fetchMethod,
      fetchStatus,
      fetchResponse,
      log: log.slice()
    };
  }

  return {
    setMode,
    addNode,
    removeSelectedNode,
    selectNode,
    updateSelectedText,
    querySelectorMatch,
    triggerEventFlow,
    setStorageItem,
    removeStorageItem,
    runFetchDemo,
    reset,
    syncFromCode,
    get3DPayload,
    getState
  };
}

export function mountDomVisualizer(host, options = {}) {
  const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;
  const initialMode = getDefaultDomModeForLesson(options.lessonId || '');
  const engine = createDomVisualizerEngine(initialMode);
  let destroyed = false;
  let draftSelector = '.btn-primary';
  let draftNodeText = 'Updated Text';
  let draftKey = 'username';
  let draftVal = 'Sokha';

  function notify3D() {
    if (onStateChange && !destroyed) {
      onStateChange(engine.get3DPayload());
    }
  }

  function render() {
    if (!host || destroyed) return;
    const st = engine.getState();
    const tabLabels = {
      tree: t('domViz.tabTree'),
      events: t('domViz.tabEvents'),
      storage: t('domViz.tabStorage'),
      fetch: t('domViz.tabFetch')
    };

    const htmlPreview = `<div id="app">\n${st.nodes
      .map((n) => `  <${n.tag} class="${n.className}">${n.text}</${n.tag}>`)
      .join('\n')}\n</div>`;

    let bodyHtml = '';
    if (st.mode === 'tree') {
      bodyHtml = `
        <div class="dom-viz-controls">
          <input type="text" class="dom-viz-input" id="dom-selector-input" value="${escapeHtml(draftSelector)}" placeholder=".btn-primary / button / #n1" />
          <button type="button" class="btn btn-primary btn-sm" data-dom-action="query">${escapeHtml(t('domViz.queryBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dom-action="addNode">${escapeHtml(t('domViz.addNodeBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dom-action="removeNode">${escapeHtml(t('domViz.removeNodeBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dom-action="reset">${escapeHtml(t('domViz.resetBtn'))}</button>
        </div>

        <div class="dom-viz-grid">
          <div class="dom-viz-panel">
            <div class="dom-viz-panel-head"><strong>${escapeHtml(t('domViz.treeLabel'))}</strong><span class="mono-meta">${st.nodes.length} nodes</span></div>
            <div class="dom-viz-tree">
              <div class="dom-viz-root-node">&lt;div id="app"&gt;</div>
              <div class="dom-viz-children">
                ${st.nodes.map((n) => `
                  <button type="button" class="dom-viz-node-btn ${n.id === st.selectedId ? 'is-selected' : ''} ${n.highlight ? 'is-match' : ''}" data-select-node="${escapeHtml(n.id)}">
                    <code>&lt;${escapeHtml(n.tag)} class="${escapeHtml(n.className)}"&gt;</code>
                    <span>${escapeHtml(n.text)}</span>
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="dom-viz-controls">
              <input type="text" class="dom-viz-input" id="dom-text-input" value="${escapeHtml(draftNodeText)}" />
              <button type="button" class="btn btn-secondary btn-sm" data-dom-action="updateText">${escapeHtml(t('domViz.updateTextBtn'))}</button>
            </div>
          </div>

          <div class="dom-viz-panel">
            <div class="dom-viz-panel-head"><strong>${escapeHtml(t('domViz.htmlPreviewLabel'))}</strong></div>
            <pre class="dom-viz-code">${escapeHtml(htmlPreview)}</pre>
          </div>
        </div>
      `;
    } else if (st.mode === 'events') {
      bodyHtml = `
        <div class="dom-viz-controls">
          <button type="button" class="btn btn-primary btn-sm" data-dom-action="fireBubble">${escapeHtml(t('domViz.bubbleBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dom-action="fireStop">${escapeHtml(t('domViz.stopPropBtn'))}</button>
          <span class="mono-meta">${escapeHtml(t('domViz.clicksLabel'))}: ${st.delegatedClicks}</span>
        </div>
        <div class="dom-viz-event-box is-parent">
          <span>#app-parent (Delegated Listener)</span>
          <div class="dom-viz-event-box is-card">
            <span>.card</span>
            <button type="button" class="btn btn-primary btn-sm" data-dom-action="fireBubble">&lt;button&gt; Target</button>
          </div>
        </div>
        <div class="dom-viz-panel">
          <div class="dom-viz-panel-head"><strong>${escapeHtml(t('domViz.eventFlowLabel'))}</strong></div>
          <ul class="dom-viz-log-list">
            ${st.eventPhaseLog.length > 0
              ? st.eventPhaseLog.map((line) => `<li>${escapeHtml(line)}</li>`).join('')
              : `<li class="dom-viz-empty">${escapeHtml(t('domViz.emptyEventLog'))}</li>`}
          </ul>
        </div>
      `;
    } else if (st.mode === 'storage') {
      const entries = Object.entries(st.storageEntries);
      bodyHtml = `
        <div class="dom-viz-controls">
          <input type="text" class="dom-viz-input" id="dom-storage-key" value="${escapeHtml(draftKey)}" placeholder="key" />
          <input type="text" class="dom-viz-input" id="dom-storage-val" value="${escapeHtml(draftVal)}" placeholder="value" />
          <button type="button" class="btn btn-primary btn-sm" data-dom-action="setStorage">${escapeHtml(t('domViz.saveStorageBtn'))}</button>
        </div>
        <div class="dom-viz-panel">
          <div class="dom-viz-panel-head"><strong>${escapeHtml(t('domViz.storageLabel'))}</strong><span class="mono-meta">${entries.length} keys</span></div>
          <ul class="dom-viz-storage-list">
            ${entries.map(([k, v]) => `
              <li>
                <code>${escapeHtml(k)}: ${escapeHtml(JSON.stringify(v))}</code>
                <button type="button" class="btn btn-secondary btn-sm" data-remove-storage="${escapeHtml(k)}">×</button>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="dom-viz-controls">
          <button type="button" class="btn btn-primary btn-sm" data-dom-action="fetchOk">${escapeHtml(t('domViz.fetchOkBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dom-action="fetch404">${escapeHtml(t('domViz.fetch404Btn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-dom-action="fetchAbort">${escapeHtml(t('domViz.fetchAbortBtn'))}</button>
        </div>
        <div class="dom-viz-panel">
          <div class="dom-viz-panel-head"><strong>${escapeHtml(t('domViz.fetchResponseLabel'))}</strong><span class="mono-meta">${escapeHtml(st.fetchStatus.toUpperCase())}</span></div>
          <pre class="dom-viz-code">${escapeHtml(st.fetchResponse ? JSON.stringify(st.fetchResponse, null, 2) : '// Click a Fetch button above to inspect HTTP status & JSON handling.')}</pre>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="dom-viz-root">
        <div class="dom-viz-header">
          <div>
            <h3 class="dom-viz-title">${escapeHtml(t('domViz.title'))}</h3>
            <p class="dom-viz-subtitle">${escapeHtml(t('domViz.subtitle'))}</p>
          </div>
        </div>

        <div class="dom-viz-tabs" role="tablist">
          ${DOM_VIZ_MODES.map((m) => `
            <button type="button" class="btn btn-sm ${st.mode === m ? 'btn-primary' : 'btn-secondary'} dom-viz-tab-btn" data-dom-mode="${m}" role="tab" aria-selected="${st.mode === m}">
              ${escapeHtml(tabLabels[m])}
            </button>
          `).join('')}
        </div>

        ${bodyHtml}

        <div class="dom-viz-panel">
          <div class="dom-viz-panel-head"><strong>${escapeHtml(t('domViz.logLabel'))}</strong></div>
          <ul class="dom-viz-log-list">
            ${st.log.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    host.querySelector('#dom-selector-input')?.addEventListener('input', (e) => { draftSelector = e.target.value; });
    host.querySelector('#dom-text-input')?.addEventListener('input', (e) => { draftNodeText = e.target.value; });
    host.querySelector('#dom-storage-key')?.addEventListener('input', (e) => { draftKey = e.target.value; });
    host.querySelector('#dom-storage-val')?.addEventListener('input', (e) => { draftVal = e.target.value; });

    host.querySelectorAll('.dom-viz-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setMode(btn.dataset.domMode);
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-select-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.selectNode(btn.dataset.selectNode);
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-remove-storage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.removeStorageItem(btn.dataset.removeStorage);
        render();
      });
    });

    host.querySelectorAll('[data-dom-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.domAction;
        if (act === 'query') engine.querySelectorMatch(draftSelector);
        else if (act === 'addNode') engine.addNode('div', 'Item #' + (engine.getState().nodes.length + 1), 'card-item');
        else if (act === 'removeNode') engine.removeSelectedNode();
        else if (act === 'updateText') engine.updateSelectedText(draftNodeText);
        else if (act === 'fireBubble') engine.triggerEventFlow('button', false);
        else if (act === 'fireStop') engine.triggerEventFlow('button', true);
        else if (act === 'setStorage') engine.setStorageItem(draftKey, draftVal);
        else if (act === 'fetchOk') engine.runFetchDemo('ok');
        else if (act === 'fetch404') engine.runFetchDemo('404');
        else if (act === 'fetchAbort') engine.runFetchDemo('abort');
        else if (act === 'reset') engine.reset();
        render();
        notify3D();
      });
    });
  }

  render();
  notify3D();

  return {
    updateLanguage() {
      render();
    },
    syncFromCode(payload) {
      engine.syncFromCode(payload);
      render();
      notify3D();
    },
    get3DPayload() {
      return engine.get3DPayload();
    },
    destroy() {
      destroyed = true;
    }
  };
}
