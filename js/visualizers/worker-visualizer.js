/**
 * JS3D Studio — Stage 20 Interactive Web Workers & Multithreading Visualizer
 * Executes a real inline Blob-URL Dedicated Worker when supported by the browser,
 * measures genuine Main Thread vs Worker execution times via performance.now(),
 * handles errors & unsupported environments gracefully, and revokes Object URLs cleanly.
 */

import { t } from '../language.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function nowMs() {
  return typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now();
}

export function detectWorkerCapabilities() {
  const hasWorker = typeof Worker === 'function' && typeof Blob === 'function' && typeof URL === 'function' && typeof URL.createObjectURL === 'function';
  const hasSharedArrayBuffer = typeof SharedArrayBuffer === 'function';
  const hasAtomics = typeof Atomics === 'object' && Atomics !== null;
  const isIsolated = typeof globalThis.crossOriginIsolated === 'boolean' ? globalThis.crossOriginIsolated : false;
  const hasOffscreenCanvas = typeof OffscreenCanvas === 'function';
  return {
    hasWorker,
    hasSharedArrayBuffer,
    hasAtomics,
    isIsolated,
    hasOffscreenCanvas,
    canUseSharedMemory: hasSharedArrayBuffer && hasAtomics && isIsolated
  };
}

/**
 * Pure CPU-bound prime counter used identically on both Main Thread and Worker Thread
 * for honest, apples-to-apples performance measurement.
 */
export function countPrimesUpTo(limit) {
  const safeLimit = Math.max(100, Math.min(Number(limit) || 40000, 120000));
  let count = 0;
  for (let n = 2; n <= safeLimit; n += 1) {
    let prime = true;
    const maxDiv = Math.sqrt(n);
    for (let d = 2; d <= maxDiv; d += 1) {
      if (n % d === 0) {
        prime = false;
        break;
      }
    }
    if (prime) count += 1;
  }
  return count;
}

function buildWorkerSource() {
  return `
    function countPrimesUpTo(limit) {
      const safeLimit = Math.max(100, Math.min(Number(limit) || 40000, 120000));
      let count = 0;
      for (let n = 2; n <= safeLimit; n += 1) {
        let prime = true;
        const maxDiv = Math.sqrt(n);
        for (let d = 2; d <= maxDiv; d += 1) {
          if (n % d === 0) {
            prime = false;
            break;
          }
        }
        if (prime) count += 1;
      }
      return count;
    }

    self.addEventListener('message', (event) => {
      const msg = event.data;
      if (!msg || typeof msg !== 'object') {
        self.postMessage({ type: 'error', message: 'Invalid message payload.' });
        return;
      }

      if (msg.type === 'echo') {
        const text = String(msg.text ?? '').trim();
        self.postMessage({
          type: 'echo-reply',
          original: text,
          reply: text.toUpperCase() + ' (processed on Worker Thread)',
          length: text.length
        });
        return;
      }

      if (msg.type === 'heavy') {
        const limit = Number(msg.limit) || 40000;
        const t0 = performance.now();
        self.postMessage({ type: 'progress', taskId: msg.taskId, percent: 25 });
        const count = countPrimesUpTo(limit);
        self.postMessage({ type: 'progress', taskId: msg.taskId, percent: 100 });
        const durationMs = Number((performance.now() - t0).toFixed(2));
        self.postMessage({
          type: 'heavy-result',
          taskId: msg.taskId,
          limit,
          count,
          durationMs
        });
        return;
      }

      if (msg.type === 'simulate-error') {
        throw new Error('Simulated Worker error triggered by user.');
      }

      self.postMessage({ type: 'error', message: 'Unknown message type: ' + String(msg.type) });
    });
  `;
}

