/**
 * Isolated Sandbox Runner
 * Executes user JavaScript inside an iframe with sandbox="allow-scripts"
 * (opaque origin, no access to parent DOM or localStorage) with a 2s timeout guard.
 */

const EXECUTION_TIMEOUT_MS = 2000;

function buildSandboxDocument(userCode, runId) {
  const encodedCode = JSON.stringify(userCode);
  const encodedRunId = JSON.stringify(runId);

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body>
<script>
(function () {
  const runId = ${encodedRunId};
  const logs = [];
  const sceneCommands = [];

  function formatValue(val) {
    if (val === null) return 'null';
    if (val === undefined) return 'undefined';
    if (typeof val === 'string') return val;
    if (typeof val === 'object') {
      try { return JSON.stringify(val); } catch { return String(val); }
    }
    return String(val);
  }

  const sandboxConsole = {
    log: (...args) => logs.push({ type: 'log', text: args.map(formatValue).join(' ') }),
    warn: (...args) => logs.push({ type: 'warn', text: args.map(formatValue).join(' ') }),
    error: (...args) => logs.push({ type: 'error', text: args.map(formatValue).join(' ') })
  };

  const sceneAPI = {
    setColor(color) {
      sceneCommands.push({ action: 'setColor', color: String(color) });
    },
    setSize(size) {
      const n = Number(size);
      if (Number.isFinite(n)) sceneCommands.push({ action: 'setSize', size: n });
    },
    setScale(x, y, z) {
      const sx = Number(x);
      const sy = y === undefined ? sx : Number(y);
      const sz = z === undefined ? sx : Number(z);
      if (Number.isFinite(sx) && Number.isFinite(sy) && Number.isFinite(sz)) {
        sceneCommands.push({ action: 'setScale', x: sx, y: sy, z: sz });
      }
    },
    setRotation(x, y, z) {
      sceneCommands.push({
        action: 'setRotation',
        x: Number(x) || 0,
        y: Number(y) || 0,
        z: Number(z) || 0
      });
    },
    setWireframe(enabled) {
      sceneCommands.push({ action: 'setWireframe', enabled: Boolean(enabled) });
    },
    setPosition(x, y, z) {
      sceneCommands.push({ action: 'setPosition', x: Number(x) || 0, y: Number(y) || 0, z: Number(z) || 0 });
    },
    clearBoxes() {
      sceneCommands.push({ action: 'clearBoxes' });
    },
    addBox(x = 0, y = 0, z = 0, color = '#6366f1', size = 0.85) {
      if (sceneCommands.length < 200) {
        sceneCommands.push({
          action: 'addBox',
          x: Number(x) || 0,
          y: Number(y) || 0,
          z: Number(z) || 0,
          color: String(color),
          size: Number(size) || 0.85
        });
      }
    },
    syncArray(items, highlightIndices = []) {
      if (Array.isArray(items) && sceneCommands.length < 200) {
        const safeItems = items.slice(0, 12).map((v) =>
          typeof v === 'object' && v !== null ? JSON.stringify(v) : v
        );
        const safeHl = Array.isArray(highlightIndices)
          ? highlightIndices.filter((n) => Number.isInteger(n))
          : [];
        sceneCommands.push({ action: 'syncArray', items: safeItems, highlightIndices: safeHl });
      }
    },
    syncObject(payload) {
      if (payload && typeof payload === 'object' && sceneCommands.length < 200) {
        try {
          const clean = JSON.parse(JSON.stringify(payload));
          sceneCommands.push({ action: 'syncObject', payload: clean });
        } catch {
          // Ignore unserializable circular objects
        }
      }
    },
    syncString(text, highlightIndices = []) {
      if (sceneCommands.length < 200) {
        const safeText = String(text ?? '').slice(0, 60);
        const safeHl = Array.isArray(highlightIndices)
          ? highlightIndices.filter((n) => Number.isInteger(n) && n >= 0)
          : [];
        sceneCommands.push({ action: 'syncString', text: safeText, highlightIndices: safeHl });
      }
    },
    syncNumber(value, label = 'value', secondary = null) {
      if (sceneCommands.length < 200) {
        const numVal = typeof value === 'number' ? value : Number(value);
        const secVal = secondary === null || secondary === undefined ? null : Number(secondary);
        sceneCommands.push({
          action: 'syncNumber',
          value: numVal,
          label: String(label || 'value').slice(0, 24),
          secondary: secVal
        });
      }
    },
    syncDate(payload) {
      if (sceneCommands.length < 200 && payload !== undefined && payload !== null) {
        try {
          const clean =
            typeof payload === 'object'
              ? JSON.parse(JSON.stringify(payload))
              : { selectedIso: new Date(payload).toISOString() };
          sceneCommands.push({ action: 'syncDate', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncRegex(payload, flags = 'g', text = '') {
      if (sceneCommands.length < 200 && payload !== undefined && payload !== null) {
        try {
          const clean =
            typeof payload === 'object'
              ? JSON.parse(JSON.stringify(payload))
              : { pattern: String(payload), flags: String(flags || 'g'), text: String(text || '') };
          sceneCommands.push({ action: 'syncRegex', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncJson(data, options = {}) {
      if (sceneCommands.length < 200 && data !== undefined) {
        try {
          const opts = options && typeof options === 'object' ? options : {};
          const payload = {
            mode: opts.mode === 'compact' ? 'compact' : 'pretty',
            indent: opts.indent === 4 ? 4 : 2,
            selectedPath: typeof opts.selectedPath === 'string' && opts.selectedPath ? opts.selectedPath : '$'
          };
          if (typeof data === 'string') {
            payload.rawInput = data;
          } else {
            payload.data = JSON.parse(JSON.stringify(data));
          }
          sceneCommands.push({ action: 'syncJson', payload });
        } catch {
          // Ignore unserializable circular payloads
        }
      }
    },
    syncMapSet(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const mode = payload.mode === 'set' ? 'set' : 'map';
          const rawMap = payload.mapEntries instanceof Map ? [...payload.mapEntries.entries()] : payload.mapEntries;
          const rawSet = payload.setValues instanceof Set ? [...payload.setValues] : payload.setValues;
          const clean = {
            mode,
            mapEntries: Array.isArray(rawMap) ? rawMap.slice(0, 12).map(([k, v]) => [String(k), JSON.parse(JSON.stringify(v ?? null))]) : undefined,
            setValues: Array.isArray(rawSet) ? rawSet.slice(0, 12).map((v) => String(v)) : undefined,
            highlightKey: payload.highlightKey !== undefined && payload.highlightKey !== null ? String(payload.highlightKey) : null,
            highlightValue: payload.highlightValue !== undefined && payload.highlightValue !== null ? String(payload.highlightValue) : null
          };
          sceneCommands.push({ action: 'syncMapSet', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncWeakCollection(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const mode = payload.mode === 'weakset' ? 'weakset' : 'weakmap';
          const items = Array.isArray(payload.items)
            ? payload.items.slice(0, 8).map((item, idx) => ({
                name: String(item?.name || ('obj' + (idx + 1))).slice(0, 24),
                reachable: item?.reachable !== false,
                hasMapEntry: Boolean(item?.hasMapEntry),
                mapValue: item?.mapValue !== undefined && item?.mapValue !== null ? String(item.mapValue).slice(0, 32) : null,
                inWeakSet: Boolean(item?.inWeakSet)
              }))
            : [];
          const clean = {
            mode,
            items,
            highlightName: payload.highlightName !== undefined && payload.highlightName !== null ? String(payload.highlightName) : null,
            lastAction: typeof payload.lastAction === 'string' ? payload.lastAction : 'sync'
          };
          sceneCommands.push({ action: 'syncWeakCollection', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncClass(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const instances = Array.isArray(payload.instances)
            ? payload.instances.slice(0, 6).map((item, idx) => ({
                name: String(item?.name || ('node' + (idx + 1))).slice(0, 24),
                className: String(item?.className || (item?.isChild ? 'AnimatedNode' : 'ShapeNode')).slice(0, 24),
                isChild: Boolean(item?.isChild || item?.className === 'AnimatedNode'),
                scale: Number.isFinite(Number(item?.scale)) ? Number(item.scale) : 1,
                speed: item?.speed !== undefined && item?.speed !== null ? Number(item.speed) : null,
                label: String(item?.label || item?.name || '').slice(0, 36),
                overridden: Boolean(item?.overridden || item?.isChild || item?.className === 'AnimatedNode')
              }))
            : [];
          const clean = {
            baseClass: String(payload.baseClass || 'ShapeNode').slice(0, 24),
            childClass: String(payload.childClass || 'AnimatedNode').slice(0, 24),
            staticTotalCreated: Number.isFinite(Number(payload.staticTotalCreated)) ? Number(payload.staticTotalCreated) : instances.length,
            activeClassName: payload.activeClassName === 'AnimatedNode' ? 'AnimatedNode' : 'ShapeNode',
            selectedName: payload.selectedName !== undefined && payload.selectedName !== null ? String(payload.selectedName) : null,
            lastAction: typeof payload.lastAction === 'string' ? payload.lastAction : 'sync',
            instances
          };
          sceneCommands.push({ action: 'syncClass', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncPrototype(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const cleanProtoProps = {};
          if (payload.protoProps && typeof payload.protoProps === 'object') {
            for (const [k, v] of Object.entries(payload.protoProps).slice(0, 8)) {
              if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
                cleanProtoProps[String(k).slice(0, 24)] = typeof v === 'number' || typeof v === 'boolean' ? v : String(v).slice(0, 32);
              }
            }
          }
          const children = Array.isArray(payload.children)
            ? payload.children.slice(0, 5).map((item, idx) => {
                const ownProps = {};
                if (item?.ownProps && typeof item.ownProps === 'object' && !Array.isArray(item.ownProps)) {
                  for (const [k, v] of Object.entries(item.ownProps).slice(0, 8)) {
                    if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
                      ownProps[String(k).slice(0, 24)] = typeof v === 'number' || typeof v === 'boolean' ? v : String(v).slice(0, 32);
                    }
                  }
                }
                return {
                  varName: String(item?.varName || item?.name || ('obj' + (idx + 1))).slice(0, 24),
                  scale: Number.isFinite(Number(item?.scale)) ? Number(item.scale) : 1,
                  ownProps,
                  hasOverriddenMethod: Boolean(item?.hasOverriddenMethod)
                };
              })
            : [];
          const clean = {
            pattern: payload.pattern === 'constructor' ? 'constructor' : 'object-create',
            protoName: String(payload.protoName || (payload.pattern === 'constructor' ? 'SceneEntity.prototype' : 'shapeProto')).slice(0, 32),
            protoProps: cleanProtoProps,
            selectedVar: payload.selectedVar !== undefined && payload.selectedVar !== null ? String(payload.selectedVar).slice(0, 24) : null,
            selectedProp: payload.selectedProp !== undefined && payload.selectedProp !== null ? String(payload.selectedProp).slice(0, 24) : 'describe',
            lastAction: typeof payload.lastAction === 'string' ? payload.lastAction.slice(0, 24) : 'sync',
            children
          };
          sceneCommands.push({ action: 'syncPrototype', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncProxy(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const cleanTarget = {};
          if (payload.target && typeof payload.target === 'object' && !Array.isArray(payload.target)) {
            for (const [k, v] of Object.entries(payload.target).slice(0, 8)) {
              if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
                cleanTarget[String(k).slice(0, 24)] = typeof v === 'number' || typeof v === 'boolean' ? v : String(v).slice(0, 32);
              }
            }
          }
          const validTraps = ['get', 'set', 'has', 'deleteProperty'];
          const activeTraps = Array.isArray(payload.activeTraps)
            ? payload.activeTraps.filter((tr) => validTraps.includes(tr))
            : validTraps.slice();
          const log = Array.isArray(payload.log)
            ? payload.log.slice(0, 6).map((line) => String(line).slice(0, 96))
            : [];
          const clean = {
            accessMode: payload.accessMode === 'direct' ? 'direct' : 'proxy',
            activeTraps,
            lastOp: typeof payload.lastOp === 'string' ? payload.lastOp.slice(0, 24) : 'sync',
            lastKey: typeof payload.lastKey === 'string' ? payload.lastKey.slice(0, 24) : 'scale',
            lastResult: typeof payload.lastResult === 'string' ? payload.lastResult.slice(0, 64) : 'Synced',
            lastBlocked: Boolean(payload.lastBlocked),
            target: cleanTarget,
            targetKeys: Object.keys(cleanTarget),
            targetScale: Number.isFinite(Number(cleanTarget.scale)) ? Number(cleanTarget.scale) : 1.0,
            targetName: String(cleanTarget.name || 'target').slice(0, 24),
            log
          };
          sceneCommands.push({ action: 'syncProxy', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncIterator(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const validModes = ['custom', 'generator', 'delegate', 'async'];
          const mode = validModes.includes(payload.mode) ? payload.mode : 'custom';
          const sourceItems = Array.isArray(payload.sourceItems)
            ? payload.sourceItems.slice(0, 6).map((v) => String(v).slice(0, 24))
            : [];
          const emitted = Array.isArray(payload.emitted)
            ? payload.emitted.slice(0, 8).map((v) => String(v).slice(0, 24))
            : [];
          const log = Array.isArray(payload.log)
            ? payload.log.slice(0, 6).map((line) => String(line).slice(0, 96))
            : [];
          const clean = {
            mode,
            sourceItems,
            stepCount: Number.isFinite(Number(payload.stepCount)) ? Number(payload.stepCount) : emitted.length,
            currentValue: payload.currentValue !== undefined && payload.currentValue !== null ? String(payload.currentValue).slice(0, 28) : null,
            done: Boolean(payload.done),
            status: typeof payload.status === 'string' ? payload.status.slice(0, 20) : (payload.done ? 'completed' : 'suspended'),
            emitted,
            log
          };
          sceneCommands.push({ action: 'syncIterator', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncEventLoop(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const validModes = ['sync', 'timeout-vs-promise', 'microtask-priority', 'async-await', 'nested-microtasks', 'mixed'];
          const validStatuses = ['waiting', 'running', 'paused', 'completed'];
          const mode = validModes.includes(payload.mode) ? payload.mode : 'timeout-vs-promise';
          const status = validStatuses.includes(payload.status) ? payload.status : 'completed';
          const clampList = (arr, maxLen) => (Array.isArray(arr) ? arr.slice(0, maxLen).map((v) => String(v).slice(0, 32)) : []);
          const clean = {
            mode,
            status,
            activeFlow: typeof payload.activeFlow === 'string' ? payload.activeFlow.slice(0, 24) : 'microtask->stack',
            stepIndex: Number.isFinite(Number(payload.stepIndex)) ? Number(payload.stepIndex) : 0,
            totalSteps: Number.isFinite(Number(payload.totalSteps)) ? Number(payload.totalSteps) : 0,
            callStack: clampList(payload.callStack, 6),
            webApis: clampList(payload.webApis, 6),
            microtaskQueue: clampList(payload.microtaskQueue, 6),
            taskQueue: clampList(payload.taskQueue, 6),
            output: clampList(payload.output, 10),
            currentAction: typeof payload.currentAction === 'string' ? payload.currentAction.slice(0, 64) : 'Event Loop Synced',
            log: clampList(payload.log, 8)
          };
          sceneCommands.push({ action: 'syncEventLoop', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    },
    syncWorker(payload = {}) {
      if (sceneCommands.length < 200 && payload && typeof payload === 'object') {
        try {
          const validStatuses = ['idle', 'running', 'busy', 'error', 'terminated'];
          const status = validStatuses.includes(payload.status) ? payload.status : 'running';
          const clampList = (arr, maxLen) => (Array.isArray(arr) ? arr.slice(0, maxLen).map((v) => String(v).slice(0, 64)) : []);
          const clean = {
            status,
            activeFlow: typeof payload.activeFlow === 'string' ? payload.activeFlow.slice(0, 24) : 'main->worker',
            sharedMemoryAvailable: Boolean(payload.sharedMemoryAvailable),
            taskCount: Number.isFinite(Number(payload.taskCount)) ? Number(payload.taskCount) : 0,
            mainMs: payload.mainMs !== null && payload.mainMs !== undefined && Number.isFinite(Number(payload.mainMs)) ? Number(payload.mainMs) : null,
            workerMs: payload.workerMs !== null && payload.workerMs !== undefined && Number.isFinite(Number(payload.workerMs)) ? Number(payload.workerMs) : null,
            workerActive: payload.workerActive !== undefined ? Boolean(payload.workerActive) : status !== 'terminated',
            mainOutput: typeof payload.mainOutput === 'string' ? payload.mainOutput.slice(0, 120) : '',
            workerOutput: typeof payload.workerOutput === 'string' ? payload.workerOutput.slice(0, 120) : '',
            log: clampList(payload.log, 10)
          };
          sceneCommands.push({ action: 'syncWorker', payload: clean });
        } catch {
          // Ignore unserializable payloads
        }
      }
    }
  };

  try {
    const code = ${encodedCode};
    const runner = new Function('console', 'sceneAPI', '"use strict";\\n' + code);
    const maybePromise = runner(sandboxConsole, sceneAPI);
    if (maybePromise && typeof maybePromise.then === 'function') {
      maybePromise.then(
        () => parent.postMessage({ runId, ok: true, logs, sceneCommands }, '*'),
        (err) => parent.postMessage({
          runId,
          ok: false,
          logs,
          sceneCommands,
          error: {
            name: err?.name || 'Error',
            message: err?.message || String(err)
          }
        }, '*')
      );
    } else {
      Promise.resolve().then(() => Promise.resolve()).then(() => {
        parent.postMessage({ runId, ok: true, logs, sceneCommands }, '*');
      });
    }
  } catch (err) {
    parent.postMessage({
      runId,
      ok: false,
      logs,
      sceneCommands,
      error: (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err))
    }, '*');
  }
})();
<\/script>
</body>
</html>`;
}

export function runCodeInSandbox(userCode) {
  return new Promise((resolve) => {
    const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');

    let settled = false;

    function cleanup() {
      window.removeEventListener('message', handleMessage);
      clearTimeout(timer);
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }

    function handleMessage(event) {
      if (event.source !== iframe.contentWindow) return;
      const data = event.data;
      if (!data || data.runId !== runId || settled) return;

      settled = true;
      cleanup();
      resolve({
        ok: Boolean(data.ok),
        logs: Array.isArray(data.logs) ? data.logs : [],
        sceneCommands: Array.isArray(data.sceneCommands) ? data.sceneCommands : [],
        error: data.error || null,
        timedOut: false
      });
    }

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        ok: false,
        logs: [],
        sceneCommands: [],
        error: null,
        timedOut: true
      });
    }, EXECUTION_TIMEOUT_MS);

    window.addEventListener('message', handleMessage);
    iframe.srcdoc = buildSandboxDocument(userCode, runId);
    document.body.appendChild(iframe);
  });
}
