/**
 * Real Three.js Interactive 3D Visual Controller for Stage 2 Lessons & Standalone Playground.
 * Dynamically imports Three.js ES module so the rest of the app has zero hard dependency
 * and degrades gracefully if offline.
 * Supports XYZ AxesHelper, position/rotation/scale controls, wheel zoom, and touch-friendly orbit drag.
 */

const THREE_CDN_URL = 'https://cdn.jsdelivr.net/npm/three@0.164.1/build/three.module.js';

let THREE = null;
let loadPromise = null;

async function loadThree() {
  if (THREE) return THREE;
  if (!loadPromise) {
    loadPromise = import(THREE_CDN_URL).then((mod) => {
      THREE = mod;
      return THREE;
    });
  }
  return loadPromise;
}

export class LessonThreeStage {
  constructor(container, options = {}) {
    this.container = container;
    this.onPositionChange = typeof options.onPositionChange === 'function' ? options.onPositionChange : null;
    this.onTransformChange = typeof options.onTransformChange === 'function' ? options.onTransformChange : null;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.group = null;
    this.primaryMesh = null;
    this.gridHelper = null;
    this.axesHelper = null;
    this.rafId = null;
    this.resizeObserver = null;
    this._boundWindowResize = null;
    this.isDragging = false;
    this.prevPointer = { x: 0, y: 0 };
    this.targetRotY = 0.55;
    this.targetRotX = 0.28;
    this.cameraDistance = 6.2;
    this.autoSpin = options.autoSpin !== undefined ? Boolean(options.autoSpin) : true;
    this.spinSpeed = 0.006;
    this.axesVisible = true;
    this.mode = 'single-box';
    this.disposed = false;
  }

  async init(mode = 'single-box') {
    this.mode = mode;
    const three = await loadThree();
    if (this.disposed || !this.container) return;

    this.container.innerHTML = '';

    const width = Math.max(this.container.clientWidth, 160);
    const height = Math.max(this.container.clientHeight, 200);

    this.scene = new three.Scene();
    this.syncThemeBackground();

    this.camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
    this.updateCameraPosition();

    this.renderer = new three.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.getOptimalPixelRatio());
    this.renderer.setSize(width, height, false);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.style.maxWidth = '100%';
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.touchAction = 'none';
    this.container.appendChild(this.renderer.domElement);

    // Lighting
    const ambient = new three.AmbientLight(0xffffff, 0.72);
    const dirLight = new three.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(5, 8, 6);
    const rimLight = new three.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(-4, 3, -5);
    this.scene.add(ambient, dirLight, rimLight);

    // Reference grid
    this.gridHelper = new three.GridHelper(10, 10, 0x4f46e5, 0x334155);
    this.gridHelper.position.y = -1.25;
    this.scene.add(this.gridHelper);

    // XYZ Axes Visualizer (X = Red, Y = Green, Z = Blue)
    this.axesHelper = new three.AxesHelper(3.4);
    this.axesHelper.visible = this.axesVisible;
    this.scene.add(this.axesHelper);

    // Group holding lesson/playground meshes
    this.group = new three.Group();
    this.scene.add(this.group);