export function createWorkerVisualizerEngine() {
  const caps = detectWorkerCapabilities();
  let worker = null;
  let workerUrl = null;
  let status = 'idle'; // 'idle' | 'running' | 'busy' | 'error' | 'terminated'
  let activeFlow = 'idle'; // 'idle' | 'main->worker' | 'worker->main' | 'error' | 'shared'
  let taskCounter = 0;
  let taskQueue = [];
  let messageLog = [];
  let lastMainOutput = '';
  let lastWorkerOutput = '';
  let lastError = null;
  let perfStats = {
    limit: 40000,
    mainThreadMs: null,
    mainThreadCount: null,
    workerThreadMs: null,
    workerThreadCount: null
  };

  function addLog(text) {
    messageLog.push(text);
    if (messageLog.length > 14) {
      messageLog = messageLog.slice(-14);
    }
  }

  function cleanupWorker() {
    if (worker) {
      try {
        worker.terminate();
      } catch {
        // ignore termination errors
      }
      worker = null;
    }
    if (workerUrl) {
      try {
        URL.revokeObjectURL(workerUrl);
      } catch {
        // ignore revoke errors
      }
      workerUrl = null;
    }
  }

  function startWorker(onEvent) {
    cleanupWorker();
    lastError = null;
    if (!caps.hasWorker) {
      status = 'error';
      activeFlow = 'error';
      lastError = 'Web Worker API is unavailable in this environment.';
      addLog(lastError);
      return getState();
    }
    try {
      const blob = new Blob([buildWorkerSource()], { type: 'text/javascript' });
      workerUrl = URL.createObjectURL(blob);
      worker = new Worker(workerUrl);
      status = 'running';
      activeFlow = 'idle';
      addLog('Dedicated Worker started via Blob URL.');

      worker.addEventListener('message', (event) => {
        const data = event.data || {};
        if (data.type === 'echo-reply') {
          activeFlow = 'worker->main';
          status = 'running';
          lastWorkerOutput = data.reply;
          lastMainOutput = `Received: "${data.reply}"`;
          taskQueue = taskQueue.filter((tk) => tk.kind !== 'echo');
          addLog(`Worker -> Main: "${data.reply}"`);
        } else if (data.type === 'progress') {
          const item = taskQueue.find((tk) => tk.id === data.taskId);
          if (item) item.progress = data.percent;
        } else if (data.type === 'heavy-result') {
          activeFlow = 'worker->main';
          status = 'running';
          perfStats.workerThreadMs = data.durationMs;
          perfStats.workerThreadCount = data.count;
          lastWorkerOutput = `Found ${data.count} primes up to ${data.limit} in ${data.durationMs} ms`;
          lastMainOutput = `Worker completed task #${data.taskId} (${data.durationMs} ms)`;
          taskQueue = taskQueue.filter((tk) => tk.id !== data.taskId);
          addLog(`Worker finished primes(${data.limit}) = ${data.count} in ${data.durationMs} ms.`);
        } else if (data.type === 'error') {
          activeFlow = 'error';
          status = 'error';
          lastError = data.message || 'Worker returned an error.';
          addLog(`Worker error payload: ${lastError}`);
        }
        if (typeof onEvent === 'function') onEvent(getState());
      });

      worker.addEventListener('error', (err) => {
        activeFlow = 'error';
        status = 'error';
        lastError = err?.message || 'Uncaught Worker error.';
        taskQueue = [];
        addLog(`Worker ErrorEvent: ${lastError}`);
        if (typeof onEvent === 'function') onEvent(getState());
      });
    } catch (err) {
      cleanupWorker();
      status = 'error';
      activeFlow = 'error';
      lastError = err?.message || String(err);
      addLog(`Failed to create Worker: ${lastError}`);
    }
    return getState();
  }

  function sendMessage(rawText) {
    const text = String(rawText ?? '').trim();
    if (!text) {
      lastError = 'Message text cannot be empty.';
      addLog('Validation: refused empty message.');
      return getState();
    }
    if (!worker || status === 'terminated' || status === 'idle') {
      lastError = 'Start the Worker first before sending a message.';
      addLog('Ignored message: Worker is not running.');
      return getState();
    }
    lastError = null;
    taskCounter += 1;
    activeFlow = 'main->worker';
    status = 'busy';
    taskQueue.push({ id: taskCounter, kind: 'echo', label: `echo("${text.slice(0, 18)}")`, progress: 0 });
    lastMainOutput = `Sent: "${text}"`;
    addLog(`Main -> Worker: "${text}"`);
    worker.postMessage({ type: 'echo', taskId: taskCounter, text });
    return getState();
  }

  function runHeavyTask(limit = 40000) {
    const safeLimit = Math.max(1000, Math.min(Number(limit) || 40000, 120000));
    perfStats.limit = safeLimit;

    // 1. Measure real Main Thread duration
    const t0 = nowMs();
    const mainCount = countPrimesUpTo(safeLimit);
    const mainMs = Number((nowMs() - t0).toFixed(2));
    perfStats.mainThreadMs = mainMs;
    perfStats.mainThreadCount = mainCount;
    lastMainOutput = `Main Thread: ${mainCount} primes in ${mainMs} ms`;
    addLog(`Main Thread finished primes(${safeLimit}) = ${mainCount} in ${mainMs} ms.`);

    // 2. Dispatch identical job to Worker Thread if active
    if (worker && (status === 'running' || status === 'busy')) {
      taskCounter += 1;
      activeFlow = 'main->worker';
      status = 'busy';
      taskQueue.push({ id: taskCounter, kind: 'heavy', label: `primes(${safeLimit})`, progress: 0 });
      addLog(`Main -> Worker: queued primes(${safeLimit}) [task #${taskCounter}].`);
      worker.postMessage({ type: 'heavy', taskId: taskCounter, limit: safeLimit });
    } else {
      addLog('Start the Worker to compare Worker Thread timing side-by-side.');
    }
    return getState();
  }

  function simulateError() {
    if (!worker || status === 'terminated' || status === 'idle') {
      lastError = 'Start the Worker first to trigger an error event.';
      addLog('Cannot simulate error: Worker is not running.');
      return getState();
    }
    activeFlow = 'main->worker';
    status = 'busy';
    addLog('Main -> Worker: sending simulate-error command...');
    worker.postMessage({ type: 'simulate-error' });
    return getState();
  }

  function terminateWorker() {
    cleanupWorker();
    status = 'terminated';
    activeFlow = 'idle';
    taskQueue = [];
    addLog('Worker terminated and Blob URL revoked.');
    return getState();
  }

  function reset() {
    cleanupWorker();
    status = 'idle';
    activeFlow = 'idle';
    taskCounter = 0;
    taskQueue = [];
    lastMainOutput = '';
    lastWorkerOutput = '';
    lastError = null;
    perfStats = {
      limit: 40000,
      mainThreadMs: null,
      mainThreadCount: null,
      workerThreadMs: null,
      workerThreadCount: null
    };
    messageLog = ['Visualizer reset. Click "Start Worker" to spawn a Dedicated Worker.'];
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    if (typeof payload.status === 'string' && ['idle', 'running', 'busy', 'error', 'terminated'].includes(payload.status)) {
      status = payload.status;
    }
    if (typeof payload.activeFlow === 'string') {
      activeFlow = payload.activeFlow;
    }
    if (typeof payload.mainOutput === 'string') {
      lastMainOutput = payload.mainOutput;
    }
    if (typeof payload.workerOutput === 'string') {
      lastWorkerOutput = payload.workerOutput;
    }
    if (Array.isArray(payload.log) && payload.log.length > 0) {
      messageLog = payload.log.slice(-10).map(String);
    } else {
      addLog('Synced from lesson code via sceneAPI.syncWorker().');
    }
    return getState();
  }

  function get3DPayload() {
    return {
      status,
      activeFlow,
      sharedMemoryAvailable: caps.canUseSharedMemory,
      taskCount: taskQueue.length,
      mainMs: perfStats.mainThreadMs,
      workerMs: perfStats.workerThreadMs,
      workerActive: Boolean(worker)
    };
  }

  function getState() {
    return {
      caps,
      status,
      activeFlow,
      taskQueue: taskQueue.map((tk) => ({ ...tk })),
      messageLog: messageLog.slice(),
      lastMainOutput,
      lastWorkerOutput,
      lastError,
      perfStats: { ...perfStats }
    };
  }

  return {
    startWorker,
    sendMessage,
    runHeavyTask,
    simulateError,
    terminateWorker,
    reset,
    syncFromCode,
    get3DPayload,
    getState,
    destroy: cleanupWorker
  };
}

