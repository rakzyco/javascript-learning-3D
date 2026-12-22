/**
 * Phase 4.4 — Three.js 3D Track Complete Lesson Data (three-stage-01 through three-stage-15)
 * Bilingual English + Khmer (zero Thai characters), runnable starterCode & topicGuide snippets,
 * complete model solutions, and synchronized 3D visual steps.
 */

function makeThreeLesson(cfg) {
  const normalizedTerms = (cfg.terms || []).map((item) => ({
    term: item.term,
    en: item.en ?? item.def?.en ?? '',
    km: item.km ?? item.def?.km ?? ''
  }));
  const normalizedSteps = Array.isArray(cfg.steps)
    ? { en: cfg.steps.map((s) => s.en), km: cfg.steps.map((s) => s.km) }
    : cfg.steps;
  const normalizedSyntax = typeof cfg.syntax === 'string' ? cfg.syntax : (cfg.syntax?.code || '');
  const normalizedVisual3d = {
    title: { en: `3D Interactive Stage — ${cfg.badgeEn}`, km: `ផ្ទាំង 3D អន្តរកម្ម — ${cfg.badgeKm}` },
    caption: {
      en: cfg.visual3d?.en || 'Interact with the Three.js visualizer controls to update the shared 3D WebGL scene live.',
      km: cfg.visual3d?.km || 'សាកល្បងផ្ទាំងបញ្ជា Three.js ដើម្បីមើលផ្ទាំង 3D WebGL ផ្លាស់ប្តូរភ្លាមៗ។'
    }
  };
  const normalizedMistakes = (cfg.mistakes || []).map((m, idx) => ({
    title: m.title || { en: `Common 3D Pitfall ${idx + 1}`, km: `កំហុស 3D ញឹកញាប់ទី ${idx + 1}` },
    bad: m.bad || '// Creating duplicate WebGLRenderers or leaking GPU memory',
    good: m.good || '// Reuse shared WebGLRenderer and dispose geometry/material/texture',
    explanation: m.explanation || { en: m.en || '', km: m.km || '' }
  }));
  const normalizedTopicGuide = (cfg.topicGuide || []).map((tg) => ({
    title: tg.title,
    explanation: tg.explanation,
    syntax: tg.syntax || '',
    code: tg.code || '',
    useCase: tg.useCase || { en: 'Real-time interactive 3D web experiences.', km: 'បទពិសោធន៍ 3D អន្តរកម្មលើគេហទំព័រ។' },
    mistake: tg.mistake || {
      bad: '// Uncleaned Three.js resources',
      good: tg.syntax || '// Clean Three.js API usage'
    },
    exercise: tg.exercise
  }));
  const normalizedExercise = {
    prompt: cfg.exercise?.prompt || { en: 'Complete the Three.js exercise.', km: 'បំពេញលំហាត់ Three.js។' },
    hint: cfg.exercise?.hint || {
      en: 'Follow the starter code and check the console output.',
      km: 'ធ្វើតាមកូដដើម និងពិនិត្យលទ្ធផលក្នុង Console។'
    },
    starterCode: cfg.exercise?.starterCode || cfg.starterCode,
    modelSolution: cfg.exercise?.modelSolution
  };

  return {
    id: cfg.id,
    stageNumber: String(cfg.number),
    number: cfg.number,
    track: 'threejs',
    dataVisualizer: 'three',
    title: cfg.title,
    badge: { en: `Three.js ${cfg.number} · ${cfg.badgeEn}`, km: `Three.js ${cfg.number} · ${cfg.badgeKm}` },
    duration: cfg.duration,
    objectives: cfg.objectives,
    concept: cfg.concept,
    khmerExplanation: cfg.khmerExplanation,
    terms: normalizedTerms,
    syntax: normalizedSyntax,
    steps: normalizedSteps,
    visual3d: normalizedVisual3d,
    topicGuide: normalizedTopicGuide,
    starterCode: cfg.starterCode,
    expectedOutput: cfg.expectedOutput,
    mistakes: normalizedMistakes,
    exercise: normalizedExercise
  };
}

