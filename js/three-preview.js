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

    const width = Math.max(this.container.clientWidth, 280);
    const height = Math.max(this.container.clientHeight, 300);

    this.scene = new three.Scene();
    this.syncThemeBackground();

    this.camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
    this.updateCameraPosition();

    this.renderer = new three.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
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
    const w = Math.max(this.container.clientWidth, 260);
    const h = Math.max(this.container.clientHeight, 260);
    if (this.camera) {
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    }
    this.renderer.setSize(w, h);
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

  clearGroup() {
    if (!this.group) return;
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (child.material.map) child.material.map.dispose();
        child.material.dispose();
      }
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
      }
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

  bindResize() {
    if (typeof ResizeObserver === 'undefined' || !this.container) return;
    this.resizeObserver = new ResizeObserver(() => {
      if (!this.renderer || !this.camera || !this.container) return;
      const w = Math.max(this.container.clientWidth, 260);
      const h = Math.max(this.container.clientHeight, 260);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
    this.resizeObserver.observe(this.container);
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
