/**
 * Stage 15 Interactive JavaScript Classes Visualizer (Phase 3C.8)
 * Backed by real ES6+ JavaScript classes (ShapeNode & AnimatedNode extends ShapeNode):
 * - Create/inspect Class Blueprint & Child Class (extends + super())
 * - Create multiple Instances with constructor step-by-step execution trace
 * - Inspect instance properties, methods, `this` binding, and overridden methods
 * - Getter & Setter with input validation
 * - Static properties & static methods (class-level)
 * - Private fields (#secretKey) & private methods (#formatTag) + access protection demo
 * - instanceof checks across the prototype chain
 * - Before / After snapshots, Live JS Code Preview, XSS-safe rendering,
 *   syncFromCode(), live EN/KM switching (updateLanguage()), and 3D Class Explorer payloads.
 */

import { t } from '../language.js';

const MAX_INSTANCES = 6;

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ---------- Real ES6+ Classes Backing the Visualizer ---------- */

export class ShapeNode {
  static totalCreated = 0;
  static blueprintType = 'BaseClass';

  // Public field
  kind = 'ShapeNode';

  // Private field
  #secretKey;

  constructor(name, scale = 1) {
    this.name = String(name || 'node').trim();
    this._scale = Number.isFinite(Number(scale)) && Number(scale) > 0 ? Number(scale) : 1;
    this.#secretKey = `KEY-${String(++ShapeNode.totalCreated).padStart(3, '0')}`;
  }

  // Private method
  #formatTag() {
    return `[${this.#secretKey}] ${this.name}`;
  }

  // Getter
  get label() {
    return `${this.name} (x${this._scale})`;
  }

  // Setter with validation
  set label(nextName) {
    const clean = String(nextName ?? '').trim();
    if (!clean) {
      throw new Error('Label cannot be empty.');
    }
    this.name = clean;
  }

  // Instance method using `this` and private method
  describe() {
    return `ShapeNode ${this.#formatTag()} @ scale ${this._scale}`;
  }

  // Controlled public accessor showing private field is encapsulated
  revealProtectedTag() {
    return this.#formatTag();
  }

  static describeBlueprint() {
    return `ShapeNode (totalCreated: ${ShapeNode.totalCreated})`;
  }

  static resetCounter() {
    ShapeNode.totalCreated = 0;
  }
}

export class AnimatedNode extends ShapeNode {
  static blueprintType = 'ChildClass extends ShapeNode';

  constructor(name, scale = 1, speed = 2) {
    super(name, scale);
    this.kind = 'AnimatedNode';
    this.speed = Number.isFinite(Number(speed)) && Number(speed) > 0 ? Number(speed) : 2;
  }

  // Method overriding calling super.describe()
  describe() {
    return `${super.describe()} | spin ${this.speed}x (overridden)`;
  }
}

/**
 * Stateful, testable engine backed by real ShapeNode / AnimatedNode instances.
 */