export const LESSONS_THREE_01_15 = {
  'three-stage-01': makeThreeLesson({
    id: 'three-stage-01',
    number: '01',
    badgeEn: 'Fundamentals',
    badgeKm: 'មូលដ្ឋានគ្រឹះ',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'Three.js Fundamentals — Scene, Camera, Renderer', km: 'មូលដ្ឋានគ្រឹះ Three.js — Scene, Camera, Renderer' },
    objectives: {
      en: [
        'Understand the three pillars of Three.js: Scene (world container), Camera (viewer eye), and WebGLRenderer (GPU painter).',
        'Learn why reusing a single WebGLRenderer avoids browser context limits.',
        'Read right-handed 3D coordinates: +X right, +Y up, +Z toward the viewer.'
      ],
      km: [
        'យល់ពីសសរស្តម្ភទាំង ៣ របស់ Three.js៖ Scene, Camera និង WebGLRenderer។',
        'ដឹងថាហេតុអ្វីគួរប្រើ WebGLRenderer តែមួយដើម្បីជៀសវាងបញ្ហា GPU context។',
        'យល់ពីអ័ក្ស 3D៖ +X ស្តាំ, +Y ឡើងលើ និង +Z មករកអ្នកមើល។'
      ]
    },
    concept: {
      en: 'Three.js wraps WebGL into three clear objects: a `THREE.Scene` holds your 3D world, a `THREE.Camera` defines where you look from and how perspective narrows distant objects, and a `THREE.WebGLRenderer` draws that scene onto a `<canvas>`. Browsers limit active WebGL contexts (often 8–16 per tab), so production apps like JS3D Studio reuse one shared renderer.',
      km: 'Three.js បម្លែង WebGL ជាវត្ថុសំខាន់ ៣ គឺ `Scene` (ពិភព 3D), `Camera` (ភ្នែកអ្នកមើល) និង `WebGLRenderer` (អ្នកគូរលើ GPU)។ កម្មវិធីល្អប្រើ WebGLRenderer តែមួយរួមគ្នាដើម្បីសន្សំធនធាន។'
    },
    khmerExplanation: 'ដើម្បីបង្ហាញ 3D ត្រូវការ ៣ យ៉ាង៖ Scene (ផ្ទុកវត្ថុ) + Camera (កាមេរ៉ា) + Renderer (គូររូប)។ រាល់ពេលហៅ `renderer.render(scene, camera)` វាគូររូបភាព 1 frame។',
    terms: [
      { term: 'THREE.Scene', en: 'Root container holding all 3D meshes, groups, and lights.', km: 'ប្រអប់មេផ្ទុកវត្ថុ 3D, Group និងពន្លឺទាំងអស់។' },
      { term: 'THREE.WebGLRenderer', en: 'GPU renderer drawing a Scene through a Camera onto an HTML canvas.', km: 'ម៉ាស៊ីនគូរ GPU ដែលបង្ហាញ Scene តាម Camera លើ canvas។' }
    ],
    syntax: `const scene = new THREE.Scene();\nconst camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);\nrenderer.render(scene, camera);`,
    steps: [
      { en: 'Create a Scene container for objects and lights.', km: 'បង្កើត Scene សម្រាប់ផ្ទុកវត្ថុ និងពន្លឺ។' },
      { en: 'Configure a PerspectiveCamera with fov, aspect, near, and far.', km: 'កំណត់ PerspectiveCamera ដោយ fov, aspect, near និង far។' },
      { en: 'Render with the shared WebGLRenderer.', km: 'គូររូបភាពដោយប្រើ WebGLRenderer រួម។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Computing Camera Aspect Ratio', km: '១. ការគណនា Aspect Ratio របស់កាមេរ៉ា' },
        explanation: { en: 'Always pass `width / height` to PerspectiveCamera so spheres stay round instead of stretched.', km: 'ត្រូវផ្តល់ `width / height` ទៅ PerspectiveCamera កុំឱ្យរូបភាព 3D ទាញវែង។' },
        syntax: 'aspect = width / height',
        code: `const aspect = Number((800 / 450).toFixed(2));
console.log("16:9 aspect ratio:", aspect);`,
        exercise: { en: 'Calculate aspect ratio for a 600x400 canvas.', km: 'គណនា aspect ratio សម្រាប់ canvas 600x400។' }
      }
    ],
    starterCode: `// Three.js 01: Scene, Camera & Shared Renderer Config
const sceneConfig = {
  background: "#0f172a",
  camera: { fov: 50, aspect: Number((800 / 500).toFixed(2)), near: 0.1, far: 100, z: 5 },
  objects: ["hero-box"]
};
console.log("Scene objects:", sceneConfig.objects.length);
console.log("Camera:", sceneConfig.camera.fov + "deg | aspect " + sceneConfig.camera.aspect);

sceneAPI.syncThree({ mode: "scene", geometry: "box", material: "standard", hue: 230, cameraFov: 50, cameraZ: 5 });`,
    expectedOutput: `Scene objects: 1\nCamera: 50deg | aspect 1.6`,
    mistakes: [
      { en: 'Creating a new `WebGLRenderer` for every lesson instead of reusing a single shared renderer.', km: 'បង្កើត `WebGLRenderer` ថ្មីរាល់មេរៀន ធ្វើឱ្យអស់ WebGL context របស់ Browser។' }
    ],
    exercise: {
      prompt: { en: 'Write `createSceneSummary(name, width, height, fov)` returning `{ name, aspect, fov }`.', km: 'សរសេរ `createSceneSummary(name, width, height, fov)` ត្រឡប់ `{ name, aspect, fov }`។' },
      modelSolution: {
        code: `function createSceneSummary(name, width, height, fov = 50) {
  return { name, aspect: Number((width / height).toFixed(2)), fov };
}
console.log(JSON.stringify(createSceneSummary("Studio", 800, 400, 50)));`,
        explanation: { en: 'Computes the exact aspect ratio needed by PerspectiveCamera.', km: 'គណនា aspect ratio ត្រឹមត្រូវសម្រាប់ PerspectiveCamera។' }
      }
    }
  }),

  'three-stage-02': makeThreeLesson({
    id: 'three-stage-02',
    number: '02',
    badgeEn: 'Mesh & Materials',
    badgeKm: 'Mesh និង Materials',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: '3D Objects — Mesh, Geometry & Materials', km: 'វត្ថុ 3D — Mesh, Geometry និង Materials' },
    objectives: {
      en: [
        'Understand `Mesh = Geometry (shape) + Material (surface appearance)`.',
        'Compare primitive geometries: BoxGeometry, SphereGeometry, TorusGeometry, ConeGeometry.',
        'Adjust PBR `roughness` (0 = mirror, 1 = matte) and `metalness` (0 = plastic, 1 = metal).'
      ],
      km: [
        'យល់ពីរូបមន្ត `Mesh = Geometry (រូបរាង) + Material (ផ្ទៃខាងក្រៅ)`។',
        'ប្រៀបធៀប Box, Sphere, Torus និង Cone Geometry។',
        'កែប្រែ PBR `roughness` និង `metalness`។'
      ]
    },
    concept: {
      en: 'A `THREE.Mesh` combines two reusable ingredients: a **Geometry** (the 3D skeleton of vertices and triangles) and a **Material** (how light bounces off the surface). `MeshStandardMaterial` uses Physically Based Rendering (PBR) with `roughness` and `metalness` so objects look realistic under lights.',
      km: '`THREE.Mesh` ផ្សំឡើងពី **Geometry** (គ្រោងឆ្អឹងរូបរាង 3D) និង **Material** (សម្ភារៈផ្ទៃខាងក្រៅ)។ `MeshStandardMaterial` ប្រើ `roughness` និង `metalness` ដើម្បីឱ្យផ្ទៃមើលទៅដូចពិតក្រោមពន្លឺ។'
    },
    khmerExplanation: 'Mesh = Geometry + Material។ អ្នកអាចប្រើ Geometry តែមួយជាមួយ Material ផ្សេងគ្នា ដើម្បីបង្កើតវត្ថុច្រើនដោយសន្សំអង្គចងចាំ GPU។',
    terms: [
      { term: 'Geometry', en: 'Mathematical vertices, edges, and triangular faces defining a 3D shape.', km: 'ចំណុច vertices និងផ្ទៃត្រីកោណដែលបង្កើតរូបរាង 3D។' },
      { term: 'MeshStandardMaterial', en: 'PBR material reacting realistically to lights via roughness and metalness.', km: 'Material PBR ដែលឆ្លើយតបនឹងពន្លឺតាម roughness និង metalness។' }
    ],
    syntax: `const geo = new THREE.TorusGeometry(0.9, 0.32, 16, 48);\nconst mat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.3, metalness: 0.4 });\nconst mesh = new THREE.Mesh(geo, mat);`,
    steps: [
      { en: 'Pick a primitive Geometry.', km: 'ជ្រើសរើស Geometry ដូចជា Box, Sphere ឬ Torus។' },
      { en: 'Configure a Material (standard, wireframe, phong, or physical).', km: 'កំណត់ Material និងពណ៌។' },
      { en: 'Combine them into a Mesh and add to the Scene.', km: 'ផ្សំជា Mesh ហើយបន្ថែមចូល Scene។' }
    ],
    topicGuide: [
      {
        title: { en: '1. PBR Roughness vs Metalness', km: '១. PBR Roughness និង Metalness' },
        explanation: { en: 'Brushed steel has low roughness (0.25) and high metalness (0.9); chalk has roughness 0.95 and metalness 0.', km: 'ដែកមាន roughness ទាប និង metalness ខ្ពស់ ចំណែកដីសមាន roughness ខ្ពស់ និង metalness 0។' },
        syntax: '{ roughness: 0.25, metalness: 0.9 }',
        code: `const presets = { steel: { r: 0.25, m: 0.9 }, matteClay: { r: 0.9, m: 0.0 } };
console.log("Steel:", JSON.stringify(presets.steel));`,
        exercise: { en: 'Define a glossy plastic preset with roughness 0.15 and metalness 0.', km: 'កំណត់ preset ប្លាស្ទិករលោងដោយ roughness 0.15 និង metalness 0។' }
      }
    ],
    starterCode: `// Three.js 02: Mesh = Geometry + PBR Material
const meshSpec = { geometry: "torus", material: "standard", hue: 195, roughness: 0.25, metalness: 0.65 };
console.log("Mesh:", meshSpec.geometry + " + " + meshSpec.material);
console.log("PBR:", "roughness=" + meshSpec.roughness + ", metalness=" + meshSpec.metalness);

sceneAPI.syncThree({ mode: "geometry", ...meshSpec });`,
    expectedOutput: `Mesh: torus + standard\nPBR: roughness=0.25, metalness=0.65`,
    mistakes: [
      { en: 'Using MeshStandardMaterial in a scene with zero lights — the mesh renders completely black.', km: 'ប្រើ MeshStandardMaterial ក្នុង Scene ដែលគ្មានពន្លឺ ធ្វើឱ្យវត្ថុមើលទៅខ្មៅងងឹត។' }
    ],
    exercise: {
      prompt: { en: 'Write `describeMesh(geometry, roughness, metalness)` classifying the surface as `"metallic"` if `metalness >= 0.5` else `"dielectric"`.', km: 'សរសេរ `describeMesh(geometry, roughness, metalness)` ដើម្បីចាត់ថ្នាក់ផ្ទៃជា `"metallic"` ឬ `"dielectric"`។' },
      modelSolution: {
        code: `function describeMesh(geometry, roughness, metalness) {
  return { geometry, type: metalness >= 0.5 ? "metallic" : "dielectric", roughness };
}
console.log(JSON.stringify(describeMesh("sphere", 0.2, 0.8)));`,
        explanation: { en: 'Distinguishes conductors (metals) from non-metals (dielectrics) in PBR.', km: 'បែងចែកលោហៈពីវត្ថុមិនមែនលោហៈក្នុង PBR។' }
      }
    }
  }),

  'three-stage-03': makeThreeLesson({
    id: 'three-stage-03',
    number: '03',
    badgeEn: 'XYZ Coordinates',
    badgeKm: 'កូអរដោនេ XYZ',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: '3D Coordinates — Position, Rotation & Scale', km: 'កូអរដោនេ 3D — Position, Rotation និង Scale' },
    objectives: {
      en: [
        'Position meshes using `Vector3` (`x` left/right, `y` down/up, `z` back/front).',
        'Convert degrees to radians (`deg * Math.PI / 180`) for Three.js `mesh.rotation`.',
        'Scale objects uniformly with `scale.setScalar(s)` or per axis.'
      ],
      km: [
        'កំណត់ទីតាំងវត្ថុដោយ `Vector3` (X, Y, Z)។',
        'បម្លែងដឺក្រេទៅរ៉ាដ្យង់ (`deg * Math.PI / 180`) សម្រាប់ `mesh.rotation`។',
        'ពង្រីក ឬបង្រួមវត្ថុដោយ `scale`។'
      ]
    },
    concept: {
      en: 'Every `Object3D` has three transform properties: `position` (a `Vector3` in world/local units), `rotation` (Euler angles measured in **radians**, where `180deg = Math.PI`), and `scale` (default `1, 1, 1`). Passing `90` instead of `Math.PI / 2` rotates an object over 14 full turns!',
      km: 'វត្ថុ 3D នីមួយៗមាន `position` (X, Y, Z), `rotation` (គិតជា **រ៉ាដ្យង់** ដែល 180° = Math.PI) និង `scale`។ កុំភ្លេចបម្លែងដឺក្រេទៅរ៉ាដ្យង់មុនដាក់ក្នុង `rotation`។'
    },
    khmerExplanation: 'Three.js ប្រើរ៉ាដ្យង់ (Radians) សម្រាប់ការបង្វិល៖ `rad = deg * Math.PI / 180`។ ឧទាហរណ៍ 90° = 1.571 rad, 180° = 3.142 rad។',
    terms: [
      { term: 'Vector3', en: '3-component vector (x, y, z) used for positions, directions, and scales.', km: 'វ៉ិចទ័រ ៣ អ័ក្ស (x, y, z) សម្រាប់ទីតាំង ទិសដៅ និងទំហំ។' },
      { term: 'Radians', en: 'Angle unit used by Three.js where a full 360deg circle equals 2 * Math.PI.', km: 'ឯកតាមុំប្រើក្នុង Three.js ដែល 360° ស្មើ 2 * Math.PI។' }
    ],
    syntax: `const degToRad = (d) => (d * Math.PI) / 180;\nmesh.position.set(1.2, 0.5, -0.5);\nmesh.rotation.y = degToRad(45);\nmesh.scale.setScalar(1.25);`,
    steps: [
      { en: 'Translate along X, Y, Z.', km: 'ផ្លាស់ទីតាមអ័ក្ស X, Y, Z។' },
      { en: 'Convert degrees to radians before assigning mesh.rotation.', km: 'បម្លែងដឺក្រេទៅរ៉ាដ្យង់មុនកំណត់ mesh.rotation។' },
      { en: 'Scale uniformly to preserve proportions.', km: 'ពង្រីកស្មើគ្រប់អ័ក្សដើម្បីរក្សាសមាមាត្រ។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Degrees to Radians Helper', km: '១. ការបម្លែងដឺក្រេទៅរ៉ាដ្យង់' },
        explanation: { en: 'Use `degToRad(90)` to get `1.571` radians cleanly.', km: 'ប្រើ `degToRad(90)` ដើម្បីទទួលបាន `1.571` រ៉ាដ្យង់។' },
        syntax: '(deg * Math.PI) / 180',
        code: `const degToRad = (d) => Number(((d * Math.PI) / 180).toFixed(3));
console.log("90deg =", degToRad(90), "rad | 180deg =", degToRad(180), "rad");`,
        exercise: { en: 'Convert 45 degrees to radians.', km: 'បម្លែង 45 ដឺក្រេទៅជារ៉ាដ្យង់។' }
      }
    ],
    starterCode: `// Three.js 03: XYZ Position, Rotation (Radians) & Scale
const degToRad = (d) => Number(((d * Math.PI) / 180).toFixed(3));
const transform = { posX: 0.8, posY: 0.4, posZ: -0.3, rotX: 20, rotY: 45, rotZ: 0, scale: 1.2 };

console.log("Position:", transform.posX, transform.posY, transform.posZ);
console.log("RotY rad:", degToRad(transform.rotY));

sceneAPI.syncThree({ mode: "xyz", geometry: "box", ...transform });`,
    expectedOutput: `Position: 0.8 0.4 -0.3\nRotY rad: 0.785`,
    mistakes: [
      { en: 'Assigning degrees directly to `mesh.rotation.y = 90` instead of converting to radians.', km: 'ដាក់លេខដឺក្រេផ្ទាល់ក្នុង `mesh.rotation.y = 90` ដោយមិនបម្លែងជារ៉ាដ្យង់។' }
    ],
    exercise: {
      prompt: { en: 'Write `distance3D(a, b)` returning Euclidean distance between two `{x,y,z}` points rounded to 2 decimals.', km: 'សរសេរ `distance3D(a, b)` គណនាចម្ងាយរវាងចំណុច 3D ពីរ បង្គត់ ២ ខ្ទង់។' },
      modelSolution: {
        code: `function distance3D(a, b) {
  return Number(Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z).toFixed(2));
}
console.log(distance3D({ x: 0, y: 0, z: 0 }, { x: 3, y: 4, z: 0 }));`,
        explanation: { en: 'Math.hypot(dx, dy, dz) computes 3D Euclidean length safely.', km: 'Math.hypot(dx, dy, dz) គណនាចម្ងាយ 3D បានត្រឹមត្រូវ។' }
      }
    }
  }),

  'three-stage-04': makeThreeLesson({
    id: 'three-stage-04',
    number: '04',
    badgeEn: 'Lighting & Shadows',
    badgeKm: 'ពន្លឺ និងស្រមោល',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Lighting & Shadows', km: 'ពន្លឺ និងស្រមោល 3D' },
    objectives: {
      en: [
        'Combine AmbientLight (soft fill) with DirectionalLight (sun-like key light).',
        'Enable real-time shadows across renderer, light (`castShadow`), mesh (`castShadow`), and floor (`receiveShadow`).'
      ],
      km: [
        'ផ្សំ AmbientLight (ពន្លឺបំពេញទន់) ជាមួយ DirectionalLight (ពន្លឺដូចព្រះអាទិត្យ)។',
        'បើកស្រមោលលើ renderer, ពន្លឺ, វត្ថុ និងផ្ទៃទទួលស្រមោល។'
      ]
    },
    concept: {
      en: 'Lighting defines 3D form and depth. `AmbientLight` illuminates every face equally so shadows are never pitch black; `DirectionalLight` casts parallel rays like sunlight and supports real-time shadow maps when `castShadow` and `receiveShadow` are enabled.',
      km: 'ពន្លឺជួយឱ្យវត្ថុ 3D មានទម្រង់ និងជម្រៅ។ `AmbientLight` បំភ្លឺទូទៅ ចំណែក `DirectionalLight` បង្កើតពន្លឺមានទិសដៅ និងស្រមោលពិត។'
    },
    khmerExplanation: 'ដើម្បីឱ្យស្រមោលបង្ហាញ ត្រូវបើក ៤ កន្លែង៖ `renderer.shadowMap.enabled = true`, `light.castShadow = true`, `mesh.castShadow = true` និង `floor.receiveShadow = true`។',
    terms: [
      { term: 'AmbientLight', en: 'Uniform omnidirectional fill light that casts no shadows.', km: 'ពន្លឺបំភ្លឺស្មើគ្រប់ទិសដោយគ្មានស្រមោល។' },
      { term: 'DirectionalLight', en: 'Parallel light rays from a direction (like the sun) capable of casting shadows.', km: 'ពន្លឺស្របមានទិសដៅដូចព្រះអាទិត្យ ដែលអាចបង្កើតស្រមោល។' }
    ],
    syntax: `renderer.shadowMap.enabled = true;\ndirLight.castShadow = true;\nmesh.castShadow = true;\nfloor.receiveShadow = true;`,
    steps: [
      { en: 'Add soft AmbientLight fill.', km: 'បន្ថែម AmbientLight ស្រាល។' },
      { en: 'Add DirectionalLight with castShadow = true.', km: 'បន្ថែម DirectionalLight ដោយបើក castShadow។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Lighting Ratio Check', km: '១. ការត្រួតពិនិត្យសមាមាត្រពន្លឺ' },
        explanation: { en: 'Keeping key light brighter than ambient light produces crisp 3D shading contrast.', km: 'ការដាក់ពន្លឺគោលភ្លឺជាង AmbientLight ធ្វើឱ្យរូបភាព 3D មានជម្រៅច្បាស់។' },
        syntax: 'contrastRatio = dirIntensity / Math.max(0.1, ambientIntensity)',
        code: `const ratio = Number((1.4 / 0.5).toFixed(2));
console.log("Key-to-fill ratio:", ratio);`,
        exercise: { en: 'Calculate key-to-fill ratio for dir=1.2 and ambient=0.6.', km: 'គណនាសមាមាត្រពន្លឺសម្រាប់ dir=1.2 និង ambient=0.6។' }
      }
    ],
    starterCode: `// Three.js 04: Lighting & Shadow Pipeline
const rig = { ambientIntensity: 0.6, dirIntensity: 1.5, shadowsEnabled: true };
console.log("Lights: ambient=" + rig.ambientIntensity + ", directional=" + rig.dirIntensity);
console.log("Shadows enabled:", rig.shadowsEnabled);

sceneAPI.syncThree({ mode: "lighting", geometry: "sphere", ...rig });`,
    expectedOutput: `Lights: ambient=0.6, directional=1.5\nShadows enabled: true`,
    mistakes: [
      { en: 'Enabling `castShadow` on the mesh while forgetting `receiveShadow = true` on the floor.', km: 'បើក `castShadow` លើវត្ថុ ប៉ុន្តែភ្លេចបើក `receiveShadow = true` លើកម្រាល។' }
    ],
    exercise: {
      prompt: { en: 'Write `isShadowReady(flags)` returning true only if renderer, light, mesh, and floor shadow flags are all true.', km: 'សរសេរ `isShadowReady(flags)` ត្រឡប់ true លុះត្រាតែទង់ស្រមោលទាំង ៤ ជា true។' },
      modelSolution: {
        code: `function isShadowReady(f) {
  return Boolean(f && f.renderer && f.light && f.mesh && f.floor);
}
console.log(isShadowReady({ renderer: true, light: true, mesh: true, floor: true }));`,
        explanation: { en: 'Verifies all four required Three.js shadow flags.', km: 'ផ្ទៀងផ្ទាត់ទង់ស្រមោលទាំង ៤ របស់ Three.js។' }
      }
    }
  }),

  'three-stage-05': makeThreeLesson({
    id: 'three-stage-05',
    number: '05',
    badgeEn: 'Scene Graph',
    badgeKm: 'Scene Graph',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'Groups & Scene Graph', km: 'Groups និង Scene Graph' },
    objectives: {
      en: [
        'Organize multiple meshes into a `THREE.Group` parent-child hierarchy.',
        'Understand local space vs world space when rotating a parent group.'
      ],
      km: [
        'រៀបចំ Mesh ច្រើនក្នុងឋានានុក្រម `THREE.Group`។',
        'យល់ពីលំហ local និង world ពេលបង្វិល parent group។'
      ]
    },
    concept: {
      en: 'A Scene Graph is a tree of `Object3D` nodes. When you attach a moon mesh to a planet `THREE.Group` at `x = 2`, rotating the parent group automatically orbits the moon around the planet without manual trigonometry.',
      km: 'Scene Graph គឺជាដើមនៃវត្ថុ 3D។ ពេលដាក់ព្រះចន្ទជាកូនរបស់ Group ភព ការបង្វិល Group មេនឹងធ្វើឱ្យព្រះចន្ទវិលជុំវិញភពដោយស្វ័យប្រវត្តិ។'
    },
    khmerExplanation: 'ប្រើ `THREE.Group()` ដើម្បីផ្តុំវត្ថុច្រើនជាក្រុមតែមួយ ងាយស្រួលផ្លាស់ទី និងបង្វិលព្រមគ្នា។',
    terms: [
      { term: 'THREE.Group', en: 'Lightweight container whose transform affects all child objects.', km: 'ប្រអប់ក្រុមដែលការផ្លាស់ទី ឬបង្វិលវាប៉ះពាល់ដល់កូនទាំងអស់។' }
    ],
    syntax: `const solarSystem = new THREE.Group();\nsolarSystem.add(sunMesh, planetGroup);\nsolarSystem.rotation.y += 0.01;`,
    steps: [
      { en: 'Create a parent THREE.Group.', km: 'បង្កើត parent THREE.Group។' },
      { en: 'Add child meshes with local offsets.', km: 'បន្ថែម child meshes ដោយកំណត់ទីតាំង local។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Traversing a Scene Graph', km: '១. ការរាប់ចំនួន Node ក្នុង Scene Graph' },
        explanation: { en: 'Recursive traversal visits every nested group and mesh, essential for counting or disposing resources.', km: 'ការដើរតាមដើម Scene Graph ជួយរាប់វត្ថុ និងសម្អាតអង្គចងចាំ។' },
        syntax: 'scene.traverse((obj) => { ... })',
        code: `const tree = { name: "scene", children: [{ name: "planet", children: [{ name: "moon", children: [] }] }] };
const count = (n) => 1 + n.children.reduce((s, c) => s + count(c), 0);
console.log("Total nodes:", count(tree));`,
        exercise: { en: 'Add a second moon child and recount total nodes.', km: 'បន្ថែមព្រះចន្ទទី ២ រួចរាប់ចំនួន node សរុប។' }
      }
    ],
    starterCode: `// Three.js 05: Parent-Child Group Hierarchy
const group = { name: "solar-group", children: ["sun", "planet-orbit", "moon"] };
console.log("Group:", group.name);
console.log("Children count:", group.children.length);

sceneAPI.syncThree({ mode: "scene", geometry: "sphere", material: "standard", hue: 40, animPlaying: true });`,
    expectedOutput: `Group: solar-group\nChildren count: 3`,
    mistakes: [
      { en: 'Disposing only top-level scene children while skipping nested meshes inside a `THREE.Group`.', km: 'សម្អាតតែកូនជាន់ទី ១ ដោយភ្លេចសម្អាត Mesh ដែលនៅក្នុង Group។' }
    ],
    exercise: {
      prompt: { en: 'Write `listNodeNames(root)` collecting every `node.name` recursively.', km: 'សរសេរ `listNodeNames(root)` ប្រមូលឈ្មោះ node ទាំងអស់តាមលំដាប់។' },
      modelSolution: {
        code: `function listNodeNames(node, out = []) {
  out.push(node.name);
  for (const child of node.children || []) listNodeNames(child, out);
  return out;
}
console.log(listNodeNames({ name: "root", children: [{ name: "arm", children: [{ name: "hand" }] }] }).join(" > "));`,
        explanation: { en: 'Mirrors THREE.Object3D.traverse() in plain JavaScript.', km: 'ដំណើរការដូច THREE.Object3D.traverse()។' }
      }
    }
  }),

  'three-stage-06': makeThreeLesson({
    id: 'three-stage-06',
    number: '06',
    badgeEn: 'Cameras',
    badgeKm: 'កាមេរ៉ា',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Cameras & Projection', km: 'Cameras និង Projection' },
    objectives: {
      en: [
        'Compare PerspectiveCamera (human-eye depth) vs OrthographicCamera (parallel CAD/isometric projection).',
        'Call `camera.updateProjectionMatrix()` after changing `fov` or `aspect` on resize.'
      ],
      km: [
        'ប្រៀបធៀប PerspectiveCamera និង OrthographicCamera។',
        'ហៅ `camera.updateProjectionMatrix()` រាល់ពេលប្តូរ `fov` ឬទំហំអេក្រង់។'
      ]
    },
    concept: {
      en: 'A `PerspectiveCamera` shrinks distant objects based on Field of View (`fov`, typically 45–60 degrees). An `OrthographicCamera` keeps parallel lines parallel regardless of distance—ideal for 2.5D games, architecture blueprints, and CAD tools.',
      km: '`PerspectiveCamera` ធ្វើឱ្យវត្ថុនៅឆ្ងាយមើលទៅតូចដូចភ្នែកមនុស្ស ចំណែក `OrthographicCamera` រក្សាទំហំស្មើគ្នាមិនអាស្រ័យចម្ងាយ។'
    },
    khmerExplanation: 'ពេលប្តូរ `camera.fov` ឬ `camera.aspect` ត្រូវតែហៅ `camera.updateProjectionMatrix()` ដើម្បីឱ្យ Three.js គណនា projection ឡើងវិញ។',
    terms: [
      { term: 'FOV (Field of View)', en: 'Vertical viewing angle of a PerspectiveCamera in degrees.', km: 'មុំមើលបញ្ឈររបស់ PerspectiveCamera គិតជាដឺក្រេ។' },
      { term: 'OrthographicCamera', en: 'Camera with parallel projection and zero perspective distortion.', km: 'កាមេរ៉ាបង្ហាញបន្ទាត់ស្របគ្នាដោយគ្មានការរួមតូចតាមចម្ងាយ។' }
    ],
    syntax: `camera.fov = 60;\ncamera.aspect = width / height;\ncamera.updateProjectionMatrix();`,
    steps: [
      { en: 'Adjust FOV and Z distance to frame your subject.', km: 'កែប្រែ FOV និងចម្ងាយ Z ដើម្បីកំណត់ស៊ុមរូប។' },
      { en: 'Update aspect and projection matrix on container resize.', km: 'កែប្រែ aspect និងហៅ updateProjectionMatrix() ពេលប្តូរទំហំ។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Near / Far Frustum Clipping', km: '១. ដែនមើលឃើញ Near / Far' },
        explanation: { en: 'Objects closer than `near` or farther than `far` are clipped by the GPU.', km: 'វត្ថុដែលជិតជាង `near` ឬឆ្ងាយជាង `far` នឹងត្រូវបានកាត់ចោលមិនបង្ហាញ។' },
        syntax: 'inFrustum = z >= near && z <= far',
        code: `const visible = (d, near, far) => d >= near && d <= far;
console.log("d=5 visible:", visible(5, 0.1, 100), "| d=150 visible:", visible(150, 0.1, 100));`,
        exercise: { en: 'Check if d=0.05 is visible when near=0.1.', km: 'ពិនិត្យថា d=0.05 មើលឃើញទេពេល near=0.1។' }
      }
    ],
    starterCode: `// Three.js 06: Camera FOV & Distance Framing
const cam = { projection: "perspective", cameraFov: 45, cameraZ: 6.0 };
console.log("Projection:", cam.projection);
console.log("FOV:", cam.cameraFov + "deg | Z:", cam.cameraZ);

sceneAPI.syncThree({ mode: "camera", ...cam });`,
    expectedOutput: `Projection: perspective\nFOV: 45deg | Z: 6`,
    mistakes: [
      { en: 'Changing `camera.fov` without calling `camera.updateProjectionMatrix()`.', km: 'ប្តូរ `camera.fov` ដោយភ្លេចហៅ `camera.updateProjectionMatrix()`។' }
    ],
    exercise: {
      prompt: { en: 'Write `clampFov(fov)` clamping values safely between `25` and `95`.', km: 'សរសេរ `clampFov(fov)` កំណត់ដែន FOV ចន្លោះ `25` ដល់ `95`។' },
      modelSolution: {
        code: `function clampFov(fov) {
  return Math.max(25, Math.min(95, Number(fov) || 50));
}
console.log(clampFov(10), clampFov(55), clampFov(140));`,
        explanation: { en: 'Prevents fish-eye distortion or inverted frustums.', km: 'ការពារកុំឱ្យរូបភាពកោងខូចទ្រង់ទ្រាយ។' }
      }
    }
  }),

  'three-stage-07': makeThreeLesson({
    id: 'three-stage-07',
    number: '07',
    badgeEn: 'Textures & UVs',
    badgeKm: 'Textures និង UVs',
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'Textures & UV Mapping', km: 'Textures និង UV Mapping' },
    objectives: {
      en: [
        'Understand UV coordinates `(u, v)` in `[0, 1]` mapping 2D textures onto 3D surfaces.',
        'Generate procedural `CanvasTexture` patterns with `RepeatWrapping` and clean `.dispose()`.'
      ],
      km: [
        'យល់ពីកូអរដោនេ UV `(u, v)` ពី 0 ដល់ 1 សម្រាប់បិទរូបភាព 2D លើ 3D។',
        'បង្កើត CanvasTexture ដោយប្រើ RepeatWrapping និងសម្អាតដោយ `.dispose()`។'
      ]
    },
    concept: {
      en: 'UV mapping assigns each 3D vertex a 2D coordinate `(u, v)` between `0` and `1` so a flat image wraps around a cube or sphere like gift paper. You can also generate procedural textures at runtime with `THREE.CanvasTexture`—zero external network requests needed.',
      km: 'UV Mapping ភ្ជាប់ចំណុច 3D ទៅកូអរដោនេរូបភាព 2D `(u, v)` ពី 0 ដល់ 1។ អ្នកក៏អាចបង្កើត Texture ផ្ទាល់ដោយ `CanvasTexture` ផងដែរ។'
    },
    khmerExplanation: 'កុំភ្លេចហៅ `texture.dispose()` ពេលលែងប្រើ ព្រោះរូបភាព Texture ស៊ីអង្គចងចាំ VRAM របស់ GPU ច្រើន។',
    terms: [
      { term: 'UV Mapping', en: '2D coordinates (U horizontal, V vertical) mapping pixels onto 3D triangles.', km: 'កូអរដោនេ 2D (U, V) សម្រាប់បិទរូបភាពលើផ្ទៃ 3D។' },
      { term: 'CanvasTexture', en: 'Three.js texture created dynamically from an HTML5 2D canvas.', km: 'Texture បង្កើតផ្ទាល់ពី HTML5 2D canvas។' }
    ],
    syntax: `const tex = new THREE.CanvasTexture(canvas);\ntex.wrapS = tex.wrapT = THREE.RepeatWrapping;\ntex.repeat.set(2, 2);`,
    steps: [
      { en: 'Select a procedural pattern (checker, grid, or gradient).', km: 'ជ្រើសរើសលំនាំ texture (checker, grid ឬ gradient)។' },
      { en: 'Adjust UV repeat tiling and observe crisp wrapping on the 3D mesh.', km: 'កែប្រែ UV repeat ដើម្បីមើលការតម្រៀបលើវត្ថុ 3D។' }
    ],
    topicGuide: [
      {
        title: { en: '1. UV Wrapping Modulo Math', km: '១. ការគណនា UV RepeatWrapping' },
        explanation: { en: 'With RepeatWrapping, multiplying UV by repeat=2 wraps `u = 1.25` back to `0.25`.', km: 'ជាមួយ RepeatWrapping តម្លៃ `u = 1.25` នឹងវិលត្រឡប់ទៅ `0.25`។' },
        syntax: 'wrappedU = (u * repeat) % 1',
        code: `const wrap = (u, repeat) => Number(((u * repeat) % 1).toFixed(2));
console.log("u=0.6, repeat=2 ->", wrap(0.6, 2));`,
        exercise: { en: 'Compute wrapped UV for u=0.75 with repeat=3.', km: 'គណនា wrapped UV សម្រាប់ u=0.75 និង repeat=3។' }
      }
    ],
    starterCode: `// Three.js 07: Procedural Texture & UV Repeat
const tex = { texturePattern: "checker", uvRepeat: 3 };
console.log("Pattern:", tex.texturePattern);
console.log("UV repeat:", tex.uvRepeat + "x" + tex.uvRepeat);

sceneAPI.syncThree({ mode: "texture", geometry: "box", ...tex });`,
    expectedOutput: `Pattern: checker\nUV repeat: 3x3`,
    mistakes: [
      { en: 'Leaking GPU VRAM by replacing `material.map` without calling `oldTexture.dispose()`.', km: 'ប្តូរ `material.map` ដោយមិនហៅ `oldTexture.dispose()` ធ្វើឱ្យពេញ VRAM។' }
    ],
    exercise: {
      prompt: { en: 'Write `tileUV(u, v, repeat)` returning `{ u, v }` wrapped to `[0, 1)`.', km: 'សរសេរ `tileUV(u, v, repeat)` ត្រឡប់ `{ u, v }` ក្នុងចន្លោះ `[0, 1)`។' },
      modelSolution: {
        code: `function tileUV(u, v, repeat = 1) {
  return {
    u: Number((((u * repeat) % 1) + 1) % 1).toFixed(2) * 1,
    v: Number((((v * repeat) % 1) + 1) % 1).toFixed(2) * 1
  };
}
console.log(JSON.stringify(tileUV(0.6, 0.75, 2)));`,
        explanation: { en: 'Simulates GPU RepeatWrapping across UV tiles.', km: 'គណនា UV RepeatWrapping ដូច GPU។' }
      }
    }
  }),

  'three-stage-08': makeThreeLesson({
    id: 'three-stage-08',
    number: '08',
    badgeEn: 'BufferGeometry',
    badgeKm: 'BufferGeometry',
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'Custom Geometry & BufferGeometry', km: 'Custom Geometry និង BufferGeometry' },
    objectives: {
      en: [
        'Store 3D vertex positions in a flat `Float32Array` (`[x0,y0,z0, x1,y1,z1, ...]`).',
        'Attach attributes with `new THREE.BufferAttribute(positions, 3)` and call `computeVertexNormals()`.'
      ],
      km: [
        'រក្សាទុកចំណុច vertex 3D ក្នុង `Float32Array`។',
        'ភ្ជាប់ attribute ដោយ `BufferAttribute(positions, 3)` និងហៅ `computeVertexNormals()`។'
      ]
    },
    concept: {
      en: 'Every built-in Three.js shape is a `BufferGeometry` under the hood: tightly packed typed arrays (`Float32Array`) uploaded directly to GPU memory. Every 3 floats form one vertex `(x, y, z)`, and every 3 vertices form one triangle face.',
      km: 'រូបរាង 3D ទាំងអស់ក្នុង Three.js ប្រើ `BufferGeometry` ដែលផ្ទុកចំណុចក្នុង `Float32Array`។ លេខ ៣ តួបង្កើត 1 vertex `(x, y, z)` ហើយ 3 vertex បង្កើតផ្ទៃត្រីកោណ ១។'
    },
    khmerExplanation: 'កុំភ្លេចហៅ `geometry.computeVertexNormals()` ក្រោយបង្កើត custom BufferGeometry ដើម្បីឱ្យពន្លឺចាំងលើផ្ទៃបានត្រឹមត្រូវ។',
    terms: [
      { term: 'BufferGeometry', en: 'GPU-friendly geometry storing vertex positions, normals, and UVs in typed arrays.', km: 'រចនាសម្ព័ន្ធផ្ទុកទិន្នន័យ vertex ក្នុង TypedArray សម្រាប់ GPU។' }
    ],
    syntax: `const vertices = new Float32Array([0,1,0, -1,-1,0, 1,-1,0]);\ngeo.setAttribute('position', new THREE.BufferAttribute(vertices, 3));\ngeo.computeVertexNormals();`,
    steps: [
      { en: 'Allocate a Float32Array with 3 numbers per vertex.', km: 'បង្កើត Float32Array ដែលមាន 3 លេខក្នុង 1 vertex។' },
      { en: 'Attach the position attribute and compute vertex normals.', km: 'ភ្ជាប់ position attribute និងគណនា normals។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Counting Vertices and Triangles', km: '១. ការរាប់ចំនួន Vertex និងត្រីកោណ' },
        explanation: { en: 'A Float32Array of length 18 holds 6 vertices (18 / 3) and 2 non-indexed triangles (6 / 3).', km: 'Float32Array ប្រវែង 18 មាន 6 vertices និង 2 ត្រីកោណ។' },
        syntax: 'vertices = arr.length / 3; triangles = vertices / 3;',
        code: `const arr = new Float32Array(18);
console.log("Vertices:", arr.length / 3, "| Triangles:", arr.length / 9);`,
        exercise: { en: 'How many floats are needed for 4 triangles (non-indexed)?', km: 'តើត្រូវការលេខ float ប៉ុន្មានសម្រាប់ 4 ត្រីកោណ?' }
      }
    ],
    starterCode: `// Three.js 08: Custom BufferGeometry Triangle Buffer
const positions = new Float32Array([
  0, 1, 0,
  -1, -1, 0,
  1, -1, 0
]);
console.log("Vertices:", positions.length / 3);
console.log("Byte length:", positions.byteLength);

sceneAPI.syncThree({ mode: "geometry", geometry: "icosahedron", material: "wireframe", hue: 160 });`,
    expectedOutput: `Vertices: 3\nByte length: 36`,
    mistakes: [
      { en: 'Forgetting `computeVertexNormals()` so lighting cannot shade custom geometry faces.', km: 'ភ្លេចហៅ `computeVertexNormals()` ធ្វើឱ្យពន្លឺមិនចាំងលើផ្ទៃ។' }
    ],
    exercise: {
      prompt: { en: 'Write `bufferStats(floatArray)` returning `{ vertices, triangles, bytes }`.', km: 'សរសេរ `bufferStats(floatArray)` ត្រឡប់ `{ vertices, triangles, bytes }`។' },
      modelSolution: {
        code: `function bufferStats(arr) {
  const vertices = arr.length / 3;
  return { vertices, triangles: vertices / 3, bytes: arr.byteLength };
}
console.log(JSON.stringify(bufferStats(new Float32Array(9))));`,
        explanation: { en: 'Computes vertex count, triangle count, and GPU byte footprint.', km: 'គណនាចំនួន vertex, ត្រីកោណ និងទំហំ byte លើ GPU។' }
      }
    }
  }),

  'three-stage-09': makeThreeLesson({
    id: 'three-stage-09',
    number: '09',
    badgeEn: 'AnimationMixer',
    badgeKm: 'AnimationMixer',
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'Animation & AnimationMixer', km: 'Animation និង AnimationMixer' },
    objectives: {
      en: [
        'Use `THREE.Clock` / delta time for smooth frame-rate-independent 3D animation.',
        'Understand `AnimationClip`, `KeyframeTrack`, and `AnimationMixer.update(dt)`.'
      ],
      km: [
        'ប្រើ `THREE.Clock` និង delta time សម្រាប់ចលនា 3D រលូនគ្រប់អេក្រង់។',
        'យល់ពី `AnimationClip`, `KeyframeTrack` និង `AnimationMixer.update(dt)`។'
      ]
    },
    concept: {
      en: 'Simple procedural motion updates `mesh.rotation.y += speed * dt` each frame. For complex keyframed skeletal or GLTF animations, Three.js provides `AnimationMixer`, which blends and plays `AnimationClip` tracks via `mixer.update(dt)`.',
      km: 'ចលនាសាមញ្ញប្រើ `mesh.rotation.y += speed * dt`។ សម្រាប់ Animation ស្មុគស្មាញពីម៉ូដែល GLTF ប្រើ `AnimationMixer` និង `mixer.update(dt)`។'
    },
    khmerExplanation: 'ត្រូវតែគុណល្បឿននឹង `dt` (delta time គិតជាវិនាទី) ដើម្បីឱ្យល្បឿនបង្វិលដូចគ្នាលើអេក្រង់ 60Hz និង 120Hz។',
    terms: [
      { term: 'AnimationMixer', en: 'Player for keyframed AnimationClips attached to a 3D object or GLTF model.', km: 'ឧបករណ៍លេង AnimationClips លើវត្ថុ 3D ឬម៉ូដែល GLTF។' }
    ],
    syntax: `const mixer = new THREE.AnimationMixer(model);\nmixer.clipAction(clip).play();\n// inside rAF:\nmixer.update(dt);`,
    steps: [
      { en: 'Choose an animation clip (orbit, bounce, spin).', km: 'ជ្រើសរើស clip ចលនា (orbit, bounce, spin)។' },
      { en: 'Use Play, Pause, and Step controls to inspect frames.', km: 'ប្រើ Play, Pause និង Step ដើម្បីត្រួតពិនិត្យតាម frame។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Delta-Time Rotation Math', km: '១. ការគណនាបង្វិលតាម Delta-Time' },
        explanation: { en: 'At 1.5 rad/s over 0.5 seconds, an object rotates exactly 0.75 radians regardless of FPS.', km: 'ក្នុងល្បឿន 1.5 rad/s រយៈពេល 0.5 វិនាទី វត្ថុបង្វិល 0.75 រ៉ាដ្យង់ជានិច្ច។' },
        syntax: 'angle += angularSpeed * dt',
        code: `let angle = 0;
for (let i = 0; i < 5; i++) angle += 1.5 * 0.1;
console.log("Angle after 0.5s:", Number(angle.toFixed(2)));`,
        exercise: { en: 'Compute angle after 1.0s at 2.0 rad/s.', km: 'គណនាមុំក្រោយ 1.0 វិនាទី ក្នុងល្បឿន 2.0 rad/s។' }
      }
    ],
    starterCode: `// Three.js 09: Delta-Time Animation Timeline
let rotY = 0;
const speedDegPerSec = 90;
const dt = 0.25;
rotY += speedDegPerSec * dt;
console.log("Clip: orbit | rotY:", rotY + "deg");

sceneAPI.syncThree({ mode: "animation", animClip: "orbit", animPlaying: true, animSpeed: 1.2, rotY });`,
    expectedOutput: `Clip: orbit | rotY: 22.5deg`,
    mistakes: [
      { en: 'Adding a fixed `0.02` per frame without `dt`, making animations run 2x too fast on 120Hz displays.', km: 'បូក `0.02` ថេររាល់ frame ដោយមិនគុណ `dt` ធ្វើឱ្យចលនាលឿនជ្រុលលើអេក្រង់ 120Hz។' }
    ],
    exercise: {
      prompt: { en: 'Write `advanceClip(time, dt, duration)` wrapping playback time back to `0` at `duration`.', km: 'សរសេរ `advanceClip(time, dt, duration)` ឱ្យពេលវេលាវិលជុំត្រឡប់ទៅ `0` ពេលដល់ `duration`។' },
      modelSolution: {
        code: `function advanceClip(time, dt, duration) {
  return Number(((time + dt) % duration).toFixed(2));
}
console.log(advanceClip(1.8, 0.5, 2.0));`,
        explanation: { en: 'Loops clip playback seamlessly using modulo arithmetic.', km: 'ធ្វើឱ្យ Animation លេងវិលជុំដោយរលូន។' }
      }
    }
  }),

  'three-stage-10': makeThreeLesson({
    id: 'three-stage-10',
    number: '10',
    badgeEn: 'Raycasting',
    badgeKm: 'Raycasting',
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'Mouse Interaction & Raycasting', km: 'Mouse Interaction និង Raycasting' },
    objectives: {
      en: [
        'Convert pixel pointer coordinates `(clientX, clientY)` to Normalized Device Coordinates (`[-1, +1]`).',
        'Use `THREE.Raycaster` to detect which 3D mesh the user hovered or clicked.'
      ],
      km: [
        'បម្លែងកូអរដោនេ Mouse `(clientX, clientY)` ទៅជា NDC (`[-1, +1]`)។',
        'ប្រើ `THREE.Raycaster` ដើម្បីដឹងថាអ្នកប្រើចុចលើវត្ថុ 3D ណាមួយ។'
      ]
    },
    concept: {
      en: 'Raycasting shoots an invisible 3D laser beam from the camera through the user’s mouse position in **Normalized Device Coordinates (NDC)** (`x` from `-1` left to `+1` right; `y` from `-1` bottom to `+1` top) and returns intersected meshes sorted nearest-first.',
      km: 'Raycasting បាញ់កាំរស្មី 3D មើលមិនឃើញពីកាមេរ៉ាតាមទីតាំង Mouse (ក្នុងប្រព័ន្ធ NDC ពី -1 ដល់ +1) ដើម្បីរកវត្ថុ 3D ដែលប៉ះជិតបំផុត។'
    },
    khmerExplanation: 'រូបមន្ត NDC៖ `ndcX = ((x - rect.left) / rect.width) * 2 - 1` និង `ndcY = -((y - rect.top) / rect.height) * 2 + 1` (សញ្ញាដកព្រោះអ័ក្ស Y របស់អេក្រង់ចុះក្រោម)។',
    terms: [
      { term: 'NDC', en: 'Normalized Device Coordinates spanning [-1, +1] on X and Y.', km: 'កូអរដោនេស្តង់ដារពី -1 ដល់ +1 លើអ័ក្ស X និង Y។' },
      { term: 'THREE.Raycaster', en: 'Utility projecting a ray from camera through pointer NDC to pick 3D meshes.', km: 'ឧបករណ៍បាញ់កាំរស្មីពីកាមេរ៉ាដើម្បីចាប់វត្ថុ 3D។' }
    ],
    syntax: `ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;\nndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;\nraycaster.setFromCamera(ndc, camera);\nconst hits = raycaster.intersectObjects(meshes);`,
    steps: [
      { en: 'Convert click coordinates to NDC [-1, +1].', km: 'បម្លែងការចុចទៅ NDC [-1, +1]។' },
      { en: 'Cast ray and highlight the nearest hit mesh (hits[0]).', km: 'បាញ់កាំរស្មី និងបំភ្លឺវត្ថុដែលប៉ះដំបូង (hits[0])។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Pixel to NDC Conversion', km: '១. ការបម្លែង Pixel ទៅ NDC' },
        explanation: { en: 'The center of a 400x200 canvas (200, 100) maps directly to NDC (0, 0).', km: 'ចំណុចកណ្តាលនៃ canvas 400x200 (200, 100) ត្រូវនឹង NDC (0, 0)។' },
        syntax: 'x = (px / w) * 2 - 1; y = -(py / h) * 2 + 1;',
        code: `const toNdc = (px, py, w, h) => ({ x: Number(((px / w) * 2 - 1).toFixed(2)), y: Number((-(py / h) * 2 + 1).toFixed(2)) });
console.log(JSON.stringify(toNdc(200, 100, 400, 200)));`,
        exercise: { en: 'Convert top-right corner (400, 0) on a 400x200 canvas to NDC.', km: 'បម្លែងជ្រុងលើស្តាំ (400, 0) ទៅជា NDC។' }
      }
    ],
    starterCode: `// Three.js 10: Pointer NDC & Raycaster Pick
function pixelToNdc(px, py, width, height) {
  return {
    x: Number(((px / width) * 2 - 1).toFixed(2)),
    y: Number((-(py / height) * 2 + 1).toFixed(2))
  };
}
const ndc = pixelToNdc(340, 100, 400, 200);
console.log("NDC:", JSON.stringify(ndc));
console.log("Picked:", ndc.x > 0.3 ? "mesh-right" : ndc.x < -0.3 ? "mesh-left" : "mesh-center");

sceneAPI.syncThree({ mode: "raycast", pointerNdcX: ndc.x, pointerNdcY: ndc.y, rayHitId: "mesh-right" });`,
    expectedOutput: `NDC: {"x":0.7,"y":0}\nPicked: mesh-right`,
    mistakes: [
      { en: 'Forgetting to invert Y (`-`) when computing NDC, causing clicks at the top to pick objects at the bottom.', km: 'ភ្លេចដាក់សញ្ញាដកលើអ័ក្ស Y ធ្វើឱ្យចុចខាងលើបែរជាប៉ះវត្ថុខាងក្រោម។' }
    ],
    exercise: {
      prompt: { en: 'Write `pickNearestHit(hits)` returning the `id` of the hit with smallest positive `distance`, or `null`.', km: 'សរសេរ `pickNearestHit(hits)` ត្រឡប់ `id` របស់វត្ថុដែលមាន `distance` តូចបំផុត ឬ `null`។' },
      modelSolution: {
        code: `function pickNearestHit(hits) {
  const valid = (hits || []).filter((h) => h && h.distance > 0).sort((a, b) => a.distance - b.distance);
  return valid.length ? valid[0].id : null;
}
console.log(pickNearestHit([{ id: "far", distance: 9 }, { id: "near", distance: 3.2 }]));`,
        explanation: { en: 'Raycaster intersections should always select the closest hit in front of the camera.', km: 'ត្រូវជ្រើសរើសវត្ថុដែលប៉ះជិតកាមេរ៉ាបំផុត។' }
      }
    }
  }),

  'three-stage-11': makeThreeLesson({
    id: 'three-stage-11',
    number: '11',
    badgeEn: 'OrbitControls',
    badgeKm: 'OrbitControls',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'OrbitControls & Camera Navigation', km: 'OrbitControls និងការបញ្ជាកាមេរ៉ា' },
    objectives: {
      en: [
        'Enable smooth inertia with `controls.enableDamping = true` and call `controls.update()` every frame.',
        'Constrain zoom (`minDistance`, `maxDistance`) and vertical tilt (`maxPolarAngle`) to keep users oriented.'
      ],
      km: [
        'បើក `enableDamping = true` និងហៅ `controls.update()` រាល់ frame។',
        'កំណត់ដែនពង្រីក (`minDistance`, `maxDistance`) និងមុំផ្អៀងកុំឱ្យកាមេរ៉ាលិចក្រោមដី។'
      ]
    },
    concept: {
      en: '`OrbitControls` lets users drag to orbit around a target point, scroll to zoom, and right-drag to pan. Setting `maxPolarAngle = Math.PI / 2` stops the camera from clipping under the floor, while `enableDamping = true` gives buttery smooth deceleration.',
      km: '`OrbitControls` អនុញ្ញាតឱ្យអ្នកប្រើអូសបង្វិលកាមេរ៉ា និងពង្រីកបង្រួមជុំវិញវត្ថុ 3D។ ការកំណត់ `maxPolarAngle` ការពារកុំឱ្យកាមេរ៉ាធ្លុះក្រោមកម្រាល។'
    },
    khmerExplanation: 'ពេលបើក `controls.enableDamping = true` ត្រូវតែហៅ `controls.update()` ក្នុងរង្វិលជុំ `requestAnimationFrame()` ជានិច្ច។',
    terms: [
      { term: 'Damping', en: 'Smooth inertial slowdown after the user releases a camera drag.', km: 'ការបន្ថយល្បឿនកាមេរ៉ាយ៉ាងរលូនក្រោយអ្នកប្រើលែងដៃ។' }
    ],
    syntax: `controls.enableDamping = true;\ncontrols.minDistance = 2.5;\ncontrols.maxDistance = 10;\ncontrols.maxPolarAngle = Math.PI / 2;`,
    steps: [
      { en: 'Configure min/max zoom distance and damping.', km: 'កំណត់ min/max distance និង damping។' },
      { en: 'Call controls.update() inside the animation loop.', km: 'ហៅ controls.update() ក្នុងរង្វិលជុំ animation។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Clamping Zoom Distance', km: '១. កំណត់ដែនចម្ងាយ Zoom' },
        explanation: { en: 'Prevent users from zooming inside the mesh or losing sight of the scene.', km: 'ការពារកុំឱ្យពង្រីកចូលក្នុងវត្ថុ ឬបង្រួមឆ្ងាយពេក។' },
        syntax: 'Math.max(minDist, Math.min(maxDist, dist))',
        code: `const clampZoom = (d) => Math.max(2.5, Math.min(10, d));
console.log(clampZoom(1), clampZoom(5), clampZoom(25));`,
        exercise: { en: 'Clamp distance 12 into [2, 8].', km: 'កំណត់ដែនចម្ងាយ 12 ក្នុង [2, 8]។' }
      }
    ],
    starterCode: `// Three.js 11: OrbitControls Navigation Constraints
const orbit = { enableDamping: true, minDistance: 2.5, maxDistance: 10, cameraZ: 5.4 };
console.log("Damping:", orbit.enableDamping);
console.log("Zoom range:", orbit.minDistance + ".." + orbit.maxDistance);

sceneAPI.syncThree({ mode: "camera", projection: "perspective", cameraFov: 50, cameraZ: orbit.cameraZ, orbitDamping: orbit.enableDamping });`,
    expectedOutput: `Damping: true\nZoom range: 2.5..10`,
    mistakes: [
      { en: 'Setting `enableDamping = true` without calling `controls.update()` in the render loop.', km: 'បើក `enableDamping = true` ដោយភ្លេចហៅ `controls.update()`។' }
    ],
    exercise: {
      prompt: { en: 'Write `sanitizeOrbit(cfg)` clamping `distance` to `[2.5, 10]` and `polarRad` to `[0.1, 1.57]`.', km: 'សរសេរ `sanitizeOrbit(cfg)` កំណត់ដែន distance និង polarRad។' },
      modelSolution: {
        code: `function sanitizeOrbit(cfg) {
  return {
    distance: Math.max(2.5, Math.min(10, cfg.distance)),
    polarRad: Math.max(0.1, Math.min(1.57, cfg.polarRad))
  };
}
console.log(JSON.stringify(sanitizeOrbit({ distance: 1, polarRad: 2.4 })));`,
        explanation: { en: 'Keeps camera distance and vertical angle inside safe studio bounds.', km: 'រក្សាកាមេរ៉ាក្នុងដែនសុវត្ថិភាព។' }
      }
    }
  }),

  'three-stage-12': makeThreeLesson({
    id: 'three-stage-12',
    number: '12',
    badgeEn: 'GLTF / GLB Models',
    badgeKm: 'ម៉ូដែល GLTF / GLB',
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'Loading 3D Models — GLTF/GLB', km: 'ការផ្ទុកម៉ូដែល 3D — GLTF/GLB' },
    objectives: {
      en: [
        'Understand why `.glb` (binary glTF) is the standard web format for 3D models.',
        'Center and auto-scale loaded models using `THREE.Box3` bounding boxes.',
        'Traverse loaded models to enable shadows and dispose GPU resources on unload.'
      ],
      km: [
        'យល់ថាហេតុអ្វី `.glb` ជាទម្រង់ស្តង់ដារសម្រាប់ម៉ូដែល 3D លើវេប។',
        'តម្រឹមកណ្តាល និងកែទំហំម៉ូដែលដោយ `Box3`។',
        'traverse ម៉ូដែលដើម្បីបើកស្រមោល និងសម្អាតធនធាន GPU។'
      ]
    },
    concept: {
      en: '**glTF / GLB** is the "JPEG of 3D": a compact, GPU-ready format storing meshes, PBR materials, textures, and animations in one binary `.glb` file. After loading with `GLTFLoader`, always normalize the model’s bounding box (`Box3`) so huge or tiny exports fit cleanly in your scene.',
      km: '**glTF / GLB** គឺជាទម្រង់ម៉ូដែល 3D ស្តង់ដារលើវេប ដែលផ្ទុកទាំងរូបរាង, Material, Texture និង Animation ក្នុងឯកសារតែមួយ។'
    },
    khmerExplanation: 'ក្រោយផ្ទុក GLB ដោយ `GLTFLoader` គួរប្រើ `Box3` ដើម្បីគណនាទំហំ និងដាក់ម៉ូដែលឱ្យចំកណ្តាល Scene។',
    terms: [
      { term: 'GLB (Binary glTF)', en: 'Self-contained binary 3D asset format optimized for fast web loading.', km: 'ទម្រង់ឯកសារ 3D ប៊ីណារីដែលផ្ទុកលឿនលើវេប។' }
    ],
    syntax: `loader.load('models/satellite.glb', (gltf) => {\n  const model = gltf.scene;\n  scene.add(model);\n});`,
    steps: [
      { en: 'Switch between procedural GLB previews (satellite, robot, spaceship) in the Model Loader tab.', km: 'ប្តូរម៉ូដែលគំរូ (satellite, robot, spaceship) ក្នុងផ្ទាំង Model Loader។' },
      { en: 'Normalize scale so max dimension fits a 2-unit bounding box.', km: 'កែទំហំឱ្យសមនឹងប្រអប់ 2 ឯកតា។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Auto-Normalizing Model Scale', km: '១. កែទំហំម៉ូដែលស្វ័យប្រវត្តិ' },
        explanation: { en: 'Divide targetSize by the largest bounding-box axis so any exported model fits cleanly.', km: 'ចែក targetSize នឹងជ្រុងធំបំផុតនៃម៉ូដែល ដើម្បីឱ្យទំហំសមល្មម។' },
        syntax: 'scale = targetSize / Math.max(w, h, d)',
        code: `const fitScale = (w, h, d, target = 2) => Number((target / Math.max(w, h, d)).toFixed(3));
console.log("Scale factor:", fitScale(10, 4, 5, 2));`,
        exercise: { en: 'Calculate scale factor for a 4x8x2 model targeting size 2.', km: 'គណនា scale factor សម្រាប់ម៉ូដែល 4x8x2 ទៅទំហំ 2។' }
      }
    ],
    starterCode: `// Three.js 12: GLB Model Normalization
const rawBounds = { w: 4, h: 8, d: 4 };
const targetSize = 2;
const scaleFactor = Number((targetSize / Math.max(rawBounds.w, rawBounds.h, rawBounds.d)).toFixed(2));
console.log("Model: satellite.glb | normalized scale:", scaleFactor);

sceneAPI.syncThree({ mode: "model", modelPreset: "satellite", scale: 1.0 });`,
    expectedOutput: `Model: satellite.glb | normalized scale: 0.25`,
    mistakes: [
      { en: 'Loading uncompressed 50MB OBJ files instead of compressed `.glb` assets.', km: 'ផ្ទុកឯកសារ OBJ ធំៗជំនួស `.glb` ដែលស្រាល និងលឿនជាង។' }
    ],
    exercise: {
      prompt: { en: 'Write `normalizeModel(bounds, target)` returning `{ scale, centered: true }`.', km: 'សរសេរ `normalizeModel(bounds, target)` ត្រឡប់ `{ scale, centered: true }`។' },
      modelSolution: {
        code: `function normalizeModel(b, target = 2) {
  const maxAxis = Math.max(b.w, b.h, b.d, 0.001);
  return { scale: Number((target / maxAxis).toFixed(3)), centered: true };
}
console.log(JSON.stringify(normalizeModel({ w: 2, h: 4, d: 2 }, 2)));`,
        explanation: { en: 'Normalizes arbitrary 3D asset dimensions into a predictable studio unit scale.', km: 'បម្លែងទំហំម៉ូដែល 3D ឱ្យសមនឹងផ្ទាំង Studio។' }
      }
    }
  }),

  'three-stage-13': makeThreeLesson({
    id: 'three-stage-13',
    number: '13',
    badgeEn: 'Particles & Instancing',
    badgeKm: 'Particles និង Instancing',
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: { en: 'Particles & InstancedMesh', km: 'Particles និង InstancedMesh' },
    objectives: {
      en: [
        'Render hundreds of points in 1 draw call using `THREE.Points` + `BufferGeometry`.',
        'Render repeated 3D meshes in 1 draw call with `THREE.InstancedMesh`.'
      ],
      km: [
        'បង្ហាញភាគល្អិតរាប់រយក្នុង draw call តែមួយដោយ `THREE.Points`។',
        'បង្ហាញវត្ថុ 3D ដូចគ្នាច្រើនក្នុង draw call តែមួយដោយ `InstancedMesh`។'
      ]
    },
    concept: {
      en: 'Creating 500 separate `THREE.Mesh` objects triggers 500 GPU draw calls, hurting mobile FPS. `THREE.Points` renders thousands of glowing particles in **1 draw call**, and `THREE.InstancedMesh` renders hundreds of identical 3D objects (trees, cubes, asteroids) with individual transforms in **1 draw call**.',
      km: 'ការបង្កើត Mesh 500 ដាច់ដោយឡែកប្រើ 500 draw calls ធ្វើឱ្យយឺត។ `THREE.Points` និង `InstancedMesh` គូរវត្ថុរាប់រយក្នុង **1 draw call** ប៉ុណ្ណោះ។'
    },
    khmerExplanation: 'សម្រាប់ផ្កាយ ព្រិល ឬធូលី ប្រើ `THREE.Points`។ សម្រាប់វត្ថុ 3D ដូចគ្នាច្រើន ប្រើ `THREE.InstancedMesh` ដើម្បីរក្សា 60fps។',
    terms: [
      { term: 'Draw Call', en: 'Single CPU-to-GPU render command; fewer draw calls mean higher frame rates.', km: 'ពាក្យបញ្ជាគូរពី CPU ទៅ GPU; ចំនួនតិចធ្វើឱ្យ FPS ខ្ពស់។' },
      { term: 'InstancedMesh', en: 'Renders many copies of the same geometry and material in one draw call.', km: 'គូរវត្ថុ 3D ដូចគ្នាច្រើនច្បាប់ក្នុង draw call តែមួយ។' }
    ],
    syntax: `const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.08, color: 0x38bdf8 }));\n// or:\nconst inst = new THREE.InstancedMesh(boxGeo, mat, 200);`,
    steps: [
      { en: 'Fill a Float32Array(count * 3) with particle coordinates.', km: 'បំពេញ Float32Array(count * 3) ដោយកូអរដោនេភាគល្អិត។' },
      { en: 'Adjust particle count and spread in the Particle System tab.', km: 'កែប្រែចំនួន និងការរាលដាលក្នុងផ្ទាំង Particle System។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Draw Call Savings', km: '១. ការសន្សំ Draw Calls' },
        explanation: { en: 'Instancing 250 meshes reduces draw calls from 250 down to 1 (99.6% reduction).', km: 'Instancing 250 វត្ថុកាត់បន្ថយ draw calls ពី 250 មកត្រឹម 1។' },
        syntax: 'reductionPct = ((n - 1) / n) * 100',
        code: `const n = 250;
console.log("Draw calls: 1 instead of", n, "(" + (((n - 1) / n) * 100).toFixed(1) + "% fewer)");`,
        exercise: { en: 'Calculate draw-call reduction percentage for 100 instances.', km: 'គណនាភាគរយសន្សំ draw call សម្រាប់ 100 instances។' }
      }
    ],
    starterCode: `// Three.js 13: Particle Field Buffer (1 Draw Call)
const count = 200;
const positions = new Float32Array(count * 3);
console.log("Particles:", count, "| Float slots:", positions.length);
console.log("GPU draw calls: 1");

sceneAPI.syncThree({ mode: "particles", particleCount: count, particleSpread: 3.6 });`,
    expectedOutput: `Particles: 200 | Float slots: 600\nGPU draw calls: 1`,
    mistakes: [
      { en: 'Spawning 500 individual `new THREE.Mesh()` objects inside a loop instead of `Points` or `InstancedMesh`.', km: 'បង្កើត `new THREE.Mesh()` 500 ដងក្នុងរង្វិលជុំជំនួស `Points` ឬ `InstancedMesh`។' }
    ],
    exercise: {
      prompt: { en: 'Write `particleBufferSize(count)` returning `{ floats: count * 3, bytes: count * 12 }`.', km: 'សរសេរ `particleBufferSize(count)` ត្រឡប់ `{ floats, bytes }`។' },
      modelSolution: {
        code: `function particleBufferSize(count) {
  return { floats: count * 3, bytes: count * 12 };
}
console.log(JSON.stringify(particleBufferSize(100)));`,
        explanation: { en: 'Each 3D particle needs 3 Float32 values = 12 bytes.', km: 'ភាគល្អិត 3D មួយត្រូវការ 3 Float32 = 12 bytes។' }
      }
    }
  }),

  'three-stage-14': makeThreeLesson({
    id: 'three-stage-14',
    number: '14',
    badgeEn: 'Post-Processing',
    badgeKm: 'Post-Processing',
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: { en: 'Post-processing & Visual Effects', km: 'Post-processing និង Visual Effects' },
    objectives: {
      en: [
        'Understand the EffectComposer pipeline: RenderPass -> Bloom/FX Passes -> OutputPass.',
        'Balance emissive glow, tone mapping exposure, and mobile GPU performance budgets.'
      ],
      km: [
        'យល់ពីដំណាក់កាល EffectComposer៖ RenderPass -> Bloom -> OutputPass។',
        'ថ្លឹងថ្លែងពន្លឺ emissive bloom, exposure និងប្រសិទ្ធភាព GPU លើទូរស័ព្ទ។'
      ]
    },
    concept: {
      en: 'Post-processing applies screen-space shader effects *after* the 3D scene renders—such as UnrealBloom glow, vignette, or ACES Filmic tone mapping. Always cap `pixelRatio` (`Math.min(window.devicePixelRatio, 2)`) so post-processing stays smooth on high-DPI displays.',
      km: 'Post-processing អនុវត្ត effect ក្រោយគូរ Scene 3D រួច ដូចជាពន្លឺ Bloom និង Tone Mapping។ គួរកំណត់ `pixelRatio <= 2` ដើម្បីរក្សាល្បឿនរលូន។'
    },
    khmerExplanation: 'ប្រើ `emissiveIntensity` និង `toneMappingExposure` ដើម្បីបង្កើតពន្លឺរលោងស្អាតដោយមិនបន្ថយ FPS។',
    terms: [
      { term: 'Tone Mapping', en: 'Maps high-dynamic-range (HDR) lighting cleanly into displayable screen colors.', km: 'បម្លែងពន្លឺ HDR ទៅជាពណ៌ច្បាស់ស្អាតលើអេក្រង់។' }
    ],
    syntax: `renderer.toneMapping = THREE.ACESFilmicToneMapping;\nrenderer.toneMappingExposure = 1.15;\nrenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));`,
    steps: [
      { en: 'Adjust Bloom Glow and Exposure sliders in the Post-processing tab.', km: 'កែប្រែ Bloom Glow និង Exposure ក្នុងផ្ទាំង Post-processing។' },
      { en: 'Cap devicePixelRatio at 2 for consistent 60fps rendering.', km: 'កំណត់ devicePixelRatio មិនឱ្យលើស 2។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Capping Pixel Ratio for Performance', km: '១. ការកំណត់ដែន Pixel Ratio' },
        explanation: { en: 'A 3x Retina screen draws 2.25x more pixels than 2x with minimal visual difference.', km: 'អេក្រង់ 3x គូរ pixel ច្រើនជាង 2x ដល់ 2.25 ដង ដែលស៊ី GPU ខ្លាំង។' },
        syntax: 'Math.min(dpr, 2)',
        code: `console.log("Capped DPR:", Math.min(3, 2));`,
        exercise: { en: 'Compute capped pixel ratio for dpr=1.5 and dpr=3.', km: 'គណនា capped pixel ratio សម្រាប់ dpr=1.5 និង dpr=3។' }
      }
    ],
    starterCode: `// Three.js 14: Tone Mapping & Emissive Bloom Budget
const fx = { bloomIntensity: 0.75, exposure: 1.2, dpr: Math.min(3, 2) };
console.log("Bloom:", fx.bloomIntensity, "| Exposure:", fx.exposure, "| DPR:", fx.dpr);

sceneAPI.syncThree({ mode: "postfx", bloomIntensity: fx.bloomIntensity, exposure: fx.exposure, hue: 280 });`,
    expectedOutput: `Bloom: 0.75 | Exposure: 1.2 | DPR: 2`,
    mistakes: [
      { en: 'Stacking 6 heavy post-processing passes at uncapped 3x DPR on mobile devices.', km: 'ដាក់ post-processing ច្រើនជាន់នៅ DPR 3x ធ្វើឱ្យទូរស័ព្ទគាំង ឬយឺត។' }
    ],
    exercise: {
      prompt: { en: 'Write `createFxBudget(dpr, bloom)` capping `dpr` at `2` and `bloom` in `[0, 1.5]`.', km: 'សរសេរ `createFxBudget(dpr, bloom)` កំណត់ដែន dpr និង bloom។' },
      modelSolution: {
        code: `function createFxBudget(dpr, bloom) {
  return {
    dpr: Math.min(2, Math.max(1, Number(dpr) || 1)),
    bloom: Math.max(0, Math.min(1.5, Number(bloom) || 0))
  };
}
console.log(JSON.stringify(createFxBudget(3, 2.2)));`,
        explanation: { en: 'Enforces safe GPU fill-rate and bloom limits.', km: 'ធានាសុវត្ថិភាពល្បឿន GPU និងពន្លឺ bloom។' }
      }
    }
  }),

  'three-stage-15': makeThreeLesson({
    id: 'three-stage-15',
    number: '15',
    badgeEn: 'Interactive 3D Project',
    badgeKm: 'គម្រោង 3D ពេញលេញ',
    duration: { en: '45 min', km: '៤៥ នាទី' },
    title: { en: 'Complete Interactive 3D Projects', km: 'គម្រោង 3D អន្តរកម្មពេញលេញ' },
    objectives: {
      en: [
        'Combine Scene, Geometry, PBR Materials, Lighting, Camera, Raycasting, Particles, and clean disposal in one architecture.',
        'Structure a production Three.js controller with init(), update(dt), resize(), and dispose().'
      ],
      km: [
        'ផ្សំ Scene, Geometry, Materials, ពន្លឺ, កាមេរ៉ា, Raycasting, Particles និងការសម្អាត GPU ក្នុងគម្រោងតែមួយ។',
        'រៀបចំរចនាសម្ព័ន្ធ init(), update(dt), resize() និង dispose()។'
      ]
    },
    concept: {
      en: 'A production Three.js application follows a clean lifecycle: **Init** (reuse shared renderer, build scene graph), **Update** (delta-time animation + controls + raycasting), **Resize** (update camera aspect + renderer size), and **Dispose** (recursively free geometries, materials, and textures when switching views).',
      km: 'កម្មវិធី Three.js ពេញលេញមានវដ្តជីវិត ៤៖ **Init** (បង្កើត Scene លើ Renderer រួម), **Update** (ចលនាតាម dt), **Resize** (កែទំហំអេក្រង់) និង **Dispose** (សម្អាតអង្គចងចាំ GPU)។'
    },
    khmerExplanation: 'សូមអបអរសាទរ! អ្នកបានបញ្ចប់ដំណាក់កាលទាំង ៥៩ នៃ JS3D Studio ពី JavaScript Core, DOM, CSS Animation រហូតដល់ Three.js 3D។',
    terms: [
      { term: 'Resource Disposal', en: 'Calling .dispose() on geometries, materials, and textures to prevent GPU memory leaks.', km: 'ការហៅ .dispose() លើ geometry, material និង texture ដើម្បីការពារការលេចធ្លាយអង្គចងចាំ GPU។' }
    ],
    syntax: `// Complete Lifecycle\napp.init();\napp.update(dt);\napp.resize(w, h);\napp.dispose();`,
    steps: [
      { en: 'Configure hero mesh, lighting, particles, and camera in one unified state.', km: 'កំណត់វត្ថុគោល ពន្លឺ ភាគល្អិត និងកាមេរ៉ាក្នុង state តែមួយ។' },
      { en: 'Always clean up GPU buffers on scene switch or unmount.', km: 'សម្អាត GPU buffers រាល់ពេលប្តូរ Scene ឬបិទទំព័រ។' }
    ],
    topicGuide: [
      {
        title: { en: '1. Clean Disposal Counter', km: '១. ការសម្អាតធនធាន GPU' },
        explanation: { en: 'Every geometry, material, and texture allocated in a scene should be disposed when the scene unloads.', km: 'រាល់ geometry, material និង texture ត្រូវសម្អាតពេលឈប់ប្រើ Scene។' },
        syntax: 'resources.forEach(r => r.dispose())',
        code: `let freed = 0;
const resources = [{ dispose: () => freed++ }, { dispose: () => freed++ }, { dispose: () => freed++ }];
resources.forEach((r) => r.dispose());
console.log("Disposed GPU resources:", freed);`,
        exercise: { en: 'Ensure dispose() is safe to call twice without throwing.', km: 'ធានាថាការហៅ dispose() ពីរដងមិនបង្ក Error។' }
      }
    ],
    starterCode: `// Three.js 15: Complete Interactive 3D Studio Project
const project = {
  title: "Orbital Studio",
  geometry: "torus",
  material: "physical",
  hue: 205,
  particles: 180,
  bloomIntensity: 0.65
};
console.log("Project:", project.title);
console.log("Config:", project.geometry + "/" + project.material + " | particles=" + project.particles);

sceneAPI.syncThree({
  mode: "postfx",
  geometry: project.geometry,
  material: project.material,
  hue: project.hue,
  bloomIntensity: project.bloomIntensity,
  exposure: 1.15
});`,
    expectedOutput: `Project: Orbital Studio\nConfig: torus/physical | particles=180`,
    mistakes: [
      { en: 'Forgetting to cancel `requestAnimationFrame` and dispose GPU resources when navigating away from a 3D view.', km: 'ភ្លេច cancelAnimationFrame និងសម្អាតធនធាន GPU ពេលចាកចេញពីផ្ទាំង 3D។' }
    ],
    exercise: {
      prompt: { en: 'Write `createStudioApp()` with `addMesh(id)`, `count()`, and `dispose()` that clears all meshes and returns how many were freed.', km: 'សរសេរ `createStudioApp()` ដែលមាន `addMesh(id)`, `count()` និង `dispose()`។' },
      modelSolution: {
        code: `function createStudioApp() {
  const meshes = [];
  return {
    addMesh(id) { meshes.push(id); },
    count() { return meshes.length; },
    dispose() { const n = meshes.length; meshes.length = 0; return n; }
  };
}
const app = createStudioApp();
app.addMesh("core");
app.addMesh("ring");
console.log("Freed:", app.dispose(), "| Remaining:", app.count());`,
        explanation: { en: 'Demonstrates clean scene allocation and deterministic cleanup.', km: 'បង្ហាញពីការបង្កើត និងសម្អាតធនធាន Scene យ៉ាងស្អាត។' }
      }
    }
  })
};

