/**
 * Phase 4.3 — Interactive CSS & Animation Visualizer
 * Modes: 'cssom', 'boxmodel', 'transform', 'motion', 'raf', 'scroll'
 * Synchronizes live state with the shared Three.js LessonThreeStage (renderCssScene).
 */
import { t, getCurrentLanguage } from '../language.js';

export const CSS_VIZ_MODES = ['cssom', 'boxmodel', 'transform', 'motion', 'raf', 'scroll'];

export function getDefaultCssModeForLesson(lessonId = '') {
  if (lessonId === 'css-stage-01' || lessonId === 'css-stage-02' || lessonId === 'css-stage-03') return 'cssom';
  if (lessonId === 'css-stage-04') return 'boxmodel';
  if (lessonId === 'css-stage-05' || lessonId === 'css-stage-06') return 'transform';
  if (lessonId === 'css-stage-07' || lessonId === 'css-stage-08') return 'motion';
  if (lessonId === 'css-stage-09' || lessonId === 'css-stage-11' || lessonId === 'css-stage-12') return 'raf';
  if (lessonId === 'css-stage-10') return 'scroll';
  return 'transform';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clamp(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

export function createCssVisualizerEngine(initialMode = 'transform') {
  let mode = CSS_VIZ_MODES.includes(initialMode) ? initialMode : 'transform';

  // CSSOM & CSS Variables state
  let hue = 220;
  let radius = 14;
  let fontSize = 16;
  let themeMode = 'dark';

  // Box Model state
  let boxWidth = 180;
  let padding = 16;
  let border = 4;
  let margin = 14;
  let boxSizing = 'border-box';

  // 2D & 3D Transform state
  let translateX = 0;
  let translateY = 0;
  let rotateZ = 0;
  let rotateX = 18;
  let rotateY = -24;
  let scale = 1;
  let perspective = 600;

  // Transition & Keyframes state
  let durationMs = 450;
  let easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  let keyframePreset = 'float';
  let motionPlaying = true;
  let motionActive = false;

  // JavaScript rAF Animation state
  let rafRunning = false;
  let rafFrame = 0;
  let rafSpeed = 1.0;
  let rafLerp = 0.12;
  let rafX = 0;
  let rafTargetX = 100;

  // Scroll & IntersectionObserver state
  let scrollProgress = 35;
  let ioThreshold = 0.5;

  let log = [];

  function addLog(entry) {
    log = [String(entry), ...log].slice(0, 8);
  }

  function setMode(nextMode) {
    if (CSS_VIZ_MODES.includes(nextMode)) {
      mode = nextMode;
      addLog(`Switched mode -> ${nextMode}`);
    }
    return getState();
  }

  function updateCssom(patch = {}) {
    if (patch.hue !== undefined) hue = clamp(patch.hue, 0, 360, hue);
    if (patch.radius !== undefined) radius = clamp(patch.radius, 0, 40, radius);
    if (patch.fontSize !== undefined) fontSize = clamp(patch.fontSize, 12, 28, fontSize);
    if (patch.themeMode === 'dark' || patch.themeMode === 'light') themeMode = patch.themeMode;
    addLog(`--accent: hsl(${hue}, 82%, 58%) | --radius: ${radius}px`);
    return getState();
  }

  function updateBoxModel(patch = {}) {
    if (patch.boxWidth !== undefined) boxWidth = clamp(patch.boxWidth, 80, 320, boxWidth);
    if (patch.padding !== undefined) padding = clamp(patch.padding, 0, 48, padding);
    if (patch.border !== undefined) border = clamp(patch.border, 0, 16, border);
    if (patch.margin !== undefined) margin = clamp(patch.margin, 0, 40, margin);
    if (patch.boxSizing === 'border-box' || patch.boxSizing === 'content-box') boxSizing = patch.boxSizing;
    const metrics = getBoxMetrics();
    addLog(`box-sizing: ${boxSizing} -> totalWidth=${metrics.totalWidth}px`);
    return getState();
  }

  function getBoxMetrics() {
    const contentWidth = boxSizing === 'border-box'
      ? Math.max(20, boxWidth - (padding + border) * 2)
      : boxWidth;
    const borderBoxWidth = boxSizing === 'border-box'
      ? boxWidth
      : boxWidth + (padding + border) * 2;
    const totalWidth = borderBoxWidth + margin * 2;
    return { contentWidth, borderBoxWidth, totalWidth };
  }

  function updateTransform(patch = {}) {
    if (patch.translateX !== undefined) translateX = clamp(patch.translateX, -120, 120, translateX);
    if (patch.translateY !== undefined) translateY = clamp(patch.translateY, -80, 80, translateY);
    if (patch.rotateZ !== undefined) rotateZ = clamp(patch.rotateZ, -180, 180, rotateZ);
    if (patch.rotateX !== undefined) rotateX = clamp(patch.rotateX, -75, 75, rotateX);
    if (patch.rotateY !== undefined) rotateY = clamp(patch.rotateY, -75, 75, rotateY);
    if (patch.scale !== undefined) scale = clamp(patch.scale, 0.5, 1.6, scale);
    if (patch.perspective !== undefined) perspective = clamp(patch.perspective, 200, 1400, perspective);
    addLog(`transform: translate(${translateX}px, ${translateY}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`);
    return getState();
  }

  function updateMotion(patch = {}) {
    if (patch.durationMs !== undefined) durationMs = clamp(patch.durationMs, 100, 2000, durationMs);
    if (typeof patch.easing === 'string' && patch.easing.trim()) easing = patch.easing.trim().slice(0, 48);
    if (['float', 'pulse', 'spin'].includes(patch.keyframePreset)) keyframePreset = patch.keyframePreset;
    if (patch.motionPlaying !== undefined) motionPlaying = Boolean(patch.motionPlaying);
    if (patch.motionActive !== undefined) motionActive = Boolean(patch.motionActive);
    addLog(`motion: ${keyframePreset} (${durationMs}ms, ${motionPlaying ? 'running' : 'paused'})`);
    return getState();
  }

  function stepRaf(dtMs = 16.67) {
    rafFrame += 1;
    const stepFactor = Math.min(1, rafLerp * rafSpeed * (dtMs / 16.67));
    rafX = Number((rafX + (rafTargetX - rafX) * stepFactor).toFixed(2));
    if (Math.abs(rafTargetX - rafX) < 1.5) {
      rafTargetX = rafTargetX > 0 ? -100 : 100;
    }
    return getState();
  }

  function updateRaf(patch = {}) {
    if (patch.rafRunning !== undefined) rafRunning = Boolean(patch.rafRunning);
    if (patch.rafSpeed !== undefined) rafSpeed = clamp(patch.rafSpeed, 0.2, 3, rafSpeed);
    if (patch.rafLerp !== undefined) rafLerp = clamp(patch.rafLerp, 0.02, 0.4, rafLerp);
    addLog(`rAF: ${rafRunning ? 'running' : 'paused'} | speed=${rafSpeed}x | lerp=${rafLerp}`);
    return getState();
  }

  function updateScroll(patch = {}) {
    if (patch.scrollProgress !== undefined) scrollProgress = clamp(patch.scrollProgress, 0, 100, scrollProgress);
    if (patch.ioThreshold !== undefined) ioThreshold = clamp(patch.ioThreshold, 0.1, 1.0, ioThreshold);
    const visible = getScrollCards().filter((c) => c.visible).length;
    addLog(`scroll=${scrollProgress}% | threshold=${ioThreshold} -> ${visible}/3 visible`);
    return getState();
  }

  function getScrollCards() {
    const sections = [
      { id: 'card-1', start: 0, end: 40 },
      { id: 'card-2', start: 30, end: 75 },
      { id: 'card-3', start: 60, end: 100 }
    ];
    return sections.map((s) => {
      const span = s.end - s.start;
      const ratio = scrollProgress <= s.start
        ? 0
        : scrollProgress >= s.end
          ? 1
          : Number(((scrollProgress - s.start) / span).toFixed(2));
      return { id: s.id, ratio, visible: ratio >= ioThreshold };
    });
  }

  function reset() {
    hue = 220;
    radius = 14;
    fontSize = 16;
    themeMode = 'dark';
    boxWidth = 180;
    padding = 16;
    border = 4;
    margin = 14;
    boxSizing = 'border-box';
    translateX = 0;
    translateY = 0;
    rotateZ = 0;
    rotateX = 18;
    rotateY = -24;
    scale = 1;
    perspective = 600;
    durationMs = 450;
    easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
    keyframePreset = 'float';
    motionPlaying = true;
    motionActive = false;
    rafRunning = false;
    rafFrame = 0;
    rafSpeed = 1.0;
    rafLerp = 0.12;
    rafX = 0;
    rafTargetX = 100;
    scrollProgress = 35;
    ioThreshold = 0.5;
    log = [];
    addLog('Reset CSS visualizer state.');
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    if (CSS_VIZ_MODES.includes(payload.mode)) mode = payload.mode;
    if (payload.hue !== undefined) hue = clamp(payload.hue, 0, 360, hue);
    if (payload.radius !== undefined) radius = clamp(payload.radius, 0, 40, radius);
    if (payload.boxWidth !== undefined) boxWidth = clamp(payload.boxWidth, 80, 320, boxWidth);
    if (payload.padding !== undefined) padding = clamp(payload.padding, 0, 48, padding);
    if (payload.border !== undefined) border = clamp(payload.border, 0, 16, border);
    if (payload.margin !== undefined) margin = clamp(payload.margin, 0, 40, margin);
    if (payload.boxSizing === 'border-box' || payload.boxSizing === 'content-box') boxSizing = payload.boxSizing;
    if (payload.translateX !== undefined) translateX = clamp(payload.translateX, -120, 120, translateX);
    if (payload.translateY !== undefined) translateY = clamp(payload.translateY, -80, 80, translateY);
    if (payload.rotateZ !== undefined) rotateZ = clamp(payload.rotateZ, -180, 180, rotateZ);
    if (payload.rotateX !== undefined) rotateX = clamp(payload.rotateX, -75, 75, rotateX);
    if (payload.rotateY !== undefined) rotateY = clamp(payload.rotateY, -75, 75, rotateY);
    if (payload.scale !== undefined) scale = clamp(payload.scale, 0.5, 1.6, scale);
    if (payload.perspective !== undefined) perspective = clamp(payload.perspective, 200, 1400, perspective);
    if (payload.durationMs !== undefined) durationMs = clamp(payload.durationMs, 100, 2000, durationMs);
    if (['float', 'pulse', 'spin'].includes(payload.keyframePreset)) keyframePreset = payload.keyframePreset;
    if (payload.rafX !== undefined) rafX = clamp(payload.rafX, -120, 120, rafX);
    if (payload.rafFrame !== undefined) rafFrame = clamp(payload.rafFrame, 0, 9999, rafFrame);
    if (payload.scrollProgress !== undefined) scrollProgress = clamp(payload.scrollProgress, 0, 100, scrollProgress);
    if (payload.ioThreshold !== undefined) ioThreshold = clamp(payload.ioThreshold, 0.1, 1.0, ioThreshold);
    addLog(`Synced from code (${mode})`);
    return getState();
  }

  function get3DPayload() {
    const metrics = getBoxMetrics();
    return {
      mode,
      hue,
      radius,
      boxSizing,
      contentWidth: metrics.contentWidth,
      borderBoxWidth: metrics.borderBoxWidth,
      totalWidth: metrics.totalWidth,
      padding,
      border,
      margin,
      translateX,
      translateY,
      rotateX,
      rotateY,
      rotateZ,
      scale,
      perspective,
      durationMs,
      keyframePreset,
      motionPlaying,
      rafX,
      rafFrame,
      scrollProgress,
      ioThreshold,
      visibleCards: getScrollCards().filter((c) => c.visible).length
    };
  }

  function getState() {
    return {
      mode,
      hue,
      radius,
      fontSize,
      themeMode,
      boxWidth,
      padding,
      border,
      margin,
      boxSizing,
      boxMetrics: getBoxMetrics(),
      translateX,
      translateY,
      rotateZ,
      rotateX,
      rotateY,
      scale,
      perspective,
      durationMs,
      easing,
      keyframePreset,
      motionPlaying,
      motionActive,
      rafRunning,
      rafFrame,
      rafSpeed,
      rafLerp,
      rafX,
      scrollProgress,
      ioThreshold,
      scrollCards: getScrollCards(),
      log: log.slice()
    };
  }

  return {
    setMode,
    updateCssom,
    updateBoxModel,
    updateTransform,
    updateMotion,
    stepRaf,
    updateRaf,
    updateScroll,
    reset,
    syncFromCode,
    get3DPayload,
    getState
  };
}

export function mountCssVisualizer(host, options = {}) {
  const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;
  const initialMode = getDefaultCssModeForLesson(options.lessonId || '');
  const engine = createCssVisualizerEngine(initialMode);
  let destroyed = false;
  let rafTimerId = null;

  function notify3D() {
    if (onStateChange && !destroyed) {
      onStateChange(engine.get3DPayload());
    }
  }

  function stopRafLoop() {
    if (rafTimerId !== null) {
      if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafTimerId);
      else clearTimeout(rafTimerId);
      rafTimerId = null;
    }
  }

  function startRafLoop() {
    stopRafLoop();
    const tick = () => {
      if (destroyed || !engine.getState().rafRunning) {
        rafTimerId = null;
        return;
      }
      engine.stepRaf(16.67);
      render();
      notify3D();
      rafTimerId = typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame(tick)
        : setTimeout(tick, 16);
    };
    rafTimerId = typeof requestAnimationFrame === 'function'
      ? requestAnimationFrame(tick)
      : setTimeout(tick, 16);
  }

  function render() {
    if (destroyed || !host) return;
    const lang = typeof options.getLang === 'function' ? options.getLang() : getCurrentLanguage();
    const s = engine.getState();

    const tabs = [
      { id: 'cssom', label: t('cssViz.tabCssom', lang) },
      { id: 'boxmodel', label: t('cssViz.tabBoxModel', lang) },
      { id: 'transform', label: t('cssViz.tabTransform', lang) },
      { id: 'motion', label: t('cssViz.tabMotion', lang) },
      { id: 'raf', label: t('cssViz.tabRaf', lang) },
      { id: 'scroll', label: t('cssViz.tabScroll', lang) }
    ];

    let bodyHtml = '';

    if (s.mode === 'cssom') {
      const accent = `hsl(${s.hue}, 82%, 58%)`;
      const bg = s.themeMode === 'light' ? '#f8fafc' : '#0f172a';
      const fg = s.themeMode === 'light' ? '#0f172a' : '#f8fafc';
      bodyHtml = `
        <div class="css-viz-grid">
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.controlsLabel', lang))}</div>
            <label class="css-viz-range-row"><span>--accent-hue: ${s.hue}deg</span><input type="range" min="0" max="360" value="${s.hue}" data-css-range="hue" /></label>
            <label class="css-viz-range-row"><span>--radius: ${s.radius}px</span><input type="range" min="0" max="40" value="${s.radius}" data-css-range="radius" /></label>
            <label class="css-viz-range-row"><span>font-size: ${s.fontSize}px</span><input type="range" min="12" max="28" value="${s.fontSize}" data-css-range="fontSize" /></label>
            <div class="css-viz-controls">
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="toggleTheme">${escapeHtml(t('cssViz.toggleThemeBtn', lang))}: ${escapeHtml(s.themeMode)}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="reset">${escapeHtml(t('cssViz.resetBtn', lang))}</button>
            </div>
          </div>
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.previewLabel', lang))}</div>
            <div class="css-viz-stage" style="background:${bg};color:${fg};">
              <div class="css-viz-demo-card" style="border-radius:${s.radius}px;border-color:${accent};font-size:${s.fontSize}px;">
                <span class="css-viz-pill" style="background:${accent};">CSSOM</span>
                <strong>getComputedStyle()</strong>
              </div>
            </div>
            <pre class="css-viz-code">:root {\n  --accent: ${accent};\n  --radius: ${s.radius}px;\n  font-size: ${s.fontSize}px;\n}</pre>
          </div>
        </div>
      `;
    } else if (s.mode === 'boxmodel') {
      const m = s.boxMetrics;
      bodyHtml = `
        <div class="css-viz-grid">
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.controlsLabel', lang))}</div>
            <label class="css-viz-range-row"><span>width: ${s.boxWidth}px</span><input type="range" min="80" max="320" value="${s.boxWidth}" data-css-range="boxWidth" /></label>
            <label class="css-viz-range-row"><span>padding: ${s.padding}px</span><input type="range" min="0" max="48" value="${s.padding}" data-css-range="padding" /></label>
            <label class="css-viz-range-row"><span>border: ${s.border}px</span><input type="range" min="0" max="16" value="${s.border}" data-css-range="border" /></label>
            <label class="css-viz-range-row"><span>margin: ${s.margin}px</span><input type="range" min="0" max="40" value="${s.margin}" data-css-range="margin" /></label>
            <div class="css-viz-controls">
              <button type="button" class="btn btn-primary btn-sm" data-css-action="toggleBoxSizing">box-sizing: ${escapeHtml(s.boxSizing)}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="reset">${escapeHtml(t('cssViz.resetBtn', lang))}</button>
            </div>
          </div>
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.previewLabel', lang))}</div>
            <div class="css-viz-box-margin" style="padding:${Math.min(24, s.margin)}px;">
              <div class="css-viz-box-border" style="border-width:${s.border}px;padding:${Math.min(28, s.padding)}px;">
                <div class="css-viz-box-content">Content: ${m.contentWidth}px</div>
              </div>
            </div>
            <pre class="css-viz-code">content-box: ${m.contentWidth}px\nborder-box:  ${m.borderBoxWidth}px\ntotal outer: ${m.totalWidth}px</pre>
          </div>
        </div>
      `;
    } else if (s.mode === 'transform') {
      const transformCss = `translate(${s.translateX}px, ${s.translateY}px) rotateX(${s.rotateX}deg) rotateY(${s.rotateY}deg) rotateZ(${s.rotateZ}deg) scale(${s.scale})`;
      bodyHtml = `
        <div class="css-viz-grid">
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.controlsLabel', lang))}</div>
            <label class="css-viz-range-row"><span>translateX: ${s.translateX}px</span><input type="range" min="-100" max="100" value="${s.translateX}" data-css-range="translateX" /></label>
            <label class="css-viz-range-row"><span>rotateX: ${s.rotateX}deg</span><input type="range" min="-70" max="70" value="${s.rotateX}" data-css-range="rotateX" /></label>
            <label class="css-viz-range-row"><span>rotateY: ${s.rotateY}deg</span><input type="range" min="-70" max="70" value="${s.rotateY}" data-css-range="rotateY" /></label>
            <label class="css-viz-range-row"><span>rotateZ: ${s.rotateZ}deg</span><input type="range" min="-180" max="180" value="${s.rotateZ}" data-css-range="rotateZ" /></label>
            <label class="css-viz-range-row"><span>scale: ${s.scale}</span><input type="range" min="0.5" max="1.5" step="0.05" value="${s.scale}" data-css-range="scale" /></label>
            <label class="css-viz-range-row"><span>perspective: ${s.perspective}px</span><input type="range" min="200" max="1200" step="20" value="${s.perspective}" data-css-range="perspective" /></label>
            <div class="css-viz-controls">
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="reset">${escapeHtml(t('cssViz.resetBtn', lang))}</button>
            </div>
          </div>
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.previewLabel', lang))}</div>
            <div class="css-viz-stage" style="perspective:${s.perspective}px;">
              <div class="css-viz-3d-card" style="transform:${transformCss};">3D CSS</div>
            </div>
            <pre class="css-viz-code">perspective: ${s.perspective}px;\ntransform: ${transformCss};</pre>
          </div>
        </div>
      `;
    } else if (s.mode === 'motion') {
      const animClass = `css-viz-anim-${s.keyframePreset}`;
      bodyHtml = `
        <div class="css-viz-grid">
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.controlsLabel', lang))}</div>
            <label class="css-viz-range-row"><span>duration: ${s.durationMs}ms</span><input type="range" min="150" max="1800" step="50" value="${s.durationMs}" data-css-range="durationMs" /></label>
            <div class="css-viz-controls">
              <button type="button" class="btn btn-sm ${s.keyframePreset === 'float' ? 'btn-primary' : 'btn-secondary'}" data-css-preset="float">float</button>
              <button type="button" class="btn btn-sm ${s.keyframePreset === 'pulse' ? 'btn-primary' : 'btn-secondary'}" data-css-preset="pulse">pulse</button>
              <button type="button" class="btn btn-sm ${s.keyframePreset === 'spin' ? 'btn-primary' : 'btn-secondary'}" data-css-preset="spin">spin</button>
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="toggleMotionPlay">${escapeHtml(s.motionPlaying ? t('cssViz.pauseBtn', lang) : t('cssViz.playBtn', lang))}</button>
            </div>
          </div>
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.previewLabel', lang))}</div>
            <div class="css-viz-stage">
              <div class="css-viz-3d-card ${animClass}" style="animation-duration:${s.durationMs}ms;animation-play-state:${s.motionPlaying ? 'running' : 'paused'};">@keyframes</div>
            </div>
            <pre class="css-viz-code">animation: ${s.keyframePreset} ${s.durationMs}ms ${s.easing} infinite;\nanimation-play-state: ${s.motionPlaying ? 'running' : 'paused'};</pre>
          </div>
        </div>
      `;
    } else if (s.mode === 'raf') {
      bodyHtml = `
        <div class="css-viz-grid">
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.controlsLabel', lang))}</div>
            <label class="css-viz-range-row"><span>speed: ${s.rafSpeed}x</span><input type="range" min="0.2" max="3" step="0.1" value="${s.rafSpeed}" data-css-range="rafSpeed" /></label>
            <label class="css-viz-range-row"><span>lerp: ${s.rafLerp}</span><input type="range" min="0.02" max="0.4" step="0.02" value="${s.rafLerp}" data-css-range="rafLerp" /></label>
            <div class="css-viz-controls">
              <button type="button" class="btn btn-primary btn-sm" data-css-action="toggleRaf">${escapeHtml(s.rafRunning ? t('cssViz.pauseBtn', lang) : t('cssViz.playBtn', lang))}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="stepRaf">${escapeHtml(t('cssViz.stepFrameBtn', lang))}</button>
              <button type="button" class="btn btn-secondary btn-sm" data-css-action="reset">${escapeHtml(t('cssViz.resetBtn', lang))}</button>
            </div>
          </div>
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.previewLabel', lang))} (Frame #${s.rafFrame})</div>
            <div class="css-viz-stage">
              <div class="css-viz-raf-ball" style="transform:translateX(${s.rafX}px);"></div>
            </div>
            <pre class="css-viz-code">x = lerp(x, target, ${s.rafLerp}) -> x = ${s.rafX}px\nframe = ${s.rafFrame} (~60fps)</pre>
          </div>
        </div>
      `;
    } else {
      const cardsHtml = s.scrollCards.map((c) => `
        <div class="css-viz-scroll-card ${c.visible ? 'is-visible' : ''}">
          <strong>${escapeHtml(c.id)}</strong>
          <span>ratio: ${c.ratio} · ${c.visible ? 'isIntersecting: true' : 'hidden'}</span>
        </div>
      `).join('');
      bodyHtml = `
        <div class="css-viz-grid">
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.controlsLabel', lang))}</div>
            <label class="css-viz-range-row"><span>scroll: ${s.scrollProgress}%</span><input type="range" min="0" max="100" value="${s.scrollProgress}" data-css-range="scrollProgress" /></label>
            <label class="css-viz-range-row"><span>threshold: ${s.ioThreshold}</span><input type="range" min="0.1" max="1.0" step="0.1" value="${s.ioThreshold}" data-css-range="ioThreshold" /></label>
            <div class="css-viz-progress-track"><div class="css-viz-progress-fill" style="width:${s.scrollProgress}%;"></div></div>
          </div>
          <div class="css-viz-panel">
            <div class="css-viz-panel-head">${escapeHtml(t('cssViz.scrollPreviewLabel', lang))}</div>
            <div class="css-viz-scroll-list">${cardsHtml}</div>
          </div>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="css-viz-root">
        <div class="css-viz-header">
          <div>
            <h4 class="css-viz-title">${escapeHtml(t('cssViz.title', lang))}</h4>
            <p class="css-viz-subtitle">${escapeHtml(t('cssViz.subtitle', lang))}</p>
          </div>
          <div class="css-viz-tabs" role="tablist">
            ${tabs.map((tab) => `<button type="button" class="css-viz-tab-btn ${s.mode === tab.id ? 'is-active' : ''}" data-css-tab="${tab.id}">${escapeHtml(tab.label)}</button>`).join('')}
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;

    host.querySelectorAll('[data-css-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopRafLoop();
        engine.updateRaf({ rafRunning: false });
        engine.setMode(btn.getAttribute('data-css-tab'));
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-css-range]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.getAttribute('data-css-range');
        const val = Number(input.value);
        if (['hue', 'radius', 'fontSize'].includes(key)) engine.updateCssom({ [key]: val });
        else if (['boxWidth', 'padding', 'border', 'margin'].includes(key)) engine.updateBoxModel({ [key]: val });
        else if (['translateX', 'translateY', 'rotateX', 'rotateY', 'rotateZ', 'scale', 'perspective'].includes(key)) engine.updateTransform({ [key]: val });
        else if (key === 'durationMs') engine.updateMotion({ durationMs: val });
        else if (['rafSpeed', 'rafLerp'].includes(key)) engine.updateRaf({ [key]: val });
        else if (['scrollProgress', 'ioThreshold'].includes(key)) engine.updateScroll({ [key]: val });
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-css-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.updateMotion({ keyframePreset: btn.getAttribute('data-css-preset') });
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-css-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-css-action');
        if (act === 'toggleTheme') engine.updateCssom({ themeMode: s.themeMode === 'dark' ? 'light' : 'dark' });
        else if (act === 'toggleBoxSizing') engine.updateBoxModel({ boxSizing: s.boxSizing === 'border-box' ? 'content-box' : 'border-box' });
        else if (act === 'toggleMotionPlay') engine.updateMotion({ motionPlaying: !s.motionPlaying });
        else if (act === 'toggleRaf') {
          const next = !s.rafRunning;
          engine.updateRaf({ rafRunning: next });
          if (next) startRafLoop();
          else stopRafLoop();
        } else if (act === 'stepRaf') {
          engine.stepRaf(16.67);
        } else if (act === 'reset') {
          stopRafLoop();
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
    updateLanguage: () => render(),
    syncFromCode: (payload) => {
      engine.syncFromCode(payload);
      render();
      notify3D();
    },
    destroy: () => {
      destroyed = true;
      stopRafLoop();
      if (host) host.innerHTML = '';
    }
  };
}
