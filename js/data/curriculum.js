/**
 * Curriculum Metadata — Full 20-stage JavaScript First + 3D Visual Learning catalog.
 * Strictly separates lightweight lesson metadata (title, summary, duration, category, moduleKey)
 * from heavy lesson content modules, which are dynamically imported via js/data/lessons-registry.js.
 */

export const CURRICULUM_CATEGORIES = [
  { id: 'all', labelKey: 'filters.all' },
  { id: 'fundamentals', labelKey: 'lessonsUI.catFundamentals' },
  { id: 'data', labelKey: 'lessonsUI.catData' },
  { id: 'dom', labelKey: 'lessonsUI.catDom' },
  { id: 'motion', labelKey: 'lessonsUI.catMotion' },
  { id: 'threejs', labelKey: 'lessonsUI.catThreejs' }
];

export const CURRICULUM_STAGES = [
  {
    id: 'stage-01',
    number: '01',
    category: 'fundamentals',
    moduleKey: 'stage-01-04',
    available: true,
    has3D: false,
    duration: { en: '12 min', km: '១២ នាទី' },
    title: {
      en: 'JavaScript Fundamentals',
      km: 'មូលដ្ឋានគ្រឹះ JavaScript'
    },
    summary: {
      en: 'How JavaScript runs, statements, comments, and console output.',
      km: 'របៀបដំណើរការ JavaScript, ឃ្លាបញ្ជា, Comment និងការបង្ហាញលទ្ធផលក្នុង Console។'
    }
  },
  {
    id: 'stage-02',
    number: '02',
    category: 'fundamentals',
    moduleKey: 'stage-01-04',
    available: true,
    has3D: true,
    duration: { en: '15 min', km: '១៥ នាទី' },
    title: {
      en: 'Variables and Data Types',
      km: 'អថេរ (Variables) និងប្រភេទទិន្នន័យ'
    },
    summary: {
      en: 'Store text, numbers, and booleans with let and const, and control 3D properties.',
      km: 'រក្សាទុកអក្សរ លេខ និង Boolean ដោយប្រើ let និង const ព្រមទាំងគ្រប់គ្រងលក្ខណៈវត្ថុ 3D។'
    }
  },
  {
    id: 'stage-03',
    number: '03',
    category: 'fundamentals',
    moduleKey: 'stage-01-04',
    available: true,
    has3D: true,
    duration: { en: '16 min', km: '១៦ នាទី' },
    title: {
      en: 'Operators and Conditions',
      km: 'សញ្ញាប្រមាណវិធី (Operators) និងលក្ខខណ្ឌ'
    },
    summary: {
      en: 'Calculate values, compare data, and make decisions with if / else.',
      km: 'គណនាតម្លៃ ប្រៀបធៀបទិន្នន័យ និងធ្វើការសម្រេចចិត្តដោយប្រើ if / else។'
    }
  },
  {
    id: 'stage-04',
    number: '04',
    category: 'fundamentals',
    moduleKey: 'stage-01-04',
    available: true,
    has3D: true,
    duration: { en: '18 min', km: '១៨ នាទី' },
    title: {
      en: 'Loops',
      km: 'រង្វិលជុំ (Loops)'
    },
    summary: {
      en: 'Repeat tasks cleanly with for and while loops, and generate 3D grids.',
      km: 'ធ្វើការងារដដែលៗដោយប្រើ for និង while ព្រមទាំងបង្កើតវត្ថុ 3D ច្រើនក្នុងឈុត។'
    }
  },
  {
    id: 'stage-05',
    number: '05',
    category: 'fundamentals',
    moduleKey: 'stage-05-07',
    available: true,
    has3D: true,
    duration: { en: '18 min', km: '១៨ នាទី' },
    title: { en: 'Functions', km: 'អនុគមន៍ (Functions)' },
    summary: { en: 'Create reusable logic and 3D object actions.', km: 'បង្កើតកូដដែលអាចប្រើឡើងវិញ និងសកម្មភាពវត្ថុ 3D។' }
  },
  {
    id: 'stage-06',
    number: '06',
    category: 'data',
    moduleKey: 'stage-05-07',
    available: true,
    has3D: true,
    duration: { en: '20 min', km: '២០ នាទី' },
    title: { en: 'Arrays', km: 'បញ្ជីទិន្នន័យ (Arrays)' },
    summary: { en: 'Store collections and generate multiple 3D objects.', km: 'រក្សាទុកសំណុំទិន្នន័យ និងបង្កើតវត្ថុ 3D ច្រើន។' }
  },
  {
    id: 'stage-07',
    number: '07',
    category: 'data',
    moduleKey: 'stage-05-07',
    available: true,
    has3D: true,
    duration: { en: '20 min', km: '២០ នាទី' },
    title: { en: 'Objects', km: 'វត្ថុទិន្នន័យ (Objects)' },
    summary: { en: 'Group properties and control structured 3D state.', km: 'ចងក្រងលក្ខណៈសម្បត្តិ និងគ្រប់គ្រងស្ថានភាព 3D។' }
  },
  {
    id: 'stage-08',
    number: '08',
    category: 'data',
    moduleKey: 'stage-08-10',
    available: true,
    has3D: true,
    duration: { en: '26 min', km: '២៦ នាទី' },
    title: { en: 'Strings', km: 'ខ្សែអក្សរ (Strings)' },
    summary: {
      en: 'Master immutable Strings, character indexing, search, slice, replace, split, Template Literals, and 3D character blocks.',
      km: 'រៀន Strings ដែលមិនអាចកែផ្ទាល់ លេខរៀងតួអក្សរ ការស្វែងរក slice, replace, split, Template Literals និងដុំតួអក្សរ 3D។'
    }
  },
  {
    id: 'stage-09',
    number: '09',
    category: 'data',
    moduleKey: 'stage-08-10',
    available: true,
    has3D: true,
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'Numbers & Math', km: 'ចំនួនលេខ និងគណិតវិទ្យា (Numbers & Math)' },
    summary: {
      en: 'Master Numbers, arithmetic, rounding, Math helpers, random integers, NaN/Infinity, conversions, and 3D math pillars.',
      km: 'រៀន Numbers ប្រមាណវិធី ការបង្គត់ អនុគមន៍ Math លេខចៃដន្យ NaN/Infinity ការបម្លែងលេខ និងបង្គោលគណិតវិទ្យា 3D។'
    }
  },
  {
    id: 'stage-10',
    number: '10',
    category: 'data',
    moduleKey: 'stage-08-10',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'Dates & Time', km: 'កាលបរិច្ឆេទ និងពេលវេលា (Dates & Time)' },
    summary: {
      en: 'Create, format, and compare dates, use timestamps and UTC vs local time, and build countdowns with a 3D timeline.',
      km: 'បង្កើត រៀបចំទម្រង់ និងប្រៀបធៀបកាលបរិច្ឆេទ ប្រើ Timestamp, UTC ធៀបនឹង Local និងបង្កើតកម្មវិធីរាប់ថយក្រោយជាមួយបន្ទាត់ពេលវេលា 3D។'
    }
  },
  {
    id: 'stage-11',
    number: '11',
    category: 'data',
    moduleKey: 'stage-11-15',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Regular Expressions (RegExp)', km: 'កន្សោមធម្មតា (Regular Expressions / RegExp)' },
    summary: {
      en: 'Match, search, extract, and replace text patterns with RegExp flags, classes, quantifiers, groups, anchors, and a 3D Match Explorer.',
      km: 'ផ្គូផ្គង ស្វែងរក ដកស្រង់ និងជំនួសអក្សរដោយ RegExp Flags, Character Classes, Quantifiers, Groups, Anchors និង 3D Match Explorer។'
    }
  },
  {
    id: 'stage-12',
    number: '12',
    category: 'data',
    moduleKey: 'stage-11-15',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'JSON (JavaScript Object Notation)', km: 'ទិន្នន័យ JSON (JavaScript Object Notation)' },
    summary: {
      en: 'Serialize and parse structured data with JSON.stringify(), JSON.parse(), nested trees, localStorage, API responses, and a 3D JSON Explorer.',
      km: 'បម្លែង និងអានទិន្នន័យជាមួយ JSON.stringify(), JSON.parse(), ទិន្នន័យជាន់គ្នា, localStorage, ទិន្នន័យ API និង 3D JSON Explorer។'
    }
  },
  {
    id: 'stage-13',
    number: '13',
    category: 'motion',
    moduleKey: 'stage-11-15',
    available: false,
    has3D: false,
    duration: { en: '18 min', km: '១៨ នាទី' },
    title: { en: 'CSSOM and JavaScript Animation', km: 'CSSOM និង JavaScript Animation' },
    summary: { en: 'Drive smooth style transitions with JavaScript.', km: 'គ្រប់គ្រងចលនា CSS ដោយប្រើ JavaScript។' }
  },
  {
    id: 'stage-14',
    number: '14',
    category: 'motion',
    moduleKey: 'stage-11-15',
    available: false,
    has3D: true,
    duration: { en: '20 min', km: '២០ នាទី' },
    title: { en: 'requestAnimationFrame()', km: 'requestAnimationFrame()' },
    summary: { en: 'Build 60 FPS animation loops synchronized with the display.', km: 'បង្កើតវដ្ត Animation 60 FPS ឱ្យរលូនតាមអេក្រង់។' }
  },
  {
    id: 'stage-15',
    number: '15',
    category: 'motion',
    moduleKey: 'stage-11-15',
    available: false,
    has3D: false,
    duration: { en: '22 min', km: '២២ នាទី' },
    title: { en: 'JavaScript Async (Promise, Async/Await, Fetch)', km: 'JavaScript Async (Promise, Async/Await, Fetch)' },
    summary: { en: 'Load external data and assets asynchronously.', km: 'ទាញយកទិន្នន័យ និងឯកសារខាងក្រៅដោយមិនរាំងស្ទះ។' }
  },
  {
    id: 'stage-16',
    number: '16',
    category: 'threejs',
    moduleKey: 'stage-16-20',
    available: false,
    has3D: true,
    duration: { en: '22 min', km: '២២ នាទី' },
    title: { en: 'Three.js Fundamentals', km: 'មូលដ្ឋានគ្រឹះ Three.js' },
    summary: { en: 'Create your first Scene, PerspectiveCamera, and WebGLRenderer.', km: 'បង្កើត Scene, PerspectiveCamera និង WebGLRenderer ដំបូង។' }
  },
  {
    id: 'stage-17',
    number: '17',
    category: 'threejs',
    moduleKey: 'stage-16-20',
    available: false,
    has3D: true,
    duration: { en: '22 min', km: '២២ នាទី' },
    title: { en: '3D Geometry and Materials', km: 'រូបរាង 3D (Geometry) និងវត្ថុធាតុ (Materials)' },
    summary: { en: 'Combine shapes, textures, and physically based materials.', km: 'ផ្សំរូបរាង 3D និងវត្ថុធាតុផ្សេងៗ។' }
  },
  {
    id: 'stage-18',
    number: '18',
    category: 'threejs',
    moduleKey: 'stage-16-20',
    available: false,
    has3D: true,
    duration: { en: '24 min', km: '២៤ នាទី' },
    title: { en: 'Camera, Lighting and Shadows', km: 'កាមេរ៉ា ពន្លឺ និងស្រមោល' },
    summary: { en: 'Illuminate scenes with ambient, directional, and point lights.', km: 'បំភ្លឺឈុត 3D ដោយប្រើប្រភពពន្លឺ និងស្រមោល។' }
  },
  {
    id: 'stage-19',
    number: '19',
    category: 'threejs',
    moduleKey: 'stage-16-20',
    available: false,
    has3D: true,
    duration: { en: '22 min', km: '២២ នាទី' },
    title: { en: 'Position, Rotation and Scale', km: 'ទីតាំង ការបង្វិល និងទំហំ' },
    summary: { en: 'Master 3D transform properties on meshes and groups.', km: 'ស្ទាត់ជំនាញការបម្លែងទីតាំង ការបង្វិល និងទំហំ 3D។' }
  },
  {
    id: 'stage-20',
    number: '20',
    category: 'threejs',
    moduleKey: 'stage-16-20',
    available: false,
    has3D: true,
    duration: { en: '25 min', km: '២៥ នាទី' },
    title: { en: '3D Animation and Interaction', km: '3D Animation និងអន្តរកម្ម' },
    summary: { en: 'Combine raycasting, animation loops, and interactive controls.', km: 'ផ្សំការចុចលើវត្ថុ 3D, Animation Loop និងការបញ្ជាផ្ទាល់។' }
  }
];