export const VISUAL_STEPS_THREE_01_15 = {
  'three-stage-01': [
    { line: 2, code: 'const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100);', vars: { fov: '45deg', renderer: 'shared' }, en: 'Every Three.js view combines a Scene graph, a Camera, and the shared WebGLRenderer.', km: 'រាល់ឈុត Three.js ផ្សំ Scene, Camera និង WebGLRenderer រួមតែមួយ។' },
    { line: 5, code: 'sceneAPI.syncThree({ mode: "scene", geometry: "box", material: "standard" });', vars: { mesh: 'Box', hue: '230' }, en: 'Mount the initial 3D studio mesh inside the shared WebGL stage.', km: 'បង្ហាញវត្ថុ 3D ដំបូងនៅក្នុងផ្ទាំង WebGL រួម។' }
  ],
  'three-stage-02': [
    { line: 2, code: 'const mesh = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.32), new THREE.MeshStandardMaterial({ metalness: 0.8, roughness: 0.2 }));', vars: { geometry: '"torus"', metalness: '0.8' }, en: 'A Mesh pairs Geometry (shape vertices) with a PBR Material (surface shading).', km: 'Mesh ផ្សំ Geometry (រូបរាង) ជាមួយ PBR Material (ផ្ទៃវត្ថុ)។' },
    { line: 6, code: 'sceneAPI.syncThree({ mode: "geometry", geometry: "sphere", material: "wireframe" });', vars: { geometry: '"sphere"', material: '"wireframe"' }, en: 'Switching to wireframe reveals the underlying triangle topology.', km: 'ប្តូរទៅ wireframe ដើម្បីមើលគ្រោងត្រីកោណរបស់វត្ថុ។' }
  ],
  'three-stage-03': [
    { line: 2, code: 'mesh.position.set(0.9, 0.4, 0);', vars: { x: '0.9', y: '0.4', z: '0' }, en: 'Translate the mesh along the right-handed X, Y, Z world axes.', km: 'ផ្លាស់ទីវត្ថុតាមអ័ក្ស X, Y, Z ក្នុងលំហ 3D។' },
    { line: 5, code: 'mesh.rotation.y = THREE.MathUtils.degToRad(45); mesh.scale.setScalar(1.2);', vars: { rotY: '45deg', scale: '1.2' }, en: 'Three.js rotations use radians; convert degrees with degToRad before rotating.', km: 'Three.js ប្រើ radian សម្រាប់មុំបង្វិល ត្រូវបម្លែងពីដឺក្រេជាមុន។' }
  ],
  'three-stage-04': [
    { line: 2, code: 'const keyLight = new THREE.DirectionalLight(0xffffff, 1.8); keyLight.castShadow = true;', vars: { dirIntensity: '1.8', shadows: 'true' }, en: 'DirectionalLight acts like sunlight and casts crisp shadows when castShadow is enabled.', km: 'DirectionalLight បញ្ចេញពន្លឺស្របដូចព្រះអាទិត្យ និងបង្កើតស្រមោល។' },
    { line: 6, code: 'const fillLight = new THREE.AmbientLight(0xffffff, 0.3);', vars: { ambient: '0.3' }, en: 'AmbientLight softens dark shadow faces without directional highlights.', km: 'AmbientLight បំភ្លឺផ្នែកងងឹតឱ្យទន់ភ្លន់។' }
  ],
  'three-stage-05': [
    { line: 2, code: 'const solarGroup = new THREE.Group(); solarGroup.add(planet, moon);', vars: { parent: 'solarGroup', children: '2' }, en: 'A THREE.Group forms a parent-child hierarchy so transforms cascade automatically.', km: 'THREE.Group បង្កើតឋានានុក្រម Parent-Child ដែលចែករំលែក transform។' },
    { line: 5, code: 'solarGroup.rotation.y += dt;', vars: { localSpace: 'inherited' }, en: 'Rotating the parent group orbits all child meshes around the group pivot.', km: 'ការបង្វិល Group មេធ្វើឱ្យកូនទាំងអស់វិលជុំវិញចំណុចកណ្តាល។' }
  ],
  'three-stage-06': [
    { line: 2, code: 'camera.fov = 75; camera.position.z = 4.0; camera.updateProjectionMatrix();', vars: { fov: '75deg', z: '4.0' }, en: 'Wide FOV exaggerates depth; always call updateProjectionMatrix() after changing FOV.', km: 'FOV ធំធ្វើឱ្យមុំទូលាយ ត្រូវហៅ updateProjectionMatrix() ក្រោយកែ FOV។' },
    { line: 6, code: 'camera.fov = 32; camera.position.z = 7.5; camera.updateProjectionMatrix();', vars: { fov: '32deg', z: '7.5' }, en: 'Narrow telephoto FOV compresses perspective for studio product shots.', km: 'FOV តូចបង្កើតរូបភាពបែប Telephoto ស្អាតសម្រាប់បង្ហាញផលិតផល។' }
  ],
  'three-stage-07': [
    { line: 2, code: 'texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(3, 3);', vars: { pattern: '"checker"', uvRepeat: '3x3' }, en: 'UV coordinates map 2D texture pixels onto 3D faces with controllable tiling.', km: 'UV coordinates ភ្ជាប់រូបភាព 2D លើផ្ទៃ 3D និងអាចតម្រៀបដដែលៗ។' },
    { line: 5, code: 'material.map = texture; material.needsUpdate = true;', vars: { map: 'bound' }, en: 'Bind the procedural texture to the PBR material and flag needsUpdate.', km: 'ភ្ជាប់ Texture ទៅ Material ហើយកំណត់ needsUpdate = true។' }
  ],
  'three-stage-08': [
    { line: 2, code: 'const dt = Math.min(clock.getDelta(), 0.05);', vars: { dt: '0.016s', clamped: '0.05s' }, en: 'Clamp delta time so tab switches never cause giant position jumps.', km: 'កំណត់ដែន delta time ការពារកុំឱ្យវត្ថុលោតឆ្ងាយពេលប្តូរ tab។' },
    { line: 5, code: 'mesh.rotation.y += speed * dt;', vars: { mode: 'frame-rate independent' }, en: 'Multiplying angular velocity by dt keeps motion identical at 60Hz and 120Hz.', km: 'គុណល្បឿននឹង dt ធ្វើឱ្យចលនាស្មើគ្នាលើអេក្រង់ 60Hz និង 120Hz។' }
  ],
  'three-stage-09': [
    { line: 2, code: 'controls.enableDamping = true; controls.dampingFactor = 0.08;', vars: { damping: '0.08' }, en: 'Damped OrbitControls add smooth physical inertia to camera dragging.', km: 'OrbitControls ជាមួយ damping បន្ថែមចលនារលូនពេលទាញកាមេរ៉ា។' },
    { line: 5, code: 'controls.update(); // required every frame when damping is enabled', vars: { perFrame: 'update()' }, en: 'Call controls.update() inside the animation loop so inertia settles cleanly.', km: 'ហៅ controls.update() រាល់ frame ដើម្បីឱ្យ damping ដំណើរការរលូន។' }
  ],
  'three-stage-10': [
    { line: 2, code: 'ndc.x = (clientX / width) * 2 - 1; ndc.y = -(clientY / height) * 2 + 1;', vars: { ndcX: '0.70', ndcY: '0.00' }, en: 'Convert screen pixels into Normalized Device Coordinates [-1, +1] for Raycaster.', km: 'បម្លែងទីតាំង Mouse ទៅជា NDC [-1, +1] សម្រាប់ Raycaster។' },
    { line: 5, code: 'const hits = raycaster.intersectObjects(pickables);', vars: { hit: '"mesh-right"' }, en: 'intersectObjects() returns hit meshes sorted nearest-first along the ray.', km: 'intersectObjects() ត្រឡប់វត្ថុដែលកាំពន្លឺប៉ះតាមលំដាប់ជិតបំផុត។' }
  ],
  'three-stage-11': [
    { line: 2, code: 'const body = { y: 2.0, vy: 0, gravity: -9.81, restitution: 0.72 };', vars: { y: '2.0m', restitution: '0.72' }, en: 'Model vertical motion with gravity acceleration and bounce restitution.', km: 'គណនាចលនាធ្លាក់តាមទំនាញផែនដី និងកម្លាំងលោតត្រឡប់។' },
    { line: 6, code: 'if (body.y <= 0) { body.y = 0; body.vy = -body.vy * body.restitution; }', vars: { collision: 'ground bounce' }, en: 'Invert and damp velocity on ground impact to simulate realistic bouncing.', km: 'បញ្ច្រាស និងបន្ថយល្បឿនពេលប៉ះដីដើម្បីបង្កើតចលនាលោតពិតប្រាកដ។' }
  ],
  'three-stage-12': [
    { line: 2, code: 'const gltf = await loader.loadAsync("models/satellite.glb");', vars: { format: 'glTF / GLB', preset: '"satellite"' }, en: 'glTF/GLB is the standard PBR 3D asset format for the web.', km: 'glTF/GLB ជាទម្រង់ឯកសារ 3D ស្តង់ដារសម្រាប់វេបសាយ។' },
    { line: 5, code: 'sceneAPI.syncThree({ mode: "model", modelPreset: "spaceship" });', vars: { preset: '"spaceship"' }, en: 'Inspect multi-part hierarchical models and auto-center bounding boxes.', km: 'ពិនិត្យម៉ូដែល 3D ច្រើនផ្នែក និងតម្រឹមចំណុចកណ្តាលដោយស្វ័យប្រវត្តិ។' }
  ],
  'three-stage-13': [
    { line: 2, code: 'const positions = new Float32Array(count * 3);', vars: { particles: '200', floats: '600' }, en: 'Store all XYZ coordinates in one contiguous Float32Array BufferGeometry.', km: 'រក្សាទុកកូអរដោនេ XYZ ទាំងអស់ក្នុង Float32Array តែមួយ។' },
    { line: 5, code: 'sceneAPI.syncThree({ mode: "particles", particleCount: 200, particleSpread: 3.6 });', vars: { drawCalls: '1' }, en: 'THREE.Points renders hundreds of particles in a single GPU draw call.', km: 'THREE.Points គូរភាគល្អិតរាប់រយក្នុង GPU draw call តែ ១។' }
  ],
  'three-stage-14': [
    { line: 2, code: 'renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2;', vars: { exposure: '1.2', bloom: '0.75' }, en: 'ACES Filmic tone mapping and emissive bloom deliver cinematic HDR highlights.', km: 'ACES Filmic tone mapping និងពន្លឺ bloom បង្កើតពន្លឺ HDR ស្អាត។' },
    { line: 5, code: 'renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));', vars: { dpr: '2 (capped)' }, en: 'Capping pixelRatio at 2 protects 60fps performance on high-DPI mobile screens.', km: 'កំណត់ដែន pixelRatio ត្រឹម 2 ជួយរក្សាល្បឿន 60fps លើទូរស័ព្ទ។' }
  ],
  'three-stage-15': [
    { line: 2, code: 'sceneAPI.syncThree({ mode: "postfx", geometry: "torus", material: "physical", bloomIntensity: 0.65 });', vars: { project: '"Orbital Studio"', particles: '180' }, en: 'Combine scene graph, PBR materials, lighting, particles, and post-FX in one controller.', km: 'ផ្សំ Scene, PBR, ពន្លឺ, ភាគល្អិត និង Post-FX ក្នុងគម្រោងតែមួយ។' },
    { line: 6, code: 'disposeObject3D(group); // free geometries, materials & textures on unmount', vars: { lifecycle: 'init -> update -> dispose' }, en: 'Always recursively dispose GPU resources when switching scenes to prevent leaks.', km: 'សម្អាតធនធាន GPU រាល់ពេលប្តូរ Scene ដើម្បីការពារការលេចធ្លាយអង្គចងចាំ។' }
  ]
};
