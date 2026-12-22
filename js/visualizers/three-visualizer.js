/**
 * Phase 4.4 — Interactive Three.js 3D Visualizer
 * 11 Modes: scene, geometry, xyz, lighting, camera, texture, animation, raycast, model, particles, postfx
 * Drives the existing shared LessonThreeStage WebGLRenderer via onStateChange(payload).
 */
import { t, getCurrentLanguage } from '../language.js';

export const THREE_VIZ_MODES = [
  'scene',
  'geometry',
  'xyz',
  'lighting',
  'camera',
  'texture',
  'animation',
  'raycast',
  'model',
  'particles',
  'postfx'
];

export function getDefaultThreeModeForLesson(lessonId = '') {
  const map = {
    'three-stage-01': 'scene',
    'three-stage-02': 'geometry',
    'three-stage-03': 'xyz',
    'three-stage-04': 'lighting',
    'three-stage-05': 'scene',
    'three-stage-06': 'camera',
    'three-stage-07': 'texture',
    'three-stage-08': 'geometry',
    'three-stage-09': 'animation',
    'three-stage-10': 'raycast',
    'three-stage-11': 'camera',
    'three-stage-12': 'model',
    'three-stage-13': 'particles',
    'three-stage-14': 'postfx',
    'three-stage-15': 'scene'
  };
  return map[lessonId] || 'scene';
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

export function createThreeVisualizerEngine(initialMode = 'scene') {
  let mode = THREE_VIZ_MODES.includes(initialMode) ? initialMode : 'scene';

  let geometry = 'box';
  let material = 'standard';
  let hue = 230;
  let roughness = 0.35;
  let metalness = 0.25;

  let posX = 0;
  let posY = 0;
  let posZ = 0;
  let rotX = 15;
  let rotY = 25;
  let rotZ = 0;
  let scale = 1.0;

  let ambientIntensity = 0.7;
  let dirIntensity = 1.1;
  let shadowsEnabled = true;

  let cameraFov = 50;
  let cameraZ = 5.2;
  let projection = 'perspective';
  let orbitDamping = true;

  let texturePattern = 'checker';
  let uvRepeat = 2;

  let animPlaying = true;
  let animSpeed = 1.0;
  let animClip = 'orbit';
  let animFrame = 0;

  let pointerNdcX = 0;
  let pointerNdcY = 0;
  let rayHitId = 'mesh-center';
  let rayHitCount = 0;

  let modelPreset = 'satellite';

  let particleCount = 160;
  let particleSpread = 3.2;

  let bloomIntensity = 0.45;
  let exposure = 1.1;

  function setMode(nextMode) {
    if (THREE_VIZ_MODES.includes(nextMode)) mode = nextMode;
    return getState();
  }

  function update(patch = {}) {
    if (!patch || typeof patch !== 'object') return getState();
    if (THREE_VIZ_MODES.includes(patch.mode)) mode = patch.mode;
    if (['box', 'sphere', 'torus', 'cone', 'icosahedron'].includes(patch.geometry)) geometry = patch.geometry;
    if (['standard', 'wireframe', 'phong', 'physical'].includes(patch.material)) material = patch.material;
    if (patch.hue !== undefined) hue = clamp(patch.hue, 0, 360, hue);
    if (patch.roughness !== undefined) roughness = clamp(patch.roughness, 0, 1, roughness);
    if (patch.metalness !== undefined) metalness = clamp(patch.metalness, 0, 1, metalness);

    if (patch.posX !== undefined) posX = clamp(patch.posX, -2.5, 2.5, posX);
    if (patch.posY !== undefined) posY = clamp(patch.posY, -1.8, 1.8, posY);
    if (patch.posZ !== undefined) posZ = clamp(patch.posZ, -2.5, 2.5, posZ);
    if (patch.rotX !== undefined) rotX = clamp(patch.rotX, -180, 180, rotX);
    if (patch.rotY !== undefined) rotY = clamp(patch.rotY, -180, 180, rotY);
    if (patch.rotZ !== undefined) rotZ = clamp(patch.rotZ, -180, 180, rotZ);
    if (patch.scale !== undefined) scale = clamp(patch.scale, 0.4, 2.0, scale);

    if (patch.ambientIntensity !== undefined) ambientIntensity = clamp(patch.ambientIntensity, 0, 2, ambientIntensity);
    if (patch.dirIntensity !== undefined) dirIntensity = clamp(patch.dirIntensity, 0, 2.5, dirIntensity);
    if (patch.shadowsEnabled !== undefined) shadowsEnabled = Boolean(patch.shadowsEnabled);

    if (patch.cameraFov !== undefined) cameraFov = clamp(patch.cameraFov, 25, 95, cameraFov);
    if (patch.cameraZ !== undefined) cameraZ = clamp(patch.cameraZ, 2.5, 10, cameraZ);
    if (['perspective', 'orthographic'].includes(patch.projection)) projection = patch.projection;
    if (patch.orbitDamping !== undefined) orbitDamping = Boolean(patch.orbitDamping);

    if (['checker', 'grid', 'gradient'].includes(patch.texturePattern)) texturePattern = patch.texturePattern;
    if (patch.uvRepeat !== undefined) uvRepeat = clamp(patch.uvRepeat, 1, 6, uvRepeat);

    if (patch.animPlaying !== undefined) animPlaying = Boolean(patch.animPlaying);
    if (patch.animSpeed !== undefined) animSpeed = clamp(patch.animSpeed, 0.2, 3.0, animSpeed);
    if (['orbit', 'bounce', 'spin'].includes(patch.animClip)) animClip = patch.animClip;
    if (patch.animFrame !== undefined) animFrame = clamp(patch.animFrame, 0, 9999, animFrame);

    if (patch.pointerNdcX !== undefined) pointerNdcX = clamp(patch.pointerNdcX, -1, 1, pointerNdcX);
    if (patch.pointerNdcY !== undefined) pointerNdcY = clamp(patch.pointerNdcY, -1, 1, pointerNdcY);
    if (typeof patch.rayHitId === 'string') rayHitId = patch.rayHitId.slice(0, 32);

    if (['satellite', 'robot', 'spaceship'].includes(patch.modelPreset)) modelPreset = patch.modelPreset;

    if (patch.particleCount !== undefined) particleCount = clamp(patch.particleCount, 40, 400, particleCount);
    if (patch.particleSpread !== undefined) particleSpread = clamp(patch.particleSpread, 1.5, 5.5, particleSpread);

    if (patch.bloomIntensity !== undefined) bloomIntensity = clamp(patch.bloomIntensity, 0, 1.5, bloomIntensity);
    if (patch.exposure !== undefined) exposure = clamp(patch.exposure, 0.5, 2.0, exposure);

    return getState();
  }

  function stepAnimation() {
    animFrame += 1;
    rotY = Number(((rotY + 12 * animSpeed) % 360).toFixed(1));
    if (animClip === 'bounce') {
      posY = Number((Math.sin(animFrame * 0.45 * animSpeed) * 0.65).toFixed(2));
    }
    return getState();
  }

  function castRay(ndcX, ndcY) {
    pointerNdcX = clamp(ndcX, -1, 1, 0);
    pointerNdcY = clamp(ndcY, -1, 1, 0);
    rayHitCount += 1;
    if (pointerNdcX < -0.3) rayHitId = 'mesh-left';
    else if (pointerNdcX > 0.3) rayHitId = 'mesh-right';
    else rayHitId = 'mesh-center';
    return getState();
  }

  function reset() {
    geometry = 'box';
    material = 'standard';
    hue = 230;
    roughness = 0.35;
    metalness = 0.25;
    posX = 0;
    posY = 0;
    posZ = 0;
    rotX = 15;
    rotY = 25;
    rotZ = 0;
    scale = 1.0;
    ambientIntensity = 0.7;
    dirIntensity = 1.1;
    shadowsEnabled = true;
    cameraFov = 50;
    cameraZ = 5.2;
    projection = 'perspective';
    orbitDamping = true;
    texturePattern = 'checker';
    uvRepeat = 2;
    animPlaying = true;
    animSpeed = 1.0;
    animClip = 'orbit';
    animFrame = 0;
    pointerNdcX = 0;
    pointerNdcY = 0;
    rayHitId = 'mesh-center';
    rayHitCount = 0;
    modelPreset = 'satellite';
    particleCount = 160;
    particleSpread = 3.2;
    bloomIntensity = 0.45;
    exposure = 1.1;
    return getState();
  }

  function get3DPayload() {
    return {
      mode,
      geometry,
      material,
      hue,
      roughness,
      metalness,
      posX,
      posY,
      posZ,
      rotX,
      rotY,
      rotZ,
      scale,
      ambientIntensity,
      dirIntensity,
      shadowsEnabled,
      cameraFov,
      cameraZ,
      projection,
      orbitDamping,
      texturePattern,
      uvRepeat,
      animPlaying,
      animSpeed,
      animClip,
      animFrame,
      pointerNdcX,
      pointerNdcY,
      rayHitId,
      modelPreset,
      particleCount,
      particleSpread,
      bloomIntensity,
      exposure
    };
  }

  function getState() {
    return {
      ...get3DPayload(),
      rayHitCount,
      rotRadX: Number(((rotX * Math.PI) / 180).toFixed(3)),
      rotRadY: Number(((rotY * Math.PI) / 180).toFixed(3)),
      rotRadZ: Number(((rotZ * Math.PI) / 180).toFixed(3))
    };
  }

  return {
    setMode,
    update,
    stepAnimation,
    castRay,
    reset,
    syncFromCode: (payload) => update(payload),
    get3DPayload,
    getState
  };
}

export function mountThreeVisualizer(host, options = {}) {
  const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;
  const initialMode = getDefaultThreeModeForLesson(options.lessonId || '');
  const engine = createThreeVisualizerEngine(initialMode);
  let destroyed = false;

  function notify3D() {
    if (onStateChange && !destroyed) {
      onStateChange(engine.get3DPayload());
    }
  }

  function render() {
    if (destroyed || !host) return;
    const lang = typeof options.getLang === 'function' ? options.getLang() : getCurrentLanguage();
    const s = engine.getState();

    const tabs = [
      { id: 'scene', label: t('threeViz.tabScene', lang) },
      { id: 'geometry', label: t('threeViz.tabGeometry', lang) },
      { id: 'xyz', label: t('threeViz.tabXyz', lang) },
      { id: 'lighting', label: t('threeViz.tabLighting', lang) },
      { id: 'camera', label: t('threeViz.tabCamera', lang) },
      { id: 'texture', label: t('threeViz.tabTexture', lang) },
      { id: 'animation', label: t('threeViz.tabAnimation', lang) },
      { id: 'raycast', label: t('threeViz.tabRaycast', lang) },
      { id: 'model', label: t('threeViz.tabModel', lang) },
      { id: 'particles', label: t('threeViz.tabParticles', lang) },
      { id: 'postfx', label: t('threeViz.tabPostfx', lang) }
    ];

    let controlsHtml = '';
    let readoutCode = '';

    if (s.mode === 'geometry' || s.mode === 'scene') {
      controlsHtml = `
        <div class="three-viz-btn-row">
          ${['box', 'sphere', 'torus', 'cone', 'icosahedron'].map((g) => `<button type="button" class="btn btn-sm ${s.geometry === g ? 'btn-primary' : 'btn-secondary'}" data-t3-set="geometry:${g}">${g}</button>`).join('')}
        </div>
        <div class="three-viz-btn-row">
          ${['standard', 'wireframe', 'phong', 'physical'].map((m) => `<button type="button" class="btn btn-sm ${s.material === m ? 'btn-primary' : 'btn-secondary'}" data-t3-set="material:${m}">${m}</button>`).join('')}
        </div>
        <label class="three-viz-range"><span>hue: ${s.hue}deg</span><input type="range" min="0" max="360" value="${s.hue}" data-t3-range="hue" /></label>
        <label class="three-viz-range"><span>roughness: ${s.roughness}</span><input type="range" min="0" max="1" step="0.05" value="${s.roughness}" data-t3-range="roughness" /></label>
        <label class="three-viz-range"><span>metalness: ${s.metalness}</span><input type="range" min="0" max="1" step="0.05" value="${s.metalness}" data-t3-range="metalness" /></label>
      `;
      readoutCode = `geometry: ${s.geometry}\nmaterial: ${s.material} (roughness: ${s.roughness}, metalness: ${s.metalness})\ncolor: hsl(${s.hue}, 78%, 55%)`;
    } else if (s.mode === 'xyz') {
      controlsHtml = `
        <label class="three-viz-range"><span>position.x: ${s.posX}</span><input type="range" min="-2.5" max="2.5" step="0.1" value="${s.posX}" data-t3-range="posX" /></label>
        <label class="three-viz-range"><span>position.y: ${s.posY}</span><input type="range" min="-1.8" max="1.8" step="0.1" value="${s.posY}" data-t3-range="posY" /></label>
        <label class="three-viz-range"><span>position.z: ${s.posZ}</span><input type="range" min="-2.5" max="2.5" step="0.1" value="${s.posZ}" data-t3-range="posZ" /></label>
        <label class="three-viz-range"><span>rotation.x: ${s.rotX}deg (${s.rotRadX} rad)</span><input type="range" min="-180" max="180" value="${s.rotX}" data-t3-range="rotX" /></label>
        <label class="three-viz-range"><span>rotation.y: ${s.rotY}deg (${s.rotRadY} rad)</span><input type="range" min="-180" max="180" value="${s.rotY}" data-t3-range="rotY" /></label>
        <label class="three-viz-range"><span>scale: ${s.scale}x</span><input type="range" min="0.4" max="2.0" step="0.05" value="${s.scale}" data-t3-range="scale" /></label>
      `;
      readoutCode = `mesh.position.set(${s.posX}, ${s.posY}, ${s.posZ});\nmesh.rotation.set(${s.rotRadX}, ${s.rotRadY}, ${s.rotRadZ});\nmesh.scale.setScalar(${s.scale});`;
    } else if (s.mode === 'lighting') {
      controlsHtml = `
        <label class="three-viz-range"><span>AmbientLight: ${s.ambientIntensity}</span><input type="range" min="0" max="2" step="0.1" value="${s.ambientIntensity}" data-t3-range="ambientIntensity" /></label>
        <label class="three-viz-range"><span>DirectionalLight: ${s.dirIntensity}</span><input type="range" min="0" max="2.5" step="0.1" value="${s.dirIntensity}" data-t3-range="dirIntensity" /></label>
        <div class="three-viz-btn-row">
          <button type="button" class="btn btn-sm ${s.shadowsEnabled ? 'btn-primary' : 'btn-secondary'}" data-t3-action="toggleShadows">shadows: ${s.shadowsEnabled ? 'ON' : 'OFF'}</button>
        </div>
      `;
      readoutCode = `ambient.intensity = ${s.ambientIntensity};\ndirectional.intensity = ${s.dirIntensity};\nrenderer.shadowMap.enabled = ${s.shadowsEnabled};`;
    } else if (s.mode === 'camera') {
      controlsHtml = `
        <label class="three-viz-range"><span>FOV: ${s.cameraFov}deg</span><input type="range" min="25" max="95" value="${s.cameraFov}" data-t3-range="cameraFov" /></label>
        <label class="three-viz-range"><span>camera.position.z: ${s.cameraZ}</span><input type="range" min="2.5" max="10" step="0.2" value="${s.cameraZ}" data-t3-range="cameraZ" /></label>
        <div class="three-viz-btn-row">
          <button type="button" class="btn btn-sm ${s.projection === 'perspective' ? 'btn-primary' : 'btn-secondary'}" data-t3-set="projection:perspective">Perspective</button>
          <button type="button" class="btn btn-sm ${s.projection === 'orthographic' ? 'btn-primary' : 'btn-secondary'}" data-t3-set="projection:orthographic">Orthographic</button>
          <button type="button" class="btn btn-sm ${s.orbitDamping ? 'btn-primary' : 'btn-secondary'}" data-t3-action="toggleDamping">Damping: ${s.orbitDamping ? 'ON' : 'OFF'}</button>
        </div>
      `;
      readoutCode = `projection: ${s.projection} | fov: ${s.cameraFov}deg\ncamera.position.set(0, 1.2, ${s.cameraZ});\ncontrols.enableDamping = ${s.orbitDamping};`;
    } else if (s.mode === 'texture') {
      controlsHtml = `
        <div class="three-viz-btn-row">
          ${['checker', 'grid', 'gradient'].map((p) => `<button type="button" class="btn btn-sm ${s.texturePattern === p ? 'btn-primary' : 'btn-secondary'}" data-t3-set="texturePattern:${p}">${p}</button>`).join('')}
        </div>
        <label class="three-viz-range"><span>UV repeat: ${s.uvRepeat}x${s.uvRepeat}</span><input type="range" min="1" max="6" step="1" value="${s.uvRepeat}" data-t3-range="uvRepeat" /></label>
      `;
      readoutCode = `texture = createProceduralTexture("${s.texturePattern}");\ntexture.repeat.set(${s.uvRepeat}, ${s.uvRepeat});\ntexture.wrapS = texture.wrapT = THREE.RepeatWrapping;`;
    } else if (s.mode === 'animation') {
      controlsHtml = `
        <div class="three-viz-btn-row">
          ${['orbit', 'bounce', 'spin'].map((c) => `<button type="button" class="btn btn-sm ${s.animClip === c ? 'btn-primary' : 'btn-secondary'}" data-t3-set="animClip:${c}">${c}</button>`).join('')}
        </div>
        <label class="three-viz-range"><span>speed: ${s.animSpeed}x</span><input type="range" min="0.2" max="3" step="0.1" value="${s.animSpeed}" data-t3-range="animSpeed" /></label>
        <div class="three-viz-btn-row">
          <button type="button" class="btn btn-primary btn-sm" data-t3-action="toggleAnim">${escapeHtml(s.animPlaying ? t('threeViz.pauseBtn', lang) : t('threeViz.playBtn', lang))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-t3-action="stepAnim">${escapeHtml(t('threeViz.stepBtn', lang))}</button>
        </div>
      `;
      readoutCode = `clip: "${s.animClip}" | speed: ${s.animSpeed}x | playing: ${s.animPlaying}\nframe: ${s.animFrame} | rotY: ${s.rotY}deg`;
    } else if (s.mode === 'raycast') {
      controlsHtml = `
        <div class="three-viz-btn-row">
          <button type="button" class="btn btn-sm ${s.rayHitId === 'mesh-left' ? 'btn-primary' : 'btn-secondary'}" data-t3-ray="-0.7,0">Ray -> Left</button>
          <button type="button" class="btn btn-sm ${s.rayHitId === 'mesh-center' ? 'btn-primary' : 'btn-secondary'}" data-t3-ray="0,0">Ray -> Center</button>
          <button type="button" class="btn btn-sm ${s.rayHitId === 'mesh-right' ? 'btn-primary' : 'btn-secondary'}" data-t3-ray="0.7,0">Ray -> Right</button>
        </div>
      `;
      readoutCode = `raycaster.setFromCamera({ x: ${s.pointerNdcX}, y: ${s.pointerNdcY} }, camera);\nhit: "${s.rayHitId}" (total picks: ${s.rayHitCount})`;
    } else if (s.mode === 'model') {
      controlsHtml = `
        <div class="three-viz-btn-row">
          ${['satellite', 'robot', 'spaceship'].map((m) => `<button type="button" class="btn btn-sm ${s.modelPreset === m ? 'btn-primary' : 'btn-secondary'}" data-t3-set="modelPreset:${m}">${m}.glb</button>`).join('')}
        </div>
      `;
      readoutCode = `gltfLoader.load("models/${s.modelPreset}.glb", (gltf) => {\n  scene.add(gltf.scene); // procedural preview active\n});`;
    } else if (s.mode === 'particles') {
      controlsHtml = `
        <label class="three-viz-range"><span>count: ${s.particleCount}</span><input type="range" min="40" max="400" step="20" value="${s.particleCount}" data-t3-range="particleCount" /></label>
        <label class="three-viz-range"><span>spread: ${s.particleSpread}</span><input type="range" min="1.5" max="5.5" step="0.2" value="${s.particleSpread}" data-t3-range="particleSpread" /></label>
      `;
      readoutCode = `new THREE.Points(bufferGeo, pointsMat); // ${s.particleCount} vertices in 1 draw call\nspreadRadius: ${s.particleSpread}`;
    } else {
      controlsHtml = `
        <label class="three-viz-range"><span>bloom glow: ${s.bloomIntensity}</span><input type="range" min="0" max="1.5" step="0.05" value="${s.bloomIntensity}" data-t3-range="bloomIntensity" /></label>
        <label class="three-viz-range"><span>exposure: ${s.exposure}</span><input type="range" min="0.5" max="2.0" step="0.05" value="${s.exposure}" data-t3-range="exposure" /></label>
      `;
      readoutCode = `unrealBloomPass.strength = ${s.bloomIntensity};\nrenderer.toneMappingExposure = ${s.exposure};`;
    }

    host.innerHTML = `
      <div class="three-viz-root">
        <div class="three-viz-header">
          <div>
            <h4 class="three-viz-title">${escapeHtml(t('threeViz.title', lang))}</h4>
            <p class="three-viz-subtitle">${escapeHtml(t('threeViz.subtitle', lang))}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-t3-action="reset">${escapeHtml(t('threeViz.resetBtn', lang))}</button>
        </div>
        <div class="three-viz-tabs" role="tablist">
          ${tabs.map((tab) => `<button type="button" class="three-viz-tab-btn ${s.mode === tab.id ? 'is-active' : ''}" data-t3-tab="${tab.id}">${escapeHtml(tab.label)}</button>`).join('')}
        </div>
        <div class="three-viz-grid">
          <div class="three-viz-panel">
            <div class="three-viz-panel-head">${escapeHtml(t('threeViz.controlsLabel', lang))}</div>
            ${controlsHtml}
          </div>
          <div class="three-viz-panel">
            <div class="three-viz-panel-head">${escapeHtml(t('threeViz.stateLabel', lang))}</div>
            <pre class="three-viz-code">${escapeHtml(readoutCode)}</pre>
          </div>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-t3-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.setMode(btn.getAttribute('data-t3-tab'));
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-t3-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [key, val] = btn.getAttribute('data-t3-set').split(':');
        engine.update({ [key]: val });
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-t3-range]').forEach((input) => {
      input.addEventListener('input', () => {
        const key = input.getAttribute('data-t3-range');
        engine.update({ [key]: Number(input.value) });
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-t3-ray]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [x, y] = btn.getAttribute('data-t3-ray').split(',').map(Number);
        engine.castRay(x, y);
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-t3-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-t3-action');
        if (act === 'toggleShadows') engine.update({ shadowsEnabled: !s.shadowsEnabled });
        else if (act === 'toggleDamping') engine.update({ orbitDamping: !s.orbitDamping });
        else if (act === 'toggleAnim') engine.update({ animPlaying: !s.animPlaying });
        else if (act === 'stepAnim') engine.stepAnimation();
        else if (act === 'reset') engine.reset();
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
      if (host) host.innerHTML = '';
    }
  };
}
