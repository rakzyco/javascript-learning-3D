/**
 * Priority 4 — Standalone Three.js 3D Playground Module
 * Provides a real Three.js WebGL workspace with editable JavaScript,
 * safe isolated sandbox execution, console/error output, XYZ axes,
 * and live Position / Rotation / Scale transform controls.
 */

import { t } from './language.js';
import { highlightJavaScript } from './highlighter.js';
import { runCodeInSandbox } from './sandbox.js';
import { LessonThreeStage } from './three-preview.js';

const DEFAULT_PLAYGROUND_CODE = `// JS3D Studio — Live Three.js Playground
// Use sceneAPI to control the 3D object, then click Run (or Ctrl+Enter)!

const color = "#6366f1";
sceneAPI.setColor(color);
sceneAPI.setWireframe(false);
sceneAPI.setPosition(0, 0.2, 0);
sceneAPI.setRotation(0.35, 0.6, 0);
sceneAPI.setScale(1.3, 1.3, 1.3);

console.log("Playground scene updated!");
console.log("Try sceneAPI.addBox(x, y, z, color, size) inside a loop too.");`;

let pgStage = null;
let initialized = false;
let isMounted = false;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function radToDeg(rad) {
  return Math.round((Number(rad || 0) * 180) / Math.PI);
}

function degToRad(deg) {
  return (Number(deg || 0) * Math.PI) / 180;
}

function updatePlaygroundHighlight(code) {
  const highlightEl = document.getElementById('pg-code-highlight');
  const gutterEl = document.getElementById('pg-code-gutter');
  if (highlightEl) {
    highlightEl.innerHTML = `${highlightJavaScript(code)}\n`;
  }
  if (gutterEl) {
    const count = Math.max(code.split('\n').length, 1);
    gutterEl.textContent = `${Array.from({ length: count }, (_, i) => i + 1).join('\n')}\n`;
  }
}

function renderPlaygroundConsole(result) {
  const outputEl = document.getElementById('pg-console-output');
  const statusEl = document.getElementById('pg-run-status');
  if (!outputEl || !statusEl) return;

  if (result.timedOut) {
    statusEl.className = 'run-status error';
    statusEl.textContent = t('lessonsUI.statusError');
    outputEl.innerHTML = `<div class="console-line error">${escapeHtml(t('lessonsUI.timeoutError'))}</div>`;
    return;
  }

  const lines = result.logs.map(
    (entry) => `<div class="console-line ${entry.type}">${escapeHtml(entry.text)}</div>`
  );

  if (!result.ok && result.error) {
    lines.push(`<div class="console-line error">${escapeHtml(result.error)}</div>`);
    statusEl.className = 'run-status error';
    statusEl.textContent = t('lessonsUI.statusError');
  } else {
    statusEl.className = 'run-status ok';
    statusEl.textContent = t('lessonsUI.statusSuccess');
    if (lines.length === 0) {
      lines.push(`<div class="console-line muted">${escapeHtml(t('lessonsUI.noConsoleOutput'))}</div>`);
    }
  }

  outputEl.innerHTML = lines.join('');
}

function syncTransformControls({ position, rotation, scale }) {
  const px = Number(position?.x || 0).toFixed(1);
  const py = Number(position?.y || 0).toFixed(1);
  const pz = Number(position?.z || 0).toFixed(1);

  const rxDeg = radToDeg(rotation?.x || 0);
  const ryDeg = radToDeg(rotation?.y || 0);
  const rzDeg = radToDeg(rotation?.z || 0);

  const sx = Number(scale?.x || 1).toFixed(1);
  const sy = Number(scale?.y || 1).toFixed(1);
  const sz = Number(scale?.z || 1).toFixed(1);

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = String(val);
  };
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val);
  };

  setVal('pg-pos-x', px);
  setVal('pg-pos-y', py);
  setVal('pg-pos-z', pz);
  setText('pg-pos-x-val', px);
  setText('pg-pos-y-val', py);
  setText('pg-pos-z-val', pz);

  setVal('pg-rot-x', rxDeg);
  setVal('pg-rot-y', ryDeg);
  setVal('pg-rot-z', rzDeg);
  setText('pg-rot-x-val', `${rxDeg}°`);
  setText('pg-rot-y-val', `${ryDeg}°`);
  setText('pg-rot-z-val', `${rzDeg}°`);

  setVal('pg-scale-x', sx);
  setVal('pg-scale-y', sy);
  setVal('pg-scale-z', sz);
  setText('pg-scale-x-val', sx);
  setText('pg-scale-y-val', sy);
  setText('pg-scale-z-val', sz);

  const readout = document.getElementById('pg-transform-readout');
  if (readout) {
    readout.textContent = `pos(${px}, ${py}, ${pz}) · rot(${rxDeg}°, ${ryDeg}°, ${rzDeg}°) · scale(${sx}, ${sy}, ${sz})`;
  }
}

async function runPlaygroundCode() {
  const textarea = document.getElementById('pg-code-input');
  if (!textarea) return;

  const result = await runCodeInSandbox(textarea.value);
  renderPlaygroundConsole(result);

  if (result.ok && pgStage && result.sceneCommands.length > 0) {
    pgStage.applyCommands(result.sceneCommands);
  }
}

