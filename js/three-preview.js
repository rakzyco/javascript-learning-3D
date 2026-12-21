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
      if (child.material) child.material.dispose();
      this.group.remove(child);
    }
    this.primaryMesh = null;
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
        this.targetRotY += 0.006;
      }
      this.group.rotation.y += (this.targetRotY - this.group.rotation.y) * 0.12;
      this.group.rotation.x += (this.targetRotX - this.group.rotation.x) * 0.12;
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