export function createClassVisualizerEngine() {
  let instances = [];
  let selectedName = null;
  let activeClassName = 'ShapeNode';
  let lastAction = 'init';
  let lastMethodOutput = '';
  let beforeSnapshot = '';
  let afterSnapshot = '';
  let liveCode = '';
  let stepTrace = [];
  let error = null;

  function snapshotCurrent() {
    const summary = instances.map((inst) => `${inst.name}:${inst.kind}`);
    return `totalCreated=${ShapeNode.totalCreated} | instances=[${summary.join(', ')}]`;
  }

  function initDefaults() {
    ShapeNode.resetCounter();
    const cube = new ShapeNode('cubeA', 1.2);
    const orb = new AnimatedNode('orbB', 1.0, 3);
    instances = [cube, orb];
    selectedName = cube.name;
    activeClassName = 'ShapeNode';
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    lastMethodOutput = cube.describe();
    liveCode = 'const cubeA = new ShapeNode("cubeA", 1.2); const orbB = new AnimatedNode("orbB", 1.0, 3);';
    stepTrace = [
      '1. Defined class ShapeNode with #secretKey, getter/setter label, and static totalCreated.',
      '2. Defined class AnimatedNode extends ShapeNode with super(name, scale) and overridden describe().',
      '3. Instantiated cubeA (ShapeNode) and orbB (AnimatedNode).'
    ];
    lastAction = 'init';
  }

  initDefaults();

  function serializeInstance(inst) {
    return {
      name: inst.name,
      className: inst.kind,
      isChild: inst instanceof AnimatedNode,
      scale: inst._scale,
      speed: inst instanceof AnimatedNode ? inst.speed : null,
      label: inst.label,
      overridden: inst instanceof AnimatedNode,
      hasPrivateField: true,
      protectedTag: inst.revealProtectedTag(),
      instanceofBase: inst instanceof ShapeNode,
      instanceofChild: inst instanceof AnimatedNode,
      description: inst.describe()
    };
  }

  function getState() {
    return {
      activeClassName,
      staticTotalCreated: ShapeNode.totalCreated,
      staticSummary: ShapeNode.describeBlueprint(),
      instances: instances.map(serializeInstance),
      selectedName,
      lastAction,
      lastMethodOutput,
      beforeSnapshot,
      afterSnapshot,
      liveCode,
      stepTrace: [...stepTrace],
      error
    };
  }

  function get3DPayload() {
    const st = getState();
    return {
      baseClass: 'ShapeNode',
      childClass: 'AnimatedNode',
      staticTotalCreated: st.staticTotalCreated,
      activeClassName: st.activeClassName,
      selectedName: st.selectedName,
      lastAction: st.lastAction,
      instances: st.instances
    };
  }

  function selectClassBlueprint(className) {
    activeClassName = className === 'AnimatedNode' ? 'AnimatedNode' : 'ShapeNode';
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    lastAction = 'blueprint';
    lastMethodOutput =
      activeClassName === 'AnimatedNode'
        ? 'class AnimatedNode extends ShapeNode (inherits + overrides describe())'
        : 'class ShapeNode (base blueprint with #secretKey & static totalCreated)';
    liveCode =
      activeClassName === 'AnimatedNode'
        ? 'class AnimatedNode extends ShapeNode { constructor(name, scale, speed) { super(name, scale); this.speed = speed; } }'
        : 'class ShapeNode { static totalCreated = 0; #secretKey; constructor(name, scale) { this.name = name; } }';
    stepTrace =
      activeClassName === 'AnimatedNode'
        ? [
            '1. Child class AnimatedNode extends ShapeNode.',
            '2. Constructor calls super(name, scale) before accessing `this`.',
            '3. Overrides describe() to extend parent behavior with super.describe().'
          ]
        : [
            '1. Base class ShapeNode defines constructor(name, scale), #secretKey, and getter/setter.',
            '2. Static property ShapeNode.totalCreated lives on the class, not on instances.'
          ];
    return getState();
  }

  function createInstance({ className = activeClassName, name, scale = 1, speed = 2 } = {}) {
    const cleanName = String(name ?? '').trim();
    if (!cleanName) {
      error = {
        code: 'EMPTY_NAME',
        en: 'Enter an instance name (e.g. pyramidC).',
        km: 'សូមបញ្ចូលឈ្មោះ Instance (ឧ. pyramidC)។'
      };
      return getState();
    }
    if (instances.some((inst) => inst.name === cleanName)) {
      error = {
        code: 'DUPLICATE_NAME',
        en: `Instance "${cleanName}" already exists. Choose a unique name.`,
        km: `Instance "${cleanName}" មានរួចហើយ។ សូមជ្រើសឈ្មោះផ្សេង។`
      };
      return getState();
    }
    if (instances.length >= MAX_INSTANCES) {
      error = {
        code: 'MAX_INSTANCES',
        en: `Maximum ${MAX_INSTANCES} demo instances reached. Reset to create more.`,
        km: `ឈានដល់ដែនកំណត់ ${MAX_INSTANCES} Instance ហើយ។ សូមកំណត់ឡើងវិញ។`
      };
      return getState();
    }

    const numScale = Number(scale);
    if (!Number.isFinite(numScale) || numScale <= 0 || numScale > 5) {
      error = {
        code: 'INVALID_SCALE',
        en: 'Scale must be a number between 0.2 and 5.',
        km: 'ទំហំ Scale ត្រូវតែជាលេខចន្លោះពី 0.2 ដល់ 5។'
      };
      return getState();
    }

    const isChild = className === 'AnimatedNode';
    const numSpeed = Number(speed);
    if (isChild && (!Number.isFinite(numSpeed) || numSpeed <= 0 || numSpeed > 10)) {
      error = {
        code: 'INVALID_SPEED',
        en: 'Spin speed must be a number between 1 and 10.',
        km: 'ល្បឿនបង្វិលត្រូវតែជាលេខចន្លោះពី 1 ដល់ 10។'
      };
      return getState();
    }

    error = null;
    activeClassName = isChild ? 'AnimatedNode' : 'ShapeNode';
    beforeSnapshot = snapshotCurrent();
    const inst = isChild ? new AnimatedNode(cleanName, numScale, numSpeed) : new ShapeNode(cleanName, numScale);
    instances.push(inst);
    selectedName = inst.name;
    afterSnapshot = snapshotCurrent();
    lastAction = isChild ? 'create-child' : 'create-base';
    lastMethodOutput = inst.describe();
    liveCode = isChild
      ? `const ${cleanName} = new AnimatedNode(${JSON.stringify(cleanName)}, ${numScale}, ${numSpeed});`
      : `const ${cleanName} = new ShapeNode(${JSON.stringify(cleanName)}, ${numScale});`;
    stepTrace = isChild
      ? [
          `1. new AnimatedNode("${cleanName}", ${numScale}, ${numSpeed}) allocates a new object.`,
          `2. super("${cleanName}", ${numScale}) runs ShapeNode constructor -> initializes #secretKey and increments ShapeNode.totalCreated to ${ShapeNode.totalCreated}.`,
          `3. Child constructor sets this.speed = ${numSpeed} and binds \`this\` to ${cleanName}.`
        ]
      : [
          `1. new ShapeNode("${cleanName}", ${numScale}) creates a fresh instance linked to ShapeNode.prototype.`,
          `2. Constructor binds \`this\`, assigns this.name = "${cleanName}", this._scale = ${numScale}, and initializes private #secretKey.`,
          `3. Static ShapeNode.totalCreated increments to ${ShapeNode.totalCreated}.`
        ];
    return getState();
  }

  function findSelected(name = selectedName) {
    return instances.find((i) => i.name === name) || instances[0] || null;
  }

  function runMethod(name = selectedName) {
    const inst = findSelected(name);
    if (!inst) return getState();
    error = null;
    selectedName = inst.name;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    const output = inst.describe();
    lastMethodOutput = output;
    lastAction = inst instanceof AnimatedNode ? 'override-method' : 'method';
    liveCode = `${inst.name}.describe(); // "${output}"`;
    stepTrace = inst instanceof AnimatedNode
      ? [
          `1. Called ${inst.name}.describe() -> resolved to AnimatedNode.prototype.describe (overridden).`,
          `2. Inside override, \`this\` points to ${inst.name}; super.describe() invokes ShapeNode's version.`,
          `3. Appends child spin speed (${inst.speed}x) and returns combined string.`
        ]
      : [
          `1. Called ${inst.name}.describe() -> resolved on ShapeNode.prototype.`,
          `2. \`this\` refers to ${inst.name}, calling private #formatTag() internally.`,
          `3. Returned "${output}".`
        ];
    return getState();
  }

  function updateLabelViaSetter(nextName, targetName = selectedName) {
    const inst = findSelected(targetName);
    if (!inst) return getState();
    const clean = String(nextName ?? '').trim();
    if (!clean) {
      error = {
        code: 'SETTER_EMPTY',
        en: 'Setter rejected empty label: instance.label = "" throws Error("Label cannot be empty.").',
        km: 'Setter បដិសេធឈ្មោះទទេ៖ instance.label = "" បង្ក Error("Label cannot be empty.")។'
      };
      lastAction = 'error';
      liveCode = `${inst.name}.label = ""; // Throws Error inside setter!`;
      return getState();
    }
    if (clean !== inst.name && instances.some((i) => i.name === clean)) {
      error = {
        code: 'DUPLICATE_NAME',
        en: `Another instance is already named "${clean}".`,
        km: `មាន Instance ផ្សេងប្រើឈ្មោះ "${clean}" រួចហើយ។`
      };
      return getState();
    }

    error = null;
    beforeSnapshot = snapshotCurrent();
    const prevName = inst.name;
    inst.label = clean; // Invokes real JS setter
    const readBack = inst.label; // Invokes real JS getter
    selectedName = inst.name;
    afterSnapshot = snapshotCurrent();
    lastAction = 'setter';
    lastMethodOutput = `getter label => "${readBack}"`;
    liveCode = `${prevName}.label = ${JSON.stringify(clean)}; console.log(${clean}.label); // "${readBack}"`;
    stepTrace = [
      `1. Executed setter: set label("${clean}") validated non-empty input.`,
      `2. Updated this.name from "${prevName}" to "${clean}".`,
      `3. Executed getter: get label() returned "${readBack}".`
    ];
    return getState();
  }

  function checkInstanceof(name = selectedName) {
    const inst = findSelected(name);
    if (!inst) return getState();
    error = null;
    selectedName = inst.name;
    const isBase = inst instanceof ShapeNode;
    const isChild = inst instanceof AnimatedNode;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    lastAction = 'instanceof';
    lastMethodOutput = `instanceof ShapeNode: ${isBase} | instanceof AnimatedNode: ${isChild}`;
    liveCode = `${inst.name} instanceof ShapeNode; // ${isBase} | ${inst.name} instanceof AnimatedNode; // ${isChild}`;
    stepTrace = [
      `1. JS walks the prototype chain of ${inst.name}.`,
      `2. ${inst.name} instanceof ShapeNode === ${isBase}.`,
      `3. ${inst.name} instanceof AnimatedNode === ${isChild}.`
    ];
    return getState();
  }

  function inspectStatic() {
    error = null;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    const result = ShapeNode.describeBlueprint();
    lastAction = 'static';
    lastMethodOutput = result;
    liveCode = `ShapeNode.describeBlueprint(); // "${result}" (instances cannot call static methods)`;
    stepTrace = [
      `1. Accessed static property ShapeNode.totalCreated === ${ShapeNode.totalCreated}.`,
      `2. Called static method ShapeNode.describeBlueprint() directly on the Class.`,
      `3. Verified instance.describeBlueprint is undefined (static belongs to the class only).`
    ];
    return getState();
  }

  function testPrivateAccess(name = selectedName) {
    const inst = findSelected(name);
    if (!inst) return getState();
    selectedName = inst.name;
    beforeSnapshot = snapshotCurrent();
    afterSnapshot = beforeSnapshot;
    error = {
      code: 'PRIVATE_ENCAPSULATED',
      en: `Private field #secretKey cannot be read directly outside ShapeNode (SyntaxError in external code). Use public method ${inst.name}.revealProtectedTag() => "${inst.revealProtectedTag()}".`,
      km: `Private field #secretKey មិនអាចអានផ្ទាល់ពីក្រៅថ្នាក់ ShapeNode បានទេ (បង្ក SyntaxError)។ ត្រូវប្រើ Method សាធារណៈ ${inst.name}.revealProtectedTag() => "${inst.revealProtectedTag()}"។`
    };
    lastAction = 'private';
    lastMethodOutput = `Encapsulated: ${inst.revealProtectedTag()}`;
    liveCode = `// ${inst.name}.#secretKey -> SyntaxError! Use ${inst.name}.revealProtectedTag();`;
    stepTrace = [
      `1. Private fields (#secretKey) and private methods (#formatTag) are enforced by JS syntax.`,
      `2. External code cannot access ${inst.name}.#secretKey directly.`,
      `3. Class methods inside ShapeNode can read #secretKey safely -> "${inst.revealProtectedTag()}".`
    ];
    return getState();
  }

  function selectInstance(name) {
    const inst = instances.find((i) => i.name === name);
    if (!inst) return getState();
    error = null;
    selectedName = inst.name;
    activeClassName = inst.kind;
    lastAction = 'select';
    lastMethodOutput = inst.describe();
    return getState();
  }

  function reset() {
    initDefaults();
    lastAction = 'reset';
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    error = null;
    beforeSnapshot = snapshotCurrent();
    if (Array.isArray(payload.instances) && payload.instances.length > 0) {
      ShapeNode.resetCounter();
      instances = payload.instances.slice(0, MAX_INSTANCES).map((item, idx) => {
        const nm = String(item?.name || `node${idx + 1}`).trim();
        const sc = Number.isFinite(Number(item?.scale)) && Number(item.scale) > 0 ? Number(item.scale) : 1;
        const isChild = Boolean(item?.isChild || item?.className === 'AnimatedNode');
        if (isChild) {
          const sp = Number.isFinite(Number(item?.speed)) && Number(item.speed) > 0 ? Number(item.speed) : 2;
          return new AnimatedNode(nm, sc, sp);
        }
        return new ShapeNode(nm, sc);
      });
    }
    if (payload.selectedName && instances.some((i) => i.name === payload.selectedName)) {
      selectedName = payload.selectedName;
    } else if (instances.length > 0) {
      selectedName = instances[0].name;
    }
    if (payload.activeClassName === 'AnimatedNode' || payload.activeClassName === 'ShapeNode') {
      activeClassName = payload.activeClassName;
    }
    afterSnapshot = snapshotCurrent();
    lastAction = payload.lastAction || 'sync';
    const sel = findSelected();
    lastMethodOutput = sel ? sel.describe() : ShapeNode.describeBlueprint();
    liveCode = 'sceneAPI.syncClass({ ... }); // Synced from editor';
    return getState();
  }

  return {
    getState,
    get3DPayload,
    selectClassBlueprint,
    createInstance,
    runMethod,
    updateLabelViaSetter,
    checkInstanceof,
    inspectStatic,
    testPrivateAccess,
    selectInstance,
    reset,
    syncFromCode
  };
}