export async function ensurePlaygroundMounted() {
  if (isMounted && pgStage) return;
  const host = document.getElementById('pg-three-canvas-host');
  if (!host) return;

  isMounted = true;
  host.innerHTML = `<div class="three-loading">${escapeHtml(t('lessonsUI.loading3D'))}</div>`;

  pgStage = new LessonThreeStage(host, {
    autoSpin: false,
    onTransformChange: (tf) => syncTransformControls(tf)
  });

  try {
    await pgStage.init('single-box');
    const textarea = document.getElementById('pg-code-input');
    const initialRun = await runCodeInSandbox(textarea ? textarea.value : DEFAULT_PLAYGROUND_CODE);
    if (initialRun.ok && initialRun.sceneCommands.length > 0) {
      pgStage.applyCommands(initialRun.sceneCommands);
    }
    syncTransformControls({
      position: pgStage.getObjectPosition(),
      rotation: pgStage.getObjectRotation(),
      scale: pgStage.getObjectScale()
    });
  } catch {
    isMounted = false;
    host.innerHTML = `<div class="three-loading error">${escapeHtml(t('lessonsUI.threeLoadError'))}</div>`;
  }
}

export function refreshPlaygroundTheme() {
  if (pgStage) pgStage.syncThemeBackground();
}

export function refreshPlaygroundLanguage() {
  const spinBtn = document.getElementById('pg-three-spin-btn');
  if (spinBtn && pgStage) {
    spinBtn.textContent = pgStage.autoSpin ? t('lessonsUI.autoSpinOn') : t('lessonsUI.autoSpinOff');
  }
}

export function initPlayground() {
  if (initialized) return;
  const textarea = document.getElementById('pg-code-input');
  if (!textarea) return;
  initialized = true;

  textarea.value = DEFAULT_PLAYGROUND_CODE;
  updatePlaygroundHighlight(textarea.value);

  const highlightPre = document.getElementById('pg-code-highlight-pre');
  const gutterPre = document.getElementById('pg-code-gutter');

  textarea.addEventListener('input', () => {
    updatePlaygroundHighlight(textarea.value);
  });

  textarea.addEventListener('scroll', () => {
    if (highlightPre) {
      highlightPre.scrollTop = textarea.scrollTop;
      highlightPre.scrollLeft = textarea.scrollLeft;
    }
    if (gutterPre) {
      gutterPre.scrollTop = textarea.scrollTop;
    }
  });

  textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      textarea.value = `${textarea.value.slice(0, start)}  ${textarea.value.slice(end)}`;
      textarea.selectionStart = textarea.selectionEnd = start + 2;
      updatePlaygroundHighlight(textarea.value);
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runPlaygroundCode();
    }
  });

  const runBtn = document.getElementById('pg-run-btn');
  const resetBtn = document.getElementById('pg-reset-btn');
  const spinBtn = document.getElementById('pg-three-spin-btn');
  const resetViewBtn = document.getElementById('pg-three-reset-view-btn');
  const axesCheckbox = document.getElementById('pg-axes-checkbox');
  const resetTransformsBtn = document.getElementById('pg-reset-transforms-btn');

  if (runBtn) runBtn.addEventListener('click', runPlaygroundCode);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      textarea.value = DEFAULT_PLAYGROUND_CODE;
      updatePlaygroundHighlight(DEFAULT_PLAYGROUND_CODE);
      if (pgStage) pgStage.resetScene('single-box');
      runPlaygroundCode();
    });
  }

  if (spinBtn) {
    spinBtn.addEventListener('click', () => {
      if (!pgStage) return;
      const spinning = pgStage.toggleAutoSpin();
      spinBtn.textContent = spinning ? t('lessonsUI.autoSpinOn') : t('lessonsUI.autoSpinOff');
    });
  }

  if (resetViewBtn) {
    resetViewBtn.addEventListener('click', () => {
      if (pgStage) pgStage.resetView();
    });
  }

  if (axesCheckbox) {
    axesCheckbox.addEventListener('change', (e) => {
      if (pgStage) pgStage.setAxesVisible(e.target.checked);
    });
  }

  // Position, Rotation, Scale Sliders -> Live Three.js updates
  const readPos = () => ({
    x: Number(document.getElementById('pg-pos-x')?.value || 0),
    y: Number(document.getElementById('pg-pos-y')?.value || 0),
    z: Number(document.getElementById('pg-pos-z')?.value || 0)
  });
  const readRot = () => ({
    x: degToRad(document.getElementById('pg-rot-x')?.value || 0),
    y: degToRad(document.getElementById('pg-rot-y')?.value || 0),
    z: degToRad(document.getElementById('pg-rot-z')?.value || 0)
  });
  const readScale = () => ({
    x: Number(document.getElementById('pg-scale-x')?.value || 1),
    y: Number(document.getElementById('pg-scale-y')?.value || 1),
    z: Number(document.getElementById('pg-scale-z')?.value || 1)
  });

  const handleTransformSlider = () => {
    const pos = readPos();
    const rot = readRot();
    const scale = readScale();
    if (pgStage) {
      pgStage.setObjectPosition(pos.x, pos.y, pos.z, false);
      pgStage.setObjectRotation(rot.x, rot.y, rot.z, false);
      pgStage.setObjectScale(scale.x, scale.y, scale.z, false);
    }
    syncTransformControls({ position: pos, rotation: rot, scale });
  };

  [
    'pg-pos-x', 'pg-pos-y', 'pg-pos-z',
    'pg-rot-x', 'pg-rot-y', 'pg-rot-z',
    'pg-scale-x', 'pg-scale-y', 'pg-scale-z'
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', handleTransformSlider);
  });

  if (resetTransformsBtn) {
    resetTransformsBtn.addEventListener('click', () => {
      const zero = {
        position: { x: 0, y: 0, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 1, y: 1, z: 1 }
      };
      if (pgStage) {
        pgStage.setObjectPosition(0, 0, 0, false);
        pgStage.setObjectRotation(0, 0, 0, false);
        pgStage.setObjectScale(1, 1, 1, false);
      }
      syncTransformControls(zero);
    });
  }
}
