/**
 * Real Three.js Interactive 3D Visual Controller for Stage 2 Lessons.
 * Dynamically imports Three.js ES module so the rest of the app has zero hard dependency
 * and degrades gracefully if offline.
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
  constructor(container) {
    this.container = container;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.group = null;
    this.primaryMesh = null;
    this.gridHelper = null;
    this.rafId = null;
    this.resizeObserver = null;
    this.isDragging = false;
    this.prevPointer = { x: 0, y: 0 };
    this.targetRotY = 0.5;
    this.targetRotX = 0.25;
    this.autoSpin = true;
    this.mode = 'single-box';
    this.disposed = false;
  }

  async init(mode = 'single-box') {
    this.mode = mode;
    const three = await loadThree();
    if (this.disposed || !this.container) return;

    this.container.innerHTML = '';

    const width = Math.max(this.container.clientWidth, 280);
    const height = Math.max(this.container.clientHeight, 240);

    this.scene = new three.Scene();
    this.syncThemeBackground();

    this.camera = new three.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 2.2, 6.2);
    this.camera.lookAt(0, 0, 0);

    this.renderer = new three.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.container.appendChild(this.renderer.domElement);

    // Lighting
    const ambient = new three.AmbientLight(0xffffff, 0.7);
    const dirLight = new three.DirectionalLight(0xffffff, 1.15);
    dirLight.position.set(5, 8, 6);
    const rimLight = new three.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(-4, 3, -5);
    this.scene.add(ambient, dirLight, rimLight);

    // Subtle reference grid
    this.gridHelper = new three.GridHelper(10, 10, 0x4f46e5, 0x334155);
    this.gridHelper.position.y = -1.25;
    this.scene.add(this.gridHelper);

    // Group holding lesson meshes
    this.group = new three.Group();
    this.scene.add(this.group);

    this.resetScene(mode);
    this.bindPointerDrag();
    this.bindResize();
    this.animate();
  }

  syncThemeBackground() {
    if (!this.scene || !THREE) return;
    const theme = document.documentElement.getAttribute('data-theme');
    const bgHex = theme === 'light' ? 0xeef2f7 : 0x0b0f17;
    this.scene.background = new THREE.Color(bgHex);
  }

  resetScene(mode = this.mode) {
    if (!this.group || !THREE) return;
    this.mode = mode;
    this.clearGroup();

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
        const s = Math.min(Math.max(cmd.size, 0.3), 2.6);
        this.primaryMesh.scale.set(s, s, s);
      } else if (cmd.action === 'setWireframe') {
        this.ensurePrimaryMesh();
        this.primaryMesh.material.wireframe = Boolean(cmd.enabled);
      } else if (cmd.action === 'setPosition') {
        this.ensurePrimaryMesh();
        this.primaryMesh.position.set(
          Math.min(Math.max(cmd.x, -4), 4),
          Math.min(Math.max(cmd.y, -2), 3),
          Math.min(Math.max(cmd.z, -4), 4)
        );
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

  bindResize() {
    if (typeof ResizeObserver === 'undefined' || !this.container) return;
    this.resizeObserver = new ResizeObserver(() => {
      if (!this.renderer || !this.camera || !this.container) return;
      const w = Math.max(this.container.clientWidth, 260);
      const h = Math.max(this.container.clientHeight, 240);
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
  }
}