/**
 * Mounts the Stage 15 Class Visualizer into `hostEl`.
 */
export function mountClassVisualizer(hostEl, { getLang = () => 'en', onStateChange } = {}) {
  const engine = createClassVisualizerEngine();

  function emitChange() {
    if (typeof onStateChange === 'function') {
      onStateChange(engine.get3DPayload());
    }
  }

  function renderShell() {
    const lang = getLang();
    hostEl.innerHTML = `
      <div class="cls-viz-card">
        <div class="cls-viz-header">
          <div>
            <h3 class="cls-viz-title" data-clsviz-i18n="classViz.title">${escapeHtml(t('classViz.title', lang))}</h3>
            <p class="cls-viz-subtitle" data-clsviz-i18n="classViz.subtitle">${escapeHtml(t('classViz.subtitle', lang))}</p>
          </div>
          <div class="cls-viz-header-actions">
            <button type="button" class="btn btn-secondary btn-xs" id="clsviz-static-btn" data-clsviz-i18n="classViz.staticBtn">${escapeHtml(t('classViz.staticBtn', lang))}</button>
            <button type="button" class="btn btn-secondary btn-xs" id="clsviz-priv-btn" data-clsviz-i18n="classViz.privateBtn">${escapeHtml(t('classViz.privateBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="clsviz-reset-btn" data-clsviz-i18n="classViz.resetBtn">${escapeHtml(t('classViz.resetBtn', lang))}</button>
          </div>
        </div>

        <!-- Class Blueprint Selector -->
        <div class="cls-viz-tabs-row">
          <div class="cls-viz-tabs" role="tablist">
            <button type="button" class="cls-viz-tab active" data-clsviz-class="ShapeNode" role="tab" aria-pressed="true" data-clsviz-i18n="classViz.baseTab">${escapeHtml(t('classViz.baseTab', lang))}</button>
            <button type="button" class="cls-viz-tab" data-clsviz-class="AnimatedNode" role="tab" aria-pressed="false" data-clsviz-i18n="classViz.childTab">${escapeHtml(t('classViz.childTab', lang))}</button>
          </div>
          <span class="cls-viz-return-badge" id="clsviz-output-badge"></span>
        </div>

        <div class="cls-viz-error" id="clsviz-error-banner" hidden></div>

        <!-- Create Instance Controls -->
        <div class="cls-viz-controls">
          <input type="text" class="cls-viz-input" id="clsviz-name-input" value="prismC" data-clsviz-placeholder="classViz.namePlaceholder" placeholder="${escapeHtml(t('classViz.namePlaceholder', lang))}">
          <input type="number" step="0.2" min="0.4" max="4" class="cls-viz-input cls-viz-num" id="clsviz-scale-input" value="1.4" aria-label="Scale">
          <input type="number" step="1" min="1" max="10" class="cls-viz-input cls-viz-num" id="clsviz-speed-input" value="4" aria-label="Spin speed" hidden>
          <button type="button" class="btn btn-primary btn-xs" id="clsviz-new-btn" data-clsviz-i18n="classViz.newInstanceBtn">${escapeHtml(t('classViz.newInstanceBtn', lang))}</button>
        </div>

        <!-- Selected Instance Actions (Method, Setter/Getter, instanceof) -->
        <div class="cls-viz-controls cls-viz-instance-bar">
          <input type="text" class="cls-viz-input" id="clsviz-setter-input" data-clsviz-placeholder="classViz.setterPlaceholder" placeholder="${escapeHtml(t('classViz.setterPlaceholder', lang))}">
          <div class="cls-viz-btn-group">
            <button type="button" class="btn btn-secondary btn-xs" id="clsviz-setter-btn" data-clsviz-i18n="classViz.setterBtn">${escapeHtml(t('classViz.setterBtn', lang))}</button>
            <button type="button" class="btn btn-secondary btn-xs" id="clsviz-method-btn" data-clsviz-i18n="classViz.methodBtn">${escapeHtml(t('classViz.methodBtn', lang))}</button>
            <button type="button" class="btn btn-ghost btn-xs" id="clsviz-instof-btn">instanceof</button>
          </div>
        </div>

        <!-- Class-to-Instance Relationship Panel -->
        <div class="cls-viz-stage-panel">
          <div class="cls-viz-panel-head">
            <span class="cls-viz-field-label" data-clsviz-i18n="classViz.instancesLabel">${escapeHtml(t('classViz.instancesLabel', lang))}</span>
            <span class="mono-meta" id="clsviz-static-meta"></span>
          </div>
          <div class="cls-viz-items-grid" id="clsviz-items-grid"></div>
        </div>

        <!-- Step-by-Step Execution Trace -->
        <div class="cls-viz-trace-panel">
          <span class="cls-viz-field-label" data-clsviz-i18n="classViz.traceLabel">${escapeHtml(t('classViz.traceLabel', lang))}</span>
          <ol class="cls-viz-trace-list" id="clsviz-trace-list"></ol>
        </div>

        <!-- Before / After Comparison -->
        <div class="cls-viz-diff-grid">
          <div class="cls-viz-diff-box">
            <span class="mono-meta" data-clsviz-i18n="classViz.beforeLabel">${escapeHtml(t('classViz.beforeLabel', lang))}</span>
            <code class="cls-viz-diff-code" id="clsviz-before-code"></code>
          </div>
          <div class="cls-viz-diff-box">
            <span class="mono-meta" data-clsviz-i18n="classViz.afterLabel">${escapeHtml(t('classViz.afterLabel', lang))}</span>
            <code class="cls-viz-diff-code" id="clsviz-after-code"></code>
          </div>
        </div>

        <!-- Live Code Preview -->
        <div class="cls-viz-code-bar">
          <span class="mono-meta" data-clsviz-i18n="classViz.liveCodeLabel">${escapeHtml(t('classViz.liveCodeLabel', lang))}</span>
          <code class="cls-viz-live-code" id="clsviz-live-code"></code>
        </div>
      </div>
    `;

    bindEvents();
  }

  function renderState() {
    const lang = getLang();
    const st = engine.getState();

    const outputBadge = hostEl.querySelector('#clsviz-output-badge');
    const errBanner = hostEl.querySelector('#clsviz-error-banner');
    const speedInput = hostEl.querySelector('#clsviz-speed-input');
    const staticMeta = hostEl.querySelector('#clsviz-static-meta');
    const itemsGrid = hostEl.querySelector('#clsviz-items-grid');
    const traceList = hostEl.querySelector('#clsviz-trace-list');
    const beforeEl = hostEl.querySelector('#clsviz-before-code');
    const afterEl = hostEl.querySelector('#clsviz-after-code');
    const liveCodeEl = hostEl.querySelector('#clsviz-live-code');

    hostEl.querySelectorAll('[data-clsviz-class]').forEach((btn) => {
      const active = btn.dataset.clsvizClass === st.activeClassName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (speedInput) speedInput.hidden = st.activeClassName !== 'AnimatedNode';
    if (outputBadge) outputBadge.textContent = st.lastMethodOutput;
    if (staticMeta) staticMeta.textContent = `static totalCreated = ${st.staticTotalCreated}`;

    if (errBanner) {
      if (st.error) {
        errBanner.hidden = false;
        errBanner.textContent = st.error[lang] || st.error.en;
      } else {
        errBanner.hidden = true;
        errBanner.textContent = '';
      }
    }

    if (itemsGrid) {
      itemsGrid.innerHTML = st.instances
        .map((item) => {
          const isSel = st.selectedName === item.name;
          const badgeClass = item.isChild ? 'child' : 'base';
          const badgeText = item.isChild ? 'extends ShapeNode' : 'ShapeNode';
          return `
            <div class="cls-viz-inst-card ${isSel ? 'is-selected' : ''}" data-clsviz-select="${escapeHtml(item.name)}">
              <div class="cls-viz-inst-top">
                <span class="cls-viz-inst-name">${escapeHtml(item.name)}</span>
                <span class="cls-viz-badge ${badgeClass}">${escapeHtml(badgeText)}</span>
              </div>
              <div class="cls-viz-inst-props">
                <span>label: <code>${escapeHtml(item.label)}</code></span>
                <span>#secretKey: <code>${escapeHtml(item.protectedTag)}</code></span>
                ${item.isChild ? `<span>speed: <code>${escapeHtml(String(item.speed))}x</code> (override)</span>` : ''}
              </div>
            </div>`;
        })
        .join('');
    }

    if (traceList) {
      traceList.innerHTML = st.stepTrace.map((line) => `<li>${escapeHtml(line)}</li>`).join('');
    }

    if (beforeEl) beforeEl.textContent = st.beforeSnapshot;
    if (afterEl) afterEl.textContent = st.afterSnapshot;
    if (liveCodeEl) liveCodeEl.textContent = st.liveCode;
  }

  function bindEvents() {
    hostEl.querySelectorAll('[data-clsviz-class]').forEach((btn) => {
      btn.addEventListener('click', () => {
        engine.selectClassBlueprint(btn.dataset.clsvizClass);
        renderState();
        emitChange();
      });
    });

    const nameInput = hostEl.querySelector('#clsviz-name-input');
    const scaleInput = hostEl.querySelector('#clsviz-scale-input');
    const speedInput = hostEl.querySelector('#clsviz-speed-input');
    hostEl.querySelector('#clsviz-new-btn')?.addEventListener('click', () => {
      engine.createInstance({
        name: nameInput?.value,
        scale: scaleInput?.value,
        speed: speedInput?.value
      });
      renderState();
      emitChange();
    });

    const setterInput = hostEl.querySelector('#clsviz-setter-input');
    hostEl.querySelector('#clsviz-setter-btn')?.addEventListener('click', () => {
      engine.updateLabelViaSetter(setterInput?.value);
      renderState();
      emitChange();
    });

    hostEl.querySelector('#clsviz-method-btn')?.addEventListener('click', () => {
      engine.runMethod();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#clsviz-instof-btn')?.addEventListener('click', () => {
      engine.checkInstanceof();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#clsviz-static-btn')?.addEventListener('click', () => {
      engine.inspectStatic();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#clsviz-priv-btn')?.addEventListener('click', () => {
      engine.testPrivateAccess();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#clsviz-reset-btn')?.addEventListener('click', () => {
      engine.reset();
      renderState();
      emitChange();
    });

    hostEl.querySelector('#clsviz-items-grid')?.addEventListener('click', (e) => {
      const card = e.target.closest?.('[data-clsviz-select]');
      if (card) {
        engine.selectInstance(card.dataset.clsvizSelect);
        renderState();
        emitChange();
      }
    });
  }

  function updateLanguage() {
    const lang = getLang();
    hostEl.querySelectorAll('[data-clsviz-i18n]').forEach((el) => {
      const key = el.getAttribute('data-clsviz-i18n');
      if (key) el.textContent = t(key, lang);
    });
    hostEl.querySelectorAll('[data-clsviz-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-clsviz-placeholder');
      if (key) el.setAttribute('placeholder', t(key, lang));
    });
    renderState();
  }

  function syncFromCode(payload) {
    engine.syncFromCode(payload);
    renderState();
    emitChange();
  }

  function destroy() {
    hostEl.innerHTML = '';
  }

  renderShell();
  renderState();
  emitChange();

  return {
    engine,
    syncFromCode,
    updateLanguage,
    destroy
  };
}
