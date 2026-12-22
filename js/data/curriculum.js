/**
 * Curriculum Metadata — Full 20-stage JavaScript First + 3D Visual Learning catalog.
 * Strictly separates lightweight lesson metadata (title, summary, duration, category, moduleKey)
 * from heavy lesson content modules, which are dynamically imported via js/data/lessons-registry.js.
 */

import { DOM_TRACK_STAGES } from './tracks/dom-curriculum.js';
import { CSS_TRACK_STAGES } from './tracks/css-curriculum.js';
import { THREEJS_TRACK_STAGES } from './tracks/threejs-curriculum.js';

export const CURRICULUM_CATEGORIES = [
  { id: 'all', labelKey: 'filters.all' },
  { id: 'core', labelKey: 'lessonsUI.catCore' },
  { id: 'fundamentals', labelKey: 'lessonsUI.catFundamentals' },
  { id: 'data', labelKey: 'lessonsUI.catData' },
  { id: 'dom', labelKey: 'lessonsUI.catDom' },
  { id: 'css', labelKey: 'lessonsUI.catCss' },
  { id: 'threejs', labelKey: 'lessonsUI.catThreejs' }
];

const RAW_CORE_STAGES = [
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
    category: 'data',
    moduleKey: 'stage-11-15',
    available: true,
    has3D: true,
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'Map & Set', km: 'រចនាសម្ព័ន្ធ Map និង Set' },
    summary: {
      en: 'Manage fast key-value collections with Map, deduplicate and run Set operations, and explore live connected 3D nodes and blocks.',
      km: 'គ្រប់គ្រងគូ Key-Value លឿនដោយ Map, លុបតម្លៃស្ទួន និងប្រមាណវិធី Set ព្រមទាំងមើល Node និងដុំ 3D ផ្ទាល់។'
    }
  },
  {
    id: 'stage-14',
    number: '14',
    category: 'data',
    moduleKey: 'stage-11-15',
    available: true,
    has3D: true,
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'WeakMap & WeakSet', km: 'រចនាសម្ព័ន្ធ WeakMap និង WeakSet' },
    summary: {
      en: 'Attach private object metadata with WeakMap, track object membership with WeakSet, understand weak references & nondeterministic GC, and explore 3D reference nodes.',
      km: 'ភ្ជាប់ Metadata ឯកជនលើ Object ដោយ WeakMap, តាមដាន Object ដោយ WeakSet, យល់ពី Weak References និង Garbage Collection ព្រមទាំងមើល Node 3D។'
    }
  },
  {
    id: 'stage-15',
    number: '15',
    category: 'data',
    moduleKey: 'stage-11-15',
    available: true,
    has3D: true,
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: { en: 'Classes & Inheritance', km: 'ថ្នាក់ និងការបន្តពូជ (Classes)' },
    summary: {
      en: 'Build reusable object blueprints with ES6 Classes, constructors, getters/setters, static & private (#) fields, extends/super(), and a 3D Class Explorer.',
      km: 'បង្កើតប្លង់គំរូ Object ដោយ ES6 Classes, constructor, getters/setters, static & private (#), extends/super() និង 3D Class Explorer។'
    }
  },
  {
    id: 'stage-16',
    number: '16',
    category: 'data',
    moduleKey: 'stage-16-20',
    available: true,
    has3D: true,
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: { en: 'JavaScript Prototypes & Prototype Chain', km: 'Prototype និងខ្សែសង្វាក់ Prototype ក្នុង JavaScript' },
    summary: {
      en: 'Master [[Prototype]], Object.create(), Constructor Functions, own vs inherited properties, method overriding, instanceof, Prototype Pollution defense, and a 3D Prototype Explorer.',
      km: 'ស្វែងយល់ពី [[Prototype]], Object.create(), Constructor Functions, Own ធៀបនឹង Inherited, Method Overriding, instanceof, ការការពារ Prototype Pollution និង 3D Prototype Explorer។'
    }
  },
  {
    id: 'stage-17',
    number: '17',
    category: 'data',
    moduleKey: 'stage-16-20',
    available: true,
    has3D: true,
    duration: { en: '40 min', km: '៤០ នាទី' },
    title: { en: 'JavaScript Proxy & Reflect', km: 'Proxy និង Reflect ក្នុង JavaScript' },
    summary: {
      en: 'Intercept object operations with Proxy traps (get, set, has, deleteProperty, ownKeys, apply, construct), forward safely with Reflect, enforce validation & invariants, and explore the 3D execution pipeline.',
      km: 'ចាប់យកប្រតិបត្តិការ Object ដោយ Proxy Traps (get, set, has, deleteProperty, ownKeys, apply, construct), ប្រើ Reflect, ផ្ទៀងផ្ទាត់ទិន្នន័យ និងមើលផ្លូវដំណើរការ 3D។'
    }
  },
  {
    id: 'stage-18',
    number: '18',
    category: 'data',
    moduleKey: 'stage-16-20',
    available: true,
    has3D: true,
    duration: { en: '42 min', km: '៤២ នាទី' },
    title: { en: 'JavaScript Iterators & Generators', km: 'Iterators និង Generators ក្នុង JavaScript' },
    summary: {
      en: 'Master Iterable/Iterator protocols, Symbol.iterator, next() & { value, done }, function* generators, yield & yield*, infinite sequences, async iterators with for await...of, and a 3D Iterator Explorer.',
      km: 'ស្វែងយល់ពី Iterable/Iterator, Symbol.iterator, next() & { value, done }, function* generators, yield & yield*, async iterators ជាមួយ for await...of និង 3D Iterator Explorer។'
    }
  },
  {
    id: 'stage-19',
    number: '19',
    category: 'data',
    moduleKey: 'stage-16-20',
    available: true,
    has3D: true,
    duration: { en: '42 min', km: '៤២ នាទី' },
    title: { en: 'JavaScript Event Loop & Concurrency', km: 'Event Loop និងភាពស្របគ្នាក្នុង JavaScript' },
    summary: {
      en: 'Master the Call Stack, Web APIs, Microtask Queue, Task Queue, Promises, async/await, and how the Event Loop orchestrates asynchronous JavaScript.',
      km: 'ស្វែងយល់ពី Call Stack, Web APIs, Microtask Queue, Task Queue, Promise, async/await និងរបៀបដែល Event Loop គ្រប់គ្រង JavaScript អសមកាលិក។'
    }
  },
  {
    id: 'stage-20',
    number: '20',
    category: 'data',
    moduleKey: 'stage-16-20',
    available: true,
    has3D: true,
    duration: { en: '45 min', km: '៤៥ នាទី' },
    title: { en: 'JavaScript Web Workers & Multithreading', km: 'Web Workers និង Multithreading ក្នុង JavaScript' },
    summary: {
      en: 'Offload heavy computation to Dedicated and Shared Workers using Structured Clone, Transferable ArrayBuffers, SharedArrayBuffer, Atomics, and Three.js worker pipelines.',
      km: 'ផ្ទេរការគណនាធ្ងន់ទៅ Dedicated និង Shared Workers ដោយប្រើ Structured Clone, Transferable ArrayBuffers, SharedArrayBuffer, Atomics និងការប្រើជាមួយ Three.js។'
    }
  }
];

export const CORE_TRACK_STAGES = RAW_CORE_STAGES.map((stage) => ({
  ...stage,
  track: 'core',
  canonicalId: `core-${stage.id}`
}));

export { DOM_TRACK_STAGES, CSS_TRACK_STAGES, THREEJS_TRACK_STAGES };

export const CURRICULUM_STAGES = [
  ...CORE_TRACK_STAGES,
  ...DOM_TRACK_STAGES,
  ...CSS_TRACK_STAGES,
  ...THREEJS_TRACK_STAGES
];
