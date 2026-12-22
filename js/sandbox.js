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
    }
  };

  try {
    const code = ${encodedCode};
    const runner = new Function('console', 'sceneAPI', '"use strict";\\n' + code);
    runner(sandboxConsole, sceneAPI);
    parent.postMessage({ runId, ok: true, logs, sceneCommands }, '*');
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