export function mountWorkerVisualizer(host, options = {}) {
  const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;
  const engine = createWorkerVisualizerEngine();
  let destroyed = false;
  let draftMsg = 'Hello Worker!';
  let draftLimit = 40000;

  function notify3D() {
    if (onStateChange && !destroyed) {
      onStateChange(engine.get3DPayload());
    }
  }

  function render() {
    if (!host || destroyed) return;
    const st = engine.getState();
    const statusLabels = {
      idle: t('workerViz.statusIdle'),
      running: t('workerViz.statusRunning'),
      busy: t('workerViz.statusBusy'),
      error: t('workerViz.statusError'),
      terminated: t('workerViz.statusTerminated')
    };

    const sabNote = st.caps.canUseSharedMemory
      ? t('workerViz.sabAvailable')
      : t('workerViz.sabUnavailable');

    host.innerHTML = `
      <div class="worker-viz-root">
        <div class="worker-viz-header">
          <div>
            <h3 class="worker-viz-title">${escapeHtml(t('workerViz.title'))}</h3>
            <p class="worker-viz-subtitle">${escapeHtml(t('workerViz.subtitle'))}</p>
          </div>
          <span class="worker-viz-status-pill is-${escapeHtml(st.status)}">${escapeHtml(statusLabels[st.status] || st.status)}</span>
        </div>

        <div class="worker-viz-controls">
          <button type="button" class="btn btn-primary btn-sm" data-worker-action="start">${escapeHtml(t('workerViz.startBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-worker-action="heavy">${escapeHtml(t('workerViz.heavyBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-worker-action="error">${escapeHtml(t('workerViz.errorBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-worker-action="terminate">${escapeHtml(t('workerViz.terminateBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-worker-action="reset">${escapeHtml(t('workerViz.resetBtn'))}</button>
        </div>

        <div class="worker-viz-input-row">
          <input type="text" class="worker-viz-input" id="worker-msg-input" value="${escapeHtml(draftMsg)}" placeholder="${escapeHtml(t('workerViz.inputPlaceholder'))}" />
          <button type="button" class="btn btn-primary btn-sm" data-worker-action="send">${escapeHtml(t('workerViz.sendBtn'))}</button>
        </div>

        <div class="worker-viz-threads-grid">
          <div class="worker-viz-panel is-main">
            <div class="worker-viz-panel-head">
              <strong>${escapeHtml(t('workerViz.mainThreadLabel'))}</strong>
              <span class="mono-meta">UI + DOM + WebGL</span>
            </div>
            <div class="worker-viz-output-box">${escapeHtml(st.lastMainOutput || t('workerViz.emptyOutput'))}</div>
          </div>

          <div class="worker-viz-bridge is-${escapeHtml(st.activeFlow.replace('>', '-to-'))}">
            <span class="mono-meta">${escapeHtml(t('workerViz.channelLabel'))}</span>
            <strong>${st.activeFlow === 'main->worker' ? 'Main ⟶ Worker' : (st.activeFlow === 'worker->main' ? 'Worker ⟶ Main' : (st.activeFlow === 'error' ? '⚠ Error' : 'postMessage()'))}</strong>
          </div>

          <div class="worker-viz-panel is-worker">
            <div class="worker-viz-panel-head">
              <strong>${escapeHtml(t('workerViz.workerThreadLabel'))}</strong>
              <span class="mono-meta">${st.caps.hasWorker ? 'Dedicated Worker' : 'Unsupported'}</span>
            </div>
            <div class="worker-viz-output-box">${escapeHtml(st.lastWorkerOutput || t('workerViz.emptyOutput'))}</div>
          </div>
        </div>

        ${st.lastError ? `<div class="worker-viz-error-banner">${escapeHtml(st.lastError)}</div>` : ''}

        <div class="worker-viz-stats-grid">
          <div class="worker-viz-panel">
            <div class="worker-viz-panel-head"><strong>${escapeHtml(t('workerViz.taskQueueLabel'))}</strong><span class="mono-meta">${st.taskQueue.length}</span></div>
            ${st.taskQueue.length > 0
              ? `<ul class="worker-viz-log-list">${st.taskQueue.map((tk) => `<li>${escapeHtml(tk.label)} (${tk.progress}%)</li>`).join('')}</ul>`
              : `<span class="worker-viz-empty">${escapeHtml(t('workerViz.emptyQueue'))}</span>`}
          </div>

          <div class="worker-viz-panel">
            <div class="worker-viz-panel-head"><strong>${escapeHtml(t('workerViz.perfLabel'))}</strong><span class="mono-meta">primes(${st.perfStats.limit})</span></div>
            <div class="worker-viz-perf-row"><span>${escapeHtml(t('workerViz.mainThreadLabel'))}:</span><strong>${st.perfStats.mainThreadMs !== null ? `${st.perfStats.mainThreadMs} ms` : '—'}</strong></div>
            <div class="worker-viz-perf-row"><span>${escapeHtml(t('workerViz.workerThreadLabel'))}:</span><strong>${st.perfStats.workerThreadMs !== null ? `${st.perfStats.workerThreadMs} ms` : '—'}</strong></div>
            <p class="worker-viz-cap-note">${escapeHtml(sabNote)}</p>
          </div>
        </div>

        <div class="worker-viz-panel">
          <div class="worker-viz-panel-head"><strong>${escapeHtml(t('workerViz.logLabel'))}</strong></div>
          <ul class="worker-viz-log-list">
            ${st.messageLog.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    const inputEl = host.querySelector('#worker-msg-input');
    if (inputEl) {
      inputEl.addEventListener('input', () => {
        draftMsg = inputEl.value;
      });
    }

    host.querySelectorAll('[data-worker-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.workerAction;
        if (action === 'start') {
          engine.startWorker(() => {
            render();
            notify3D();
          });
        } else if (action === 'send') {
          engine.sendMessage(draftMsg);
        } else if (action === 'heavy') {
          engine.runHeavyTask(draftLimit);
        } else if (action === 'error') {
          engine.simulateError();
        } else if (action === 'terminate') {
          engine.terminateWorker();
        } else if (action === 'reset') {
          engine.reset();
        }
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
      engine.destroy();
    }
  };
}