    this.resetScene(mode);
    this.bindPointerDrag();
    this.bindWheelZoom();
    this.bindResize();
    this.animate();
  }

  reattach(newContainer) {
    if (this.disposed || !newContainer || !this.renderer?.domElement) return false;
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    this.container = newContainer;
    this.container.innerHTML = '';
    this.container.appendChild(this.renderer.domElement);
    this.handleContainerResize();
    this.bindResize();
    return true;
  }

  updateCameraPosition() {
    if (!this.camera) return;
    this.camera.position.set(0, this.cameraDistance * 0.36, this.cameraDistance);
    this.camera.lookAt(0, 0, 0);
  }

  syncThemeBackground() {
    if (!this.scene || !THREE) return;
    const theme = document.documentElement.getAttribute('data-theme');
    const bgHex = theme === 'light' ? 0xeef2f7 : 0x0b0f17;
    this.scene.background = new THREE.Color(bgHex);
  }

  setAxesVisible(visible) {
    this.axesVisible = Boolean(visible);
    if (this.axesHelper) {
      this.axesHelper.visible = this.axesVisible;
    }
  }

  setAutoSpin(enabled) {
    this.autoSpin = Boolean(enabled);
    return this.autoSpin;
  }

  toggleAutoSpin() {
    this.autoSpin = !this.autoSpin;
    return this.autoSpin;
  }

  resetView() {
    this.targetRotY = 0.55;
    this.targetRotX = 0.28;
    this.cameraDistance = 6.2;
    this.updateCameraPosition();
  }

  emitTransform() {
    const pos = this.getObjectPosition();
    if (this.onPositionChange) this.onPositionChange(pos);
    if (this.onTransformChange) {
      this.onTransformChange({
        position: pos,
        rotation: this.getObjectRotation(),
        scale: this.getObjectScale()
      });
    }
  }

  setObjectPosition(x, y, z, notify = false) {
    const cx = Math.min(Math.max(Number(x) || 0, -3), 3);
    const cy = Math.min(Math.max(Number(y) || 0, -2), 3);
    const cz = Math.min(Math.max(Number(z) || 0, -3), 3);

    if (this.mode === 'single-box') {
      this.ensurePrimaryMesh();
      if (this.primaryMesh) this.primaryMesh.position.set(cx, cy, cz);
    } else if (this.group) {
      this.group.position.set(cx, cy, cz);
    }

    if (notify) this.emitTransform();
  }

  getObjectPosition() {
    if (this.mode === 'single-box' && this.primaryMesh) {
      const p = this.primaryMesh.position;
      return { x: p.x, y: p.y, z: p.z };
    }
    if (this.group) {
      const p = this.group.position;
      return { x: p.x, y: p.y, z: p.z };
    }
    return { x: 0, y: 0, z: 0 };
  }

  setObjectRotation(x, y, z, notify = false) {
    const rx = Number(x) || 0;
    const ry = Number(y) || 0;
    const rz = Number(z) || 0;

    if (this.mode === 'single-box') {
      this.ensurePrimaryMesh();
      if (this.primaryMesh) this.primaryMesh.rotation.set(rx, ry, rz);
    } else if (this.group) {
      this.group.rotation.set(rx, ry, rz);
    }

    if (notify) this.emitTransform();
  }

  getObjectRotation() {
    if (this.mode === 'single-box' && this.primaryMesh) {
      const r = this.primaryMesh.rotation;
      return { x: r.x, y: r.y, z: r.z };
    }
    if (this.group) {
      const r = this.group.rotation;
      return { x: r.x, y: r.y, z: r.z };
    }
    return { x: 0, y: 0, z: 0 };
  }

  setObjectScale(x, y, z, notify = false) {
    const sx = Math.min(Math.max(Number(x) || 1, 0.25), 2.8);
    const sy = Math.min(Math.max(Number(y) || 1, 0.25), 2.8);
    const sz = Math.min(Math.max(Number(z) || 1, 0.25), 2.8);

    if (this.mode === 'single-box') {
      this.ensurePrimaryMesh();
      if (this.primaryMesh) this.primaryMesh.scale.set(sx, sy, sz);
    } else if (this.group) {
      this.group.scale.set(sx, sy, sz);
    }

    if (notify) this.emitTransform();
  }

  getObjectScale() {
    if (this.mode === 'single-box' && this.primaryMesh) {
      const s = this.primaryMesh.scale;
      return { x: s.x, y: s.y, z: s.z };
    }
    if (this.group) {
      const s = this.group.scale;
      return { x: s.x, y: s.y, z: s.z };
    }
    return { x: 1, y: 1, z: 1 };
  }

  resetScene(mode = this.mode) {
    if (!this.group || !THREE) return;
    this.mode = mode;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.group.scale.set(1, 1, 1);
    this.spinSpeed = 0.006;

    if (mode === 'single-box') {
      const geo = new THREE.BoxGeometry(1, 1, 1);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        roughness: 0.35,
        metalness: 0.2
      });
      this.primaryMesh = new THREE.Mesh(geo, mat);
      this.group.add(this.primaryMesh);
    } else {
      this.primaryMesh = null;
    }

    this.emitTransform();
  }

  disposeObject3D(obj) {
    if (!obj) return;
    if (Array.isArray(obj.children) && obj.children.length > 0) {
      for (let i = obj.children.length - 1; i >= 0; i--) {
        this.disposeObject3D(obj.children[i]);
      }
    }
    if (obj.geometry && typeof obj.geometry.dispose === 'function') {
      obj.geometry.dispose();
    }
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        if (!mat) continue;
        ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap'].forEach((k) => {
          if (mat[k] && typeof mat[k].dispose === 'function') mat[k].dispose();
        });
        if (typeof mat.dispose === 'function') mat.dispose();
      }
    }
  }

  clearGroup() {
    if (!this.group) return;
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      this.disposeObject3D(child);
      this.group.remove(child);
    }
    this.primaryMesh = null;
  }

  createLabelSprite(index, value, isHighlighted = false) {
    if (!THREE || typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = isHighlighted ? 'rgba(16, 185, 129, 0.92)' : 'rgba(15, 23, 42, 0.88)';
    ctx.strokeStyle = isHighlighted ? '#6ee7b7' : '#6366f1';
    ctx.lineWidth = 6;
    ctx.fillRect(8, 8, 240, 112);
    ctx.strokeRect(8, 8, 240, 112);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 30px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`[${index}]`, 128, 46);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px monospace';
    const rawText = typeof value === 'string' ? `"${value}"` : String(value);
    const labelText = rawText.length > 9 ? `${rawText.slice(0, 8)}…` : rawText;
    ctx.fillText(labelText, 128, 98);

    const texture = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(1.05, 0.52, 1);
    return sprite;
  }

  renderArrayCubes(items = [], { highlightIndices = [] } = {}) {
    if (!THREE || !this.group || !Array.isArray(items)) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);

    const count = Math.min(items.length, 10);
    if (count === 0) return;

    const hlSet = new Set(highlightIndices);
    const spacing = count > 6 ? 1.02 : 1.22;
    const startX = -((count - 1) * spacing) / 2;
    const palette = [0x38bdf8, 0x6366f1, 0x8b5cf6, 0x06b6d4, 0x3b82f6];

    for (let i = 0; i < count; i++) {
      const val = items[i];
      const isHl = hlSet.has(i);
      const numeric = typeof val === 'number' && Number.isFinite(val) ? Math.abs(val) : 20;
      const height = Math.min(Math.max(0.45 + (numeric / 60) * 1.4, 0.55), 2.1);

      const geo = new THREE.BoxGeometry(0.76, height, 0.76);
      const mat = new THREE.MeshStandardMaterial({
        color: isHl ? 0x10b981 : palette[i % palette.length],
        emissive: isHl ? 0x065f46 : 0x000000,
        roughness: 0.32,
        metalness: 0.22
      });
      const mesh = new THREE.Mesh(geo, mat);
      const x = startX + i * spacing;
      const y = height / 2 - 1.15;
      mesh.position.set(x, y, 0);
      mesh.scale.set(0.05, 0.05, 0.05);
      mesh.userData.targetScale = 1;
      mesh.userData.targetY = isHl ? y + 0.18 : y;
      this.group.add(mesh);

      const sprite = this.createLabelSprite(i, val, isHl);
      if (sprite) {
        sprite.position.set(x, y + height / 2 + 0.45, 0);
        this.group.add(sprite);
      }
    }
  }

  createGeometryForShape(shape = 'box') {
    const s = String(shape || 'box').toLowerCase();
    if (s === 'sphere') return new THREE.SphereGeometry(0.75, 28, 28);
    if (s === 'cone') return new THREE.ConeGeometry(0.75, 1.4, 24);
    if (s === 'torus') return new THREE.TorusGeometry(0.65, 0.24, 16, 40);
    if (s === 'cylinder') return new THREE.CylinderGeometry(0.6, 0.6, 1.35, 24);
    return new THREE.BoxGeometry(1.15, 1.15, 1.15);
  }

  renderObjectScene(payload) {
    if (!THREE || !this.group || !payload || typeof payload !== 'object') return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);

    if (Array.isArray(payload)) {
      const list = payload.slice(0, 8);
      if (list.length === 0) return;
      const spacing = list.length > 4 ? 1.45 : 1.75;
      const startX = -((list.length - 1) * spacing) / 2;
      this.spinSpeed = 0.006;

      list.forEach((item, i) => {
        const cfg = item && typeof item === 'object' ? item : {};
        const geo = this.createGeometryForShape(cfg.shape || 'box');
        const mat = new THREE.MeshStandardMaterial({
          color: this.parseColor(cfg.color || '#6366f1'),
          wireframe: Boolean(cfg.wireframe || cfg.material?.wireframe),
          roughness: 0.32,
          metalness: 0.22
        });
        const mesh = new THREE.Mesh(geo, mat);
        const targetScale = Math.min(Math.max(Number(cfg.scale) || 0.85, 0.4), 1.4) * 0.72;
        const x = startX + i * spacing;
        mesh.position.set(x, 0, 0);
        mesh.scale.set(0.05, 0.05, 0.05);
        mesh.userData.targetScale = targetScale;
        this.group.add(mesh);

        const sprite = this.createLabelSprite(i, cfg.name || cfg.shape || 'obj', Boolean(cfg.active));
        if (sprite) {
          sprite.position.set(x, 1.15, 0);
          this.group.add(sprite);
        }
      });
      return;
    }

    const shape = payload.shape || 'torus';
    const color = payload.color || '#38bdf8';
    const scale = Math.min(Math.max(Number(payload.scale) || 1.1, 0.35), 2.2);
    const speed = Number(payload.speed);
    const wireframe = Boolean(payload.wireframe || payload.material?.wireframe);

    if (Number.isFinite(speed)) {
      this.spinSpeed = Math.min(Math.max(speed * 0.008, 0), 0.06);
    } else {
      this.spinSpeed = 0.006;
    }

    const geo = this.createGeometryForShape(shape);
    const mat = new THREE.MeshStandardMaterial({
      color: this.parseColor(color),
      wireframe,
      roughness: 0.32,
      metalness: 0.22
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 0, 0);
    mesh.scale.set(0.05, 0.05, 0.05);
    mesh.userData.targetScale = scale;
    this.primaryMesh = mesh;
    this.group.add(mesh);

    const sprite = this.createLabelSprite(shape, `x${scale.toFixed(1)}`, wireframe);
    if (sprite) {
      sprite.position.set(0, 1.35 * Math.min(scale, 1.35), 0);
      this.group.add(sprite);
    }
  }

  renderStringBlocks(text = '', { highlightIndices = [] } = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.spinSpeed = 0.004;

    const chars = [...String(text ?? '')].slice(0, 16);
    if (chars.length === 0) return;

    const hlSet = new Set(highlightIndices);
    const count = chars.length;
    const spacing = count > 10 ? 0.66 : count > 6 ? 0.82 : 1.05;
    const blockW = count > 10 ? 0.52 : count > 6 ? 0.64 : 0.78;
    const startX = -((count - 1) * spacing) / 2;
    const palette = [0x38bdf8, 0x6366f1, 0x8b5cf6, 0x06b6d4, 0x3b82f6];

    for (let i = 0; i < count; i++) {
      const ch = chars[i];
      const isSpace = ch === ' ';
      const isHl = hlSet.has(i);
      const blockH = isSpace ? 0.32 : isHl ? 1.15 : 0.85;

      const geo = new THREE.BoxGeometry(blockW, blockH, blockW);
      const mat = new THREE.MeshStandardMaterial({
        color: isHl ? 0x10b981 : isSpace ? 0x475569 : palette[i % palette.length],
        emissive: isHl ? 0x065f46 : 0x000000,
        roughness: 0.34,
        metalness: 0.2,
        transparent: isSpace && !isHl,
        opacity: isSpace && !isHl ? 0.55 : 1
      });
      const mesh = new THREE.Mesh(geo, mat);
      const x = startX + i * spacing;
      const y = blockH / 2 - 1.15;
      mesh.position.set(x, y, 0);
      mesh.scale.set(0.05, 0.05, 0.05);
      mesh.userData.targetScale = 1;
      mesh.userData.targetY = isHl ? y + 0.24 : y;
      this.group.add(mesh);

      const labelChar = isSpace ? '␣' : ch;
      const sprite = this.createLabelSprite(i, labelChar, isHl);
      if (sprite) {
        const sScale = count > 10 ? 0.68 : 0.88;
        sprite.scale.set(1.05 * sScale, 0.52 * sScale, 1);
        sprite.position.set(x, (isHl ? y + 0.24 : y) + blockH / 2 + 0.42, 0);
        this.group.add(sprite);
      }
    }
  }

  renderNumberScene({ value = 0, secondary = null, label = 'value', bars = null } = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.spinSpeed = 0.005;

    const entries = [];
    if (Array.isArray(bars) && bars.length > 0) {
      bars.slice(0, 5).forEach((b, idx) => {
        entries.push({
          tag: String(b.tag || `v${idx}`),
          val: Number(b.val),
          isPrimary: Boolean(b.isPrimary)
        });
      });
    } else {
      if (secondary !== null && secondary !== undefined) {
        entries.push({ tag: 'prev', val: Number(secondary), isPrimary: false });
      }
      entries.push({ tag: label || 'value', val: Number(value), isPrimary: true });
    }

    const spacing = entries.length >= 4 ? 1.28 : 1.65;
    const startX = -((entries.length - 1) * spacing) / 2;

    entries.forEach((entry, idx) => {
      const v = entry.val;
      const isNaNVal = Number.isNaN(v);
      const isInf = !isNaNVal && !Number.isFinite(v);
      const isNeg = Number.isFinite(v) && v < 0;

      let height = 0.65;
      if (isNaNVal) {
        height = 0.8;
      } else if (isInf) {
        height = 2.35;
      } else {
        const mag = Math.abs(v);
        height = Math.min(Math.max(0.35 + Math.log10(mag + 1) * 0.92, 0.35), 2.35);
      }

      let color = entry.isPrimary ? 0x10b981 : 0x6366f1;
      let emissive = entry.isPrimary ? 0x065f46 : 0x000000;
      if (isNaNVal) {
        color = 0xef4444;
        emissive = 0x7f1d1d;
      } else if (isInf) {
        color = 0xf59e0b;
        emissive = 0x78350f;
      } else if (isNeg) {
        color = 0xf43f5e;
        emissive = 0x881337;
      } else if (v === 0) {
        color = 0x38bdf8;
        emissive = 0x000000;
      }

      const geo = isNaNVal
        ? new THREE.OctahedronGeometry(0.62, 0)
        : new THREE.BoxGeometry(0.92, height, 0.92);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive,
        wireframe: isNaNVal,
        roughness: 0.3,
        metalness: 0.25
      });
      const mesh = new THREE.Mesh(geo, mat);
      const x = startX + idx * spacing;
      const y = isNaNVal ? -0.35 : isNeg ? -height / 2 - 0.1 : height / 2 - 1.15;
      mesh.position.set(x, y, 0);
      mesh.scale.set(0.05, 0.05, 0.05);
      mesh.userData.targetScale = 1;
      mesh.userData.targetY = y;
      this.group.add(mesh);

      const formatted = isNaNVal
        ? 'NaN'
        : isInf
          ? v > 0
            ? 'Infinity'
            : '-Infinity'
          : Number.isInteger(v)
            ? String(v)
            : String(Number(v.toFixed(2)));
      const sprite = this.createLabelSprite(entry.tag, formatted, entry.isPrimary && !isNaNVal);
      if (sprite) {
        const labelY = isNaNVal ? y + 0.95 : y + height / 2 + 0.45;
        sprite.position.set(x, labelY, 0);
        this.group.add(sprite);
      }
    });
  }

  renderDateTimeline(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    const nowDate = new Date();
    const nowLabel = p.nowLabel || nowDate.toISOString().slice(0, 10);

    let selectedValid = p.selectedValid !== undefined ? Boolean(p.selectedValid) : true;
    let selectedLabel = p.selectedLabel || nowLabel;
    let selectedOffset = typeof p.selectedOffset === 'number' && Number.isFinite(p.selectedOffset)
      ? Math.max(-1, Math.min(1, p.selectedOffset))
      : 0;
    let selectedIsPast = Boolean(p.selectedIsPast);

    if (p.selectedIso && p.selectedLabel === undefined) {
      const sd = new Date(p.selectedIso);
      if (Number.isNaN(sd.getTime())) {
        selectedValid = false;
        selectedLabel = 'Invalid';
      } else {
        selectedValid = true;
        selectedLabel = sd.toISOString().slice(0, 10);
        const deltaDays = (sd.getTime() - nowDate.getTime()) / 86400000;
        selectedOffset = Math.max(-1, Math.min(1, deltaDays / 30));
        selectedIsPast = sd.getTime() < nowDate.getTime() - 60000;
      }
    }

    let diffLabel = p.diffLabel || '';
    if (!diffLabel && p.startIso && p.endIso) {
      const s = new Date(p.startIso);
      const e = new Date(p.endIso);
      if (!Number.isNaN(s.getTime()) && !Number.isNaN(e.getTime())) {
        const diffMs = e.getTime() - s.getTime();
        const sign = diffMs < 0 ? '-' : '+';
        const absDays = Math.floor(Math.abs(diffMs) / 86400000);
        const absHours = Math.floor((Math.abs(diffMs) % 86400000) / 3600000);
        diffLabel = `${sign}${absDays}d ${absHours}h`;
      }
    }

    const countdownProgress = typeof p.countdownProgress === 'number' && Number.isFinite(p.countdownProgress)
      ? Math.max(0, Math.min(1, p.countdownProgress))
      : 0.35;
    const countdownExpired = Boolean(p.countdownExpired);
    const countdownLabel = p.countdownLabel || (p.targetIso ? String(p.targetIso).slice(0, 10) : 'Target');

    // 1. Main horizontal timeline rail (Past <- Now -> Future)
    const railGeo = new THREE.BoxGeometry(6.4, 0.08, 0.14);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.25 });
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(0, -0.55, 0);
    this.group.add(rail);

    // Subtle tick markers along the rail
    for (let i = -3; i <= 3; i += 1) {
      const tickGeo = new THREE.BoxGeometry(0.05, 0.2, 0.2);
      const tickMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5 });
      const tick = new THREE.Mesh(tickGeo, tickMat);
      tick.position.set(i * 0.95, -0.55, 0);
      this.group.add(tick);
    }

    // 2. Past reference marker (left)
    const pastGeo = new THREE.SphereGeometry(0.24, 18, 18);
    const pastMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.2 });
    const pastMesh = new THREE.Mesh(pastGeo, pastMat);
    pastMesh.position.set(-2.6, -0.15, 0);
    this.group.add(pastMesh);
    const pastSprite = this.createLabelSprite('PAST', 'History', false);
    if (pastSprite) {
      pastSprite.position.set(-2.6, 0.52, 0);
      this.group.add(pastSprite);
    }

    // 3. Current Time (NOW) central emerald beacon
    const nowGeo = new THREE.CylinderGeometry(0.18, 0.26, 1.15, 16);
    const nowMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3, metalness: 0.25 });
    const nowMesh = new THREE.Mesh(nowGeo, nowMat);
    nowMesh.position.set(0, 0.05, 0);
    this.group.add(nowMesh);
    const nowSprite = this.createLabelSprite('NOW', nowLabel, true);
    if (nowSprite) {
      nowSprite.position.set(0, 1.05, 0);
      this.group.add(nowSprite);
    }

    // 4. Selected Date marker (positioned along rail by offset, warning color if invalid)
    const selX = selectedValid ? selectedOffset * 2.1 : 0;
    const selColor = !selectedValid ? 0xef4444 : selectedIsPast ? 0xf59e0b : 0x6366f1;
    const selGeo = selectedValid
      ? new THREE.OctahedronGeometry(0.32, 0)
      : new THREE.BoxGeometry(0.42, 0.42, 0.42);
    const selMat = new THREE.MeshStandardMaterial({ color: selColor, roughness: 0.32, metalness: 0.25 });
    const selMesh = new THREE.Mesh(selGeo, selMat);
    selMesh.position.set(selX, 0.35, -0.65);
    selMesh.scale.set(0.1, 0.1, 0.1);
    selMesh.userData.targetScale = 1;
    this.group.add(selMesh);
    const selSprite = this.createLabelSprite(selectedValid ? 'SELECTED' : 'INVALID', selectedLabel, !selectedValid);
    if (selSprite) {
      selSprite.position.set(selX, 1.18, -0.65);
      this.group.add(selSprite);
    }

    // 5. Future / Countdown Target pillar (right)
    const futColor = countdownExpired ? 0xef4444 : 0x38bdf8;
    const futGeo = new THREE.BoxGeometry(0.42, 1.05, 0.42);
    const futMat = new THREE.MeshStandardMaterial({ color: futColor, roughness: 0.35, metalness: 0.22 });
    const futMesh = new THREE.Mesh(futGeo, futMat);
    futMesh.position.set(2.6, 0.0, 0);
    this.group.add(futMesh);
    const futSprite = this.createLabelSprite(countdownExpired ? 'EXPIRED' : 'TARGET', countdownLabel, !countdownExpired);
    if (futSprite) {
      futSprite.position.set(2.6, 0.98, 0);
      this.group.add(futSprite);
    }

    // 6. Countdown Progress Bar track + fill in foreground (z = 0.75)
    const trackLen = 4.6;
    const trackGeo = new THREE.BoxGeometry(trackLen, 0.1, 0.16);
    const trackMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 });
    const trackMesh = new THREE.Mesh(trackGeo, trackMat);
    trackMesh.position.set(0, -1.05, 0.75);
    this.group.add(trackMesh);

    const fillRatio = countdownExpired ? 1 : Math.max(0.06, countdownProgress);
    const fillLen = trackLen * fillRatio;
    const fillGeo = new THREE.BoxGeometry(fillLen, 0.16, 0.2);
    const fillMat = new THREE.MeshStandardMaterial({
      color: countdownExpired ? 0xef4444 : 0x22d3ee,
      roughness: 0.3,
      metalness: 0.2
    });
    const fillMesh = new THREE.Mesh(fillGeo, fillMat);
    fillMesh.position.set(-trackLen / 2 + fillLen / 2, -1.05, 0.75);
    this.group.add(fillMesh);

    if (diffLabel) {
      const diffSprite = this.createLabelSprite('DIFF', diffLabel, false);
      if (diffSprite) {
        diffSprite.position.set(0, -1.62, 0.75);
        this.group.add(diffSprite);
      }
    }
  }

  renderRegexExplorer(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.08;
    this.targetRotX = 0.2;

    const p = payload && typeof payload === 'object' ? payload : {};
    const text = String(p.text ?? '');
    const pattern = String(p.pattern ?? '');
    const flags = String(p.flags ?? 'g');
    let valid = p.valid !== false;
    let matches = Array.isArray(p.matches) ? p.matches : null;

    // If invoked directly from sceneAPI.syncRegex without precomputed matches, evaluate safely
    if (matches === null) {
      matches = [];
      if (pattern.length > 0) {
        try {
          const safeFlags = ['g', 'i', 'm', 's'].filter((f) => flags.includes(f)).join('');
          if (safeFlags.includes('g')) {
            const re = new RegExp(pattern, safeFlags);
            let m;
            while ((m = re.exec(text)) !== null && matches.length < 50) {
              matches.push({ index: m.index, length: m[0].length, value: m[0] });
              if (m[0].length === 0) {
                re.lastIndex += 1;
                if (re.lastIndex > text.length) break;
              }
            }
          } else {
            const m = new RegExp(pattern, safeFlags).exec(text);
            if (m) matches.push({ index: m.index, length: m[0].length, value: m[0] });
          }
        } catch {
          valid = false;
        }
      }
    }

    if (!valid) {
      const warnGeo = new THREE.OctahedronGeometry(0.85, 0);
      const warnMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.2 });
      const warnMesh = new THREE.Mesh(warnGeo, warnMat);
      this.group.add(warnMesh);
      const warnSprite = this.createLabelSprite('ERROR', 'Invalid', true);
      if (warnSprite) {
        warnSprite.position.set(0, 1.35, 0);
        this.group.add(warnSprite);
      }
      return;
    }

    // Map each character index to its match group index (or -1 if unmatched)
    const maxChars = Math.min(text.length, 24);
    const charMatchGroup = new Array(maxChars).fill(-1);
    matches.forEach((m, mIdx) => {
      const start = Math.max(0, Number(m.index) || 0);
      const end = Math.min(maxChars, start + Math.max(0, Number(m.length) || 0));
      for (let i = start; i < end; i += 1) {
        charMatchGroup[i] = mIdx;
      }
    });

    // Baseline rail
    const railWidth = Math.max(3.6, maxChars * 0.34 + 0.8);
    const railGeo = new THREE.BoxGeometry(railWidth, 0.08, 0.55);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 });
    const rail = new THREE.Mesh(railGeo, railMat);
    rail.position.set(0, -0.58, 0);
    this.group.add(rail);

    const spacing = maxChars > 18 ? 0.3 : 0.36;
    const totalW = (maxChars - 1) * spacing;
    const matchPalette = [0x10b981, 0x38bdf8, 0xf59e0b, 0xa855f7];

    for (let i = 0; i < maxChars; i += 1) {
      const mIdx = charMatchGroup[i];
      const isMatched = mIdx >= 0;
      const isSpace = text[i] === ' ';
      const tileH = isMatched ? 0.85 : isSpace ? 0.14 : 0.34;
      const color = isMatched ? matchPalette[mIdx % matchPalette.length] : 0x64748b;

      const geo = new THREE.BoxGeometry(spacing * 0.78, tileH, 0.38);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: isMatched ? 0.25 : 0.55,
        metalness: isMatched ? 0.25 : 0.1
      });
      const mesh = new THREE.Mesh(geo, mat);
      const x = -totalW / 2 + i * spacing;
      const targetY = -0.52 + tileH / 2 + (isMatched ? 0.18 : 0);
      mesh.position.set(x, -0.52 + tileH / 2, 0);
      mesh.userData.targetY = targetY;
      this.group.add(mesh);
    }

    // Header summary sprite
    const summaryLabel = `${matches.length} hit${matches.length === 1 ? '' : 's'}`;
    const topSprite = this.createLabelSprite(`/${flags}`, summaryLabel, matches.length > 0);
    if (topSprite) {
      topSprite.position.set(0, 1.15, 0);
      this.group.add(topSprite);
    }
  }

  renderJsonExplorer(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    let valid = p.valid !== false;
    let root = p.root || null;
    const selectedPath = typeof p.selectedPath === 'string' && p.selectedPath ? p.selectedPath : '$';

    // Build a lightweight tree directly if invoked via sceneAPI.syncJson without prebuilt root
    if (!root && valid) {
      let dataVal = p.data;
      if (dataVal === undefined && typeof p.rawInput === 'string') {
        try {
          dataVal = JSON.parse(p.rawInput);
        } catch {
          valid = false;
        }
      }
      if (valid && dataVal !== undefined) {
        let count = 0;
        const buildSimple = (val, key, path, depth) => {
          if (count >= 28) return null;
          count += 1;
          const type = val === null ? 'null' : Array.isArray(val) ? 'array' : typeof val;
          const preview =
            type === 'string'
              ? `"${val.length > 16 ? val.slice(0, 13) + '...' : val}"`
              : type === 'array'
                ? `[${val.length}]`
                : type === 'object'
                  ? `{${Object.keys(val).length}}`
                  : String(val);
          const node = { path, key: String(key), type, valuePreview: preview, depth, children: [] };
          if (type === 'object' && val !== null) {
            for (const [k, v] of Object.entries(val)) {
              const child = buildSimple(v, k, `${path}.${k}`, depth + 1);
              if (child) node.children.push(child);
            }
          } else if (type === 'array') {
            for (let i = 0; i < val.length; i += 1) {
              const child = buildSimple(val[i], `[${i}]`, `${path}[${i}]`, depth + 1);
              if (child) node.children.push(child);
            }
          }
          return node;
        };
        root = buildSimple(dataVal, 'root', '$', 0);
      }
    }

    if (!valid || !root) {
      const warnGeo = new THREE.OctahedronGeometry(0.85, 0);
      const warnMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.2 });
      this.group.add(new THREE.Mesh(warnGeo, warnMat));
      const warnSprite = this.createLabelSprite('ERROR', 'Invalid JSON', true);
      if (warnSprite) {
        warnSprite.position.set(0, 1.35, 0);
        this.group.add(warnSprite);
      }
      return;
    }

    // Flatten up to 24 nodes grouped by depth level for clear hierarchy
    const levels = [];
    const nodes = [];
    const queue = [{ node: root, parentIdx: -1 }];
    while (queue.length > 0 && nodes.length < 24) {
      const { node, parentIdx } = queue.shift();
      const idx = nodes.length;
      const depth = Math.min(node.depth || 0, 3);
      if (!levels[depth]) levels[depth] = [];
      const item = { node, parentIdx, depth, pos: null };
      nodes.push(item);
      levels[depth].push(item);
      if (depth < 3 && Array.isArray(node.children)) {
        for (const child of node.children) {
          queue.push({ node: child, parentIdx: idx });
        }
      }
    }

    const typeColors = {
      object: 0x6366f1,
      array: 0x06b6d4,
      string: 0x10b981,
      number: 0xf59e0b,
      boolean: 0xec4899,
      null: 0x94a3b8
    };

    const isRelatedPath = (path) =>
      path === selectedPath ||
      path.startsWith(`${selectedPath}.`) ||
      path.startsWith(`${selectedPath}[`) ||
      selectedPath.startsWith(`${path}.`) ||
      selectedPath.startsWith(`${path}[`);

    // Compute 3D positions per depth level
    const depthCount = levels.length;
    const topY = depthCount > 2 ? 1.35 : 0.95;
    const stepY = depthCount > 2 ? 1.15 : 1.35;

    levels.forEach((levelItems, depth) => {
      const count = levelItems.length;
      const spacing = count > 6 ? 0.82 : count > 4 ? 1.05 : 1.35;
      const totalW = (count - 1) * spacing;
      levelItems.forEach((item, i) => {
        const x = -totalW / 2 + i * spacing;
        const y = topY - depth * stepY;
        const z = depth === 0 ? 0 : ((i % 2 === 0 ? 1 : -1) * Math.min(depth * 0.22, 0.45));
        item.pos = new THREE.Vector3(x, y, z);
      });
    });

    // Draw parent -> child connectors and 3D nodes
    nodes.forEach((item) => {
      const { node, parentIdx, pos } = item;
      const isSelected = node.path === selectedPath;
      const isRelated = isRelatedPath(node.path);
      const baseColor = typeColors[node.type] || 0x6366f1;

      if (parentIdx >= 0 && nodes[parentIdx]?.pos) {
        const parentPos = nodes[parentIdx].pos;
        const lineGeo = new THREE.BufferGeometry().setFromPoints([parentPos, pos]);
        const lineMat = new THREE.LineBasicMaterial({
          color: isRelated ? 0x38bdf8 : 0x475569,
          transparent: true,
          opacity: isRelated ? 0.95 : 0.42
        });
        this.group.add(new THREE.Line(lineGeo, lineMat));
      }

      let geo;
      if (node.type === 'object') {
        geo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
      } else if (node.type === 'array') {
        geo = new THREE.CylinderGeometry(0.24, 0.24, 0.42, 6);
      } else {
        geo = new THREE.SphereGeometry(0.24, 18, 18);
      }

      const mat = new THREE.MeshStandardMaterial({
        color: isSelected ? 0xfacc15 : baseColor,
        roughness: isRelated ? 0.25 : 0.6,
        metalness: isRelated ? 0.28 : 0.1,
        transparent: !isRelated,
        opacity: isRelated ? 1 : 0.45
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pos);
      const targetScale = isSelected ? 1.32 : isRelated ? 1.05 : 0.88;
      mesh.scale.set(0.6, 0.6, 0.6);
      mesh.userData.targetScale = targetScale;
      this.group.add(mesh);

      // Show concise label sprites on root, selected branch, or compact graphs
      if (nodes.length <= 12 || isRelated || node.depth <= 1) {
        const labelTop = `${node.key} (${node.type.slice(0, 3)})`;
        const sprite = this.createLabelSprite(labelTop, node.valuePreview, isSelected);
        if (sprite) {
          sprite.position.set(pos.x, pos.y + 0.44, pos.z);
          sprite.scale.multiplyScalar(0.72);
          this.group.add(sprite);
        }
      }
    });
  }

  renderMapSetScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.12;
    this.targetRotX = 0.2;

    const p = payload && typeof payload === 'object' ? payload : {};
    const mode = p.mode === 'set' ? 'set' : 'map';

    if (mode === 'map') {
      const entries = Array.isArray(p.mapEntries) ? p.mapEntries.slice(0, 12) : [];
      const hlKey = p.highlightKey ?? null;

      if (entries.length === 0) {
        const emptySprite = this.createLabelSprite('Map(0)', 'Empty Map', false);
        if (emptySprite) {
          emptySprite.position.set(0, 0.2, 0);
          this.group.add(emptySprite);
        }
        return;
      }

      const spacing = entries.length > 6 ? 0.95 : 1.25;
      const totalW = (entries.length - 1) * spacing;

      entries.forEach(([k, v], i) => {
        const keyStr = String(k);
        const valStr = typeof v === 'string' ? v : JSON.stringify(v);
        const isSel = hlKey !== null && keyStr === String(hlKey);
        const x = -totalW / 2 + i * spacing;
        const keyPos = new THREE.Vector3(x, isSel ? 0.92 : 0.72, 0);
        const valPos = new THREE.Vector3(x, isSel ? -0.58 : -0.78, 0);

        // Connector line between Key cube and Value sphere
        const lineGeo = new THREE.BufferGeometry().setFromPoints([keyPos, valPos]);
        const lineMat = new THREE.LineBasicMaterial({
          color: isSel ? 0xfacc15 : 0x38bdf8,
          transparent: true,
          opacity: isSel ? 1 : 0.65
        });
        this.group.add(new THREE.Line(lineGeo, lineMat));

        // Key Node (Indigo Cube, Gold when highlighted)
        const keyGeo = new THREE.BoxGeometry(0.46, 0.46, 0.46);
        const keyMat = new THREE.MeshStandardMaterial({
          color: isSel ? 0xfacc15 : 0x6366f1,
          roughness: 0.28,
          metalness: 0.25
        });
        const keyMesh = new THREE.Mesh(keyGeo, keyMat);
        keyMesh.position.set(x, 0.45, 0);
        keyMesh.scale.set(0.35, 0.35, 0.35);
        keyMesh.userData.targetScale = isSel ? 1.28 : 1.0;
        keyMesh.userData.targetY = keyPos.y;
        this.group.add(keyMesh);

        // Value Node (Emerald Sphere, Gold when highlighted)
        const valGeo = new THREE.SphereGeometry(0.28, 20, 20);
        const valMat = new THREE.MeshStandardMaterial({
          color: isSel ? 0xf59e0b : 0x10b981,
          roughness: 0.28,
          metalness: 0.22
        });
        const valMesh = new THREE.Mesh(valGeo, valMat);
        valMesh.position.set(x, -0.45, 0);
        valMesh.scale.set(0.35, 0.35, 0.35);
        valMesh.userData.targetScale = isSel ? 1.28 : 1.0;
        valMesh.userData.targetY = valPos.y;
        this.group.add(valMesh);

        // Key + Value floating label
        const sprite = this.createLabelSprite(keyStr, valStr, isSel);
        if (sprite) {
          sprite.position.set(x, keyPos.y + 0.56, 0);
          sprite.scale.multiplyScalar(0.76);
          this.group.add(sprite);
        }
      });
    } else {
      const values = Array.isArray(p.setValues) ? p.setValues.slice(0, 12) : [];
      const hlVal = p.highlightValue ?? null;

      if (values.length === 0) {
        const emptySprite = this.createLabelSprite('Set(0)', 'Empty Set', false);
        if (emptySprite) {
          emptySprite.position.set(0, 0.2, 0);
          this.group.add(emptySprite);
        }
        return;
      }

      const spacing = values.length > 6 ? 0.88 : 1.15;
      const totalW = (values.length - 1) * spacing;

      // Base rail for ordered unique Set blocks
      const railGeo = new THREE.BoxGeometry(Math.max(3.6, totalW + 1.3), 0.1, 0.72);
      const railMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 });
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(0, -0.62, 0);
      this.group.add(rail);

      values.forEach((v, i) => {
        const valStr = String(v);
        const isSel = hlVal !== null && valStr === String(hlVal);
        const x = -totalW / 2 + i * spacing;
        const blockH = isSel ? 0.92 : 0.62;
        const blockGeo = new THREE.BoxGeometry(0.62, blockH, 0.52);
        const blockMat = new THREE.MeshStandardMaterial({
          color: isSel ? 0xfacc15 : 0x06b6d4,
          roughness: 0.25,
          metalness: 0.25
        });
        const mesh = new THREE.Mesh(blockGeo, blockMat);
        mesh.position.set(x, -0.55 + blockH / 2, 0);
        mesh.scale.set(0.35, 0.35, 0.35);
        mesh.userData.targetScale = isSel ? 1.22 : 1.0;
        mesh.userData.targetY = -0.55 + blockH / 2 + (isSel ? 0.22 : 0);
        this.group.add(mesh);

        const sprite = this.createLabelSprite(`#${i}`, valStr, isSel);
        if (sprite) {
          sprite.position.set(x, 0.68 + (isSel ? 0.25 : 0), 0);
          sprite.scale.multiplyScalar(0.75);
          this.group.add(sprite);
        }
      });
    }
  }

  renderWeakCollectionScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    const mode = p.mode === 'weakset' ? 'weakset' : 'weakmap';
    const items = Array.isArray(p.items) ? p.items.slice(0, 8) : [];
    const hlName = p.highlightName ?? null;

    if (items.length === 0) {
      const emptySprite = this.createLabelSprite(mode === 'weakmap' ? 'WeakMap' : 'WeakSet', 'No tracked objects', false);
      if (emptySprite) {
        emptySprite.position.set(0, 0.2, 0);
        this.group.add(emptySprite);
      }
      return;
    }

    const spacing = items.length > 5 ? 1.05 : 1.38;
    const totalW = (items.length - 1) * spacing;

    // Subtle reference memory plane
    const baseGeo = new THREE.BoxGeometry(Math.max(4.0, totalW + 1.5), 0.08, 1.1);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
    const baseRail = new THREE.Mesh(baseGeo, baseMat);
    baseRail.position.set(0, -1.08, 0);
    this.group.add(baseRail);

    items.forEach((item, i) => {
      const name = String(item?.name || `obj${i + 1}`);
      const reachable = item?.reachable !== false;
      const isSel = hlName !== null && name === String(hlName);
      const x = -totalW / 2 + i * spacing;

      // Object reference cube (fades and shrinks when strong reference is released)
      const objY = reachable ? (isSel ? 0.66 : 0.48) : -0.22;
      const objGeo = new THREE.BoxGeometry(0.52, 0.52, 0.52);
      const objMat = new THREE.MeshStandardMaterial({
        color: !reachable ? 0x94a3b8 : isSel ? 0xfacc15 : 0x6366f1,
        roughness: reachable ? 0.26 : 0.72,
        metalness: reachable ? 0.26 : 0.05,
        transparent: !reachable,
        opacity: reachable ? 1.0 : 0.34,
        wireframe: !reachable
      });
      const objMesh = new THREE.Mesh(objGeo, objMat);
      objMesh.position.set(x, reachable ? 0.28 : 0.38, 0);
      objMesh.scale.set(reachable ? 0.4 : 1.0, reachable ? 0.4 : 1.0, reachable ? 0.4 : 1.0);
      objMesh.userData.targetScale = !reachable ? 0.62 : isSel ? 1.24 : 1.0;
      objMesh.userData.targetY = objY;
      this.group.add(objMesh);

      if (mode === 'weakmap') {
        const linked = reachable && Boolean(item?.hasMapEntry);
        if (linked) {
          const valPos = new THREE.Vector3(x, -0.58, 0);
          const keyPos = new THREE.Vector3(x, objY, 0);
          const lineGeo = new THREE.BufferGeometry().setFromPoints([keyPos, valPos]);
          const lineMat = new THREE.LineBasicMaterial({
            color: isSel ? 0xfacc15 : 0x38bdf8,
            transparent: true,
            opacity: isSel ? 0.95 : 0.6
          });
          this.group.add(new THREE.Line(lineGeo, lineMat));

          const valGeo = new THREE.SphereGeometry(0.25, 20, 20);
          const valMat = new THREE.MeshStandardMaterial({
            color: isSel ? 0xf59e0b : 0x10b981,
            roughness: 0.26,
            metalness: 0.22
          });
          const valMesh = new THREE.Mesh(valGeo, valMat);
          valMesh.position.set(x, -0.35, 0);
          valMesh.scale.set(0.35, 0.35, 0.35);
          valMesh.userData.targetScale = isSel ? 1.22 : 1.0;
          valMesh.userData.targetY = -0.58;
          this.group.add(valMesh);
        }

        const sub = !reachable
          ? 'GC-eligible'
          : linked
            ? String(item.mapValue ?? 'linked')
            : 'no WeakMap entry';
        const sprite = this.createLabelSprite(name, sub, isSel && reachable);
        if (sprite) {
          sprite.position.set(x, objY + 0.56, 0);
          sprite.scale.multiplyScalar(0.75);
          this.group.add(sprite);
        }
      } else {
        const tracked = reachable && Boolean(item?.inWeakSet);
        if (tracked) {
          // Cyan torus ring around WeakSet member object
          const ringGeo = new THREE.TorusGeometry(0.46, 0.055, 12, 32);
          const ringMat = new THREE.MeshStandardMaterial({
            color: isSel ? 0xfacc15 : 0x06b6d4,
            roughness: 0.25,
            metalness: 0.3
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.position.set(x, objY, 0);
          ring.rotation.x = Math.PI / 2.6;
          ring.scale.set(0.4, 0.4, 0.4);
          ring.userData.targetScale = isSel ? 1.22 : 1.0;
          ring.userData.targetY = objY;
          this.group.add(ring);
        }

        const sub = !reachable
          ? 'GC-eligible'
          : tracked
            ? 'WeakSet: true'
            : 'WeakSet: false';
        const sprite = this.createLabelSprite(name, sub, isSel && reachable);
        if (sprite) {
          sprite.position.set(x, objY + 0.56, 0);
          sprite.scale.multiplyScalar(0.75);
          this.group.add(sprite);
        }
      }
    });
  }

  renderClassScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    const baseName = String(p.baseClass || 'ShapeNode');
    const childName = String(p.childClass || 'AnimatedNode');
    const staticCount = Number.isFinite(Number(p.staticTotalCreated)) ? Number(p.staticTotalCreated) : 0;
    const activeCls = p.activeClassName === childName || p.activeClassName === 'AnimatedNode' ? childName : baseName;
    const selName = p.selectedName ?? null;
    const lastAction = String(p.lastAction || 'sync');
    const instances = Array.isArray(p.instances) ? p.instances.slice(0, 6) : [];

    // 1. Base Class Blueprint Block (top-left)
    const basePos = new THREE.Vector3(-1.35, 1.05, 0);
    const baseActive = activeCls === baseName;
    const baseMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.44, 0.56),
      new THREE.MeshStandardMaterial({
        color: baseActive ? 0x6366f1 : 0x475569,
        roughness: 0.3,
        metalness: 0.28,
        wireframe: false
      })
    );
    baseMesh.position.copy(basePos);
    baseMesh.scale.set(0.5, 0.5, 0.5);
    baseMesh.userData.targetScale = baseActive ? 1.1 : 1.0;
    this.group.add(baseMesh);

    const baseSprite = this.createLabelSprite(`class ${baseName}`, 'Base Blueprint', baseActive);
    if (baseSprite) {
      baseSprite.position.set(basePos.x, basePos.y + 0.54, 0);
      baseSprite.scale.multiplyScalar(0.72);
      this.group.add(baseSprite);
    }

    // 2. Static Class-Level Crystal above Base Class
    const staticHighlight = lastAction === 'static';
    const staticCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.22, 0),
      new THREE.MeshStandardMaterial({
        color: staticHighlight ? 0xfacc15 : 0xf59e0b,
        roughness: 0.22,
        metalness: 0.45
      })
    );
    staticCrystal.position.set(basePos.x - 0.72, basePos.y + 0.48, 0.2);
    staticCrystal.scale.set(0.4, 0.4, 0.4);
    staticCrystal.userData.targetScale = staticHighlight ? 1.35 : 1.0;
    this.group.add(staticCrystal);

    const staticSprite = this.createLabelSprite('static', `total: ${staticCount}`, staticHighlight);
    if (staticSprite) {
      staticSprite.position.set(basePos.x - 0.72, basePos.y + 0.86, 0.2);
      staticSprite.scale.multiplyScalar(0.62);
      this.group.add(staticSprite);
    }

    // 3. Child Class Blueprint Block (top-right) + Inheritance / super() Connection
    const childPos = new THREE.Vector3(1.35, 1.05, 0);
    const childActive = activeCls === childName;
    const superActive = lastAction === 'create-child' || lastAction === 'override-method' || childActive;
    const childMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.44, 0.56),
      new THREE.MeshStandardMaterial({
        color: childActive ? 0x06b6d4 : 0x334155,
        roughness: 0.28,
        metalness: 0.3
      })
    );
    childMesh.position.copy(childPos);
    childMesh.scale.set(0.5, 0.5, 0.5);
    childMesh.userData.targetScale = childActive ? 1.1 : 1.0;
    this.group.add(childMesh);

    const childSprite = this.createLabelSprite(`extends ${baseName}`, childName, childActive);
    if (childSprite) {
      childSprite.position.set(childPos.x, childPos.y + 0.54, 0);
      childSprite.scale.multiplyScalar(0.72);
      this.group.add(childSprite);
    }

    // Parent <-> Child inheritance line (gold when super() path is active)
    const inheritLineGeo = new THREE.BufferGeometry().setFromPoints([basePos, childPos]);
    const inheritLineMat = new THREE.LineBasicMaterial({
      color: superActive ? 0xfacc15 : 0x38bdf8,
      transparent: true,
      opacity: superActive ? 1.0 : 0.65
    });
    this.group.add(new THREE.Line(inheritLineGeo, inheritLineMat));

    // 4. Instances Row below Blueprints
    if (instances.length === 0) return;
    const spacing = instances.length > 4 ? 1.05 : 1.38;
    const totalW = (instances.length - 1) * spacing;

    instances.forEach((inst, i) => {
      const name = String(inst?.name || `node${i + 1}`);
      const isChild = Boolean(inst?.isChild || inst?.className === childName);
      const isSel = selName !== null && name === String(selName);
      const x = -totalW / 2 + i * spacing;
      const instPos = new THREE.Vector3(x, isSel ? -0.45 : -0.68, 0);
      const parentPos = isChild ? childPos : basePos;

      // Blueprint -> Instance instantiation line
      const linkGeo = new THREE.BufferGeometry().setFromPoints([parentPos, instPos]);
      const linkMat = new THREE.LineBasicMaterial({
        color: isSel ? 0xfacc15 : isChild ? 0x06b6d4 : 0x818cf8,
        transparent: true,
        opacity: isSel ? 0.95 : 0.5
      });
      this.group.add(new THREE.Line(linkGeo, linkMat));

      // Instance 3D Node (Cube for Base, Sphere/Icosahedron for Child)
      const instGeo = isChild ? new THREE.IcosahedronGeometry(0.32, 1) : new THREE.BoxGeometry(0.52, 0.52, 0.52);
      const instMat = new THREE.MeshStandardMaterial({
        color: isSel ? 0xfacc15 : isChild ? 0x10b981 : 0x6366f1,
        roughness: 0.25,
        metalness: 0.26
      });
      const instMesh = new THREE.Mesh(instGeo, instMat);
      instMesh.position.set(x, 0.25, 0); // Animates down into instPos (constructor animation)
      instMesh.scale.set(0.25, 0.25, 0.25);
      const scaleFactor = Math.min(Math.max(Number(inst?.scale) || 1, 0.7), 1.45);
      instMesh.userData.targetScale = (isSel ? 1.18 : 0.95) * Math.min(scaleFactor, 1.25);
      instMesh.userData.targetY = instPos.y;
      this.group.add(instMesh);

      // Private (#) protected shield ring (crimson/violet inner indicator)
      const privHighlight = lastAction === 'private' && isSel;
      const shieldGeo = new THREE.TorusGeometry(0.38, 0.032, 10, 28);
      const shieldMat = new THREE.MeshStandardMaterial({
        color: privHighlight ? 0xf43f5e : 0xa855f7,
        roughness: 0.3,
        metalness: 0.35
      });
      const shield = new THREE.Mesh(shieldGeo, shieldMat);
      shield.position.set(x, instPos.y, 0);
      shield.rotation.x = Math.PI / 2;
      shield.scale.set(0.35, 0.35, 0.35);
      shield.userData.targetScale = privHighlight ? 1.32 : 1.0;
      shield.userData.targetY = instPos.y;
      this.group.add(shield);

      // Overridden method indicator halo on subclass instances
      if (isChild) {
        const overrideRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.48, 0.035, 10, 28),
          new THREE.MeshStandardMaterial({
            color: lastAction === 'override-method' && isSel ? 0xfacc15 : 0x22d3ee,
            roughness: 0.25,
            metalness: 0.35
          })
        );
        overrideRing.position.set(x, instPos.y, 0);
        overrideRing.rotation.x = Math.PI / 3.2;
        overrideRing.scale.set(0.35, 0.35, 0.35);
        overrideRing.userData.targetScale = isSel ? 1.18 : 1.0;
        overrideRing.userData.targetY = instPos.y;
        this.group.add(overrideRing);
      }

      // Property & Method label
      const sub = isChild ? `override · ${inst.speed ?? 2}x` : (inst.label || baseName);
      const sprite = this.createLabelSprite(name, sub, isSel);
      if (sprite) {
        sprite.position.set(x, instPos.y - 0.56, 0);
        sprite.scale.multiplyScalar(0.72);
        this.group.add(sprite);
      }
    });
  }

  applyCommands(commands) {
    if (!THREE || !this.group || !Array.isArray(commands) || commands.length === 0) return;

    for (const cmd of commands) {
      if (cmd.action === 'clearBoxes') {
        this.clearGroup();
        this.group.position.set(0, 0, 0);
      } else if (cmd.action === 'addBox') {
        const clampedSize = Math.min(Math.max(cmd.size || 0.85, 0.2), 2.5);
        const geo = new THREE.BoxGeometry(clampedSize, clampedSize, clampedSize);
        const mat = new THREE.MeshStandardMaterial({
          color: this.parseColor(cmd.color),
          roughness: 0.35,
          metalness: 0.2
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(
          Math.min(Math.max(cmd.x, -6), 6),
          Math.min(Math.max(cmd.y, -3), 4),
          Math.min(Math.max(cmd.z, -6), 6)
        );
        this.group.add(mesh);
      } else if (cmd.action === 'setColor') {
        this.ensurePrimaryMesh();
        this.primaryMesh.material.color.set(this.parseColor(cmd.color));
      } else if (cmd.action === 'setSize') {
        this.ensurePrimaryMesh();
        const s = Math.min(Math.max(cmd.size, 0.25), 2.8);
        this.primaryMesh.scale.set(s, s, s);
        this.emitTransform();
      } else if (cmd.action === 'setScale') {
        this.setObjectScale(cmd.x, cmd.y, cmd.z, true);
      } else if (cmd.action === 'setRotation') {
        this.setObjectRotation(cmd.x, cmd.y, cmd.z, true);
      } else if (cmd.action === 'setWireframe') {
        this.ensurePrimaryMesh();
        this.primaryMesh.material.wireframe = Boolean(cmd.enabled);
      } else if (cmd.action === 'setPosition') {
        this.setObjectPosition(cmd.x, cmd.y, cmd.z, true);
      } else if (cmd.action === 'syncArray') {
        this.renderArrayCubes(cmd.items, { highlightIndices: cmd.highlightIndices || [] });
      } else if (cmd.action === 'syncObject') {
        this.renderObjectScene(cmd.payload);
      } else if (cmd.action === 'syncString') {
        this.renderStringBlocks(cmd.text, { highlightIndices: cmd.highlightIndices || [] });
      } else if (cmd.action === 'syncNumber') {
        this.renderNumberScene({
          value: cmd.value,
          secondary: cmd.secondary ?? null,
          label: cmd.label || 'value'
        });
      } else if (cmd.action === 'syncDate') {
        this.renderDateTimeline(cmd.payload || {});
      } else if (cmd.action === 'syncRegex') {
        this.renderRegexExplorer(cmd.payload || {});
      } else if (cmd.action === 'syncJson') {
        this.renderJsonExplorer(cmd.payload || {});
      } else if (cmd.action === 'syncMapSet') {
        this.renderMapSetScene(cmd.payload || {});
      } else if (cmd.action === 'syncWeakCollection') {
        this.renderWeakCollectionScene(cmd.payload || {});
      } else if (cmd.action === 'syncClass') {
        this.renderClassScene(cmd.payload || {});
      } else if (cmd.action === 'syncPrototype') {
        this.renderPrototypeScene(cmd.payload || {});
      } else if (cmd.action === 'syncProxy') {
        this.renderProxyScene(cmd.payload || {});
      } else if (cmd.action === 'syncIterator') {
        this.renderIteratorScene(cmd.payload || {});
      } else if (cmd.action === 'syncEventLoop') {
        this.renderEventLoopScene(cmd.payload || {});
      } else if (cmd.action === 'syncWorker') {
        this.renderWorkerScene(cmd.payload || {});
      } else if (cmd.action === 'syncDom') {
        this.renderDomScene(cmd.payload || {});
      } else if (cmd.action === 'syncCss') {
        this.renderCssScene(cmd.payload || {});
      } else if (cmd.action === 'syncThree') {
        this.renderThreeTrackScene(cmd.payload || {});
      }
    }
  }

  createProceduralTexture(pattern = 'checker', repeat = 2) {
    if (!THREE || typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    if (pattern === 'gradient') {
      const grad = ctx.createLinearGradient(0, 0, 128, 128);
      grad.addColorStop(0, '#3b82f6');
      grad.addColorStop(0.5, '#8b5cf6');
      grad.addColorStop(1, '#10b981');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 128, 128);
    } else if (pattern === 'grid') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, 120, 120);
      ctx.beginPath();
      ctx.moveTo(64, 0);
      ctx.lineTo(64, 128);
      ctx.moveTo(0, 64);
      ctx.lineTo(128, 64);
      ctx.stroke();
    } else {
      for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
          ctx.fillStyle = (x + y) % 2 === 0 ? '#e2e8f0' : '#3b82f6';
          ctx.fillRect(x * 32, y * 32, 32, 32);
        }
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat, repeat);
    return tex;
  }

  renderThreeTrackScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.group.scale.set(1, 1, 1);
    this.autoSpin = false;

    const mode = payload.mode || 'scene';
    const hue = Number.isFinite(Number(payload.hue)) ? Number(payload.hue) : 230;
    const accent = new THREE.Color().setHSL((hue % 360) / 360, 0.78, 0.55);

    if (this.camera && Number.isFinite(Number(payload.cameraFov))) {
      this.camera.fov = Math.max(25, Math.min(95, Number(payload.cameraFov)));
      this.camera.updateProjectionMatrix();
    }
    if (this.camera && Number.isFinite(Number(payload.cameraZ))) {
      this.camera.position.z = Math.max(2.5, Math.min(10, Number(payload.cameraZ)));
    }

    const makeGeo = (type) => {
      if (type === 'sphere') return new THREE.SphereGeometry(0.85, 28, 28);
      if (type === 'torus') return new THREE.TorusGeometry(0.75, 0.26, 18, 48);
      if (type === 'cone') return new THREE.ConeGeometry(0.78, 1.45, 24);
      if (type === 'icosahedron') return new THREE.IcosahedronGeometry(0.9, 1);
      return new THREE.BoxGeometry(1.25, 1.25, 1.25);
    };

    const makeMat = (type, extra = {}) => {
      const roughness = Number.isFinite(Number(payload.roughness)) ? Number(payload.roughness) : 0.35;
      const metalness = Number.isFinite(Number(payload.metalness)) ? Number(payload.metalness) : 0.25;
      if (type === 'wireframe') {
        return new THREE.MeshBasicMaterial({ color: accent, wireframe: true, ...extra });
      }
      if (type === 'phong') {
        return new THREE.MeshPhongMaterial({ color: accent, shininess: 90, ...extra });
      }
      if (type === 'physical') {
        return new THREE.MeshPhysicalMaterial({ color: accent, roughness, metalness, clearcoat: 0.8, ...extra });
      }
      return new THREE.MeshStandardMaterial({ color: accent, roughness, metalness, ...extra });
    };

    if (mode === 'particles') {
      const count = Math.max(40, Math.min(400, Number(payload.particleCount || 160)));
      const spread = Math.max(1.5, Math.min(5.5, Number(payload.particleSpread || 3.2)));
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const theta = (i * 2.39996) % (Math.PI * 2);
        const r = ((i + 1) / count) * spread * 0.7;
        positions[i * 3] = Math.cos(theta) * r;
        positions[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * spread * 0.7;
        positions[i * 3 + 2] = Math.sin(theta) * r;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.09 });
      const pts = new THREE.Points(geo, mat);
      this.group.add(pts);
      this.autoSpin = true;
      this.spinSpeed = 0.008;
      return;
    }

    if (mode === 'raycast') {
      const targets = [
        { id: 'mesh-left', x: -1.55, color: 0x3b82f6 },
        { id: 'mesh-center', x: 0, color: 0x10b981 },
        { id: 'mesh-right', x: 1.55, color: 0x8b5cf6 }
      ];
      targets.forEach((item) => {
        const hit = payload.rayHitId === item.id;
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.85, 0.85, 0.85),
          new THREE.MeshStandardMaterial({
            color: hit ? 0xf59e0b : item.color,
            emissive: hit ? 0xf59e0b : item.color,
            emissiveIntensity: hit ? 0.55 : 0.12,
            roughness: 0.3
          })
        );
        mesh.position.set(item.x, 0, 0);
        mesh.scale.setScalar(hit ? 1.2 : 1);
        this.group.add(mesh);
      });
      return;
    }

    if (mode === 'model') {
      const modelGroup = new THREE.Group();
      const preset = payload.modelPreset || 'satellite';
      if (preset === 'robot') {
        const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.1, 0.7), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.3 }));
        const head = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.55), new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.3, roughness: 0.25 }));
        head.position.set(0, 0.9, 0);
        modelGroup.add(body, head);
      } else if (preset === 'spaceship') {
        const hull = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.8, 16), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7, roughness: 0.2 }));
        hull.rotation.z = -Math.PI / 2;
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 2.0), new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.5, roughness: 0.3 }));
        modelGroup.add(hull, wing);
      } else {
        const core = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.9, 16), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.75, roughness: 0.25 }));
        const panelL = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.06, 0.65), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.4, roughness: 0.3 }));
        panelL.position.set(-1.1, 0, 0);
        const panelR = panelL.clone();
        panelR.position.set(1.1, 0, 0);
        modelGroup.add(core, panelL, panelR);
      }
      this.group.add(modelGroup);
      this.autoSpin = true;
      this.spinSpeed = 0.01;
      return;
    }

    // Default mesh (scene, geometry, xyz, lighting, camera, texture, animation, postfx)
    const extra = {};
    if (mode === 'texture') {
      const tex = this.createProceduralTexture(payload.texturePattern || 'checker', Number(payload.uvRepeat || 2));
      if (tex) extra.map = tex;
    }
    if (mode === 'postfx') {
      extra.emissive = accent;
      extra.emissiveIntensity = Math.max(0, Math.min(1.5, Number(payload.bloomIntensity || 0.5)));
    }
    const mesh = new THREE.Mesh(makeGeo(payload.geometry || 'box'), makeMat(payload.material || 'standard', extra));
    mesh.position.set(Number(payload.posX || 0), Number(payload.posY || 0), Number(payload.posZ || 0));
    mesh.rotation.set(
      (Number(payload.rotX || 0) * Math.PI) / 180,
      (Number(payload.rotY || 0) * Math.PI) / 180,
      (Number(payload.rotZ || 0) * Math.PI) / 180
    );
    mesh.scale.setScalar(Math.max(0.4, Math.min(2.0, Number(payload.scale || 1))));
    this.primaryMesh = mesh;
    this.group.add(mesh);

    if (mode === 'lighting' || mode === 'scene') {
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(4.8, 0.08, 3.2),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, metalness: 0.1 })
      );
      floor.position.set(0, -1.25, 0);
      this.group.add(floor);
    }

    if (mode === 'animation' && payload.animPlaying !== false) {
      this.autoSpin = true;
      this.spinSpeed = 0.012 * Math.max(0.2, Math.min(3, Number(payload.animSpeed || 1)));
    }
  }

  renderCssScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.12;
    this.targetRotX = 0.12;

    const mode = payload.mode || 'transform';
    const hue = Number.isFinite(Number(payload.hue)) ? Number(payload.hue) : 220;
    const accentColor = new THREE.Color().setHSL((hue % 360) / 360, 0.78, 0.55);

    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.08, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.2 })
    );
    floor.position.set(0, -1.6, 0);
    this.group.add(floor);

    if (mode === 'boxmodel') {
      const mScale = 1 + (Number(payload.margin || 12) / 60);
      const bScale = 1 + (Number(payload.border || 4) / 30);
      const pScale = 1 + (Number(payload.padding || 16) / 60);
      const layers = [
        { w: 2.6 * mScale, h: 1.8 * mScale, d: 0.16, z: -0.45, color: 0xf59e0b, opacity: 0.25 },
        { w: 2.3 * bScale, h: 1.55 * bScale, d: 0.18, z: -0.15, color: 0x10b981, opacity: 0.35 },
        { w: 2.0 * pScale, h: 1.3 * pScale, d: 0.2, z: 0.15, color: 0x3b82f6, opacity: 0.5 },
        { w: 1.55, h: 0.95, d: 0.24, z: 0.45, color: 0x6366f1, opacity: 0.95 }
      ];
      layers.forEach((ly) => {
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(ly.w, ly.h, ly.d),
          new THREE.MeshStandardMaterial({
            color: ly.color,
            emissive: ly.color,
            emissiveIntensity: 0.18,
            transparent: ly.opacity < 0.95,
            opacity: ly.opacity,
            roughness: 0.35
          })
        );
        mesh.position.set(0, 0.05, ly.z);
        this.group.add(mesh);
      });
      return;
    }

    if (mode === 'raf') {
      const track = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.08, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
      );
      track.position.set(0, 0, 0);
      this.group.add(track);

      const xPos = Math.max(-2.0, Math.min(2.0, (Number(payload.rafX || 0) / 100) * 2.0));
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.45, 24, 24),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0891b2, emissiveIntensity: 0.4, roughness: 0.25, metalness: 0.3 })
      );
      orb.position.set(xPos, 0.45, 0);
      this.group.add(orb);
      return;
    }

    if (mode === 'scroll') {
      const visible = Number.isFinite(Number(payload.visibleCards)) ? Number(payload.visibleCards) : 2;
      for (let i = 0; i < 3; i++) {
        const isVis = i < visible;
        const card = new THREE.Mesh(
          new THREE.BoxGeometry(1.3, 0.72, 0.18),
          new THREE.MeshStandardMaterial({
            color: isVis ? 0x10b981 : 0x334155,
            emissive: isVis ? 0x059669 : 0x0f172a,
            emissiveIntensity: isVis ? 0.35 : 0.05,
            roughness: 0.35
          })
        );
        card.position.set((i - 1) * 1.65, isVis ? 0.2 : -0.35, 0);
        this.group.add(card);
      }
      return;
    }

    // Default 'transform' / 'motion' / 'cssom': 3D card synchronized with CSS angles & scale
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 1.45, 0.22),
      new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 0.22,
        roughness: 0.28,
        metalness: 0.25
      })
    );
    const tx = Math.max(-1.6, Math.min(1.6, Number(payload.translateX || 0) / 60));
    const ty = Math.max(-0.9, Math.min(0.9, -Number(payload.translateY || 0) / 60));
    const rx = (Number(payload.rotateX || 0) * Math.PI) / 180;
    const ry = (Number(payload.rotateY || 0) * Math.PI) / 180;
    const rz = (-Number(payload.rotateZ || 0) * Math.PI) / 180;
    const sc = Math.max(0.5, Math.min(1.6, Number(payload.scale || 1)));
    card.position.set(tx, ty + 0.15, 0);
    card.rotation.set(rx, ry, rz);
    card.scale.set(sc, sc, sc);
    if (mode === 'motion' && payload.motionPlaying !== false) {
      this.autoSpin = payload.keyframePreset === 'spin';
      this.spinSpeed = 0.02;
    }
    this.group.add(card);
  }

  renderDomScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.16;
    this.targetRotX = 0.14;

    const mode = payload.mode || 'tree';
    const rawNodes = Array.isArray(payload.nodes) && payload.nodes.length > 0
      ? payload.nodes.slice(0, 12)
      : [
          { id: 'doc', tag: 'document', depth: 0, selected: false, matched: false },
          { id: 'body', tag: 'body', depth: 1, selected: false, matched: false },
          { id: 'app', tag: 'main', depth: 2, selected: true, matched: true },
          { id: 'h1', tag: 'h1', depth: 3, selected: false, matched: false },
          { id: 'ul', tag: 'ul', depth: 3, selected: false, matched: true }
        ];

    // Base glass platform
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.1, 3.0),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.25 })
    );
    base.position.set(0, -1.65, 0);
    this.group.add(base);

    if (mode === 'events') {
      // Concentric 3D DOM target/bubble layers with directional propagation beam
      const layers = [
        { label: 'window', radius: 2.1, y: -1.1, color: 0x3b82f6 },
        { label: 'body', radius: 1.6, y: -0.45, color: 0x06b6d4 },
        { label: 'section', radius: 1.15, y: 0.2, color: 0x10b981 },
        { label: 'button', radius: 0.72, y: 0.85, color: 0xf59e0b }
      ];
      layers.forEach((layer, idx) => {
        const ring = new THREE.Mesh(
          new THREE.CylinderGeometry(layer.radius, layer.radius, 0.18, 28),
          new THREE.MeshStandardMaterial({
            color: layer.color,
            emissive: layer.color,
            emissiveIntensity: idx === 3 ? 0.35 : 0.14,
            roughness: 0.35,
            metalness: 0.2
          })
        );
        ring.position.set(0, layer.y, 0);
        this.group.add(ring);
      });
      const beamColor = payload.stopPropagation ? 0xef4444 : 0x22c55e;
      const beamHeight = payload.stopPropagation ? 0.85 : 2.15;
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, beamHeight, 12),
        new THREE.MeshStandardMaterial({ color: beamColor, emissive: beamColor, emissiveIntensity: 0.5 })
      );
      beam.position.set(0, payload.stopPropagation ? 0.55 : -0.1, 0);
      this.group.add(beam);
      return;
    }

    if (mode === 'storage') {
      const count = Math.max(1, Math.min(8, Number(payload.storageCount || rawNodes.length || 3)));
      for (let i = 0; i < count; i++) {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const cube = new THREE.Mesh(
          new THREE.BoxGeometry(0.92, 0.55, 0.92),
          new THREE.MeshStandardMaterial({
            color: row === 0 ? 0x0ea5e9 : 0x8b5cf6,
            emissive: row === 0 ? 0x0369a1 : 0x6d28d9,
            emissiveIntensity: 0.22,
            roughness: 0.3,
            metalness: 0.25
          })
        );
        cube.position.set((col - 1.5) * 1.25, -0.8 + row * 0.95, 0);
        this.group.add(cube);
      }
      return;
    }

    if (mode === 'fetch') {
      const clientBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.9, 0.9),
        new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.25, roughness: 0.3 })
      );
      clientBox.position.set(-1.95, 0, 0);
      this.group.add(clientBox);

      const status = String(payload.fetchStatus || '200');
      const serverColor = status.includes('404') || status.includes('err') ? 0xef4444
        : status.includes('abort') ? 0xf59e0b
        : 0x10b981;
      const serverBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.9, 0.9),
        new THREE.MeshStandardMaterial({ color: serverColor, emissive: serverColor, emissiveIntensity: 0.28, roughness: 0.3 })
      );
      serverBox.position.set(1.95, 0, 0);
      this.group.add(serverBox);

      const bridge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 2.7, 12),
        new THREE.MeshStandardMaterial({ color: serverColor, emissive: serverColor, emissiveIntensity: 0.45 })
      );
      bridge.rotation.z = Math.PI / 2;
      bridge.position.set(0, 0, 0);
      this.group.add(bridge);
      return;
    }

    // Default 'tree' mode: hierarchical 3D DOM node blocks grouped by depth
    const byDepth = new Map();
    rawNodes.forEach((n) => {
      const d = Number.isFinite(Number(n.depth)) ? Number(n.depth) : 0;
      if (!byDepth.has(d)) byDepth.set(d, []);
      byDepth.get(d).push(n);
    });

    const depths = [...byDepth.keys()].sort((a, b) => a - b);
    const prevLevelCenter = { x: 0, y: 1.35, z: 0 };

    depths.forEach((d, levelIdx) => {
      const list = byDepth.get(d);
      const y = 1.35 - levelIdx * 0.85;
      const spacing = Math.min(1.35, 4.8 / Math.max(1, list.length));
      list.forEach((node, idx) => {
        const x = (idx - (list.length - 1) / 2) * spacing;
        const isSelected = Boolean(node.selected || (payload.selectedId && node.id === payload.selectedId));
        const isMatched = Boolean(node.matched);
        const color = isSelected ? 0xf59e0b : isMatched ? 0x10b981 : (d === 0 ? 0x6366f1 : d === 1 ? 0x3b82f6 : 0x06b6d4);
        const mesh = new THREE.Mesh(
          new THREE.BoxGeometry(0.86, 0.46, 0.62),
          new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: isSelected ? 0.45 : isMatched ? 0.3 : 0.14,
            roughness: 0.32,
            metalness: 0.22
          })
        );
        mesh.position.set(x, y, 0);
        mesh.userData = { targetScale: isSelected ? 1.15 : 1 };
        this.group.add(mesh);

        if (levelIdx > 0) {
          const dx = x - prevLevelCenter.x;
          const dy = y - (y + 0.85);
          const len = Math.hypot(dx, dy);
          const link = new THREE.Mesh(
            new THREE.CylinderGeometry(0.03, 0.03, len, 8),
            new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.6 })
          );
          link.position.set((x + prevLevelCenter.x) / 2, y + 0.425, 0);
          link.rotation.z = Math.atan2(dx, 0.85);
          this.group.add(link);
        }
      });
    });
  }

  renderWorkerScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.2;

    const p = payload && typeof payload === 'object' ? payload : {};
    const status = String(p.status || 'idle');
    const activeFlow = String(p.activeFlow || 'idle');
    const sharedAvail = Boolean(p.sharedMemoryAvailable);
    const workerActive = p.workerActive !== undefined ? Boolean(p.workerActive) : (status === 'running' || status === 'busy');
    const taskCount = Number.isFinite(Number(p.taskCount)) ? Number(p.taskCount) : 0;

    // 1. Main Thread Hub (Left Blue Tower)
    const mainPos = new THREE.Vector3(-2.1, 0, 0);
    const mainMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.35, 0.78),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.28, metalness: 0.26 })
    );
    mainMesh.position.copy(mainPos);
    mainMesh.scale.set(0.6, 0.6, 0.6);
    mainMesh.userData.targetScale = activeFlow === 'main->worker' ? 1.08 : 1.0;
    this.group.add(mainMesh);
    const mainLabel = this.createLabelSprite('Main Thread', p.mainMs !== null && p.mainMs !== undefined ? `${p.mainMs} ms` : 'UI / DOM / WebGL', activeFlow === 'main->worker');
    if (mainLabel) {
      mainLabel.position.set(mainPos.x, 1.32, 0);
      mainLabel.scale.multiplyScalar(0.62);
      this.group.add(mainLabel);
    }

    // 2. Worker Thread Hub (Right Cylinder / Octahedron)
    const workerPos = new THREE.Vector3(2.1, 0, 0);
    const workerColorMap = {
      idle: 0x64748b,
      running: 0x10b981,
      busy: 0xf59e0b,
      error: 0xef4444,
      terminated: 0x475569
    };
    const workerColor = workerColorMap[status] || 0x10b981;
    const workerMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 1.25, 8),
      new THREE.MeshStandardMaterial({
        color: workerColor,
        roughness: 0.26,
        metalness: 0.3,
        transparent: !workerActive,
        opacity: workerActive ? 1.0 : 0.45
      })
    );
    workerMesh.position.copy(workerPos);
    workerMesh.scale.set(0.6, 0.6, 0.6);
    workerMesh.userData.targetScale = status === 'busy' ? 1.1 : 1.0;
    this.group.add(workerMesh);
    const workerLabel = this.createLabelSprite('Worker Thread', p.workerMs !== null && p.workerMs !== undefined ? `${p.workerMs} ms` : status.toUpperCase(), activeFlow === 'worker->main' || status === 'busy');
    if (workerLabel) {
      workerLabel.position.set(workerPos.x, 1.32, 0);
      workerLabel.scale.multiplyScalar(0.62);
      this.group.add(workerLabel);
    }

    // 3. Message Channel Packet Nodes (Center Top)
    const packetColor = activeFlow === 'error' ? 0xef4444 : (activeFlow === 'worker->main' ? 0x10b981 : (activeFlow === 'main->worker' ? 0x38bdf8 : 0x8b5cf6));
    const packet = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 16),
      new THREE.MeshStandardMaterial({ color: packetColor, roughness: 0.22, metalness: 0.32 })
    );
    const packetX = activeFlow === 'main->worker' ? 0.45 : (activeFlow === 'worker->main' ? -0.45 : 0);
    packet.position.set(packetX, 0.55, 0);
    this.group.add(packet);

    const channelLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(mainPos.x + 0.58, 0.55, 0),
        new THREE.Vector3(workerPos.x - 0.58, 0.55, 0)
      ]),
      new THREE.LineBasicMaterial({ color: packetColor, transparent: true, opacity: activeFlow === 'idle' ? 0.45 : 0.95 })
    );
    this.group.add(channelLine);
    const msgLabel = this.createLabelSprite('postMessage / Transfer', taskCount > 0 ? `${taskCount} queued` : 'Structured Clone', activeFlow !== 'idle');
    if (msgLabel) {
      msgLabel.position.set(0, 1.15, 0);
      msgLabel.scale.multiplyScalar(0.58);
      this.group.add(msgLabel);
    }

    // 4. SharedArrayBuffer + Atomics Block (Center Bottom)
    const sabMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.42, 0.62),
      new THREE.MeshStandardMaterial({
        color: sharedAvail ? 0xa855f7 : 0x475569,
        roughness: 0.32,
        metalness: 0.28,
        transparent: !sharedAvail,
        opacity: sharedAvail ? 0.95 : 0.48
      })
    );
    sabMesh.position.set(0, -0.82, 0);
    this.group.add(sabMesh);
    const sabLabel = this.createLabelSprite('SharedArrayBuffer', sharedAvail ? 'COOP/COEP Active' : 'Fallback Mode', sharedAvail);
    if (sabLabel) {
      sabLabel.position.set(0, -1.42, 0);
      sabLabel.scale.multiplyScalar(0.58);
      this.group.add(sabLabel);
    }

    if (this.camera) {
      this.camera.position.set(0, 0.3, 5.6);
      this.camera.lookAt(0, 0, 0);
    }
  }

  renderEventLoopScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.12;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    const status = String(p.status || 'waiting');
    const activeFlow = String(p.activeFlow || 'idle');
    const callStack = Array.isArray(p.callStack) ? p.callStack.slice(0, 5) : [];
    const webApis = Array.isArray(p.webApis) ? p.webApis.slice(0, 4) : [];
    const microtasks = Array.isArray(p.microtaskQueue) ? p.microtaskQueue.slice(0, 4) : [];
    const tasks = Array.isArray(p.taskQueue) ? p.taskQueue.slice(0, 4) : [];
    const output = Array.isArray(p.output) ? p.output : [];

    // 1. Call Stack (Left vertical stack of 3D blocks)
    const stackX = -2.25;
    const stackBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.12, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.2 })
    );
    stackBase.position.set(stackX, -1.05, 0);
    this.group.add(stackBase);

    callStack.forEach((frame, idx) => {
      const y = -0.72 + idx * 0.44;
      const isTop = idx === callStack.length - 1;
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.34, 0.54),
        new THREE.MeshStandardMaterial({
          color: isTop ? 0x3b82f6 : 0x60a5fa,
          roughness: 0.28,
          metalness: 0.25
        })
      );
      block.position.set(stackX, y, 0);
      block.scale.set(0.5, 0.5, 0.5);
      block.userData.targetScale = isTop ? 1.06 : 0.96;
      this.group.add(block);
    });
    const stackLabel = this.createLabelSprite('Call Stack', `${callStack.length} frame(s)`, activeFlow.includes('stack'));
    if (stackLabel) {
      stackLabel.position.set(stackX, 1.48, 0);
      stackLabel.scale.multiplyScalar(0.62);
      this.group.add(stackLabel);
    }

    // 2. Web APIs (Top-Right external processing area)
    const webX = 2.15;
    const webY = 0.85;
    const webTray = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.68, 0.14, 6),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 })
    );
    webTray.position.set(webX, webY - 0.34, 0);
    this.group.add(webTray);

    webApis.forEach((api, idx) => {
      const angle = (idx / Math.max(webApis.length, 1)) * Math.PI * 2;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.3 })
      );
      orb.position.set(
        webX + (webApis.length > 1 ? Math.cos(angle) * 0.3 : 0),
        webY,
        webApis.length > 1 ? Math.sin(angle) * 0.3 : 0
      );
      orb.userData.targetScale = 1.05;
      this.group.add(orb);
    });
    const webLabel = this.createLabelSprite('Web APIs', `${webApis.length} active`, activeFlow.includes('webapi'));
    if (webLabel) {
      webLabel.position.set(webX, 1.55, 0);
      webLabel.scale.multiplyScalar(0.6);
      this.group.add(webLabel);
    }

    // 3. Central Event Loop Controller (color-coded by waiting/running/paused/completed)
    const loopColorMap = {
      waiting: 0x64748b,
      running: 0x8b5cf6,
      paused: 0xf59e0b,
      completed: 0x10b981
    };
    const loopColor = loopColorMap[status] || 0x8b5cf6;
    const loopCenter = new THREE.Vector3(0, 0.12, 0);
    const loopRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.095, 14, 36),
      new THREE.MeshStandardMaterial({ color: loopColor, roughness: 0.22, metalness: 0.38 })
    );
    loopRing.position.copy(loopCenter);
    loopRing.rotation.x = Math.PI / 2.6;
    loopRing.scale.set(0.6, 0.6, 0.6);
    loopRing.userData.targetScale = status === 'running' ? 1.12 : 1.0;
    this.group.add(loopRing);

    const loopCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 18, 18),
      new THREE.MeshStandardMaterial({ color: loopColor, roughness: 0.25, metalness: 0.3 })
    );
    loopCore.position.copy(loopCenter);
    this.group.add(loopCore);

    const loopLabel = this.createLabelSprite('Event Loop', `${status.toUpperCase()} · ${output.length} out`, status === 'running' || status === 'completed');
    if (loopLabel) {
      loopLabel.position.set(0, 1.18, 0);
      loopLabel.scale.multiplyScalar(0.62);
      this.group.add(loopLabel);
    }

    // 4. Microtask Queue (Bottom-Center high-priority purple nodes)
    const microY = -0.95;
    microtasks.forEach((mt, idx) => {
      const x = -0.65 + idx * 0.44;
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 14, 14),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.25, metalness: 0.25 })
      );
      node.position.set(x, microY, 0.35);
      node.scale.set(0.55, 0.55, 0.55);
      node.userData.targetScale = 1.08;
      this.group.add(node);
    });
    const microLabel = this.createLabelSprite('Microtask Queue', `${microtasks.length} priority`, activeFlow.includes('microtask'));
    if (microLabel) {
      microLabel.position.set(0, -1.52, 0.35);
      microLabel.scale.multiplyScalar(0.58);
      this.group.add(microLabel);
    }

    // 5. Task Queue (Bottom-Right amber cubes)
    const taskX = 2.15;
    const taskY = -0.82;
    tasks.forEach((tk, idx) => {
      const x = taskX - 0.35 + idx * 0.42;
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.32, 0.32),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.22 })
      );
      cube.position.set(x, taskY, 0);
      cube.scale.set(0.55, 0.55, 0.55);
      cube.userData.targetScale = 1.05;
      this.group.add(cube);
    });
    const taskLabel = this.createLabelSprite('Task Queue', `${tasks.length} queued`, activeFlow.includes('task'));
    if (taskLabel) {
      taskLabel.position.set(taskX, -1.42, 0);
      taskLabel.scale.multiplyScalar(0.58);
      this.group.add(taskLabel);
    }

    // 6. Flow Connector Lines
    const connectors = [
      { pts: [new THREE.Vector3(stackX + 0.5, 0.15, 0), new THREE.Vector3(-0.72, 0.15, 0)], active: activeFlow.includes('stack'), color: 0x60a5fa },
      { pts: [new THREE.Vector3(0.72, 0.28, 0), new THREE.Vector3(webX - 0.55, webY - 0.1, 0)], active: activeFlow.includes('webapi'), color: 0x06b6d4 },
      { pts: [new THREE.Vector3(0, -0.32, 0.12), new THREE.Vector3(0, microY + 0.24, 0.35)], active: activeFlow.includes('microtask'), color: 0xa855f7 },
      { pts: [new THREE.Vector3(0.68, -0.1, 0), new THREE.Vector3(taskX - 0.55, taskY + 0.15, 0)], active: activeFlow.includes('task'), color: 0xf59e0b }
    ];
    connectors.forEach((c) => {
      const geo = new THREE.BufferGeometry().setFromPoints(c.pts);
      this.group.add(new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({ color: c.color, transparent: true, opacity: c.active ? 0.98 : 0.38 })
      ));
    });

    if (this.camera) {
      this.camera.position.set(0, 0.35, 5.8);
      this.camera.lookAt(0, 0, 0);
    }
  }

  renderIteratorScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.2;

    const p = payload && typeof payload === 'object' ? payload : {};
    const mode = String(p.mode || 'custom');
    const sourceItems = Array.isArray(p.sourceItems) && p.sourceItems.length > 0 ? p.sourceItems.slice(0, 6) : ['cube', 'orb', 'cone', 'ring'];
    const emitted = Array.isArray(p.emitted) ? p.emitted.slice(0, 6) : [];
    const done = Boolean(p.done);
    const status = String(p.status || (done ? 'completed' : (emitted.length > 0 ? 'suspended' : 'ready')));
    const currentValue = p.currentValue ?? null;

    // 1. Left Column: Iterable Source Queue
    const srcX = -2.15;
    sourceItems.forEach((item, idx) => {
      const y = 0.9 - idx * 0.56;
      const consumed = idx < emitted.length;
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.36, 0.42),
        new THREE.MeshStandardMaterial({
          color: consumed ? 0x475569 : 0x3b82f6,
          roughness: 0.35,
          metalness: 0.25,
          transparent: consumed,
          opacity: consumed ? 0.45 : 1.0
        })
      );
      cube.position.set(srcX, y, 0);
      this.group.add(cube);
    });

    const srcSprite = this.createLabelSprite('Iterable Source', `${sourceItems.length} items`, false);
    if (srcSprite) {
      srcSprite.position.set(srcX, 1.55, 0);
      srcSprite.scale.multiplyScalar(0.64);
      this.group.add(srcSprite);
    }

    // 2. Center Hub: Iterator / Generator Engine + Pause/Resume/Done Halo
    const hubPos = new THREE.Vector3(0, 0.15, 0);
    const hubColor = done ? 0x10b981 : (mode === 'async' ? 0x06b6d4 : (status === 'suspended' ? 0xf59e0b : 0x8b5cf6));
    const hubMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 0.38, 8),
      new THREE.MeshStandardMaterial({
        color: hubColor,
        roughness: 0.26,
        metalness: 0.32
      })
    );
    hubMesh.position.copy(hubPos);
    hubMesh.scale.set(0.55, 0.55, 0.55);
    hubMesh.userData.targetScale = done ? 1.05 : 1.12;
    this.group.add(hubMesh);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.045, 10, 32),
      new THREE.MeshStandardMaterial({
        color: hubColor,
        roughness: 0.2,
        metalness: 0.35
      })
    );
    halo.rotation.x = Math.PI / 2.2;
    halo.position.copy(hubPos);
    this.group.add(halo);

    const modeTitle = mode === 'generator'
      ? 'Generator (function*)'
      : (mode === 'delegate' ? 'Generator (yield*)' : (mode === 'async' ? 'Async Iterator' : 'Iterator (next())'));
    const hubSprite = this.createLabelSprite(modeTitle, `status: ${status} · done: ${done}`, !done);
    if (hubSprite) {
      hubSprite.position.set(0, hubPos.y + 0.72, 0);
      hubSprite.scale.multiplyScalar(0.68);
      this.group.add(hubSprite);
    }

    // Optional yield* Sub-Generator Delegation Node above center when in delegate mode
    if (mode === 'delegate') {
      const subPos = new THREE.Vector3(0, 1.45, 0);
      const subNode = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.25, metalness: 0.3 })
      );
      subNode.position.copy(subPos);
      this.group.add(subNode);

      const subLine = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, hubPos.y + 0.25, 0),
        new THREE.Vector3(0, subPos.y - 0.25, 0)
      ]);
      this.group.add(new THREE.Line(subLine, new THREE.LineBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.85 })));

      const subSprite = this.createLabelSprite('yield* Sub-Generator', 'Delegated stream', true);
      if (subSprite) {
        subSprite.position.set(0, subPos.y + 0.44, 0);
        subSprite.scale.multiplyScalar(0.58);
        this.group.add(subSprite);
      }
    }

    // 3. Right Column: Emitted { value, done } Output Stage
    const outX = 2.15;
    if (emitted.length === 0) {
      const placeholder = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.45, 0.45),
        new THREE.MeshStandardMaterial({ color: 0x334155, wireframe: true })
      );
      placeholder.position.set(outX, 0.15, 0);
      this.group.add(placeholder);
    } else {
      emitted.forEach((val, idx) => {
        const y = 0.9 - idx * 0.56;
        const isLatest = idx === emitted.length - 1;
        const block = new THREE.Mesh(
          new THREE.BoxGeometry(isLatest ? 0.48 : 0.4, isLatest ? 0.4 : 0.34, isLatest ? 0.48 : 0.4),
          new THREE.MeshStandardMaterial({
            color: isLatest ? (done ? 0x10b981 : 0x22d3ee) : 0x6366f1,
            roughness: 0.28,
            metalness: 0.25
          })
        );
        block.position.set(outX, y, 0);
        block.scale.set(0.5, 0.5, 0.5);
        block.userData.targetScale = isLatest ? 1.15 : 1.0;
        this.group.add(block);
      });
    }

    const outLabel = currentValue !== null ? `value: ${currentValue}` : (done ? 'value: undefined' : 'Waiting for next()');
    const outSprite = this.createLabelSprite(`{ done: ${done} }`, outLabel, emitted.length > 0);
    if (outSprite) {
      outSprite.position.set(outX, 1.55, 0);
      outSprite.scale.multiplyScalar(0.64);
      this.group.add(outSprite);
    }

    // 4. Flow Connectors: Source -> Hub -> Output
    const leftLine = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(srcX + 0.3, 0.15, 0),
      new THREE.Vector3(-0.62, 0.15, 0)
    ]);
    this.group.add(new THREE.Line(leftLine, new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.85 })));

    const rightLine = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0.62, 0.15, 0),
      new THREE.Vector3(outX - 0.3, 0.15, 0)
    ]);
    this.group.add(new THREE.Line(rightLine, new THREE.LineBasicMaterial({ color: done ? 0x10b981 : 0x22d3ee, transparent: true, opacity: 0.9 })));

    if (this.camera) {
      this.camera.position.set(0, 0.35, 5.7);
      this.camera.lookAt(0, 0.2, 0);
    }
  }

  renderProxyScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.16;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    const isProxyMode = p.accessMode !== 'direct';
    const activeTraps = Array.isArray(p.activeTraps) ? p.activeTraps : ['get', 'set', 'has', 'deleteProperty'];
    const lastOp = String(p.lastOp || 'init');
    const lastKey = String(p.lastKey || 'scale');
    const lastBlocked = Boolean(p.lastBlocked);
    const targetName = String(p.targetName || 'target');
    const targetScale = Math.min(Math.max(Number(p.targetScale) || 1.0, 0.55), 1.65);

    // 1. Central Target Object Cube
    const targetPos = new THREE.Vector3(0, -0.35, 0);
    const cubeSize = 0.52 + (targetScale - 0.55) * 0.2;
    const targetMesh = new THREE.Mesh(
      new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize),
      new THREE.MeshStandardMaterial({
        color: lastBlocked ? 0xef4444 : 0x3b82f6,
        roughness: 0.3,
        metalness: 0.28
      })
    );
    targetMesh.position.copy(targetPos);
    targetMesh.scale.set(0.5, 0.5, 0.5);
    targetMesh.userData.targetScale = 1.05;
    this.group.add(targetMesh);

    const targetSprite = this.createLabelSprite(`Target (${targetName})`, `key: ${lastKey}`, !isProxyMode);
    if (targetSprite) {
      targetSprite.position.set(0, targetPos.y - 0.72, 0);
      targetSprite.scale.multiplyScalar(0.68);
      this.group.add(targetSprite);
    }

    // 2. Transparent Protective Proxy Shell around Target
    const shellSize = cubeSize + 0.42;
    const proxyShell = new THREE.Mesh(
      new THREE.BoxGeometry(shellSize, shellSize, shellSize),
      new THREE.MeshStandardMaterial({
        color: isProxyMode ? (lastBlocked ? 0xf59e0b : 0x06b6d4) : 0x64748b,
        transparent: true,
        opacity: isProxyMode ? 0.24 : 0.08,
        roughness: 0.2,
        metalness: 0.1
      })
    );
    proxyShell.position.copy(targetPos);
    this.group.add(proxyShell);

    const proxyWire = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(shellSize, shellSize, shellSize)),
      new THREE.LineBasicMaterial({
        color: isProxyMode ? (lastBlocked ? 0xf59e0b : 0x22d3ee) : 0x475569,
        transparent: true,
        opacity: isProxyMode ? 0.85 : 0.3
      })
    );
    proxyWire.position.copy(targetPos);
    this.group.add(proxyWire);

    // 3. Reflect Execution Layer Ring (between Handler and Target)
    const reflectPos = new THREE.Vector3(0, 0.48, 0);
    const reflectActive = isProxyMode && !lastBlocked;
    const reflectRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.055, 12, 32),
      new THREE.MeshStandardMaterial({
        color: reflectActive ? 0x10b981 : (lastBlocked ? 0xef4444 : 0x64748b),
        roughness: 0.28,
        metalness: 0.32
      })
    );
    reflectRing.rotation.x = Math.PI / 2.2;
    reflectRing.position.copy(reflectPos);
    this.group.add(reflectRing);

    const reflectSprite = this.createLabelSprite(
      lastBlocked ? 'Reflect (Blocked)' : 'Reflect Layer',
      reflectActive ? `Reflect.${lastOp === 'deleteProperty' ? 'deleteProperty' : (['get', 'set', 'has'].includes(lastOp) ? lastOp : 'get')}()` : 'Bypassed / Guarded',
      reflectActive
    );
    if (reflectSprite) {
      reflectSprite.position.set(1.42, reflectPos.y, 0);
      reflectSprite.scale.multiplyScalar(0.62);
      this.group.add(reflectSprite);
    }

    // 4. Handler Control Node (top center)
    const handlerPos = new THREE.Vector3(0, 1.38, 0);
    const handlerMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.52, 0.52, 0.28, 6),
      new THREE.MeshStandardMaterial({
        color: isProxyMode ? 0x8b5cf6 : 0x475569,
        roughness: 0.3,
        metalness: 0.3
      })
    );
    handlerMesh.position.copy(handlerPos);
    handlerMesh.scale.set(0.55, 0.55, 0.55);
    handlerMesh.userData.targetScale = isProxyMode ? 1.08 : 0.92;
    this.group.add(handlerMesh);

    const handlerSprite = this.createLabelSprite('Handler', isProxyMode ? `${activeTraps.length} traps active` : 'Bypassed (Direct)', isProxyMode);
    if (handlerSprite) {
      handlerSprite.position.set(0, handlerPos.y + 0.44, 0);
      handlerSprite.scale.multiplyScalar(0.68);
      this.group.add(handlerSprite);
    }

    // 5. Interactive Trap Nodes (get, set, has, deleteProperty) flanking Handler
    const trapNames = ['get', 'set', 'has', 'deleteProperty'];
    const trapOffsets = [-1.95, -0.95, 0.95, 1.95];
    trapNames.forEach((trName, idx) => {
      const enabled = isProxyMode && activeTraps.includes(trName);
      const isCurrent = isProxyMode && lastOp === trName;
      const x = trapOffsets[idx];
      const y = 1.02;
      const node = new THREE.Mesh(
        new THREE.OctahedronGeometry(isCurrent ? 0.22 : 0.16, 0),
        new THREE.MeshStandardMaterial({
          color: isCurrent ? (lastBlocked ? 0xef4444 : 0xf59e0b) : (enabled ? 0x38bdf8 : 0x475569),
          roughness: 0.25,
          metalness: 0.3
        })
      );
      node.position.set(x, y, 0);
      node.scale.set(0.5, 0.5, 0.5);
      node.userData.targetScale = isCurrent ? 1.2 : 1.0;
      this.group.add(node);

      // Connect trap node to Handler
      const tLineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, y, 0),
        new THREE.Vector3(0, handlerPos.y, 0)
      ]);
      this.group.add(
        new THREE.Line(
          tLineGeo,
          new THREE.LineBasicMaterial({
            color: isCurrent ? 0xf59e0b : (enabled ? 0x6366f1 : 0x475569),
            transparent: true,
            opacity: isCurrent ? 0.95 : (enabled ? 0.55 : 0.22)
          })
        )
      );

      const tSprite = this.createLabelSprite(trName === 'deleteProperty' ? 'delete' : trName, enabled ? 'ON' : 'OFF', isCurrent);
      if (tSprite) {
        tSprite.position.set(x, y - 0.38, 0);
        tSprite.scale.multiplyScalar(0.54);
        this.group.add(tSprite);
      }
    });

    // 6. Vertical Execution Flow Spine: Handler -> Reflect -> Target
    const spineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, handlerPos.y - 0.16, 0),
      new THREE.Vector3(0, reflectPos.y, 0),
      new THREE.Vector3(0, targetPos.y + shellSize * 0.5, 0)
    ]);
    this.group.add(
      new THREE.Line(
        spineGeo,
        new THREE.LineBasicMaterial({
          color: lastBlocked ? 0xef4444 : (isProxyMode ? 0x10b981 : 0x64748b),
          transparent: true,
          opacity: isProxyMode ? 0.92 : 0.35
        })
      )
    );

    if (this.camera) {
      this.camera.position.set(0, 0.4, 5.6);
      this.camera.lookAt(0, 0.25, 0);
    }
  }

  renderPrototypeScene(payload = {}) {
    if (!THREE || !this.group) return;
    this.clearGroup();
    this.group.position.set(0, 0, 0);
    this.autoSpin = false;
    this.targetRotY = 0.14;
    this.targetRotX = 0.22;

    const p = payload && typeof payload === 'object' ? payload : {};
    const protoName = String(p.protoName || (p.pattern === 'constructor' ? 'SceneEntity.prototype' : 'shapeProto'));
    const selectedVar = p.selectedVar ?? null;
    const lastAction = String(p.lastAction || 'sync');
    const rawChildren = Array.isArray(p.children) ? p.children.slice(0, 5) : [];
    const protoOwnCount = Array.isArray(p.protoOwnProps)
      ? p.protoOwnProps.length
      : (p.protoProps && typeof p.protoProps === 'object' ? Object.keys(p.protoProps).length + 1 : 2);

    // 1. Top Level: Object.prototype -> null terminal ring
    const rootPos = new THREE.Vector3(0, 1.55, 0);
    const rootRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.06, 12, 28),
      new THREE.MeshStandardMaterial({
        color: 0x64748b,
        roughness: 0.4,
        metalness: 0.35
      })
    );
    rootRing.rotation.x = Math.PI / 2.2;
    rootRing.position.copy(rootPos);
    this.group.add(rootRing);

    const rootSprite = this.createLabelSprite('Object.prototype -> null', 'Chain Root', false);
    if (rootSprite) {
      rootSprite.position.set(0, rootPos.y + 0.42, 0);
      rootSprite.scale.multiplyScalar(0.64);
      this.group.add(rootSprite);
    }

    // 2. Middle Level: Parent Prototype Hub
    const protoPos = new THREE.Vector3(0, 0.42, 0);
    const protoHighlight = lastAction === 'set-proto' || lastAction === 'lookup' || lastAction === 'pattern';
    const protoHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.34, 6),
      new THREE.MeshStandardMaterial({
        color: protoHighlight ? 0x8b5cf6 : 0x6366f1,
        roughness: 0.28,
        metalness: 0.32
      })
    );
    protoHub.position.copy(protoPos);
    protoHub.scale.set(0.55, 0.55, 0.55);
    protoHub.userData.targetScale = protoHighlight ? 1.12 : 1.0;
    this.group.add(protoHub);

    const protoSprite = this.createLabelSprite(protoName, `${protoOwnCount} shared members`, protoHighlight);
    if (protoSprite) {
      protoSprite.position.set(0, protoPos.y + 0.46, 0);
      protoSprite.scale.multiplyScalar(0.7);
      this.group.add(protoSprite);
    }

    // Connector: Parent Prototype -> Object.prototype
    const upGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, protoPos.y + 0.18, 0),
      new THREE.Vector3(0, rootPos.y - 0.12, 0)
    ]);
    this.group.add(
      new THREE.Line(
        upGeo,
        new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.78 })
      )
    );

    // 3. Bottom Level: Child Objects with Own Props & Override Indicators
    const count = rawChildren.length;
    const spacing = count > 3 ? 1.32 : 1.65;
    const startX = count > 0 ? -((count - 1) * spacing) / 2 : 0;

    rawChildren.forEach((child, idx) => {
      const name = String(child?.varName || child?.name || `obj${idx + 1}`);
      const isSelected = name === selectedVar;
      const hasOverride = Boolean(child?.hasOverriddenMethod);
      const scaleNum = Math.min(Math.max(Number(child?.scale) || 1, 0.65), 1.65);
      const ownCount = Array.isArray(child?.ownProps)
        ? child.ownProps.length
        : (child?.ownProps && typeof child.ownProps === 'object' ? Object.keys(child.ownProps).length : 2);

      const x = startX + idx * spacing;
      const y = -0.95;
      const childPos = new THREE.Vector3(x, y, 0);

      const cubeSize = 0.44 + (scaleNum - 0.65) * 0.18;
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(cubeSize, cubeSize, cubeSize),
        new THREE.MeshStandardMaterial({
          color: hasOverride ? 0xf59e0b : (isSelected ? 0x06b6d4 : 0x3b82f6),
          roughness: 0.3,
          metalness: 0.25
        })
      );
      mesh.position.copy(childPos);
      mesh.scale.set(0.45, 0.45, 0.45);
      mesh.userData.targetScale = isSelected ? 1.18 : 1.0;
      this.group.add(mesh);

      // Small orbital satellites representing own properties
      const dotCount = Math.min(Math.max(ownCount, 1), 4);
      for (let d = 0; d < dotCount; d++) {
        const angle = (d / dotCount) * Math.PI * 2;
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 10, 10),
          new THREE.MeshStandardMaterial({
            color: hasOverride && d === 0 ? 0xfbbf24 : 0x38bdf8,
            roughness: 0.25,
            metalness: 0.2
          })
        );
        dot.position.set(
          x + Math.cos(angle) * (cubeSize * 0.78),
          y + 0.08,
          Math.sin(angle) * (cubeSize * 0.78)
        );
        this.group.add(dot);
      }

      // Prototype chain connector line (Child -> Parent Prototype)
      const linkGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, y + cubeSize * 0.55, 0),
        new THREE.Vector3(0, protoPos.y - 0.18, 0)
      ]);
      this.group.add(
        new THREE.Line(
          linkGeo,
          new THREE.LineBasicMaterial({
            color: hasOverride ? 0xf59e0b : (isSelected ? 0x22d3ee : 0x818cf8),
            transparent: true,
            opacity: isSelected ? 0.95 : 0.62
          })
        )
      );

      const subText = hasOverride ? `Own:${ownCount} · Override` : `Own:${ownCount} · Inherited`;
      const sprite = this.createLabelSprite(name, subText, isSelected || hasOverride);
      if (sprite) {
        sprite.position.set(x, y - 0.56, 0);
        sprite.scale.multiplyScalar(0.66);
        this.group.add(sprite);
      }
    });

    if (this.camera) {
      this.camera.position.set(0, 0.35, 5.4);
      this.camera.lookAt(0, 0.1, 0);
    }
  }

  ensurePrimaryMesh() {
    if (!this.primaryMesh && this.group && THREE) {
      this.resetScene('single-box');
    }
  }

  parseColor(input) {
    try {
      return new THREE.Color(input);
    } catch {
      return new THREE.Color(0x6366f1);
    }
  }

  bindPointerDrag() {
    const canvas = this.renderer?.domElement;
    if (!canvas) return;

    canvas.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.autoSpin = false;
      this.prevPointer = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture?.(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.prevPointer.x;
      const dy = e.clientY - this.prevPointer.y;
      this.targetRotY += dx * 0.01;
      this.targetRotX = Math.min(Math.max(this.targetRotX + dy * 0.01, -1.1), 1.1);
      this.prevPointer = { x: e.clientX, y: e.clientY };
    });

    const endDrag = () => {
      this.isDragging = false;
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }

  bindWheelZoom() {
    const canvas = this.renderer?.domElement;
    if (!canvas) return;

    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        this.cameraDistance = Math.min(Math.max(this.cameraDistance + e.deltaY * 0.004, 3.2), 11);
        this.updateCameraPosition();
      },
      { passive: false }
    );
  }

  getOptimalPixelRatio() {
    if (typeof window === 'undefined') return 1;
    const dpr = window.devicePixelRatio || 1;
    return window.innerWidth <= 480 ? Math.min(dpr, 1.5) : Math.min(dpr, 2);
  }

  handleContainerResize() {
    if (this.disposed || !this.renderer || !this.camera || !this.container) return;
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(Math.round(rect.width || this.container.clientWidth), 160);
    const h = Math.max(Math.round(rect.height || this.container.clientHeight), 200);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(this.getOptimalPixelRatio());
    this.renderer.setSize(w, h, false);
  }

  bindResize() {
    if (!this.container) return;
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    if (this._boundWindowResize && typeof window !== 'undefined') {
      window.removeEventListener('resize', this._boundWindowResize);
      window.removeEventListener('orientationchange', this._boundWindowResize);
    }

    const onResize = () => this.handleContainerResize();
    this._boundWindowResize = onResize;

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(onResize);
      this.resizeObserver.observe(this.container);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', onResize, { passive: true });
      window.addEventListener('orientationchange', onResize, { passive: true });
    }
  }

  animate() {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(() => this.animate());

    if (this.group) {
      if (this.autoSpin) {
        this.targetRotY += this.spinSpeed;
      }
      this.group.rotation.y += (this.targetRotY - this.group.rotation.y) * 0.12;
      this.group.rotation.x += (this.targetRotX - this.group.rotation.x) * 0.12;
      for (const child of this.group.children) {
        if (child.userData && typeof child.userData.targetScale === 'number') {
          const ts = child.userData.targetScale;
          child.scale.x += (ts - child.scale.x) * 0.18;
          child.scale.y += (ts - child.scale.y) * 0.18;
          child.scale.z += (ts - child.scale.z) * 0.18;
        }
        if (child.userData && typeof child.userData.targetY === 'number') {
          child.position.y += (child.userData.targetY - child.position.y) * 0.16;
        }
      }
    }

    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  dispose() {
    this.disposed = true;
    if (this.rafId) cancelAnimationFrame(this.rafId);
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this._boundWindowResize && typeof window !== 'undefined') {
      window.removeEventListener('resize', this._boundWindowResize);
      window.removeEventListener('orientationchange', this._boundWindowResize);
      this._boundWindowResize = null;
    }
    this.clearGroup();
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement?.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
    }
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.group = null;
    this.axesHelper = null;
  }
}
