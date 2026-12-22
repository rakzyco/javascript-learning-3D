/**
 * Phase 4.4 — Three.js 3D Track Curriculum Metadata (15 Unlocked Stages)
 * Namespace: three-stage-01 through three-stage-15 (moduleKey: 'three-01-15')
 */

export const THREEJS_TRACK_STAGES = [
  {
    id: 'three-stage-01',
    canonicalId: 'three-stage-01',
    track: 'threejs',
    number: '01',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'Three.js Fundamentals — Scene, Camera, Renderer', km: 'មូលដ្ឋានគ្រឹះ Three.js — Scene, Camera, Renderer' },
    summary: {
      en: 'Understand the Three.js core triad (Scene, Camera, WebGLRenderer), right-handed 3D space, and our shared studio renderer.',
      km: 'ស្វែងយល់ពីស្នូលទាំង ៣ របស់ Three.js (Scene, Camera, WebGLRenderer) និងលំហ 3D។'
    }
  },
  {
    id: 'three-stage-02',
    canonicalId: 'three-stage-02',
    track: 'threejs',
    number: '02',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: '3D Objects — Mesh, Geometry & Materials', km: 'វត្ថុ 3D — Mesh, Geometry និង Materials' },
    summary: {
      en: 'Combine primitive geometries (Box, Sphere, Torus, Cone) with PBR materials (MeshStandardMaterial, roughness, metalness) into a Mesh.',
      km: 'ផ្សំរូបរាង Geometry ជាមួយសម្ភារៈ Material ដើម្បីបង្កើត Mesh 3D។'
    }
  },
  {
    id: 'three-stage-03',
    canonicalId: 'three-stage-03',
    track: 'threejs',
    number: '03',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: '3D Coordinates — Position, Rotation & Scale', km: 'កូអរដោនេ 3D — Position, Rotation និង Scale' },
    summary: {
      en: 'Master X/Y/Z vectors, converting degrees to radians for Euler rotations, and uniform vs non-uniform 3D scaling.',
      km: 'ស្ទាត់ជំនាញវ៉ិចទ័រ X/Y/Z, បម្លែងដឺក្រេទៅរ៉ាដ្យង់សម្រាប់ការបង្វិល និងការពង្រីក 3D។'
    }
  },
  {
    id: 'three-stage-04',
    canonicalId: 'three-stage-04',
    track: 'threejs',
    number: '04',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Lighting & Shadows', km: 'ពន្លឺ និងស្រមោល 3D' },
    summary: {
      en: 'Balance AmbientLight, DirectionalLight, and PointLight with real-time shadow maps (castShadow, receiveShadow).',
      km: 'ផ្សំ AmbientLight, DirectionalLight និង PointLight ជាមួយស្រមោល castShadow និង receiveShadow។'
    }
  },
  {
    id: 'three-stage-05',
    canonicalId: 'three-stage-05',
    track: 'threejs',
    number: '05',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'Groups & Scene Graph', km: 'Groups និង Scene Graph' },
    summary: {
      en: 'Build parent-child hierarchies with THREE.Group so rotating a planet orbits its moons in local coordinate space.',
      km: 'បង្កើតឋានានុក្រម Parent-Child ដោយ THREE.Group ដើម្បីឱ្យធាតុកូនវិលតាមធាតុមេ។'
    }
  },
  {
    id: 'three-stage-06',
    canonicalId: 'three-stage-06',
    track: 'threejs',
    number: '06',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Cameras & Projection', km: 'Cameras និង Projection' },
    summary: {
      en: 'Compare PerspectiveCamera (fov, aspect, near, far) with OrthographicCamera and handle responsive resize cleanly.',
      km: 'ប្រៀបធៀប PerspectiveCamera និង OrthographicCamera ព្រមទាំងគ្រប់គ្រងការប្តូរទំហំអេក្រង់។'
    }
  },
  {
    id: 'three-stage-07',
    canonicalId: 'three-stage-07',
    track: 'threejs',
    number: '07',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'Textures & UV Mapping', km: 'Textures និង UV Mapping' },
    summary: {
      en: 'Wrap 2D images and procedural CanvasTextures onto 3D meshes using UV coordinates, repeat wrapping, and texture disposal.',
      km: 'បិទរូបភាព 2D និង CanvasTexture លើវត្ថុ 3D តាម UV coordinates និងសម្អាតអង្គចងចាំ texture។'
    }
  },
  {
    id: 'three-stage-08',
    canonicalId: 'three-stage-08',
    track: 'threejs',
    number: '08',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'Custom Geometry & BufferGeometry', km: 'Custom Geometry និង BufferGeometry' },
    summary: {
      en: 'Construct custom 3D meshes from Float32Array vertex buffers, index buffers, and computed vertex normals.',
      km: 'បង្កើតរូបរាង 3D ផ្ទាល់ខ្លួនពី Float32Array vertices និង normals ក្នុង BufferGeometry។'
    }
  },
  {
    id: 'three-stage-09',
    canonicalId: 'three-stage-09',
    track: 'threejs',
    number: '09',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'Animation & AnimationMixer', km: 'Animation និង AnimationMixer' },
    summary: {
      en: 'Drive smooth 3D motion with delta-time loops, KeyframeTrack clips, AnimationMixer, and play/pause/step timelines.',
      km: 'គ្រប់គ្រងចលនា 3D ដោយ delta-time, KeyframeTrack និង AnimationMixer។'
    }
  },
  {
    id: 'three-stage-10',
    canonicalId: 'three-stage-10',
    track: 'threejs',
    number: '10',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'Mouse Interaction & Raycasting', km: 'Mouse Interaction និង Raycasting' },
    summary: {
      en: 'Convert 2D mouse clicks to Normalized Device Coordinates (NDC) and cast a THREE.Raycaster to pick and highlight 3D meshes.',
      km: 'បម្លែងការចុច Mouse ទៅជា NDC និងបាញ់ Raycaster ដើម្បីជ្រើសរើសវត្ថុ 3D។'
    }
  },
  {
    id: 'three-stage-11',
    canonicalId: 'three-stage-11',
    track: 'threejs',
    number: '11',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'OrbitControls & Camera Navigation', km: 'OrbitControls និងការបញ្ជាកាមេរ៉ា' },
    summary: {
      en: 'Configure OrbitControls with smooth damping, min/max zoom distance, polar angle limits, and camera focus targets.',
      km: 'កំណត់ OrbitControls ដោយ damping រលូន, ដែនពង្រីក និងមុំកាមេរ៉ា។'
    }
  },
  {
    id: 'three-stage-12',
    canonicalId: 'three-stage-12',
    track: 'threejs',
    number: '12',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'Loading 3D Models — GLTF/GLB', km: 'ការផ្ទុកម៉ូដែល 3D — GLTF/GLB' },
    summary: {
      en: 'Load external GLTF/GLB assets with GLTFLoader, inspect scene hierarchies, normalize scale, and dispose loaded resources.',
      km: 'ផ្ទុកម៉ូដែល GLTF/GLB ដោយ GLTFLoader, ពិនិត្យរចនាសម្ព័ន្ធ និងសម្អាតធនធាន GPU។'
    }
  },
  {
    id: 'three-stage-13',
    canonicalId: 'three-stage-13',
    track: 'threejs',
    number: '13',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: { en: 'Particles & InstancedMesh', km: 'Particles និង InstancedMesh' },
    summary: {
      en: 'Render hundreds of stars, snow, or repeated 3D objects in a single GPU draw call using Points and InstancedMesh.',
      km: 'បង្ហាញភាគល្អិត ឬវត្ថុ 3D រាប់រយក្នុង draw call តែមួយដោយ Points និង InstancedMesh។'
    }
  },
  {
    id: 'three-stage-14',
    canonicalId: 'three-stage-14',
    track: 'threejs',
    number: '14',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: { en: 'Post-processing & Visual Effects', km: 'Post-processing និង Visual Effects' },
    summary: {
      en: 'Enhance 3D scenes with EffectComposer pipelines, emissive bloom glow, tone mapping exposure, and performance budgets.',
      km: 'បង្កើនសម្រស់ 3D ដោយ EffectComposer, bloom glow និង tone mapping exposure។'
    }
  },
  {
    id: 'three-stage-15',
    canonicalId: 'three-stage-15',
    track: 'threejs',
    number: '15',
    category: 'threejs',
    moduleKey: 'three-01-15',
    available: true,
    has3D: true,
    duration: { en: '45 min', km: '៤៥ នាទី' },
    title: { en: 'Complete Interactive 3D Projects', km: 'គម្រោង 3D អន្តរកម្មពេញលេញ' },
    summary: {
      en: 'Assemble Scene, PBR Materials, Lighting, Orbit navigation, Raycasting, Particles, and clean disposal into a complete 3D app.',
      km: 'ផ្សំ Scene, Materials, ពន្លឺ, កាមេរ៉ា, Raycasting និង Particles ជាគម្រោង 3D អន្តរកម្មពេញលេញ។'
    }
  }
];
