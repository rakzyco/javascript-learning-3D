/**
 * JS3D Studio — Lazy-Loaded Lesson Module: Stages 16–20
 * Currently implements Stage 16 (Prototypes), Stage 17 (Proxy & Reflect), and Stage 18 (Iterators & Generators).
 * Stages 19–20 remain locked in curriculum.js for future phases.
 */

export const LESSONS_STAGE_16_20 = {
  'stage-16': {
    id: 'stage-16',
    stageNumber: '16',
    category: 'data',
    dataVisualizer: 'prototype',
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: {
      en: 'Stage 16: JavaScript Prototypes & Prototype Chain',
      km: 'ដំណាក់កាលទី ១៦៖ Prototype និងខ្សែសង្វាក់ Prototype ក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Understand how JavaScript objects delegate properties and methods via prototypes (`[[Prototype]]`) and the Prototype Chain up to `Object.prototype` and `null`.',
        'Create and inspect prototype links using `Object.create()`, Constructor Functions (`Fn.prototype`), `Object.getPrototypeOf()`, and know why `Object.setPrototypeOf()` and `__proto__` should be used cautiously.',
        'Distinguish own vs inherited properties with `Object.hasOwn()`, `hasOwnProperty()`, property shadowing, method overriding, and `instanceof`.',
        'Prevent Prototype Pollution vulnerabilities, compare prototype inheritance with ES6 Classes, and explore prototype chains live in Three.js.'
      ],
      km: [
        'យល់ពីរបៀបដែល JavaScript Object ចែករំលែក Property និង Method តាម Prototype (`[[Prototype]]`) និងខ្សែសង្វាក់ Prototype ដល់ `Object.prototype` និង `null`។',
        'បង្កើត និងត្រួតពិនិត្យតំណ Prototype ដោយ `Object.create()`, Constructor Functions (`Fn.prototype`), `Object.getPrototypeOf()` និងយល់ពីភាពខុសគ្នារវាង `__proto__` និង `prototype`។',
        'បែងចែក Own Property និង Inherited Property ដោយ `Object.hasOwn()`, `hasOwnProperty()`, Property Shadowing, Method Overriding និង `instanceof`។',
        'ការពារបញ្ហាសុវត្ថិភាព Prototype Pollution ប្រៀបធៀប Prototype ជាមួយ ES6 Class និងមើលខ្សែសង្វាក់ Prototype ក្នុងឈុត 3D Three.js។'
      ]
    },
    concept: {
      en: 'Every JavaScript object has a hidden internal link called `[[Prototype]]` pointing to another object (or `null`). When you read a property or call a method on an object, JavaScript checks the object itself first; if it is not found there, JavaScript walks up the **Prototype Chain** until it finds the property or reaches `null`. This delegation model is the real engine underneath JavaScript inheritance — even ES6 `class` syntax is built on top of prototypes. Using `Object.create()` or Constructor Functions lets hundreds of objects share one set of methods in memory while still keeping their own unique properties.',
      km: 'រាល់ Object ក្នុង JavaScript មានតំណភ្ជាប់សម្ងាត់ហៅថា `[[Prototype]]` ដែលចង្អុលទៅ Object មួយទៀត (ឬ `null`)។ ពេលអ្នកអាន Property ឬហៅ Method លើ Object មួយ JavaScript ពិនិត្យក្នុង Object នោះផ្ទាល់ជាមុន; បើរកមិនឃើញ វាដើរតាម **ខ្សែសង្វាក់ Prototype (Prototype Chain)** ឡើងលើរហូតដល់រកឃើញ ឬដល់ `null`។ យន្តការនេះគឺជាមូលដ្ឋានពិតនៃការបន្តពូជ (Inheritance) ក្នុង JavaScript — សូម្បីតែ ES6 `class` ក៏ដំណើរការលើ Prototype ដែរ។'
    },
    khmerExplanation:
      'បើអ្នកចង់យល់ Prototype ឱ្យច្បាស់ក្នុង ៣០ វិនាទី សូមគិតដូចនេះ៖ (១) `shapeProto` គឺជា «សៀវភៅមេ» ដែលផ្ទុក Method ប្រើរួមដូចជា `describe()`។ (២) ពេលបង្កើត `const cubeA = Object.create(shapeProto)` នោះ `cubeA` មិនបានចម្លង `describe()` មកទុកផ្ទាល់ខ្លួនទេ ប៉ុន្តែវាមានខ្សែតភ្ជាប់ទៅ `shapeProto`។ (៣) ពេលហៅ `cubeA.describe()` ហើយ `cubeA` គ្មាន `describe` ផ្ទាល់ខ្លួន JavaScript នឹងដើរតាមខ្សែសង្វាក់ទៅរកក្នុង `shapeProto` ហើយរត់វាដោយឱ្យ `this` ចង្អុលមក `cubeA`។ (៤) ដើម្បីដឹងថា Property ជារបស់ផ្ទាល់ខ្លួន ឬទទួលមរតក ត្រូវប្រើ `Object.hasOwn(cubeA, "name")`។',
    terms: [
      {
        term: '[[Prototype]] & Prototype Chain',
        en: 'The hidden internal link from an object to its parent prototype, forming a lookup chain ending at `Object.prototype` -> `null`.',
        km: 'តំណភ្ជាប់សម្ងាត់ពី Object ទៅ Prototype មេ បង្កើតជាខ្សែសង្វាក់ស្វែងរកដែលបញ្ចប់នៅ `Object.prototype` -> `null`។'
      },
      {
        term: 'prototype vs __proto__',
        en: '`Fn.prototype` is a property on constructor functions defining what new instances inherit; `__proto__` is a legacy accessor for an object\'s `[[Prototype]]` (prefer `Object.getPrototypeOf()`).',
        km: '`Fn.prototype` ជា Property របស់ Constructor Function; ចំណែក `__proto__` ជា Accessor ចាស់សម្រាប់មើល `[[Prototype]]` (គួរប្រើ `Object.getPrototypeOf()` ជំនួស)។'
      },
      {
        term: 'Object.create(proto)',
        en: 'Creates a brand-new empty object whose `[[Prototype]]` is set directly to `proto` (or `null` for a dictionary with no prototype).',
        km: 'បង្កើត Object ថ្មីមួយដែល `[[Prototype]]` របស់វាត្រូវបានភ្ជាប់ផ្ទាល់ទៅ `proto` (ឬ `null`)។'
      },
      {
        term: 'Own vs Inherited Property',
        en: 'An own property lives directly on the object (`Object.hasOwn(obj, key) === true`); an inherited property comes from higher up the prototype chain.',
        km: 'Own Property ស្ថិតនៅលើ Object ផ្ទាល់ (`Object.hasOwn(obj, key) === true`); ចំណែក Inherited Property មកពី Prototype ខាងលើ។'
      },
      {
        term: 'Property Shadowing & Override',
        en: 'Defining a property or method directly on a child object hides (shadows) the same-named member on its prototype without mutating the prototype.',
        km: 'ការកំណត់ Property ឬ Method ឈ្មោះដូចគ្នាលើ Object កូន នឹងបាំង (Shadow/Override) របស់ Prototype មេ ដោយមិនកែប្រែ Prototype មេឡើយ។'
      },
      {
        term: 'Prototype Pollution',
        en: 'A security vulnerability where untrusted input writes to `__proto__`, `constructor`, or `prototype`, injecting properties into `Object.prototype` for all objects.',
        km: 'ចំណុចខ្សោយសុវត្ថិភាពដែលទិន្នន័យមិនទុកចិត្តកែ `__proto__` ឬ `Object.prototype` ធ្វើឱ្យប៉ះពាល់ដល់ Object ទាំងអស់ក្នុងកម្មវិធី។'
      }
    ],
    syntax: `// 1. Object.create() prototype link
const shapeProto = {
  role: '3D-Mesh',
  describe() {
    return this.name + ' (' + this.role + ', x' + this.scale + ')';
  }
};

const cubeA = Object.create(shapeProto);
cubeA.name = 'cubeA';
cubeA.scale = 1.2;

// 2. Inspect chain & own vs inherited properties
Object.getPrototypeOf(cubeA) === shapeProto; // true
Object.hasOwn(cubeA, 'name');                // true  (own)
Object.hasOwn(cubeA, 'role');                // false (inherited)

// 3. Constructor Function prototype
function SceneEntity(name, scale = 1) {
  this.name = name;
  this.scale = scale;
}
SceneEntity.prototype.describe = function () {
  return this.name + ' [SceneEntity] x' + this.scale;
};`,
    starterCode: `// Stage 16: JavaScript Prototypes & Prototype Chain + Live 3D Sync
const shapeProto = {
  role: "3D-Mesh",
  describe() {
    return this.name + " (" + this.role + ", x" + this.scale + ")";
  }
};

const cubeA = Object.create(shapeProto);
cubeA.name = "cubeA";
cubeA.scale = 1.2;

const orbB = Object.create(shapeProto);
orbB.name = "orbB";
orbB.scale = 1.0;
orbB.color = "emerald";
orbB.describe = function () {
  return this.name + " [Custom Override] x" + this.scale;
};

console.log(cubeA.describe());
console.log(orbB.describe());
console.log("Proto match:", Object.getPrototypeOf(cubeA) === shapeProto);
console.log("cubeA own name:", Object.hasOwn(cubeA, "name"));
console.log("cubeA own role:", Object.hasOwn(cubeA, "role"));
console.log("cubeA inherited role:", cubeA.role);

sceneAPI.syncPrototype({
  pattern: "object-create",
  protoName: "shapeProto",
  protoProps: { role: shapeProto.role },
  selectedVar: "orbB",
  selectedProp: "describe",
  lastAction: "override",
  children: [
    { varName: "cubeA", scale: cubeA.scale, ownProps: { name: cubeA.name, scale: cubeA.scale }, hasOverriddenMethod: false },
    { varName: "orbB", scale: orbB.scale, ownProps: { name: orbB.name, scale: orbB.scale, color: orbB.color }, hasOverriddenMethod: true }
  ]
});`,
    expectedOutput: `cubeA (3D-Mesh, x1.2)
orbB [Custom Override] x1
Proto match: true
cubeA own name: true
cubeA own role: false
cubeA inherited role: 3D-Mesh`,
    steps: {
      en: [
        'Define a shared parent prototype `shapeProto` holding common data (`role`) and a shared `describe()` method.',
        'Create child objects `cubeA` and `orbB` with `Object.create(shapeProto)` so their `[[Prototype]]` points to `shapeProto`.',
        'Assign own properties (`name`, `scale`, `color`) directly onto each child without mutating `shapeProto`.',
        'Override `describe()` on `orbB` to demonstrate method shadowing while `cubeA` still delegates to `shapeProto.describe()`.',
        'Verify the chain and ownership with `Object.getPrototypeOf()` and `Object.hasOwn()`.',
        'Sync the prototype chain to the 3D Prototype Explorer via `sceneAPI.syncPrototype(...)`.'
      ],
      km: [
        'បង្កើត Prototype មេ `shapeProto` ដែលមាន `role` និង Method រួម `describe()`។',
        'បង្កើត Object កូន `cubeA` និង `orbB` ដោយ `Object.create(shapeProto)` ដើម្បីភ្ជាប់ `[[Prototype]]` ទៅ `shapeProto`។',
        'កំណត់ Own Properties (`name`, `scale`, `color`) លើ Object កូននីមួយៗដោយមិនប៉ះពាល់ `shapeProto`។',
        'Override `describe()` លើ `orbB` ខណៈ `cubeA` នៅតែប្រើ `shapeProto.describe()` តាមខ្សែសង្វាក់។',
        'ផ្ទៀងផ្ទាត់ខ្សែសង្វាក់ និងភាពជាម្ចាស់ Property ដោយ `Object.getPrototypeOf()` និង `Object.hasOwn()`។',
        'បញ្ជូនរចនាសម្ព័ន្ធ Prototype ទៅឈុត 3D តាម `sceneAPI.syncPrototype(...)`។'
      ]
    },
    mistakes: [
      {
        title: {
          en: 'Confusing `obj.__proto__` with `Fn.prototype`',
          km: 'ច្រឡំ `obj.__proto__` ជាមួយ `Fn.prototype`'
        },
        wrong: `const car = { brand: "Toyota" };
console.log(car.prototype); // undefined (plain objects have no .prototype!)`,
        right: `const car = { brand: "Toyota" };
console.log(Object.getPrototypeOf(car) === Object.prototype); // true`,
        explanation: {
          en: 'Only constructor functions (and classes) have a `.prototype` property used as the blueprint for instances. To read any object\'s actual prototype link, use `Object.getPrototypeOf(obj)`.',
          km: 'មានតែ Constructor Function (និង Class) ប៉ុណ្ណោះដែលមាន `.prototype`។ ដើម្បីមើល Prototype របស់ Object ធម្មតា ត្រូវប្រើ `Object.getPrototypeOf(obj)`។'
        }
      },
      {
        title: {
          en: 'Calling `Object.setPrototypeOf()` in hot loops or mutating built-in prototypes',
          km: 'ប្រើ `Object.setPrototypeOf()` ញឹកញាប់ ឬកែ Prototype ដើមរបស់ JavaScript'
        },
        wrong: `// Bad: mutating Array.prototype breaks loops and third-party libraries
Array.prototype.first = function () { return this[0]; };`,
        right: `// Good: link prototype at creation with Object.create() or use helper functions
const getFirst = (arr) => arr[0];
const node = Object.create(shapeProto);`,
        explanation: {
          en: 'Changing an object\'s prototype after creation (`Object.setPrototypeOf`) deoptimizes JS engine property access, and modifying built-in prototypes like `Object.prototype` or `Array.prototype` causes global collisions.',
          km: 'ការប្តូរ Prototype ក្រោយបង្កើត (`Object.setPrototypeOf`) ធ្វើឱ្យ JS Engine ដើរយឺត ហើយការកែ `Object.prototype` ឬ `Array.prototype` អាចបង្កកំហុសទូទាំងកម្មវិធី។'
        }
      },
      {
        title: {
          en: 'Using `for...in` without checking own properties',
          km: 'ប្រើ `for...in` ដោយមិនពិនិត្យ Own Property'
        },
        wrong: `const parent = { role: "Mesh" };
const child = Object.create(parent);
child.name = "box";
for (const k in child) { console.log(k); } // logs "name" AND "role"!`,
        right: `for (const k in child) {
  if (Object.hasOwn(child, k)) console.log(k); // logs only "name"
}`,
        explanation: {
          en: '`for...in` walks up the entire prototype chain and includes inherited enumerable keys. Guard with `Object.hasOwn(obj, key)` or use `Object.keys(obj)` for own keys only.',
          km: '`for...in` ដើររាប់ទាំង Property ដែលទទួលមរតកពី Prototype។ គួរពិនិត្យ `Object.hasOwn(obj, key)` ឬប្រើ `Object.keys(obj)`។'
        }
      },
      {
        title: {
          en: 'Merging untrusted JSON keys without blocking `__proto__` (Prototype Pollution)',
          km: 'បញ្ចូល Key ពីទិន្នន័យខាងក្រៅដោយមិនការពារ `__proto__` (Prototype Pollution)'
        },
        wrong: `function unsafeAssign(target, key, value) {
  target[key] = value; // if key === "__proto__", dangerous!
}`,
        right: `const BLOCKED = new Set(["__proto__", "constructor", "prototype"]);
function safeAssign(target, key, value) {
  if (BLOCKED.has(key)) throw new Error("Blocked unsafe key");
  target[key] = value;
}`,
        explanation: {
          en: 'Always reject `__proto__`, `constructor`, and `prototype` keys when merging user input, or store dynamic keys in a `Map` or `Object.create(null)`.',
          km: 'ត្រូវទប់ស្កាត់ Key `__proto__`, `constructor` និង `prototype` ពេលទទួលទិន្នន័យពីអ្នកប្រើ ឬប្រើ `Map` ឬ `Object.create(null)`។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create a prototype object `robotProto` with `kind: "Bot"` and a `speak()` method returning `this.name + " [" + this.kind + "] ready"`. Then create `bot1` and `bot2` via `Object.create(robotProto)`, give `bot2` an overridden `speak()` returning `this.name + " [Turbo] ready"`, log both outputs, and sync them to 3D with `sceneAPI.syncPrototype(...)`.',
        km: 'បង្កើត Prototype `robotProto` ដែលមាន `kind: "Bot"` និង Method `speak()` ត្រឡប់ `this.name + " [" + this.kind + "] ready"`។ បន្ទាប់មកបង្កើត `bot1` និង `bot2` ដោយ `Object.create(robotProto)` ហើយ Override `speak()` លើ `bot2` ឱ្យត្រឡប់ `this.name + " [Turbo] ready"`, បង្ហាញលទ្ធផលទាំងពីរ និងបញ្ជូនទៅ 3D ដោយ `sceneAPI.syncPrototype(...)`។'
      },
      hint: {
        en: 'Use `const bot1 = Object.create(robotProto); bot1.name = "Alpha";` and assign a custom `bot2.speak = function() { ... }` only on `bot2`.',
        km: 'ប្រើ `const bot1 = Object.create(robotProto); bot1.name = "Alpha";` រួចកំណត់ `bot2.speak = function() { ... }` តែលើ `bot2` ប៉ុណ្ណោះ។'
      },
      starterCode: `const robotProto = {
  kind: "Bot",
  speak() {
    return this.name + " [" + this.kind + "] ready";
  }
};

// TODO: create bot1 and bot2 using Object.create(robotProto), override bot2.speak(), and log both
const bot1 = Object.create(robotProto);
bot1.name = "Alpha";
console.log(bot1.speak());`,
      modelSolution: {
        code: `const robotProto = {
  kind: "Bot",
  speak() {
    return this.name + " [" + this.kind + "] ready";
  }
};

const bot1 = Object.create(robotProto);
bot1.name = "Alpha";
bot1.scale = 1.1;

const bot2 = Object.create(robotProto);
bot2.name = "Beta";
bot2.scale = 1.3;
bot2.speak = function () {
  return this.name + " [Turbo] ready";
};

console.log(bot1.speak());
console.log(bot2.speak());
console.log("bot1 own kind:", Object.hasOwn(bot1, "kind"));
console.log("proto linked:", Object.getPrototypeOf(bot2) === robotProto);

sceneAPI.syncPrototype({
  pattern: "object-create",
  protoName: "robotProto",
  protoProps: { kind: robotProto.kind },
  selectedVar: "bot2",
  selectedProp: "speak",
  lastAction: "override",
  children: [
    { varName: "bot1", scale: bot1.scale, ownProps: { name: bot1.name, scale: bot1.scale }, hasOverriddenMethod: false },
    { varName: "bot2", scale: bot2.scale, ownProps: { name: bot2.name, scale: bot2.scale }, hasOverriddenMethod: true }
  ]
});`,
        explanation: {
          en: '`bot1` inherits both `kind` and `speak()` from `robotProto`, while `bot2` overrides `speak()` on itself without altering `robotProto`, then syncs the prototype chain to the 3D Explorer.',
          km: '`bot1` ទទួលមរតក `kind` និង `speak()` ពី `robotProto` ចំណែក `bot2` Override `speak()` ផ្ទាល់ខ្លួនដោយមិនកែ `robotProto` រួចបញ្ជូនខ្សែសង្វាក់ទៅឈុត 3D។'
        }
      }
    },
    visual3d: {
      mode: 'prototype-explorer',
      title: {
        en: '3D Prototype Chain Explorer',
        km: 'ឧបករណ៍មើលខ្សែសង្វាក់ Prototype 3D'
      },
      caption: {
        en: 'Blue cubes are child objects with orbital own-property satellites, the violet hexagonal hub is the parent prototype, the top ring is Object.prototype -> null, and amber highlights overridden methods.',
        km: 'គូបពណ៌ខៀវជា Object កូនដែលមានផ្កាយរណប Own Properties, មជ្ឈមណ្ឌលពណ៌ស្វាយជា Prototype មេ, រង្វង់ខាងលើជា Object.prototype -> null និងពណ៌លឿងទុំបង្ហាញ Method ដែល Override។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'What is a Prototype?', km: '០១. តើ Prototype គឺជាអ្វី?' },
        terms: ['[[Prototype]]', 'delegation', 'inheritance'],
        explanation: {
          en: 'A prototype is an existing object that another object inherits properties and methods from via its hidden `[[Prototype]]` link, sharing behavior without copying functions into every object.',
          km: 'Prototype គឺជា Object ដែល Object ផ្សេងទៀតទទួលមរតក Property និង Method តាមតំណសម្ងាត់ `[[Prototype]]` ដោយមិនចាំបាច់ចម្លង Function ដាក់គ្រប់ Object ឡើយ។'
        },
        useCase: {
          en: 'Sharing common methods across many related objects in memory.',
          km: 'ចែករំលែក Method រួមសម្រាប់ Object ជាច្រើនដើម្បីសន្សំអង្គចងចាំ។'
        },
        syntax: `const animal = { eats: true };
const rabbit = Object.create(animal);
rabbit.jumps = true;
console.log(rabbit.jumps, rabbit.eats);`,
        output: `true true`,
        mistake: {
          bad: `// Copying the same method manually into every object literal`,
          good: `// Link objects to a shared prototype via Object.create(proto)`
        },
        exercise: {
          en: 'Create a `bird` prototype with `wings: 2` and link an `eagle` object to it.',
          km: 'បង្កើត Prototype `bird` ដែលមាន `wings: 2` រួចភ្ជាប់ Object `eagle` ទៅវា។'
        }
      },
      {
        num: '02',
        title: { en: 'Object.getPrototypeOf()', km: '០២. Object.getPrototypeOf()' },
        terms: ['Object.getPrototypeOf', 'standard API'],
        explanation: {
          en: '`Object.getPrototypeOf(obj)` is the standard, safe way to inspect an object\'s `[[Prototype]]` link — it even works on `Object.create(null)` objects.',
          km: '`Object.getPrototypeOf(obj)` ជាវិធីសាស្ត្រស្តង់ដារ និងមានសុវត្ថិភាពសម្រាប់មើល `[[Prototype]]` របស់ Object រួមទាំង `Object.create(null)`។'
        },
        useCase: {
          en: 'Debugging prototype links and verifying inheritance chains safely.',
          km: 'ពិនិត្យតំណ Prototype និងផ្ទៀងផ្ទាត់ខ្សែសង្វាក់ Inheritance ដោយសុវត្ថិភាព។'
        },
        syntax: `const base = { tag: "mesh" };
const item = Object.create(base);
console.log(Object.getPrototypeOf(item) === base);
console.log(Object.getPrototypeOf(base) === Object.prototype);`,
        output: `true
true`,
        mistake: {
          bad: `item.__proto__ === base // legacy non-recommended accessor`,
          good: `Object.getPrototypeOf(item) === base // standard ES6+ method`
        },
        exercise: {
          en: 'Check whether `Object.getPrototypeOf([]) === Array.prototype` is true.',
          km: 'ពិនិត្យមើលថា `Object.getPrototypeOf([]) === Array.prototype` ជា true ឬទេ។'
        }
      },
      {
        num: '03',
        title: { en: 'Object.setPrototypeOf()', km: '០៣. Object.setPrototypeOf()' },
        terms: ['Object.setPrototypeOf', 'performance'],
        explanation: {
          en: '`Object.setPrototypeOf(obj, newProto)` dynamically changes an object\'s prototype after creation. Because mutating prototypes slows JS engine optimizations, prefer `Object.create()` at creation time.',
          km: '`Object.setPrototypeOf(obj, newProto)` ប្តូរ Prototype ក្រោយបង្កើត Object រួច។ ដោយសារវាធ្វើឱ្យ JS Engine ដើរយឺត គួរប្រើ `Object.create()` តាំងពីដំបូង។'
        },
        useCase: {
          en: 'Rare cases where an already-created object from external code must be linked to a prototype.',
          km: 'ករណីកម្រដែលត្រូវភ្ជាប់ Prototype ទៅ Object ដែលមានស្រាប់ពីកូដខាងក្រៅ។'
        },
        syntax: `const flyer = { fly() { return this.name + " flies"; } };
const drone = { name: "Scout" };
Object.setPrototypeOf(drone, flyer);
console.log(drone.fly());`,
        output: `Scout flies`,
        mistake: {
          bad: `// Calling Object.setPrototypeOf() inside a tight loop`,
          good: `// Create linked objects directly with Object.create(flyer)`
        },
        exercise: {
          en: 'Link a plain object `{ name: "Jet" }` to `flyer` and call `fly()`.',
          km: 'ភ្ជាប់ Object `{ name: "Jet" }` ទៅ `flyer` រួចហៅ `fly()`។'
        }
      },
      {
        num: '04',
        title: { en: '__proto__ vs prototype', km: '០៤. __proto__ ធៀបនឹង prototype' },
        terms: ['Fn.prototype', '__proto__', '[[Prototype]]'],
        explanation: {
          en: '`Fn.prototype` is a property on constructor functions defining what new instances inherit, whereas `__proto__` is a legacy accessor on instances pointing to their `[[Prototype]]`.',
          km: '`Fn.prototype` ជា Property លើ Constructor Function ចំណែក `__proto__` ជា Accessor ចាស់លើ Instance ដែលចង្អុលទៅ `[[Prototype]]`។'
        },
        useCase: {
          en: 'Understanding why `new Hero()` inherits from `Hero.prototype` while `hero.prototype` is `undefined`.',
          km: 'យល់មូលហេតុដែល `new Hero()` ទទួលមរតកពី `Hero.prototype` ប៉ុន្តែ `hero.prototype` ជា `undefined`។'
        },
        syntax: `function Hero(name) { this.name = name; }
const h = new Hero("Dara");
console.log(Object.getPrototypeOf(h) === Hero.prototype);
console.log(h.prototype);`,
        output: `true
undefined`,
        mistake: {
          bad: `const obj = {}; obj.prototype.x = 1; // TypeError: obj.prototype is undefined`,
          good: `function Widget() {} Widget.prototype.x = 1;`
        },
        exercise: {
          en: 'Verify `Object.getPrototypeOf(new Date()) === Date.prototype`.',
          km: 'ផ្ទៀងផ្ទាត់ `Object.getPrototypeOf(new Date()) === Date.prototype`។'
        }
      },
      {
        num: '05',
        title: { en: 'Prototype Chain', km: '០៥. ខ្សែសង្វាក់ Prototype' },
        terms: ['lookup chain', 'Object.prototype', 'null'],
        explanation: {
          en: 'When reading a property, JavaScript walks `child -> parent -> grandparent -> Object.prototype -> null`, stopping at the first match or returning `undefined` at `null`.',
          km: 'ពេលអាន Property នោះ JavaScript ដើរតាម `child -> parent -> grandparent -> Object.prototype -> null` ហើយឈប់ត្រង់កន្លែងរកឃើញដំបូង។'
        },
        useCase: {
          en: 'Building layered configuration defaults or multi-level object hierarchies.',
          km: 'បង្កើតការកំណត់តម្លៃដើមជាច្រើនថ្នាក់ ឬរចនាសម្ព័ន្ធ Object ជាជាន់។'
        },
        syntax: `const grand = { world: "JS3D" };
const parent = Object.create(grand);
parent.layer = "Scene";
const child = Object.create(parent);
child.name = "Cube";
console.log(child.name, child.layer, child.world);
console.log(Object.getPrototypeOf(Object.prototype));`,
        output: `Cube Scene JS3D
null`,
        mistake: {
          bad: `// Creating a circular prototype chain (throws TypeError: Cyclic __proto__ value)`,
          good: `// Keep prototype chains strictly acyclic and shallow (1-3 levels)`
        },
        exercise: {
          en: 'Build a 3-level chain (`app -> page -> card`) and read a property from `app` via `card`.',
          km: 'បង្កើតខ្សែសង្វាក់ ៣ ថ្នាក់ (`app -> page -> card`) រួចអាន Property ពី `app` តាម `card`។'
        }
      },
      {
        num: '06',
        title: { en: 'Constructor Functions', km: '០៦. Constructor Functions' },
        terms: ['new', 'Fn.prototype', 'shared methods'],
        explanation: {
          en: 'Constructor Functions invoked with `new` initialize own properties on `this` and attach shared methods to `Fn.prototype` so every instance reuses the exact same function reference.',
          km: 'Constructor Functions ដែលហៅដោយ `new` កំណត់ Own Properties លើ `this` និងដាក់ Method រួមលើ `Fn.prototype` ដើម្បីឱ្យគ្រប់ Instance ប្រើ Function តែមួយ។'
        },
        useCase: {
          en: 'Understanding legacy JS codebases and how ES6 Classes compile conceptually.',
          km: 'យល់ពីកូដ JavaScript ចាស់ៗ និងរបៀបដំណើរការខាងក្នុងរបស់ ES6 Class។'
        },
        syntax: `function Node(name) {
  this.name = name;
}
Node.prototype.label = function () {
  return "Node:" + this.name;
};
const a = new Node("A");
const b = new Node("B");
console.log(a.label(), a.label === b.label);`,
        output: `Node:A true`,
        mistake: {
          bad: `function Node(n) { this.label = () => n; } // duplicates function per instance`,
          good: `Node.prototype.label = function () { return this.name; }; // shared once`
        },
        exercise: {
          en: 'Write a `Point(x, y)` constructor with a shared `Point.prototype.sum()` method.',
          km: 'សរសេរ Constructor `Point(x, y)` ដែលមាន Method រួម `Point.prototype.sum()`។'
        }
      },
      {
        num: '07',
        title: { en: 'Object.create()', km: '០៧. Object.create()' },
        terms: ['Object.create', 'delegation'],
        explanation: {
          en: '`Object.create(proto)` directly produces a new empty object whose `[[Prototype]]` is `proto`, offering clean prototypal inheritance without needing a constructor function.',
          km: '`Object.create(proto)` បង្កើត Object ថ្មីដែលភ្ជាប់ផ្ទាល់ទៅ `proto` ដោយមិនចាំបាច់បង្កើត Constructor Function។'
        },
        useCase: {
          en: 'Factory functions and OLOO (Objects Linked to Other Objects) patterns.',
          km: 'Factory Functions និងលំនាំ OLOO (Objects Linked to Other Objects)។'
        },
        syntax: `const cameraProto = {
  zoomInfo() { return "FOV " + this.fov; }
};
const cam = Object.create(cameraProto);
cam.fov = 60;
console.log(cam.zoomInfo());`,
        output: `FOV 60`,
        mistake: {
          bad: `Object.create() // TypeError: prototype must be an object or null`,
          good: `Object.create(cameraProto) // or Object.create(null)`
        },
        exercise: {
          en: 'Use `Object.create()` to build two cameras with different `fov` values sharing `zoomInfo()`.',
          km: 'ប្រើ `Object.create()` បង្កើតកាមេរ៉ា ២ ដែលមាន `fov` ខុសគ្នា តែប្រើ `zoomInfo()` រួមគ្នា។'
        }
      },
      {
        num: '08',
        title: { en: 'Property Inheritance & Shadowing', km: '០៨. ការទទួលមរតក Property និង Shadowing' },
        terms: ['shadowing', 'delete', 'fallback'],
        explanation: {
          en: 'Reading a property falls back to the prototype, while assigning `child.prop = val` creates an own property that shadows the prototype value. Deleting `child.prop` reveals the prototype value again.',
          km: 'ការអានទាញពី Prototype ប៉ុន្តែការសរសេរ `child.prop = val` បង្កើត Own Property បាំង (Shadow) Prototype។ ការលុប `delete child.prop` បង្ហាញតម្លៃ Prototype វិញ។'
        },
        useCase: {
          en: 'Per-user overrides on top of shared default theme or app settings.',
          km: 'ការកំណត់ផ្ទាល់ខ្លួនរបស់អ្នកប្រើពីលើការកំណត់ដើមរួមរបស់កម្មវិធី។'
        },
        syntax: `const defaults = { theme: "dark" };
const user = Object.create(defaults);
console.log(user.theme);
user.theme = "light";
console.log(user.theme, defaults.theme);
delete user.theme;
console.log(user.theme);`,
        output: `dark
light dark
dark`,
        mistake: {
          bad: `// Assuming delete user.theme deletes defaults.theme too`,
          good: `// delete only removes own properties on user; defaults.theme stays intact`
        },
        exercise: {
          en: 'Shadow `defaults.lang = "en"` with `user.lang = "km"`, then delete `user.lang`.',
          km: 'Shadow `defaults.lang = "en"` ដោយ `user.lang = "km"` រួចលុប `user.lang`។'
        }
      },
      {
        num: '09',
        title: { en: 'Method Inheritance & this Binding', km: '០៩. ការទទួលមរតក Method និង this' },
        terms: ['this', 'dynamic binding', 'method call'],
        explanation: {
          en: 'When an inherited method is called on a child (`sokha.greet()`), `this` always points to the child object before the dot — never to the prototype where the method lives.',
          km: 'ពេលហៅ Method ដែលទទួលមរតកលើកូន (`sokha.greet()`) នោះ `this` តែងចង្អុលទៅ Object កូនជានិច្ច មិនមែន Prototype មេទេ។'
        },
        useCase: {
          en: 'Letting one shared prototype method operate on each instance\'s own fields.',
          km: 'ឱ្យ Method រួមតែមួយដំណើរការលើទិន្នន័យផ្ទាល់ខ្លួនរបស់ Object នីមួយៗ។'
        },
        syntax: `const userProto = {
  greet() { return "Hi, " + this.name + "!"; }
};
const sokha = Object.create(userProto);
sokha.name = "Sokha";
console.log(sokha.greet());`,
        output: `Hi, Sokha!`,
        mistake: {
          bad: `const userProto = { greet: () => "Hi, " + this.name }; // arrow breaks this!`,
          good: `const userProto = { greet() { return "Hi, " + this.name; } };`
        },
        exercise: {
          en: 'Add a `farewell()` method to `userProto` and call it on two different user objects.',
          km: 'បន្ថែម Method `farewell()` លើ `userProto` រួចហៅលើ User Object ២ ផ្សេងគ្នា។'
        }
      },
      {
        num: '10',
        title: { en: 'Prototype Inheritance vs Class Inheritance', km: '១០. Prototype ធៀបនឹង Class Inheritance' },
        terms: ['class', 'syntactic sugar', 'Class.prototype'],
        explanation: {
          en: 'ES6 `class` syntax is built directly on prototypes: `typeof Box === "function"` and `Object.getPrototypeOf(new Box()) === Box.prototype`. Classes add strict-mode guardrails, `super`, and `#private` fields.',
          km: 'ES6 `class` ត្រូវបានបង្កើតលើ Prototype ផ្ទាល់៖ `typeof Box === "function"` និង `Object.getPrototypeOf(new Box()) === Box.prototype`។'
        },
        useCase: {
          en: 'Choosing `class` for structured domain models while understanding prototype delegation underneath.',
          km: 'ជ្រើសប្រើ `class` សម្រាប់គំរូទិន្នន័យធំៗ ដោយយល់ច្បាស់ពី Prototype ខាងក្រោម។'
        },
        syntax: `class Box {
  constructor(w) { this.w = w; }
  area() { return this.w * this.w; }
}
const b = new Box(4);
console.log(typeof Box);
console.log(Object.getPrototypeOf(b) === Box.prototype);
console.log(b.area());`,
        output: `function
true
16`,
        mistake: {
          bad: `// Assuming JavaScript classes copy methods into every instance like C++/Java`,
          good: `// Class methods live on ClassName.prototype and are delegated via [[Prototype]]`
        },
        exercise: {
          en: 'Create a class `Circle` and confirm `Object.hasOwn(new Circle(), "area")` is `false`.',
          km: 'បង្កើត Class `Circle` រួចផ្ទៀងផ្ទាត់ថា `Object.hasOwn(new Circle(), "area")` ជា `false`។'
        }
      },
      {
        num: '11',
        title: { en: 'Method Overriding', km: '១១. Method Overriding លើ Prototype' },
        terms: ['override', 'Function.prototype.call'],
        explanation: {
          en: 'Defining a method with the same name on a child object or child prototype overrides the parent version. You can still invoke the parent method with `parent.fn.call(this)`.',
          km: 'ការបង្កើត Method ឈ្មោះដូចគ្នាលើកូននឹង Override របស់មេ។ អ្នកអាចហៅកូដមេមកប្រើវិញដោយ `parent.fn.call(this)`។'
        },
        useCase: {
          en: 'Specializing shared behavior for a specific object or subtype without breaking siblings.',
          km: 'ប្តូរមុខងារពិសេសសម្រាប់ Object ឬប្រភេទកូនមួយ ដោយមិនប៉ះពាល់ Object ផ្សេង។'
        },
        syntax: `const base = {
  describe() { return "Item:" + this.name; }
};
const special = Object.create(base);
special.name = "Gem";
special.describe = function () {
  return base.describe.call(this) + " [Rare]";
};
console.log(special.describe());`,
        output: `Item:Gem [Rare]`,
        mistake: {
          bad: `base.describe() // inside override without .call(this), this === base!`,
          good: `base.describe.call(this) // forwards the child instance as this`
        },
        exercise: {
          en: 'Override `describe()` on a child object to append `" [VIP]"` to `base.describe.call(this)`.',
          km: 'Override `describe()` លើ Object កូន ដើម្បីបន្ថែម `" [VIP]"` ពីក្រោយ `base.describe.call(this)`។'
        }
      },
      {
        num: '12',
        title: { en: 'hasOwnProperty()', km: '១២. hasOwnProperty()' },
        terms: ['hasOwnProperty', 'own property'],
        explanation: {
          en: '`obj.hasOwnProperty(key)` checks whether `key` exists directly on `obj` rather than on its prototype chain. Be careful: it throws on `Object.create(null)` objects.',
          km: '`obj.hasOwnProperty(key)` ពិនិត្យថា `key` ស្ថិតលើ `obj` ផ្ទាល់ឬទេ ប៉ុន្តែវានឹង Error លើ `Object.create(null)`។'
        },
        useCase: {
          en: 'Reading older codebases or environments prior to ES2022.',
          km: 'អានកូដចាស់ៗ ឬបរិស្ថានមុន ES2022។'
        },
        syntax: `const proto = { shared: 1 };
const obj = Object.create(proto);
obj.own = 2;
console.log(obj.hasOwnProperty("own"), obj.hasOwnProperty("shared"));`,
        output: `true false`,
        mistake: {
          bad: `Object.create(null).hasOwnProperty("a") // TypeError: not a function`,
          good: `Object.hasOwn(Object.create(null), "a") // safe ES2022 alternative`
        },
        exercise: {
          en: 'Test `hasOwnProperty("toString")` on `{}` and explain why it returns `false`.',
          km: 'សាកល្បង `hasOwnProperty("toString")` លើ `{}` ហើយពន្យល់មូលហេតុដែលវាត្រឡប់ `false`។'
        }
      },
      {
        num: '13',
        title: { en: 'Object.hasOwn() (ES2022)', km: '១៣. Object.hasOwn() (ES2022)' },
        terms: ['Object.hasOwn', 'ES2022', 'safe check'],
        explanation: {
          en: '`Object.hasOwn(obj, prop)` is the modern static replacement for `hasOwnProperty()`. It works safely even on null-prototype dictionaries or objects that shadow `hasOwnProperty`.',
          km: '`Object.hasOwn(obj, prop)` ជា Static Method ទំនើបជំនួស `hasOwnProperty()` ដែលដំណើរការដោយសុវត្ថិភាពសូម្បីលើ `Object.create(null)`។'
        },
        useCase: {
          en: 'All modern own-property checks in ES2022+ apps.',
          km: 'រាល់ការពិនិត្យ Own Property ក្នុងកម្មវិធី JavaScript ទំនើប។'
        },
        syntax: `const dict = Object.create(null);
dict.id = 42;
console.log(Object.hasOwn(dict, "id"));
console.log(Object.hasOwn(dict, "toString"));`,
        output: `true
false`,
        mistake: {
          bad: `dict.hasOwn("id") // TypeError: hasOwn is a static method on Object`,
          good: `Object.hasOwn(dict, "id")`
        },
        exercise: {
          en: 'Use `Object.hasOwn()` to filter only own keys from a prototype-linked object.',
          km: 'ប្រើ `Object.hasOwn()` ដើម្បីច្រោះយកតែ Own Keys ពី Object ដែលភ្ជាប់ Prototype។'
        }
      },
      {
        num: '14',
        title: { en: 'instanceof Operator', km: '១៤. សញ្ញាប្រមាណវិធី instanceof' },
        terms: ['instanceof', 'Constructor.prototype'],
        explanation: {
          en: '`obj instanceof Fn` checks whether `Fn.prototype` appears anywhere along `obj`\'s prototype chain — so an instance of a subclass is `instanceof` both the child and parent constructors.',
          km: '`obj instanceof Fn` ពិនិត្យថា `Fn.prototype` មានក្នុងខ្សែសង្វាក់ Prototype របស់ `obj` ឬទេ។'
        },
        useCase: {
          en: 'Runtime type guards for custom constructors, classes, `Error`, `Date`, or `Array`.',
          km: 'ពិនិត្យប្រភេទ Object ពេលកូដកំពុងដំណើរការ ដូចជា Class, `Error`, `Date` ឬ `Array`។'
        },
        syntax: `function Shape(name) { this.name = name; }
const s = new Shape("Cube");
console.log(s instanceof Shape);
console.log(s instanceof Object);
console.log([] instanceof Array);`,
        output: `true
true
true`,
        mistake: {
          bad: `const obj = Object.create(shapeProto); obj instanceof shapeProto // TypeError`,
          good: `shapeProto.isPrototypeOf(obj) // use isPrototypeOf for plain prototypes`
        },
        exercise: {
          en: 'Verify `new Date() instanceof Date` and `new Date() instanceof Object`.',
          km: 'ផ្ទៀងផ្ទាត់ `new Date() instanceof Date` និង `new Date() instanceof Object`។'
        }
      },
      {
        num: '15',
        title: { en: 'Prototype Pollution & Security', km: '១៥. Prototype Pollution និងសុវត្ថិភាព' },
        terms: ['security', '__proto__', 'allowlist'],
        explanation: {
          en: 'Prototype Pollution occurs when untrusted input sets `__proto__`, `constructor`, or `prototype` on objects, injecting malicious properties globally via `Object.prototype`. Always block those keys or use `Map`.',
          km: 'Prototype Pollution កើតឡើងពេលទិន្នន័យខាងក្រៅកែ `__proto__`, `constructor` ឬ `prototype` ធ្វើឱ្យប៉ះពាល់គ្រប់ Object។ ត្រូវទប់ស្កាត់ Key ទាំងនោះ ឬប្រើ `Map`។'
        },
        useCase: {
          en: 'Safely merging JSON payloads, query parameters, or user-submitted config objects.',
          km: 'បញ្ចូលទិន្នន័យ JSON ឬការកំណត់ពីអ្នកប្រើប្រាស់ដោយសុវត្ថិភាព។'
        },
        syntax: `const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);
function safeSet(obj, key, val) {
  if (FORBIDDEN.has(key)) return "BLOCKED";
  obj[key] = val;
  return "OK";
}
const target = {};
console.log(safeSet(target, "__proto__", { admin: true }));
console.log(safeSet(target, "role", "viewer"), target.role);`,
        output: `BLOCKED
OK viewer`,
        mistake: {
          bad: `function merge(dst, src) { for (const k in src) dst[k] = src[k]; } // unsafe`,
          good: `// Skip "__proto__", "constructor", "prototype" and check Object.hasOwn(src, k)`
        },
        exercise: {
          en: 'Test `safeSet(target, "constructor", {})` and confirm it returns `"BLOCKED"`.',
          km: 'សាកល្បង `safeSet(target, "constructor", {})` ហើយបញ្ជាក់ថាវាត្រឡប់ `"BLOCKED"`។'
        }
      },
      {
        num: '16',
        title: { en: 'Object.create(null) Dictionaries', km: '១៦. Object.create(null) សម្រាប់ Dictionary' },
        terms: ['null prototype', 'dictionary', 'collision-free'],
        explanation: {
          en: '`Object.create(null)` creates a completely bare object with no `Object.prototype` link, so keys like `"toString"` or `"constructor"` never collide with inherited methods.',
          km: '`Object.create(null)` បង្កើត Object ទទេស្អាតដែលគ្មាន `Object.prototype` ដូច្នេះ Key ដូចជា `"toString"` មិនប៉ះទង្គិចនឹង Method ដើមឡើយ។'
        },
        useCase: {
          en: 'Lookup tables, caches, and token counters keyed by arbitrary user strings.',
          km: 'តារាងស្វែងរក, Cache និងការរាប់ពាក្យដែលប្រើ Key ពីអ្នកប្រើប្រាស់។'
        },
        syntax: `const safeDict = Object.create(null);
safeDict.toString = "safe value";
console.log(Object.getPrototypeOf(safeDict));
console.log(safeDict.toString);`,
        output: `null
safe value`,
        mistake: {
          bad: `const d = {}; if (d["toString"]) ... // truthy even when empty!`,
          good: `const d = Object.create(null); // or use new Map()`
        },
        exercise: {
          en: 'Create a null-prototype dictionary and verify `("valueOf" in dict)` is `false`.',
          km: 'បង្កើត Dictionary ដោយ `Object.create(null)` រួចផ្ទៀងផ្ទាត់ `("valueOf" in dict)` ជា `false`។'
        }
      },
      {
        num: '17',
        title: { en: 'isPrototypeOf() Chain Check', km: '១៧. ការពិនិត្យដោយ isPrototypeOf()' },
        terms: ['isPrototypeOf', 'prototype chain'],
        explanation: {
          en: '`proto.isPrototypeOf(child)` tests whether `proto` exists anywhere in `child`\'s prototype chain — ideal when working with `Object.create()` where no constructor function exists.',
          km: '`proto.isPrototypeOf(child)` ពិនិត្យផ្ទាល់ថា `proto` ស្ថិតក្នុងខ្សែសង្វាក់ Prototype របស់ `child` ឬទេ ដោយមិនត្រូវការ Constructor។'
        },
        useCase: {
          en: 'Checking lineage between plain prototype objects created with `Object.create()`.',
          km: 'ផ្ទៀងផ្ទាត់ទំនាក់ទំនងរវាង Object ដែលបង្កើតដោយ `Object.create()`។'
        },
        syntax: `const base = { kind: "Entity" };
const mid = Object.create(base);
const leaf = Object.create(mid);
console.log(mid.isPrototypeOf(leaf));
console.log(base.isPrototypeOf(leaf));`,
        output: `true
true`,
        mistake: {
          bad: `leaf.isPrototypeOf(base) // reversed arguments -> false`,
          good: `base.isPrototypeOf(leaf) // parentProto.isPrototypeOf(child)`
        },
        exercise: {
          en: 'Check `Object.prototype.isPrototypeOf({})` vs `Object.prototype.isPrototypeOf(Object.create(null))`.',
          km: 'ប្រៀបធៀប `Object.prototype.isPrototypeOf({})` ជាមួយ `Object.prototype.isPrototypeOf(Object.create(null))`។'
        }
      },
      {
        num: '18',
        title: { en: 'for...in vs Object.keys()', km: '១៨. for...in ធៀបនឹង Object.keys()' },
        terms: ['Object.keys', 'for...in', 'enumerable'],
        explanation: {
          en: '`Object.keys(obj)` returns only own enumerable property names, whereas `for...in` iterates over both own AND inherited enumerable properties along the chain.',
          km: '`Object.keys(obj)` ត្រឡប់តែ Own Keys ប៉ុណ្ណោះ ចំណែក `for...in` ដើររាប់ទាំង Own និង Inherited Keys។'
        },
        useCase: {
          en: 'Avoiding unexpected inherited keys when serializing or rendering object fields.',
          km: 'ជៀសវាងការបង្ហាញ Inherited Keys ដោយចៃដន្យពេលបម្លែង ឬបង្ហាញទិន្នន័យ។'
        },
        syntax: `const parent = { inheritedKey: 1 };
const child = Object.create(parent);
child.ownKey = 2;
const allKeys = [];
for (const k in child) allKeys.push(k);
console.log("Object.keys:", Object.keys(child).join(","));
console.log("for...in:", allKeys.join(","));`,
        output: `Object.keys: ownKey
for...in: ownKey,inheritedKey`,
        mistake: {
          bad: `for (const k in obj) { result.push(k); } // leaks inherited keys`,
          good: `for (const k of Object.keys(obj)) { result.push(k); }`
        },
        exercise: {
          en: 'Compare `Object.keys(child)` and `for...in` on an object with 2 own and 2 inherited keys.',
          km: 'ប្រៀបធៀប `Object.keys(child)` និង `for...in` លើ Object ដែលមាន ២ Own និង ២ Inherited Keys។'
        }
      },
      {
        num: '19',
        title: { en: 'Built-in Prototypes', km: '១៩. Built-in Prototypes របស់ JavaScript' },
        terms: ['Array.prototype', 'Function.prototype', 'Object.prototype'],
        explanation: {
          en: 'Built-in types (`Array`, `Function`, `Date`, `String`) inherit their methods from `Array.prototype`, `Function.prototype`, etc., which all inherit from `Object.prototype` -> `null`.',
          km: 'ប្រភេទទិន្នន័យដើម (`Array`, `Function`, `Date`, `String`) សុទ្ធតែទទួល Method ពី Prototype របស់វា ហើយបន្តទៅ `Object.prototype` -> `null`។'
        },
        useCase: {
          en: 'Understanding where `.map()`, `.toISOString()`, and `.toString()` actually come from.',
          km: 'យល់ពីប្រភពពិតប្រាកដនៃ Method `.map()`, `.toISOString()` និង `.toString()`។'
        },
        syntax: `const nums = [1, 2, 3];
console.log(Object.getPrototypeOf(nums) === Array.prototype);
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);
console.log(Object.hasOwn(nums, "map"));`,
        output: `true
true
false`,
        mistake: {
          bad: `Object.prototype.custom = 1; // pollutes every object & breaks for...in`,
          good: `// Never mutate built-in prototypes; write standalone helper functions`
        },
        exercise: {
          en: 'Trace the prototype chain of a function `function f(){}` up to `null`.',
          km: 'តាមដានខ្សែសង្វាក់ Prototype របស់ Function `function f(){}` រហូតដល់ `null`។'
        }
      },
      {
        num: '20',
        title: { en: 'Real-World Pattern: Shared Methods for 3D Entities', km: '២០. ការអនុវត្តជាក់ស្តែង៖ ចែករំលែក Method សម្រាប់ 3D Entities' },
        terms: ['memory efficiency', '3D scene', 'delegation'],
        explanation: {
          en: 'In 3D scenes and games with hundreds of meshes, storing per-entity coordinates as own properties while keeping `move()` and `describe()` on one shared prototype saves significant memory.',
          km: 'ក្នុងឈុត 3D ឬហ្គេមដែលមាន Object រាប់រយ ការរក្សាទីតាំងជា Own Properties និងដាក់ `move()` លើ Prototype រួមតែមួយ ជួយសន្សំ RAM និងបង្កើនល្បឿន។'
        },
        useCase: {
          en: 'Game engines, particle systems, and Three.js entity pools.',
          km: 'ម៉ាស៊ីនហ្គេម, ប្រព័ន្ធ Particle និង Three.js Entity Pools។'
        },
        syntax: `function MeshNode(id, x) {
  this.id = id;
  this.x = x;
}
MeshNode.prototype.move = function (dx) {
  this.x += dx;
  return this.id + "@x=" + this.x;
};
const m1 = new MeshNode("M1", 0);
const m2 = new MeshNode("M2", 10);
console.log(m1.move(3), m2.move(-2), m1.move === m2.move);`,
        output: `M1@x=3 M2@x=8 true`,
        mistake: {
          bad: `// Creating a fresh move() closure inside constructor for 10,000 particles`,
          good: `// Put move() once on MeshNode.prototype so all 10,000 share one function`
        },
        exercise: {
          en: 'Add `MeshNode.prototype.reset()` that resets `this.x = 0` and verify `m1.reset === m2.reset`.',
          km: 'បន្ថែម `MeshNode.prototype.reset()` ដើម្បីកំណត់ `this.x = 0` រួចផ្ទៀងផ្ទាត់ `m1.reset === m2.reset`។'
        }
      }
    ]
  },
  'stage-17': {
    id: 'stage-17',
    stageNumber: '17',
    category: 'data',
    dataVisualizer: 'proxy',
    duration: { en: '40 min', km: '៤០ នាទី' },
    title: {
      en: 'Stage 17: JavaScript Proxy & Reflect',
      km: 'ដំណាក់កាលទី ១៧៖ Proxy និង Reflect ក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Understand how `new Proxy(target, handler)` intercepts fundamental object operations (`get`, `set`, `has`, `deleteProperty`, `ownKeys`, `apply`, `construct`, and prototype/descriptor traps).',
        'Use the `Reflect` API (`Reflect.get`, `Reflect.set`, `Reflect.has`, `Reflect.deleteProperty`, `Reflect.ownKeys`) to forward default behavior safely and consistently inside Proxy traps.',
        'Respect Proxy Invariants and build practical validation, private-field protection, and reactive/observable objects.',
        'Trace the full execution pipeline (User Operation -> Proxy -> Handler Trap -> Reflect -> Target -> Result) live in the 3D Proxy Explorer.'
      ],
      km: [
        'យល់ពីរបៀបដែល `new Proxy(target, handler)` ចាប់យកប្រតិបត្តិការ Object (`get`, `set`, `has`, `deleteProperty`, `ownKeys`, `apply`, `construct` និង Trap ផ្សេងៗ)។',
        'ប្រើ `Reflect` API (`Reflect.get`, `Reflect.set`, `Reflect.has`, `Reflect.deleteProperty`, `Reflect.ownKeys`) ដើម្បីបញ្ជូនប្រតិបត្តិការដើមដោយសុវត្ថិភាពក្នុង Proxy Trap។',
        'គោរព Proxy Invariants និងបង្កើតការផ្ទៀងផ្ទាត់ទិន្នន័យ (Validation), ការការពារទិន្នន័យ និង Observable Objects ប្រើបានជាក់ស្តែង។',
        'តាមដានផ្លូវដំណើរការ (User Op -> Proxy -> Handler Trap -> Reflect -> Target -> Result) ក្នុងឈុត 3D Three.js។'
      ]
    },
    concept: {
      en: 'A JavaScript **Proxy** wraps a **target** object inside a transparent control layer defined by a **handler** object. Whenever code reads, writes, checks (`in`), deletes, or calls the proxy, JavaScript runs the matching **trap** method on the handler instead of touching the target directly. **Reflect** is a built-in companion object providing static methods (`Reflect.get`, `Reflect.set`, `Reflect.has`, `Reflect.deleteProperty`, `Reflect.ownKeys`, etc.) that mirror every Proxy trap 1-to-1 — letting your trap add validation, logging, or protection and then cleanly delegate the real operation to the target.',
      km: '**Proxy** ក្នុង JavaScript រុំព័ទ្ធ **target** Object ដោយស្រទាប់ត្រួតពិនិត្យដែលកំណត់ដោយ **handler** Object។ ពេលកូដអាន សរសេរ ពិនិត្យ (`in`) ឬលុបលើ Proxy នោះ JavaScript រត់ **trap** ក្នុង handler មុននឹងប៉ះ target។ ចំណែក **Reflect** ជា Object ភ្ជាប់មកស្រាប់ដែលមាន Static Methods (`Reflect.get`, `Reflect.set`, `Reflect.has`, `Reflect.deleteProperty`, `Reflect.ownKeys`) ត្រូវគ្នា ១ ទល់ ១ ជាមួយគ្រប់ Trap ដើម្បីបញ្ជូនប្រតិបត្តិការដើមទៅ target ដោយសុវត្ថិភាព។'
    },
    khmerExplanation:
      'សូមគិតថា Proxy ដូចជា «សន្តិសុខ» ឈរនៅមុខទ្វារឃ្លាំង (Target Object)៖ (១) ពេលអ្នកប្រើចង់អាន ឬកែទិន្នន័យលើ Proxy សំណើត្រូវឆ្លងកាត់ Handler Trap (`get`, `set`, `has`, `deleteProperty`) ជាមុន។ (២) ក្នុង Trap អ្នកអាចពិនិត្យលក្ខខណ្ឌ ឧទាហរណ៍ ហាមកែ `_secret` ឬពិនិត្យថា `scale` ត្រូវតែជាលេខវិជ្ជមាន។ (៣) បើត្រឹមត្រូវ អ្នកហៅ `Reflect.set(target, prop, value, receiver)` ដើម្បីអនុវត្តលើ Target ពិតប្រាកដ ហើយត្រឡប់ `true`។ នេះហើយជាមូលដ្ឋាននៃប្រព័ន្ធ Reactive ដូច Vue 3!',
    terms: [
      {
        term: 'Proxy & Target',
        en: 'The `target` is the original object being wrapped; the `Proxy` is the wrapper returned by `new Proxy(target, handler)` that intercepts operations.',
        km: '`target` ជា Object ដើម; ចំណែក `Proxy` ជាស្រទាប់រុំដែលត្រឡប់ពី `new Proxy(target, handler)` សម្រាប់ចាប់ប្រតិបត្តិការ។'
      },
      {
        term: 'Handler & Trap',
        en: 'The `handler` is an object containing optional methods called `traps` (`get`, `set`, `has`, `deleteProperty`, etc.) that customize JS internal operations.',
        km: '`handler` ជា Object ផ្ទុក Method ហៅថា `traps` (`get`, `set`, `has`, `deleteProperty`) សម្រាប់គ្រប់គ្រងប្រតិបត្តិការផ្ទៃក្នុង។'
      },
      {
        term: 'Reflect API',
        en: 'Built-in non-constructible object whose methods (`Reflect.get`, `Reflect.set`, etc.) match every Proxy trap and return clean booleans/values.',
        km: 'Object ដើមរបស់ JavaScript ដែលមាន Method ត្រូវគ្នានឹងគ្រប់ Proxy Trap និងត្រឡប់លទ្ធផល Boolean ឬតម្លៃបានស្អាត។'
      },
      {
        term: 'receiver Parameter',
        en: 'The 3rd arg of `get` / 4th arg of `set` representing the original proxy or inheriting object, passed to `Reflect.get/set` so getters keep the right `this`.',
        km: 'ប៉ារ៉ាម៉ែត្រ `receiver` តំណាងឱ្យ Proxy ឬ Object កូន ដែលបញ្ជូនទៅ `Reflect.get/set` ដើម្បីឱ្យ getter រក្សា `this` ត្រឹមត្រូវ។'
      },
      {
        term: 'Proxy Invariants',
        en: 'Language-enforced rules that traps must obey (e.g., a `get` trap cannot lie about a non-writable, non-configurable property) or JavaScript throws a `TypeError`.',
        km: 'ច្បាប់តឹងរ៉ឹងរបស់ JavaScript ដែល Trap ត្រូវតែគោរព (ឧ. មិនអាចកែលទ្ធផល Property ដែល non-writable & non-configurable) បើមិនដូច្នោះទេនឹង Throw `TypeError`។'
      },
      {
        term: 'Observable / Reactive Object',
        en: 'A Proxy-wrapped object that automatically triggers a callback or UI update whenever properties are read, modified, or deleted.',
        km: 'Object ដែលរុំដោយ Proxy ហើយរត់ Callback ឬធ្វើបច្ចុប្បន្នភាព UI ស្វ័យប្រវត្តិរាល់ពេលមានការកែប្រែទិន្នន័យ។'
      }
    ],
    syntax: `const target = { name: 'cubeA', scale: 1.2, _secret: 'KEY-17' };

const handler = {
  get(t, prop, receiver) {
    if (String(prop).startsWith('_')) return '[REDACTED]';
    return prop in t ? Reflect.get(t, prop, receiver) : 'N/A';
  },
  set(t, prop, value, receiver) {
    if (prop === 'scale' && (typeof value !== 'number' || value <= 0)) {
      throw new TypeError('scale must be a positive number');
    }
    return Reflect.set(t, prop, value, receiver);
  },
  has(t, prop) {
    return String(prop).startsWith('_') ? false : Reflect.has(t, prop);
  }
};

const proxy = new Proxy(target, handler);`,
    starterCode: `// Stage 17: JavaScript Proxy & Reflect + Live 3D Flow Sync
const target = { name: "cubeA", scale: 1.2, role: "3D-Mesh", _secret: "KEY-17" };

const proxy = new Proxy(target, {
  get(t, prop, receiver) {
    if (String(prop).startsWith("_")) return "[REDACTED]";
    return prop in t ? Reflect.get(t, prop, receiver) : "N/A";
  },
  set(t, prop, value, receiver) {
    if (prop === "scale" && (typeof value !== "number" || value <= 0)) {
      throw new TypeError("scale must be positive");
    }
    return Reflect.set(t, prop, value, receiver);
  },
  has(t, prop) {
    if (String(prop).startsWith("_")) return false;
    return Reflect.has(t, prop);
  },
  deleteProperty(t, prop) {
    if (prop === "_secret") return false;
    return Reflect.deleteProperty(t, prop);
  }
});

console.log("name:", proxy.name);
console.log("_secret:", proxy._secret);
console.log("missing:", proxy.missing);
console.log("has _secret:", "_secret" in proxy);
proxy.scale = 2.0;
console.log("updated scale:", proxy.scale);

sceneAPI.syncProxy({
  accessMode: "proxy",
  activeTraps: ["get", "set", "has", "deleteProperty"],
  lastOp: "set",
  lastKey: "scale",
  lastResult: "set('scale', 2) -> OK",
  lastBlocked: false,
  target: { name: target.name, scale: target.scale, role: target.role, _secret: target._secret },
  log: [
    "User Op: proxy.scale = 2.0",
    "Proxy -> Handler.set('scale', 2) -> validated!",
    "Reflect.set(target, 'scale', 2) -> true"
  ]
});`,
    expectedOutput: `name: cubeA
_secret: [REDACTED]
missing: N/A
has _secret: false
updated scale: 2`,
    steps: {
      en: [
        'Create a plain `target` object holding public properties (`name`, `scale`, `role`) and a private `_secret` key.',
        'Wrap `target` in `new Proxy(target, handler)` with `get`, `set`, `has`, and `deleteProperty` traps.',
        'Mask `_`-prefixed reads and return `"N/A"` for missing properties in `get`, delegating normal reads to `Reflect.get()`.',
        'Validate `scale` in `set` before forwarding to `Reflect.set()`, and hide `_secret` in `has` via `Reflect.has()`.',
        'Verify that updating `proxy.scale = 2.0` mutates `target.scale` cleanly through the Reflect layer.',
        'Sync the Proxy -> Handler -> Reflect -> Target execution pipeline to the 3D Explorer via `sceneAPI.syncProxy(...)`.'
      ],
      km: [
        'បង្កើត `target` Object ដែលមាន Property សាធារណៈ (`name`, `scale`, `role`) និង `_secret`។',
        'រុំ `target` ដោយ `new Proxy(target, handler)` ដែលមាន Trap `get`, `set`, `has` និង `deleteProperty`។',
        'លាក់តម្លៃ `_secret` និងត្រឡប់ `"N/A"` សម្រាប់ Key ដែលគ្មានក្នុង `get` ដោយប្រើ `Reflect.get()`។',
        'ផ្ទៀងផ្ទាត់ `scale` ក្នុង `set` មុនបញ្ជូនទៅ `Reflect.set()` និងលាក់ `_secret` ក្នុង `has` ដោយ `Reflect.has()`។',
        'បញ្ជាក់ថាការកែ `proxy.scale = 2.0` ធ្វើបច្ចុប្បន្នភាព `target.scale` តាម Reflect បានត្រឹមត្រូវ។',
        'បញ្ជូនផ្លូវដំណើរការ Proxy -> Handler -> Reflect -> Target ទៅឈុត 3D តាម `sceneAPI.syncProxy(...)`។'
      ]
    },
    mistakes: [
      {
        title: {
          en: 'Forgetting to return `true` from the `set` or `deleteProperty` trap',
          km: 'ភ្លេច `return true` ក្នុង `set` ឬ `deleteProperty` Trap'
        },
        wrong: `const p = new Proxy({}, {
  set(t, k, v) { t[k] = v; } // returns undefined (falsy) -> TypeError in strict mode!
});`,
        right: `const p = new Proxy({}, {
  set(t, k, v, receiver) { return Reflect.set(t, k, v, receiver); }
});`,
        explanation: {
          en: 'In strict mode (and ES modules), returning a falsy value from `set` or `deleteProperty` throws a `TypeError`. Returning `Reflect.set(...)` handles the boolean return automatically.',
          km: 'ក្នុង Strict Mode ការមិនត្រឡប់ `true` ពី `set` ឬ `deleteProperty` នឹង Throw `TypeError`។ ការប្រើ `return Reflect.set(...)` ដោះស្រាយបញ្ហានេះស្វ័យប្រវត្តិ។'
        }
      },
      {
        title: {
          en: 'Mutating `target` directly and expecting Proxy traps to fire',
          km: 'កែប្រែ `target` ផ្ទាល់ ហើយរំពឹងថា Proxy Trap នឹងដំណើរការ'
        },
        wrong: `const target = { count: 0 };
const proxy = new Proxy(target, { set(t, k, v) { console.log("changed"); return Reflect.set(t, k, v); } });
target.count = 5; // trap NEVER fires!`,
        right: `proxy.count = 5; // always interact through the proxy reference`,
        explanation: {
          en: 'A Proxy only intercepts operations performed on the `proxy` reference itself. Direct writes to `target` bypass all traps.',
          km: 'Proxy ចាប់យកតែប្រតិបត្តិការដែលធ្វើលើ `proxy` ប៉ុណ្ណោះ។ ការកែ `target` ផ្ទាល់នឹងរំលង Trap ទាំងអស់។'
        }
      },
      {
        title: {
          en: 'Using `target[prop]` instead of `Reflect.get(target, prop, receiver)` with getters',
          km: 'ប្រើ `target[prop]` ជំនួស `Reflect.get(target, prop, receiver)` ពេលមាន Getter'
        },
        wrong: `get(target, prop) {
  return target[prop]; // breaks 'this' inside inherited getters!
}`,
        right: `get(target, prop, receiver) {
  return Reflect.get(target, prop, receiver); // preserves proxy/child receiver
}`,
        explanation: {
          en: 'If a getter on `target` reads `this.otherProp`, `target[prop]` binds `this` to `target` (bypassing traps). Passing `receiver` to `Reflect.get` keeps `this` bound to the proxy.',
          km: 'បើ Getter លើ `target` អាន `this.otherProp` នោះ `target[prop]` នឹងរំលង Proxy។ ការបញ្ជូន `receiver` ទៅ `Reflect.get` រក្សា `this` ជា Proxy។'
        }
      },
      {
        title: {
          en: 'Violating Proxy Invariants on frozen or non-configurable properties',
          km: 'ល្មើស Proxy Invariants លើ Property ដែល Frozen ឬ Non-configurable'
        },
        wrong: `const frozen = Object.freeze({ x: 10 });
const p = new Proxy(frozen, { get() { return 999; } });
p.x; // TypeError: proxy invariant violated!`,
        right: `// Return the actual value for non-writable, non-configurable properties
const p = new Proxy(frozen, { get(t, k, r) { return Reflect.get(t, k, r); } });`,
        explanation: {
          en: 'JavaScript enforces invariants so Proxies cannot lie about non-writable, non-configurable properties or hide non-configurable keys in `ownKeys`.',
          km: 'JavaScript អនុវត្តច្បាប់ Invariants មិនឱ្យ Proxy កុហកតម្លៃ Property ដែល non-writable និង non-configurable ឡើយ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Wrap `const config = { host: "localhost", port: 8080, _token: "XYZ" }` in a `Proxy` using `Reflect`: mask `_`-prefixed keys as `"[HIDDEN]"` in `get`, require `port` to be a number between `1` and `65535` in `set` (throwing `TypeError` otherwise), update `proxy.port = 3000`, log `proxy.port` and `proxy._token`, and sync to 3D with `sceneAPI.syncProxy(...)`.',
        km: 'រុំ `const config = { host: "localhost", port: 8080, _token: "XYZ" }` ក្នុង `Proxy` ដោយប្រើ `Reflect`៖ លាក់ Key ផ្តើមដោយ `_` ជា `"[HIDDEN]"` ក្នុង `get`, ផ្ទៀងផ្ទាត់ `port` ជាលេខចន្លោះ `1`–`65535` ក្នុង `set` (បើខុស Throw `TypeError`), កែ `proxy.port = 3000`, បង្ហាញ `proxy.port` និង `proxy._token` រួចបញ្ជូនទៅ 3D ដោយ `sceneAPI.syncProxy(...)`។'
      },
      hint: {
        en: 'Use `Reflect.get(t, prop, receiver)` for normal reads and `Reflect.set(t, prop, value, receiver)` after checking `prop === "port"`.',
        km: 'ប្រើ `Reflect.get(t, prop, receiver)` សម្រាប់ការអានធម្មតា និង `Reflect.set(t, prop, value, receiver)` ក្រោយផ្ទៀងផ្ទាត់ `prop === "port"`។'
      },
      starterCode: `const config = { host: "localhost", port: 8080, _token: "XYZ" };

// TODO: wrap config in a Proxy with get & set traps using Reflect
const proxy = new Proxy(config, {});

proxy.port = 3000;
console.log(proxy.port, proxy._token);`,
      modelSolution: {
        code: `const config = { host: "localhost", port: 8080, _token: "XYZ" };

const proxy = new Proxy(config, {
  get(t, prop, receiver) {
    if (String(prop).startsWith("_")) return "[HIDDEN]";
    return Reflect.get(t, prop, receiver);
  },
  set(t, prop, value, receiver) {
    if (prop === "port" && (typeof value !== "number" || value < 1 || value > 65535)) {
      throw new TypeError("Invalid port number");
    }
    return Reflect.set(t, prop, value, receiver);
  }
});

proxy.port = 3000;
console.log(proxy.port, proxy._token);

sceneAPI.syncProxy({
  accessMode: "proxy",
  activeTraps: ["get", "set"],
  lastOp: "set",
  lastKey: "port",
  lastResult: "set('port', 3000) -> OK",
  lastBlocked: false,
  target: { host: config.host, port: config.port, _token: config._token },
  log: [
    "User Op: proxy.port = 3000",
    "Proxy -> Handler.set('port', 3000) -> valid port",
    "Reflect.set(config, 'port', 3000) -> true"
  ]
});`,
        explanation: {
          en: 'The Proxy masks `_token` on read, validates `port` on write, delegates valid operations cleanly via `Reflect.get/set`, and syncs the flow to the 3D Explorer.',
          km: 'Proxy លាក់ `_token` ពេលអាន ផ្ទៀងផ្ទាត់ `port` ពេលសរសេរ បញ្ជូនប្រតិបត្តិការតាម `Reflect.get/set` និងបញ្ជូនទៅឈុត 3D។'
        }
      }
    },
    visual3d: {
      mode: 'proxy-explorer',
      title: {
        en: '3D Proxy & Reflect Execution Flow Explorer',
        km: 'ឧបករណ៍មើលផ្លូវដំណើរការ Proxy និង Reflect 3D'
      },
      caption: {
        en: 'Central blue cube = Target Object · Translucent cyan shell = Proxy Layer · Violet hub = Handler · Orbital nodes = Traps (get/set/has/delete) · Emerald ring = Reflect execution layer.',
        km: 'គូបខៀវកណ្តាល = Target Object · ស្រទាប់ថ្លា = Proxy Layer · មជ្ឈមណ្ឌលស្វាយ = Handler · គ្រាប់ព័ទ្ធជុំវិញ = Traps · រង្វង់បៃតង = Reflect Layer។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'What is Proxy?', km: '០១. តើ Proxy គឺជាអ្វី?' },
        terms: ['Proxy', 'interception', 'metaprogramming'],
        explanation: {
          en: 'A `Proxy` is a wrapper object that intercepts and customizes fundamental JavaScript operations (property lookup, assignment, enumeration, function calls) on a target object.',
          km: '`Proxy` ជា Object ស្រទាប់រុំដែលចាប់យក និងកែសម្រួលប្រតិបត្តិការមូលដ្ឋានរបស់ JavaScript លើ Object គោលដៅ (Target)។'
        },
        useCase: {
          en: 'Validation, logging, reactivity (Vue 3), access control, and API mocking.',
          km: 'ការផ្ទៀងផ្ទាត់ទិន្នន័យ, Logging, ប្រព័ន្ធ Reactive (Vue 3) និងការការពារទិន្នន័យ។'
        },
        syntax: `const user = { name: "Dara" };
const p = new Proxy(user, {
  get(t, k) { return k in t ? t[k] : "Unknown"; }
});
console.log(p.name, p.age);`,
        output: `Dara Unknown`,
        mistake: {
          bad: `Proxy(user, handler) // TypeError: must use 'new Proxy(...)'`,
          good: `new Proxy(user, handler)`
        },
        exercise: {
          en: 'Wrap `{ city: "Phnom Penh" }` in a Proxy that returns `"N/A"` for missing keys.',
          km: 'រុំ `{ city: "Phnom Penh" }` ក្នុង Proxy ដែលត្រឡប់ `"N/A"` សម្រាប់ Key ដែលគ្មាន។'
        }
      },
      {
        num: '02',
        title: { en: 'Proxy Constructor & Proxy.revocable()', km: '០២. Proxy Constructor និង Proxy.revocable()' },
        terms: ['new Proxy', 'Proxy.revocable', 'revoke()'],
        explanation: {
          en: '`new Proxy(target, handler)` creates a permanent proxy, while `Proxy.revocable(target, handler)` returns `{ proxy, revoke }` so you can permanently disable access later.',
          km: '`new Proxy(target, handler)` បង្កើត Proxy អចិន្ត្រៃយ៍ ចំណែក `Proxy.revocable()` ត្រឡប់ `{ proxy, revoke }` ដើម្បីបិទសិទ្ធិចូលប្រើនៅពេលក្រោយ។'
        },
        useCase: {
          en: 'Granting temporary access to sensitive resources or closing expired sessions.',
          km: 'ផ្តល់សិទ្ធិចូលប្រើធនធានបណ្តោះអាសន្ន ហើយបិទវិញពេលផុតកំណត់។'
        },
        syntax: `const { proxy, revoke } = Proxy.revocable({ score: 10 }, {});
console.log(proxy.score);
revoke();
try { console.log(proxy.score); } catch (e) { console.log(e.name); }`,
        output: `10
TypeError`,
        mistake: {
          bad: `new Proxy(42, {}) // TypeError: target must be an object or function`,
          good: `new Proxy({ value: 42 }, {})`
        },
        exercise: {
          en: 'Create a revocable proxy, read a property once, call `revoke()`, and catch the `TypeError`.',
          km: 'បង្កើត Revocable Proxy អាន Property ម្តង រួចហៅ `revoke()` ហើយចាប់ `TypeError`។'
        }
      },
      {
        num: '03',
        title: { en: 'Target and Handler', km: '០៣. Target និង Handler' },
        terms: ['target', 'handler', 'pass-through'],
        explanation: {
          en: 'The `target` holds the real data and the `handler` holds trap methods. An empty handler `{}` forwards every operation transparently straight to `target`.',
          km: '`target` ផ្ទុកទិន្នន័យពិត ចំណែក `handler` ផ្ទុក Trap Methods។ បើ `handler` ទទេ `{}` រាល់ប្រតិបត្តិការឆ្លងទៅ `target` ដោយផ្ទាល់។'
        },
        useCase: {
          en: 'Starting with a transparent pass-through proxy and adding traps incrementally.',
          km: 'ចាប់ផ្តើមពី Proxy ទទេ ហើយបន្ថែម Trap ម្តងមួយៗតាមតម្រូវការ។'
        },
        syntax: `const target = { x: 5 };
const proxy = new Proxy(target, {});
proxy.x = 12;
console.log(target.x, proxy === target);`,
        output: `12 false`,
        mistake: {
          bad: `// Assuming proxy === target is true`,
          good: `// proxy is a distinct wrapper object (proxy !== target) sharing target's state`
        },
        exercise: {
          en: 'Verify that modifying `proxy.y = 9` on an empty-handler proxy updates `target.y`.',
          km: 'ផ្ទៀងផ្ទាត់ថាការកំណត់ `proxy.y = 9` លើ Proxy ដែលមាន Handler ទទេ ធ្វើឱ្យ `target.y` ផ្លាស់ប្តូរ។'
        }
      },
      {
        num: '04',
        title: { en: 'get Trap', km: '០៤. get Trap' },
        terms: ['get(target, prop, receiver)', 'defaults'],
        explanation: {
          en: 'The `get` trap intercepts property reads (`proxy.x`, `proxy["x"]`). It is commonly used for default fallback values, negative array indexing, or access logging.',
          km: '`get` Trap ចាប់យកការអាន Property (`proxy.x`) សម្រាប់ផ្តល់តម្លៃដើម, ការអាន Array ដោយលេខអវិជ្ជមាន ឬកត់ត្រាការអាន។'
        },
        useCase: {
          en: 'Providing safe default values or computing virtual properties on read.',
          km: 'ផ្តល់តម្លៃ Default ដោយសុវត្ថិភាព ឬគណនា Property និម្មិតពេលអាន។'
        },
        syntax: `const dict = new Proxy({ hi: "Suosdey" }, {
  get(t, prop, r) { return prop in t ? Reflect.get(t, prop, r) : "[missing]"; }
});
console.log(dict.hi, dict.bye);`,
        output: `Suosdey [missing]`,
        mistake: {
          bad: `get(t, p) { return p.startsWith("_") ? null : t[p]; } // crashes if p is a Symbol!`,
          good: `get(t, p, r) { return String(p).startsWith("_") ? null : Reflect.get(t, p, r); }`
        },
        exercise: {
          en: 'Build a `get` trap that uppercases every string property returned from `target`.',
          km: 'បង្កើត `get` Trap ដែលបម្លែងគ្រប់ String Property ទៅជាអក្សរធំ។'
        }
      },
      {
        num: '05',
        title: { en: 'set Trap', km: '០៥. set Trap' },
        terms: ['set(target, prop, value, receiver)', 'validation'],
        explanation: {
          en: 'The `set` trap intercepts property writes (`proxy.x = 10`). It must return `true` on success (or throw / return `false` to reject in strict mode).',
          km: '`set` Trap ចាប់យកការកំណត់តម្លៃ (`proxy.x = 10`)។ វាត្រូវត្រឡប់ `true` ពេលជោគជ័យ ឬ Throw Error ពេលទិន្នន័យមិនត្រឹមត្រូវ។'
        },
        useCase: {
          en: 'Enforcing type/range validation before mutating object state.',
          km: 'ផ្ទៀងផ្ទាត់ប្រភេទ ឬដែនកំណត់តម្លៃមុនពេលកែប្រែទិន្នន័យ Object។'
        },
        syntax: `const item = new Proxy({ qty: 1 }, {
  set(t, p, v, r) {
    if (p === "qty" && (typeof v !== "number" || v < 0)) throw new TypeError("Bad qty");
    return Reflect.set(t, p, v, r);
  }
});
item.qty = 5;
console.log(item.qty);`,
        output: `5`,
        mistake: {
          bad: `set(t, p, v) { t[p] = v; } // missing return true throws TypeError`,
          good: `set(t, p, v, r) { return Reflect.set(t, p, v, r); }`
        },
        exercise: {
          en: 'Try setting `item.qty = -3` inside a `try/catch` and log the error message.',
          km: 'សាកកំណត់ `item.qty = -3` ក្នុង `try/catch` រួចបង្ហាញសារកំហុស។'
        }
      },
      {
        num: '06',
        title: { en: 'has Trap', km: '០៦. has Trap' },
        terms: ['has(target, prop)', 'in operator'],
        explanation: {
          en: 'The `has` trap intercepts the `in` operator (`"key" in proxy`). It is ideal for hiding internal `_`-prefixed properties or testing virtual numeric ranges.',
          km: '`has` Trap ចាប់យកសញ្ញា `in` (`"key" in proxy`) សម្រាប់លាក់ Property សម្ងាត់ ឬពិនិត្យដែនតម្លៃ។'
        },
        useCase: {
          en: 'Hiding private `_`-prefixed keys or implementing range checks (`5 in range`).',
          km: 'លាក់ Key ផ្តើមដោយ `_` ឬពិនិត្យលេខក្នុងចន្លោះ (`5 in range`)។'
        },
        syntax: `const range = new Proxy({ min: 1, max: 10 }, {
  has(t, prop) {
    const n = Number(prop);
    return Number.isFinite(n) && n >= t.min && n <= t.max;
  }
});
console.log(5 in range, 15 in range);`,
        output: `true false`,
        mistake: {
          bad: `// Expecting 'has' trap to fire on Object.hasOwn() (it only fires on 'in')`,
          good: `// Use 'in' for the has trap, and getOwnPropertyDescriptor/ownKeys for Object.hasOwn`
        },
        exercise: {
          en: 'Write a `has` trap that returns `false` for any key starting with `"_"`.',
          km: 'សរសេរ `has` Trap ដែលត្រឡប់ `false` សម្រាប់ Key ដែលផ្តើមដោយ `"_"`។'
        }
      },
      {
        num: '07',
        title: { en: 'deleteProperty Trap', km: '០៧. deleteProperty Trap' },
        terms: ['deleteProperty(target, prop)', 'delete'],
        explanation: {
          en: 'The `deleteProperty` trap intercepts `delete proxy.prop`, letting you block deletion of critical properties or log removals.',
          km: '`deleteProperty` Trap ចាប់យក `delete proxy.prop` ដើម្បីទប់ស្កាត់ការលុប Property សំខាន់ៗ ឬកត់ត្រាការលុប។'
        },
        useCase: {
          en: 'Protecting required schema fields (`id`, `_secret`) from accidental deletion.',
          km: 'ការពារ Field សំខាន់ៗ (`id`, `_secret`) ពីការលុបដោយចៃដន្យ។'
        },
        syntax: `const record = new Proxy({ id: 1, temp: "ok" }, {
  deleteProperty(t, p) {
    if (p === "id") throw new TypeError("Cannot delete id");
    return Reflect.deleteProperty(t, p);
  }
});
delete record.temp;
console.log("temp" in record, record.id);`,
        output: `false 1`,
        mistake: {
          bad: `deleteProperty(t, p) { delete t[p]; } // missing boolean return`,
          good: `deleteProperty(t, p) { return Reflect.deleteProperty(t, p); }`
        },
        exercise: {
          en: 'Attempt `delete record.id` inside `try/catch` and confirm it throws `TypeError`.',
          km: 'សាកល្បង `delete record.id` ក្នុង `try/catch` ហើយបញ្ជាក់ថាវា Throw `TypeError`។'
        }
      },
      {
        num: '08',
        title: { en: 'ownKeys Trap', km: '០៨. ownKeys Trap' },
        terms: ['ownKeys(target)', 'Object.keys', 'Reflect.ownKeys'],
        explanation: {
          en: 'The `ownKeys` trap intercepts `Object.keys()`, `Object.getOwnPropertyNames()`, and `Reflect.ownKeys()`, allowing you to filter out internal keys from enumeration.',
          km: '`ownKeys` Trap ចាប់យក `Object.keys()` និង `Reflect.ownKeys()` ដើម្បីច្រោះយក Key សម្ងាត់ចេញពីការបង្ហាញ។'
        },
        useCase: {
          en: 'Hiding `_`-prefixed internal metadata from `Object.keys()` and `JSON.stringify()`.',
          km: 'លាក់ Key ផ្ទៃក្នុងផ្តើមដោយ `_` ពី `Object.keys()` និង `JSON.stringify()`។'
        },
        syntax: `const user = new Proxy({ name: "Sokha", _pw: "123" }, {
  ownKeys(t) { return Reflect.ownKeys(t).filter((k) => !String(k).startsWith("_")); }
});
console.log(Object.keys(user).join(","));`,
        output: `name`,
        mistake: {
          bad: `ownKeys() { return [123]; } // TypeError: trap must return array of strings/Symbols`,
          good: `ownKeys(t) { return Reflect.ownKeys(t).filter((k) => k !== "_pw"); }`
        },
        exercise: {
          en: 'Filter out all keys starting with `"$"` in an `ownKeys` trap and log `Object.keys(proxy)`.',
          km: 'ច្រោះយក Key ដែលផ្តើមដោយ `"$"` ចេញក្នុង `ownKeys` Trap រួចបង្ហាញ `Object.keys(proxy)`។'
        }
      },
      {
        num: '09',
        title: { en: 'getOwnPropertyDescriptor Trap', km: '០៩. getOwnPropertyDescriptor Trap' },
        terms: ['Object.getOwnPropertyDescriptor', 'enumerable'],
        explanation: {
          en: 'Intercepts `Object.getOwnPropertyDescriptor(proxy, prop)` and works together with `ownKeys` when `Object.keys()` checks whether each key is enumerable.',
          km: 'ចាប់យក `Object.getOwnPropertyDescriptor(proxy, prop)` និងធ្វើការរួមជាមួយ `ownKeys` ពេល `Object.keys()` ពិនិត្យ enumerable។'
        },
        useCase: {
          en: 'Exposing virtual computed properties as enumerable descriptors for `Object.keys()`.',
          km: 'បង្ហាញ Property និម្មិតជា Enumerable Descriptor សម្រាប់ `Object.keys()`។'
        },
        syntax: `const p = new Proxy({ a: 1 }, {
  getOwnPropertyDescriptor(t, k) {
    const desc = Reflect.getOwnPropertyDescriptor(t, k);
    return desc ? { ...desc, enumerable: true } : undefined;
  }
});
console.log(Object.getOwnPropertyDescriptor(p, "a").value);`,
        output: `1`,
        mistake: {
          bad: `// Returning a non-configurable descriptor for a property that does not exist on target`,
          good: `// Always return configurable: true for virtual properties or delegate via Reflect`
        },
        exercise: {
          en: 'Inspect `Object.getOwnPropertyDescriptor(p, "a").enumerable` and verify it is `true`.',
          km: 'ពិនិត្យ `Object.getOwnPropertyDescriptor(p, "a").enumerable` ហើយបញ្ជាក់ថាវាជា `true`។'
        }
      },
      {
        num: '10',
        title: { en: 'defineProperty Trap', km: '១០. defineProperty Trap' },
        terms: ['Object.defineProperty', 'descriptor'],
        explanation: {
          en: 'The `defineProperty` trap intercepts `Object.defineProperty(proxy, key, descriptor)`, letting you audit or block new property definitions.',
          km: '`defineProperty` Trap ចាប់យក `Object.defineProperty()` ដើម្បីត្រួតពិនិត្យ ឬទប់ស្កាត់ការបង្កើត Property ថ្មី។'
        },
        useCase: {
          en: 'Preventing external code from defining protected `_`-prefixed descriptors.',
          km: 'ទប់ស្កាត់កូដខាងក្រៅមិនឱ្យបង្កើត Property ផ្តើមដោយ `_`។'
        },
        syntax: `const p = new Proxy({}, {
  defineProperty(t, k, desc) {
    if (String(k).startsWith("_")) return false;
    return Reflect.defineProperty(t, k, desc);
  }
});
Object.defineProperty(p, "ok", { value: 42, enumerable: true });
console.log(p.ok);`,
        output: `42`,
        mistake: {
          bad: `defineProperty() { return "yes"; } // should return a strict boolean`,
          good: `defineProperty(t, k, d) { return Reflect.defineProperty(t, k, d); }`
        },
        exercise: {
          en: 'Try `Reflect.defineProperty(p, "_bad", { value: 1 })` and confirm it returns `false`.',
          km: 'សាក `Reflect.defineProperty(p, "_bad", { value: 1 })` ហើយបញ្ជាក់ថាវាត្រឡប់ `false`។'
        }
      },
      {
        num: '11',
        title: { en: 'apply Trap (Function Calls)', km: '១១. apply Trap (ការហៅ Function)' },
        terms: ['apply(target, thisArg, args)', 'callable proxy'],
        explanation: {
          en: 'When `target` is a function, the `apply` trap intercepts calls (`proxy(a, b)`, `.call()`, `.apply()`), enabling argument validation, memoization, or timing.',
          km: 'ពេល `target` ជា Function នោះ `apply` Trap ចាប់យកការហៅ Function សម្រាប់ពិនិត្យប៉ារ៉ាម៉ែត្រ ឬកត់ត្រាការហៅ។'
        },
        useCase: {
          en: 'Logging function calls, validating arguments, or caching expensive calculations.',
          km: 'កត់ត្រាការហៅ Function, ផ្ទៀងផ្ទាត់ Arguments ឬធ្វើ Cache លទ្ធផល។'
        },
        syntax: `const add = (a, b) => a + b;
const loggedAdd = new Proxy(add, {
  apply(fn, thisArg, args) {
    return Reflect.apply(fn, thisArg, args) * 2;
  }
});
console.log(loggedAdd(3, 4));`,
        output: `14`,
        mistake: {
          bad: `new Proxy({}, { apply() {} })() // TypeError: target is not a function`,
          good: `new Proxy(function() {}, { apply(fn, th, args) { return Reflect.apply(fn, th, args); } })`
        },
        exercise: {
          en: 'Wrap a `greet(name)` function in an `apply` trap that trims `name` before calling it.',
          km: 'រុំ Function `greet(name)` ក្នុង `apply` Trap ដែល `trim()` ឈ្មោះមុនហៅ។'
        }
      },
      {
        num: '12',
        title: { en: 'construct Trap (new Operator)', km: '១២. construct Trap (សញ្ញា new)' },
        terms: ['construct(target, args, newTarget)', 'Reflect.construct'],
        explanation: {
          en: 'When `target` is a constructor or class, the `construct` trap intercepts `new Proxy(...)` and must return an object (typically via `Reflect.construct()`).',
          km: 'ពេល `target` ជា Constructor ឬ Class នោះ `construct` Trap ចាប់យក `new Proxy(...)` ហើយត្រូវត្រឡប់ Object វិញ។'
        },
        useCase: {
          en: 'Implementing singletons, validating constructor arguments, or tracking instance creation.',
          km: 'បង្កើត Singleton, ផ្ទៀងផ្ទាត់ប៉ារ៉ាម៉ែត្រ Constructor ឬរាប់ចំនួន Instance។'
        },
        syntax: `class User { constructor(name) { this.name = name; } }
const SafeUser = new Proxy(User, {
  construct(Target, args, newTarget) {
    const clean = [String(args[0] || "Guest").trim()];
    return Reflect.construct(Target, clean, newTarget);
  }
});
console.log(new SafeUser("  Lina  ").name);`,
        output: `Lina`,
        mistake: {
          bad: `construct() { return 123; } // TypeError: construct trap must return an object`,
          good: `construct(T, args, nt) { return Reflect.construct(T, args, nt); }`
        },
        exercise: {
          en: 'Throw a `TypeError` in a `construct` trap if no name argument is provided.',
          km: 'Throw `TypeError` ក្នុង `construct` Trap បើគ្មានប៉ារ៉ាម៉ែត្រឈ្មោះ។'
        }
      },
      {
        num: '13',
        title: { en: 'getPrototypeOf Trap', km: '១៣. getPrototypeOf Trap' },
        terms: ['Object.getPrototypeOf', 'instanceof'],
        explanation: {
          en: 'Intercepts `Object.getPrototypeOf(proxy)` and `instanceof` checks. It must return an object or `null` and respect non-extensible target invariants.',
          km: 'ចាប់យក `Object.getPrototypeOf(proxy)` និង `instanceof`។ វាត្រូវត្រឡប់ Object ឬ `null`។'
        },
        useCase: {
          en: 'Virtualizing prototype inspection or customizing `instanceof` behavior.',
          km: 'កំណត់ការឆ្លើយតបរបស់ `Object.getPrototypeOf()` ឬ `instanceof`។'
        },
        syntax: `const customProto = { kind: "Virtual" };
const p = new Proxy({}, {
  getPrototypeOf() { return customProto; }
});
console.log(Object.getPrototypeOf(p) === customProto);`,
        output: `true`,
        mistake: {
          bad: `getPrototypeOf() { return "not-an-object"; } // TypeError`,
          good: `getPrototypeOf(t) { return Reflect.getPrototypeOf(t); } // object or null`
        },
        exercise: {
          en: 'Return `null` from `getPrototypeOf` on a proxy over `{}` and verify `Object.getPrototypeOf(p) === null`.',
          km: 'ត្រឡប់ `null` ពី `getPrototypeOf` រួចផ្ទៀងផ្ទាត់ `Object.getPrototypeOf(p) === null`។'
        }
      },
      {
        num: '14',
        title: { en: 'setPrototypeOf Trap', km: '១៤. setPrototypeOf Trap' },
        terms: ['Object.setPrototypeOf', 'security'],
        explanation: {
          en: 'Intercepts `Object.setPrototypeOf(proxy, proto)`, allowing you to block dynamic prototype rewiring for security.',
          km: 'ចាប់យក `Object.setPrototypeOf(proxy, proto)` ដើម្បីទប់ស្កាត់ការប្តូរ Prototype ដោយគ្មានការអនុញ្ញាត។'
        },
        useCase: {
          en: 'Locking an object\'s prototype chain against runtime tampering.',
          km: 'ចាក់សោខ្សែសង្វាក់ Prototype ការពារការកែប្រែពេលកូដកំពុងរត់។'
        },
        syntax: `const locked = new Proxy({}, {
  setPrototypeOf() { return false; }
});
console.log(Reflect.setPrototypeOf(locked, { hack: true }));`,
        output: `false`,
        mistake: {
          bad: `// Using Object.setPrototypeOf(locked, ...) without try/catch (throws TypeError)`,
          good: `// Reflect.setPrototypeOf() returns false cleanly instead of throwing`
        },
        exercise: {
          en: 'Wrap `Object.setPrototypeOf(locked, {})` in `try/catch` and log `err.name`.',
          km: 'ដាក់ `Object.setPrototypeOf(locked, {})` ក្នុង `try/catch` រួចបង្ហាញ `err.name`។'
        }
      },
      {
        num: '15',
        title: { en: 'isExtensible & preventExtensions Traps', km: '១៥. isExtensible និង preventExtensions Traps' },
        terms: ['Object.isExtensible', 'Object.preventExtensions'],
        explanation: {
          en: 'Intercept `Object.isExtensible(proxy)` and `Object.preventExtensions(proxy)`. Both traps enforce strict invariants matching the real extensibility of `target`.',
          km: 'ចាប់យក `Object.isExtensible()` និង `Object.preventExtensions()` ដោយគោរពលក្ខខណ្ឌពិតរបស់ `target`។'
        },
        useCase: {
          en: 'Auditing or intercepting when an object is sealed or frozen.',
          km: 'តាមដានពេល Object ត្រូវបានបិទមិនឱ្យបន្ថែម Property ថ្មី។'
        },
        syntax: `const t = { a: 1 };
const p = new Proxy(t, {
  preventExtensions(target) {
    return Reflect.preventExtensions(target);
  }
});
Object.preventExtensions(p);
console.log(Object.isExtensible(p));`,
        output: `false`,
        mistake: {
          bad: `preventExtensions() { return true; } // TypeError if target is still extensible!`,
          good: `preventExtensions(t) { return Reflect.preventExtensions(t); }`
        },
        exercise: {
          en: 'Check `Reflect.isExtensible(p)` before and after calling `Reflect.preventExtensions(p)`.',
          km: 'ពិនិត្យ `Reflect.isExtensible(p)` មុន និងក្រោយហៅ `Reflect.preventExtensions(p)`។'
        }
      },
      {
        num: '16',
        title: { en: 'Proxy Invariants', km: '១៦. ច្បាប់ Proxy Invariants' },
        terms: ['invariants', 'Object.freeze', 'TypeError'],
        explanation: {
          en: 'Proxy Invariants are mandatory consistency guarantees enforced by the JS engine: for example, a `get` trap must return the exact value of a non-writable, non-configurable property.',
          km: 'Proxy Invariants ជាច្បាប់តឹងរ៉ឹងរបស់ JS Engine៖ ឧទាហរណ៍ `get` Trap ត្រូវតែត្រឡប់តម្លៃពិតរបស់ Property ដែល non-writable និង non-configurable។'
        },
        useCase: {
          en: 'Understanding why certain trap return values throw `TypeError` on frozen objects.',
          km: 'យល់មូលហេតុដែល Trap ខ្លះ Throw `TypeError` លើ Object ដែលបាន Freeze។'
        },
        syntax: `const frozen = Object.freeze({ version: 1 });
const badProxy = new Proxy(frozen, { get() { return 2; } });
try { console.log(badProxy.version); } catch (e) { console.log(e.name); }`,
        output: `TypeError`,
        mistake: {
          bad: `// Returning fake values for Object.freeze() properties`,
          good: `// Delegate frozen/non-configurable properties to Reflect.get(t, p, r)`
        },
        exercise: {
          en: 'Verify that returning `Reflect.get(t, p, r)` on `frozen` succeeds without error.',
          km: 'ផ្ទៀងផ្ទាត់ថាការប្រើ `Reflect.get(t, p, r)` លើ `frozen` ដំណើរការដោយគ្មាន Error។'
        }
      },
      {
        num: '17',
        title: { en: 'What is Reflect?', km: '១៧. តើ Reflect គឺជាអ្វី?' },
        terms: ['Reflect', 'static methods', 'functional API'],
        explanation: {
          en: '`Reflect` is a built-in global object (not a constructor) that turns JS operators (`in`, `delete`, property access, `new`) into clean, consistent static functions matching every Proxy trap.',
          km: '`Reflect` ជា Global Object ដើមរបស់ JavaScript ដែលបម្លែងប្រតិបត្តិការ (`in`, `delete`, `new`, អាន/សរសេរ) ទៅជា Static Functions ត្រូវគ្នានឹងគ្រប់ Proxy Trap។'
        },
        useCase: {
          en: 'Forwarding default behavior inside Proxy traps and getting boolean success flags instead of exceptions.',
          km: 'បញ្ជូនប្រតិបត្តិការដើមក្នុង Proxy Trap និងទទួលតម្លៃ Boolean ស្អាតជំនួស Error។'
        },
        syntax: `const obj = { lang: "JS" };
console.log(typeof Reflect);
console.log(Reflect.get(obj, "lang"), Reflect.has(obj, "lang"));`,
        output: `object
JS true`,
        mistake: {
          bad: `new Reflect() // TypeError: Reflect is not a constructor`,
          good: `Reflect.get(obj, "lang") // call static methods directly`
        },
        exercise: {
          en: 'Check `typeof Reflect.set === "function"` and `typeof Reflect.deleteProperty === "function"`.',
          km: 'ពិនិត្យ `typeof Reflect.set === "function"` និង `typeof Reflect.deleteProperty === "function"`។'
        }
      },
      {
        num: '18',
        title: { en: 'Reflect.get()', km: '១៨. Reflect.get()' },
        terms: ['Reflect.get', 'receiver', 'getter'],
        explanation: {
          en: '`Reflect.get(target, propertyKey, receiver)` reads a property like `target[key]`, with an optional `receiver` parameter that sets `this` when invoking a getter.',
          km: '`Reflect.get(target, propertyKey, receiver)` អាន Property ដូច `target[key]` ប៉ុន្តែអាចកំណត់ `receiver` សម្រាប់ `this` ក្នុង Getter។'
        },
        useCase: {
          en: 'Safely reading properties inside a Proxy `get` trap while preserving `this` in getters.',
          km: 'អាន Property ក្នុង Proxy `get` Trap ដោយរក្សា `this` ត្រឹមត្រូវក្នុង Getter។'
        },
        syntax: `const base = { get label() { return "Item:" + this.name; } };
const custom = { name: "Sphere" };
console.log(Reflect.get(base, "label", custom));`,
        output: `Item:Sphere`,
        mistake: {
          bad: `Reflect.get(null, "a") // TypeError: target must be an object`,
          good: `Reflect.get(obj, "a", receiver)`
        },
        exercise: {
          en: 'Use `Reflect.get()` to read a getter with a different `receiver` object.',
          km: 'ប្រើ `Reflect.get()` អាន Getter ដោយបញ្ជូន `receiver` ផ្សេង។'
        }
      },
      {
        num: '19',
        title: { en: 'Reflect.set()', km: '១៩. Reflect.set()' },
        terms: ['Reflect.set', 'boolean return'],
        explanation: {
          en: '`Reflect.set(target, prop, value, receiver)` assigns a property and returns `true` if successful or `false` if blocked (e.g., on a frozen object) without throwing.',
          km: '`Reflect.set(target, prop, value, receiver)` កំណត់តម្លៃ Property ហើយត្រឡប់ `true` ឬ `false` ដោយមិន Throw Error។'
        },
        useCase: {
          en: 'Returning the exact boolean result required by Proxy `set` traps.',
          km: 'ត្រឡប់តម្លៃ Boolean ដែល Proxy `set` Trap ត្រូវការ។'
        },
        syntax: `const mutable = { x: 1 };
const frozen = Object.freeze({ x: 1 });
console.log(Reflect.set(mutable, "x", 9), mutable.x);
console.log(Reflect.set(frozen, "x", 9), frozen.x);`,
        output: `true 9
false 1`,
        mistake: {
          bad: `// Ignoring the boolean returned by Reflect.set()`,
          good: `// Always return Reflect.set(t, p, v, r) inside a Proxy set trap`
        },
        exercise: {
          en: 'Use `Reflect.set()` to add a new property `active: true` to an object and log the return value.',
          km: 'ប្រើ `Reflect.set()` បន្ថែម `active: true` ទៅ Object រួចបង្ហាញលទ្ធផល។'
        }
      },
      {
        num: '20',
        title: { en: 'Reflect.has()', km: '២០. Reflect.has()' },
        terms: ['Reflect.has', 'in operator'],
        explanation: {
          en: '`Reflect.has(target, prop)` is the functional equivalent of `prop in target`, checking both own and inherited properties along the prototype chain.',
          km: '`Reflect.has(target, prop)` មានមុខងារដូច `prop in target` ដោយពិនិត្យទាំង Own និង Inherited Properties។'
        },
        useCase: {
          en: 'Delegating inside Proxy `has` traps or passing property-existence checks as callbacks.',
          km: 'ប្រើក្នុង Proxy `has` Trap ឬបញ្ជូនជា Function។'
        },
        syntax: `const node = { name: "Cube" };
console.log(Reflect.has(node, "name"), Reflect.has(node, "toString"), Reflect.has(node, "z"));`,
        output: `true true false`,
        mistake: {
          bad: `// Confusing Reflect.has() (includes prototype) with Object.hasOwn() (own only)`,
          good: `// Use Reflect.has() for 'in' semantics and Object.hasOwn() for own-only checks`
        },
        exercise: {
          en: 'Compare `Reflect.has([], "map")` vs `Object.hasOwn([], "map")`.',
          km: 'ប្រៀបធៀប `Reflect.has([], "map")` និង `Object.hasOwn([], "map")`។'
        }
      },
      {
        num: '21',
        title: { en: 'Reflect.deleteProperty()', km: '២១. Reflect.deleteProperty()' },
        terms: ['Reflect.deleteProperty', 'delete'],
        explanation: {
          en: '`Reflect.deleteProperty(target, prop)` deletes a property like `delete target[prop]` and returns `true` or `false` cleanly.',
          km: '`Reflect.deleteProperty(target, prop)` លុប Property ដូច `delete target[prop]` ហើយត្រឡប់ `true` ឬ `false`។'
        },
        useCase: {
          en: 'Clean forwarding inside Proxy `deleteProperty` traps.',
          km: 'បញ្ជូនការលុបដោយស្អាតក្នុង Proxy `deleteProperty` Trap។'
        },
        syntax: `const item = { a: 1, b: 2 };
console.log(Reflect.deleteProperty(item, "a"), Object.keys(item).join(","));`,
        output: `true b`,
        mistake: {
          bad: `// Deleting a non-configurable property with delete in strict mode throws TypeError`,
          good: `// Reflect.deleteProperty() returns false cleanly`
        },
        exercise: {
          en: 'Call `Reflect.deleteProperty(Object.freeze({ x: 1 }), "x")` and log the boolean result.',
          km: 'ហៅ `Reflect.deleteProperty(Object.freeze({ x: 1 }), "x")` រួចបង្ហាញលទ្ធផល Boolean។'
        }
      },
      {
        num: '22',
        title: { en: 'Reflect.ownKeys()', km: '២២. Reflect.ownKeys()' },
        terms: ['Reflect.ownKeys', 'Symbols', 'non-enumerable'],
        explanation: {
          en: '`Reflect.ownKeys(target)` returns all own property keys — including string keys (enumerable and non-enumerable) AND `Symbol` keys in one call.',
          km: '`Reflect.ownKeys(target)` ត្រឡប់ Own Keys ទាំងអស់ រួមទាំង String Keys និង `Symbol` Keys ក្នុងការហៅតែមួយ។'
        },
        useCase: {
          en: 'Inspecting complete object keys or filtering inside a Proxy `ownKeys` trap.',
          km: 'ពិនិត្យគ្រប់ Key របស់ Object ឬច្រោះ Key ក្នុង Proxy `ownKeys` Trap។'
        },
        syntax: `const sym = Symbol("id");
const obj = { a: 1, [sym]: 99 };
console.log(Reflect.ownKeys(obj).length, Object.keys(obj).length);`,
        output: `2 1`,
        mistake: {
          bad: `// Expecting Object.keys() to include Symbol keys (it skips Symbols)`,
          good: `// Use Reflect.ownKeys() when you need both string and Symbol keys`
        },
        exercise: {
          en: 'Add a Symbol key to an object and compare `Object.keys()` vs `Reflect.ownKeys()`.',
          km: 'បន្ថែម Symbol Key ទៅ Object រួចប្រៀបធៀប `Object.keys()` និង `Reflect.ownKeys()`។'
        }
      },
      {
        num: '23',
        title: { en: 'Proxy + Reflect Together', km: '២៣. ការប្រើ Proxy និង Reflect រួមគ្នា' },
        terms: ['best practice', 'receiver forwarding'],
        explanation: {
          en: 'Combining Proxy traps with matching `Reflect.*` methods is the gold standard: traps handle custom logic (logging, guarding, validation) while Reflect preserves exact JS semantics and `receiver` binding.',
          km: 'ការប្រើ Proxy Trap ជាមួយ `Reflect.*` ជាវិធីល្អបំផុត៖ Trap ធ្វើការត្រួតពិនិត្យ ហើយ Reflect រក្សាឥរិយាបថដើម និង `receiver` ឱ្យត្រឹមត្រូវ។'
        },
        useCase: {
          en: 'Every production Proxy wrapper (frameworks, ORMs, state stores).',
          km: 'គ្រប់ Proxy Wrapper ក្នុងកម្មវិធីពិត (Frameworks, State Stores)។'
        },
        syntax: `const log = [];
const state = new Proxy({ count: 0 }, {
  get(t, p, r) { log.push("get:" + String(p)); return Reflect.get(t, p, r); },
  set(t, p, v, r) { log.push("set:" + String(p)); return Reflect.set(t, p, v, r); }
});
state.count = state.count + 1;
console.log(state.count, log.join(","));`,
        output: `1 get:count,set:count,get:count`,
        mistake: {
          bad: `// Mixing raw t[p] = v inside traps and forgetting receiver or return value`,
          good: `// Pair every trap with its 1-to-1 Reflect method`
        },
        exercise: {
          en: 'Add a `deleteProperty` trap that logs `"del:" + String(p)` before calling `Reflect.deleteProperty()`.',
          km: 'បន្ថែម `deleteProperty` Trap ដែលកត់ត្រា `"del:" + String(p)` មុនហៅ `Reflect.deleteProperty()`។'
        }
      },
      {
        num: '24',
        title: { en: 'Validation and Data Protection', km: '២៤. ការផ្ទៀងផ្ទាត់ និងការការពារទិន្នន័យ' },
        terms: ['schema validation', 'read-only', 'encapsulation'],
        explanation: {
          en: 'Proxies can enforce runtime schemas (type checks, min/max ranges, non-empty strings) and block unauthorized reads, writes, or deletes on sensitive fields.',
          km: 'Proxy អាចអនុវត្តច្បាប់ផ្ទៀងផ្ទាត់ទិន្នន័យ (ប្រភេទ, ដែនកំណត់) និងទប់ស្កាត់ការអាន កែ ឬលុប Field សម្ងាត់។'
        },
        useCase: {
          en: 'Form models, API payload guards, and immutable configuration objects.',
          km: 'គំរូទិន្នន័យ Form និងការកំណត់ Configuration ដែលមិនអាចកែខុសលក្ខខណ្ឌ។'
        },
        syntax: `const user = new Proxy({ age: 20 }, {
  set(t, p, v, r) {
    if (p === "age" && (typeof v !== "number" || v < 0 || v > 150)) throw new TypeError("Invalid age");
    return Reflect.set(t, p, v, r);
  }
});
user.age = 25;
let blocked = false;
try { user.age = -5; } catch { blocked = true; }
console.log(user.age, blocked);`,
        output: `25 true`,
        mistake: {
          bad: `// Allowing NaN because typeof NaN === "number"`,
          good: `// Use Number.isFinite(v) in addition to range checks`
        },
        exercise: {
          en: 'Extend the validator to reject `NaN` and `Infinity` for `age`.',
          km: 'បន្ថែមការទប់ស្កាត់ `NaN` និង `Infinity` សម្រាប់ `age`។'
        }
      },
      {
        num: '25',
        title: { en: 'Observable Objects & Practical Applications', km: '២៥. Observable Objects និងការអនុវត្តជាក់ស្តែង' },
        terms: ['observable', 'reactivity', 'Vue 3', 'state sync'],
        explanation: {
          en: 'An observable Proxy notifies subscribers whenever a property changes — the exact technique modern frameworks like Vue 3 use to automatically re-render UI or 3D scenes when state updates.',
          km: 'Observable Proxy ជូនដំណឹងដល់ Subscribers រាល់ពេល Property ផ្លាស់ប្តូរ — នេះជាបច្ចេកទេសដែល Vue 3 ប្រើដើម្បីធ្វើបច្ចុប្បន្នភាព UI ស្វ័យប្រវត្តិ។'
        },
        useCase: {
          en: 'Reactive UI state stores, undo/redo history trackers, and live 3D scene binding.',
          km: 'ប្រព័ន្ធ Reactive State, Undo/Redo និងការភ្ជាប់ទិន្នន័យទៅឈុត 3D ផ្ទាល់។'
        },
        syntax: `function observable(obj, onChange) {
  return new Proxy(obj, {
    set(t, p, v, r) {
      const oldVal = Reflect.get(t, p, r);
      const ok = Reflect.set(t, p, v, r);
      if (ok && oldVal !== v) onChange(String(p), oldVal, v);
      return ok;
    }
  });
}
const changes = [];
const mesh = observable({ scale: 1 }, (k, a, b) => changes.push(k + ":" + a + "->" + b));
mesh.scale = 2;
mesh.scale = 2;
console.log(changes.join(","));`,
        output: `scale:1->2`,
        mistake: {
          bad: `// Firing onChange even when oldVal === newVal (causes redundant renders)`,
          good: `// Compare oldVal !== newVal before notifying listeners`
        },
        exercise: {
          en: 'Extend `observable()` to also call `onChange` when a property is deleted via `deleteProperty`.',
          km: 'បន្ថែម `deleteProperty` ក្នុង `observable()` ដើម្បីជូនដំណឹងពេល Property ត្រូវបានលុប។'
        }
      }
    ]
  },
  'stage-18': {
    id: 'stage-18',
    stageNumber: '18',
    category: 'data',
    dataVisualizer: 'iterator',
    duration: { en: '42 min', km: '៤២ នាទី' },
    title: {
      en: 'Stage 18: JavaScript Iterators & Generators',
      km: 'ដំណាក់កាលទី ១៨៖ Iterators និង Generators ក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Understand the Iterable and Iterator protocols (`[Symbol.iterator]()`, `next()`, and `{ value, done }`) that power `for...of`, spread (`...`), and destructuring.',
        'Build custom iterators manually and compare them with concise Generator Functions (`function*`, `yield`, `yield*`, generator parameters, and infinite lazy sequences).',
        'Consume asynchronous data streams using Async Iterators (`[Symbol.asyncIterator]()`, `async function*`, and `for await...of`).',
        'Step through Iterator and Generator pause/resume states live in the 3D Iterator Explorer.'
      ],
      km: [
        'យល់ពី Iterable Protocol និង Iterator Protocol (`[Symbol.iterator]()`, `next()` និង `{ value, done }`) ដែលដំណើរការពីក្រោយ `for...of`, spread (`...`) និង destructuring។',
        'បង្កើត Custom Iterator ដោយដៃ និងប្រៀបធៀបជាមួយ Generator Function (`function*`, `yield`, `yield*`, Generator Parameters និង Infinite Generators)។',
        'ប្រើ Async Iterators (`[Symbol.asyncIterator]()`, `async function*` និង `for await...of`) សម្រាប់ទិន្នន័យ Asynchronous។',
        'តាមដានដំណើរការ Pause/Resume របស់ Iterator និង Generator ក្នុងឈុត 3D Three.js។'
      ]
    },
    concept: {
      en: 'JavaScript separates **what can be looped over** (**Iterable**) from **how each step is pulled** (**Iterator**). Any object with a `[Symbol.iterator]()` method is an Iterable; calling that method returns an Iterator object whose `next()` method yields `{ value, done }` one step at a time until `done: true`. Writing iterators by hand works, but **Generator Functions** (`function*`) make it effortless: each `yield` pauses the function and hands back a value, resuming from the exact same line on the next `next()` call. For asynchronous streams, `async function*` and `for await...of` extend this exact protocol to Promises.',
      km: 'JavaScript បំបែក **អ្វីដែលអាចរត់រង្វិលជុំបាន (Iterable)** ចេញពី **ឧបករណ៍ទាញទិន្នន័យម្តងមួយជំហាន (Iterator)**។ Object ណាដែលមាន `[Symbol.iterator]()` គឺជា Iterable; ពេលហៅវា វាត្រឡប់ Iterator ដែលមាន `next()` ផ្តល់ `{ value, done }` ម្តងមួយៗរហូតដល់ `done: true`។ **Generator Function (`function*`)** ជួយឱ្យសរសេរងាយស្រួលជាងមុន៖ រាល់ `yield` ផ្អាក Function ហើយផ្តល់តម្លៃមួយ រួចបន្តពីបន្ទាត់ដដែលពេលហៅ `next()` ម្តងទៀត។ ចំណែក `async function*` និង `for await...of` ប្រើសម្រាប់ទិន្នន័យ Asynchronous។'
    },
    khmerExplanation:
      'សូមគិតថា Iterator ដូចជា «ម៉ាស៊ីនចាក់ចម្រៀង» ដែលមានប៊ូតុង **Next (`next()`)**៖ (១) រាល់ពេលអ្នកចុច `next()` វាបង្ហាញ `{ value: "បទទី១", done: false }` ហើយឈប់រង់ចាំ។ (២) ពេលចប់បទទាំងអស់ វាត្រឡប់ `{ value: undefined, done: true }`។ (៣) ជាមួយ `function*` និង `yield` អ្នកមិនបាច់រក្សាអថេរ `index` ដោយដៃទេ — ព្រោះ `yield` ផ្អាក (Pause) និងបន្ត (Resume) កូដដោយស្វ័យប្រវត្តិ ហើយសូម្បីតែលំដាប់គ្មានទីបញ្ចប់ (Infinite Generator) ក៏មិនគាំងម៉ាស៊ីនដែរ!',
    terms: [
      {
        term: 'Iterable & Symbol.iterator',
        en: 'An object implementing `[Symbol.iterator]()` that returns an Iterator, enabling `for...of`, `[...iterable]`, and destructuring.',
        km: 'Object ដែលមាន `[Symbol.iterator]()` ត្រឡប់ Iterator អាចប្រើជាមួយ `for...of`, `[...iterable]` និង destructuring។'
      },
      {
        term: 'Iterator & next()',
        en: 'An object with a `next()` method returning `{ value, done }`, tracking its current position across calls.',
        km: 'Object ដែលមាន Method `next()` ត្រឡប់ `{ value, done }` និងចងចាំទីតាំងបច្ចុប្បន្ន។'
      },
      {
        term: 'Generator (function*)',
        en: 'A special function declared with `function*` that returns a Generator object (both an Iterable and an Iterator) capable of pausing and resuming.',
        km: 'Function ពិសេសប្រកាសដោយ `function*` ដែលត្រឡប់ Generator Object (ទាំង Iterable និង Iterator) អាចផ្អាក និងបន្តដំណើរការបាន។'
      },
      {
        term: 'yield & Pause/Resume',
        en: 'The `yield` keyword suspends generator execution, emits `{ value, done: false }`, and resumes on the next `.next()` call.',
        km: 'ពាក្យគន្លឹះ `yield` ផ្អាកដំណើរការ Generator, បញ្ជូន `{ value, done: false }` និងបន្តពេលហៅ `.next()` ម្តងទៀត។'
      },
      {
        term: 'yield* Delegation',
        en: 'Delegates iteration directly to another iterable or sub-generator until it finishes, then resumes the outer generator.',
        km: 'បញ្ជូនការរត់រង្វិលជុំទៅកាន់ Iterable ឬ Sub-generator មួយទៀតរហូតដល់ចប់ រួចបន្ត Generator ខាងក្រៅវិញ។'
      },
      {
        term: 'Async Iterator & for await...of',
        en: 'An object implementing `[Symbol.asyncIterator]()` whose `next()` returns a Promise resolving to `{ value, done }`, consumed cleanly with `for await...of`.',
        km: 'Object ដែលមាន `[Symbol.asyncIterator]()` ហើយ `next()` ត្រឡប់ Promise នៃ `{ value, done }` ដែលអានដោយ `for await...of`។'
      }
    ],
    syntax: `// 1. Custom Iterable using [Symbol.iterator]()
const range = {
  from: 1, to: 3,
  [Symbol.iterator]() {
    let cur = this.from, end = this.to;
    return {
      next() {
        return cur <= end ? { value: cur++, done: false } : { value: undefined, done: true };
      }
    };
  }
};

// 2. Generator Function with yield & yield*
function* subSteps() { yield 'cone'; yield 'ring'; }
function* sceneSteps() {
  yield 'cube';
  yield* subSteps();
}

// 3. Async Generator + for await...of
async function* asyncIds() {
  yield await Promise.resolve(1);
  yield await Promise.resolve(2);
}`,
    starterCode: `// Stage 18: JavaScript Iterators & Generators + Live 3D Sync
function* subShapes() {
  yield "cone";
  yield "ring";
}

function* sceneSequence() {
  yield "cube";
  yield "orb";
  yield* subShapes();
}

const gen = sceneSequence();
const first = gen.next();
const second = gen.next();
const rest = [...gen];

console.log("first:", first.value, first.done);
console.log("second:", second.value, second.done);
console.log("rest via yield*:", rest.join(","));
console.log("after done:", gen.next().done);

sceneAPI.syncIterator({
  mode: "delegate",
  sourceItems: ["cube", "orb", "cone", "ring"],
  stepCount: 5,
  currentValue: "ring",
  done: true,
  status: "completed",
  emitted: [first.value, second.value, ...rest],
  log: [
    "Step 1: yield -> 'cube' (done: false)",
    "Step 2: yield -> 'orb' (done: false)",
    "Step 3-4: yield* subShapes() -> 'cone', 'ring'",
    "Step 5: gen.next() -> { value: undefined, done: true }"
  ]
});`,
    expectedOutput: `first: cube false
second: orb false
rest via yield*: cone,ring
after done: true`,
    steps: {
      en: [
        'Define an inner generator `subShapes()` yielding `"cone"` and `"ring"`, and an outer generator `sceneSequence()` that yields `"cube"`, `"orb"`, and delegates via `yield* subShapes()`.',
        'Call `const gen = sceneSequence()` — note that the generator body does NOT run yet; it starts suspended.',
        'Call `gen.next()` twice to pull `{ value: "cube", done: false }` and `{ value: "orb", done: false }` one pause at a time.',
        'Use spread `[...gen]` to pull the remaining delegated values (`"cone"`, `"ring"`) automatically until `done: true`.',
        'Call `gen.next()` once more after completion and observe `{ value: undefined, done: true }`.',
        'Sync the generator sequence and `done` state to the 3D Iterator Explorer via `sceneAPI.syncIterator(...)`.'
      ],
      km: [
        'បង្កើត Generator ខាងក្នុង `subShapes()` និង Generator ខាងក្រៅ `sceneSequence()` ដែលប្រើ `yield` និង `yield* subShapes()`។',
        'ហៅ `const gen = sceneSequence()` — កូដខាងក្នុងមិនទាន់រត់ទេ វាស្ថិតក្នុងស្ថានភាព Suspended។',
        'ហៅ `gen.next()` ពីរដងដើម្បីទាញ `{ value: "cube", done: false }` និង `{ value: "orb", done: false }` ម្តងមួយជំហាន។',
        'ប្រើ `[...gen]` ដើម្បីទាញតម្លៃដែលនៅសល់តាម `yield*` (`"cone"`, `"ring"`) រហូតដល់ `done: true`។',
        'ហៅ `gen.next()` ម្តងទៀតក្រោយចប់ ដើម្បីឃើញ `{ value: undefined, done: true }`។',
        'បញ្ជូនលំដាប់ Iterator និងស្ថានភាព `done` ទៅឈុត 3D តាម `sceneAPI.syncIterator(...)`។'
      ]
    },
    mistakes: [
      {
        title: {
          en: 'Reusing an exhausted Generator or single-use Iterator',
          km: 'ព្យាយាមប្រើ Generator ដែលរត់ចប់ (`done: true`) ឡើងវិញ'
        },
        wrong: `function* nums() { yield 1; yield 2; }
const g = nums();
console.log([...g]); // [1, 2]
console.log([...g]); // [] (already exhausted!)`,
        right: `console.log([...nums()]); // [1, 2]
console.log([...nums()]); // [1, 2] (call nums() to create a fresh generator)`,
        explanation: {
          en: 'Once a generator reaches `done: true`, it cannot be rewound. Call the generator function again to obtain a fresh iterator.',
          km: 'ពេល Generator ឈានដល់ `done: true` វាមិនអាចត្រឡប់ក្រោយបានទេ។ ត្រូវហៅ Generator Function ម្តងទៀតដើម្បីបង្កើតថ្មី។'
        }
      },
      {
        title: {
          en: 'Using `for...of` or `[...gen]` on an Infinite Generator without a limit',
          km: 'ប្រើ `for...of` ឬ `[...gen]` លើ Infinite Generator ដោយគ្មានលក្ខខណ្ឌឈប់'
        },
        wrong: `function* forever() { let n = 0; while (true) yield n++; }
const all = [...forever()]; // Infinite loop / crashes browser tab!`,
        right: `const it = forever();
const firstThree = [it.next().value, it.next().value, it.next().value]; // [0, 1, 2]`,
        explanation: {
          en: 'Infinite generators are safe only when pulled lazily (`next()`, or `for...of` with `break`). Never spread (`...`) an unbounded generator.',
          km: 'Infinite Generator មានសុវត្ថិភាពតែពេលទាញម្តងមួយៗ (`next()` ឬ `for...of` មាន `break`)។ ហាមប្រើ `[...forever()]`!'
        }
      },
      {
        title: {
          en: 'Confusing `yield` with `yield*` when yielding another array or generator',
          km: 'ច្រឡំ `yield` ជាមួយ `yield*` ពេលបញ្ជូន Array ឬ Sub-generator'
        },
        wrong: `function* g() { yield [1, 2]; }
console.log([...g()]); // [[1, 2]] (yields ONE array, not 1 then 2)`,
        right: `function* g() { yield* [1, 2]; }
console.log([...g()]); // [1, 2] (delegates each element)`,
        explanation: {
          en: '`yield arr` emits the array itself as a single value; `yield* arr` delegates into `arr[Symbol.iterator]()` and emits each element individually.',
          km: '`yield arr` ផ្តល់ Array ទាំងមូលជាតម្លៃតែមួយ; ចំណែក `yield* arr` បញ្ជូនធាតុនីមួយៗក្នុង Array ម្តងមួយៗ។'
        }
      },
      {
        title: {
          en: 'Using `for...of` instead of `for await...of` on an Async Iterable',
          km: 'ប្រើ `for...of` ជំនួស `for await...of` លើ Async Iterable'
        },
        wrong: `async function* stream() { yield 1; }
for (const x of stream()) {} // TypeError: stream() is not iterable!`,
        right: `async function run() {
  for await (const x of stream()) { console.log(x); }
}`,
        explanation: {
          en: 'Async generators implement `[Symbol.asyncIterator]`, not `[Symbol.iterator]`, so they must be consumed with `for await...of` or `await iter.next()`.',
          km: 'Async Generator ប្រើ `[Symbol.asyncIterator]` មិនមែន `[Symbol.iterator]` ទេ ដូច្នេះត្រូវអានដោយ `for await...of` ឬ `await iter.next()`។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Write a generator `function* countdown(start)` that yields numbers from `start` down to `1` and then delegates `"GO!"` via `yield* ["GO!"]`. Collect `[...countdown(3)]`, log it, and sync the emitted sequence to 3D with `sceneAPI.syncIterator(...)`.',
        km: 'សរសេរ Generator `function* countdown(start)` ដែល `yield` លេខថយក្រោយពី `start` ដល់ `1` រួចប្រើ `yield* ["GO!"]`។ ប្រមូល `[...countdown(3)]`, បង្ហាញលទ្ធផល និងបញ្ជូនទៅ 3D ដោយ `sceneAPI.syncIterator(...)`។'
      },
      hint: {
        en: 'Loop `for (let n = start; n >= 1; n--) yield n;` followed by `yield* ["GO!"];`.',
        km: 'ប្រើរង្វិលជុំ `for (let n = start; n >= 1; n--) yield n;` រួចបន្តដោយ `yield* ["GO!"];`។'
      },
      starterCode: `function* countdown(start) {
  // TODO: yield start down to 1, then yield* ["GO!"]
}

const out = [...countdown(3)];
console.log(out.join(","));`,
      modelSolution: {
        code: `function* countdown(start) {
  for (let n = start; n >= 1; n -= 1) {
    yield n;
  }
  yield* ["GO!"];
}

const out = [...countdown(3)];
console.log(out.join(","));

sceneAPI.syncIterator({
  mode: "delegate",
  sourceItems: ["3", "2", "1", "GO!"],
  stepCount: 5,
  currentValue: "GO!",
  done: true,
  status: "completed",
  emitted: out.map(String),
  log: [
    "yield 3 -> yield 2 -> yield 1",
    "yield* ['GO!'] -> 'GO!'",
    "Generator completed (done: true)"
  ]
});`,
        explanation: {
          en: '`countdown(3)` pauses at each `yield n`, then delegates to `["GO!"]` via `yield*`, producing `3,2,1,GO!` and syncing the sequence to the 3D Iterator Explorer.',
          km: '`countdown(3)` ផ្អាកត្រង់ `yield n` នីមួយៗ រួចប្រើ `yield* ["GO!"]` បង្កើតបាន `3,2,1,GO!` និងបញ្ជូនទៅឈុត 3D។'
        }
      }
    },
    visual3d: {
      mode: 'iterator-explorer',
      title: {
        en: '3D Iterator & Generator Execution Explorer',
        km: 'ឧបករណ៍មើលដំណើរការ Iterator និង Generator 3D'
      },
      caption: {
        en: 'Left queue = Iterable Source · Center hub = Iterator/Generator (amber = suspended/paused, emerald = completed, cyan = async) · Right stage = emitted { value, done } sequence.',
        km: 'ជួរខាងឆ្វេង = Iterable Source · កណ្តាល = Iterator/Generator (លឿងទុំ = ផ្អាក, បៃតង = ចប់, ខៀវស្រាល = Async) · ខាងស្តាំ = តម្លៃ { value, done } ដែលបញ្ចេញ។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'Introduction to Iteration', km: '០១. សេចក្តីផ្តើមអំពី Iteration' },
        terms: ['iteration', 'for...of', 'protocol'],
        explanation: {
          en: 'Iteration is the uniform process of stepping through a sequence of values one by one. In ES6+, JavaScript standardized iteration so arrays, strings, Maps, Sets, and your own objects all work with `for...of`.',
          km: 'Iteration គឺជាដំណើរការដើរអានតម្លៃម្តងមួយៗតាមលំដាប់។ ក្នុង ES6+ JavaScript បានកំណត់ស្តង់ដារតែមួយដើម្បីឱ្យ Array, String, Map, Set និង Object ផ្ទាល់ខ្លួនប្រើ `for...of` បានដូចគ្នា។'
        },
        useCase: {
          en: 'Processing collections, streams, pagination results, or 3D animation frames cleanly.',
          km: 'ដំណើរការបណ្តុំទិន្នន័យ, ទំព័រទិន្នន័យ ឬ Frame ចលនា 3D ដោយស្អាត។'
        },
        syntax: `const out = [];
for (const ch of "JS3D") out.push(ch);
console.log(out.join("-"));`,
        output: `J-S-3-D`,
        mistake: {
          bad: `for (const x of { a: 1 }) {} // TypeError: plain objects are not iterable by default`,
          good: `for (const [k, v] of Object.entries({ a: 1 })) {}`
        },
        exercise: {
          en: 'Loop over `"CODE"` with `for...of` and collect the characters in an array.',
          km: 'ប្រើ `for...of` អានពាក្យ `"CODE"` ហើយរក្សាតួអក្សរក្នុង Array។'
        }
      },
      {
        num: '02',
        title: { en: 'Iterable vs Iterator', km: '០២. Iterable ធៀបនឹង Iterator' },
        terms: ['Iterable', 'Iterator', 'separation'],
        explanation: {
          en: 'An **Iterable** is a data source with `[Symbol.iterator]()`. An **Iterator** is the stateful cursor returned by calling `[Symbol.iterator]()` that exposes `next()`.',
          km: '**Iterable** ជាប្រភពទិន្នន័យដែលមាន `[Symbol.iterator]()`។ **Iterator** ជាឧបករណ៍ដើរអានដែលត្រឡប់ពី `[Symbol.iterator]()` និងមាន `next()`។'
        },
        useCase: {
          en: 'Opening two independent cursors over the same array without interfering with each other.',
          km: 'បង្កើត Iterator ពីរផ្សេងគ្នាលើ Array តែមួយដោយមិនប៉ះពាល់គ្នា។'
        },
        syntax: `const arr = [10, 20];
const it1 = arr[Symbol.iterator]();
const it2 = arr[Symbol.iterator]();
console.log(it1.next().value, it1.next().value, it2.next().value);`,
        output: `10 20 10`,
        mistake: {
          bad: `arr.next() // TypeError: arrays are Iterables, not Iterators`,
          good: `arr[Symbol.iterator]().next()`
        },
        exercise: {
          en: 'Create an iterator from `[5, 6]` and pull both values with `.next().value`.',
          km: 'បង្កើត Iterator ពី `[5, 6]` រួចទាញតម្លៃទាំងពីរដោយ `.next().value`។'
        }
      },
      {
        num: '03',
        title: { en: 'Iterable Protocol', km: '០៣. Iterable Protocol' },
        terms: ['[Symbol.iterator]', 'spread', 'destructuring'],
        explanation: {
          en: 'An object satisfies the Iterable Protocol when it defines a zero-argument `[Symbol.iterator]()` method returning an Iterator. That single method unlocks `for...of`, `[...obj]`, and `const [a, b] = obj`.',
          km: 'Object មួយគោរព Iterable Protocol ពេលវាមាន Method `[Symbol.iterator]()` ត្រឡប់ Iterator ដែលអាចប្រើ `for...of`, `[...obj]` និង destructuring។'
        },
        useCase: {
          en: 'Making custom collections work seamlessly with every built-in JS syntax.',
          km: 'ធ្វើឱ្យ Object ផ្ទាល់ខ្លួនដំណើរការជាមួយវាក្យសម្ព័ន្ធដើមទាំងអស់របស់ JS។'
        },
        syntax: `const pair = {
  [Symbol.iterator]() {
    let i = 0;
    const vals = ["A", "B"];
    return { next: () => (i < vals.length ? { value: vals[i++], done: false } : { value: undefined, done: true }) };
  }
};
const [first, second] = pair;
console.log(first, second);`,
        output: `A B`,
        mistake: {
          bad: `[Symbol.iterator]() { return [1, 2]; } // TypeError: returned value has no next()`,
          good: `[Symbol.iterator]() { return [1, 2][Symbol.iterator](); }`
        },
        exercise: {
          en: 'Use spread `[...pair]` and verify it produces `["A", "B"]`.',
          km: 'ប្រើ `[...pair]` ហើយផ្ទៀងផ្ទាត់ថាវាបង្កើត `["A", "B"]`។'
        }
      },
      {
        num: '04',
        title: { en: 'Iterator Protocol', km: '០៤. Iterator Protocol' },
        terms: ['next()', '{ value, done }'],
        explanation: {
          en: 'The Iterator Protocol requires an object with a `next()` method that returns an object `{ value, done }`, where `done` is `false` while producing items and `true` when finished.',
          km: 'Iterator Protocol តម្រូវឱ្យ Object មាន Method `next()` ដែលត្រឡប់ `{ value, done }` ដែល `done` ជា `false` ពេលមានតម្លៃ និង `true` ពេលចប់។'
        },
        useCase: {
          en: 'Manually pulling items on demand without loading everything at once.',
          km: 'ទាញទិន្នន័យម្តងមួយៗតាមតម្រូវការដោយមិនផ្ទុកទាំងអស់ក្នុងអង្គចងចាំ។'
        },
        syntax: `const it = [7, 8][Symbol.iterator]();
console.log(it.next().value, it.next().value, it.next().done);`,
        output: `7 8 true`,
        mistake: {
          bad: `next() { return 7; } // TypeError: Iterator result 7 is not an object`,
          good: `next() { return { value: 7, done: false }; }`
        },
        exercise: {
          en: 'Call `next()` three times on `["x", "y"][Symbol.iterator]()` and log `done` each time.',
          km: 'ហៅ `next()` ៣ ដងលើ `["x", "y"][Symbol.iterator]()` រួចបង្ហាញ `done` គ្រប់ជំហាន។'
        }
      },
      {
        num: '05',
        title: { en: 'Symbol.iterator', km: '០៥. Symbol.iterator' },
        terms: ['well-known symbol', 'Symbol.iterator'],
        explanation: {
          en: '`Symbol.iterator` is a well-known Symbol key used by the JavaScript engine to look up an object\'s default iterator method without colliding with regular string property names.',
          km: '`Symbol.iterator` ជា Well-known Symbol ដែល JS Engine ប្រើដើម្បីស្វែងរក Iterator ដើមរបស់ Object ដោយមិនប៉ះទង្គិចនឹងឈ្មោះ Property ធម្មតា។'
        },
        useCase: {
          en: 'Checking whether any unknown value is iterable before looping.',
          km: 'ពិនិត្យថាអថេរណាមួយអាចប្រើ `for...of` បានឬទេមុនរត់រង្វិលជុំ។'
        },
        syntax: `const isIterable = (v) => v != null && typeof v[Symbol.iterator] === "function";
console.log(isIterable([1]), isIterable("hi"), isIterable(42));`,
        output: `true true false`,
        mistake: {
          bad: `obj["Symbol.iterator"] // string key, NOT the Symbol!`,
          good: `obj[Symbol.iterator]`
        },
        exercise: {
          en: 'Test `isIterable(new Map())` and `isIterable(new Set())`.',
          km: 'សាកល្បង `isIterable(new Map())` និង `isIterable(new Set())`។'
        }
      },
      {
        num: '06',
        title: { en: 'next() Method', km: '០៦. Method next()' },
        terms: ['next()', 'pull-based', 'cursor'],
        explanation: {
          en: '`next()` is pull-based: the consumer decides exactly when to ask for the next value. Even after reaching `done: true`, further `next()` calls safely keep returning `{ value: undefined, done: true }`.',
          km: '`next()` ជាប្រព័ន្ធទាញតាមតម្រូវការ៖ អ្នកប្រើសម្រេចថាពេលណាត្រូវទាញតម្លៃបន្ទាប់។ ក្រោយ `done: true` ការហៅ `next()` បន្តត្រឡប់ `{ value: undefined, done: true }`។'
        },
        useCase: {
          en: 'Stepping through wizard screens, tutorials, or animation keyframes one click at a time.',
          km: 'ដើរតាមជំហាន Wizard ឬ Keyframe ចលនាម្តងមួយចុច។'
        },
        syntax: `const it = ["one"][Symbol.iterator]();
const r1 = it.next();
const r2 = it.next();
const r3 = it.next();
console.log(r1.value, r2.done, r3.done);`,
        output: `one true true`,
        mistake: {
          bad: `// Assuming calling next() after done: true throws an error`,
          good: `// It safely returns { value: undefined, done: true }`
        },
        exercise: {
          en: 'Step manually through a Set of 2 items using `next()` until `done` is `true`.',
          km: 'ដើរអាន Set ដែលមាន ២ ធាតុដោយ `next()` រហូតដល់ `done` ជា `true`។'
        }
      },
      {
        num: '07',
        title: { en: 'Understanding { value, done }', km: '០៧. ការយល់ពី { value, done }' },
        terms: ['value', 'done', 'return value'],
        explanation: {
          en: 'Every `next()` result has two fields: `value` (the current item or final return value) and `done` (`false` while active, `true` when finished). Note that `for...of` ignores the `value` when `done` is `true`.',
          km: 'លទ្ធផល `next()` មាន `value` និង `done` (`false` កំពុងរត់, `true` ចប់)។ សូមចំណាំថា `for...of` មិនយក `value` ពេល `done: true` ឡើយ។'
        },
        useCase: {
          en: 'Understanding why a generator\'s `return "END"` is visible in `next()` but skipped by `for...of`.',
          km: 'យល់មូលហេតុដែល `return "END"` ក្នុង Generator ឃើញក្នុង `next()` ប៉ុន្តែ `for...of` រំលងវា។'
        },
        syntax: `function* demo() { yield "A"; return "DONE"; }
const g = demo();
console.log(g.next().value, g.next().value);
console.log([...demo()].join(","));`,
        output: `A DONE
A`,
        mistake: {
          bad: `// Expecting [...demo()] to include the final 'return' value`,
          good: `// Use 'yield' for values consumed by for...of and spread`
        },
        exercise: {
          en: 'Inspect both `value` and `done` on the final `return` step of `demo()`.',
          km: 'ពិនិត្យទាំង `value` និង `done` នៅជំហាន `return` ចុងក្រោយរបស់ `demo()`។'
        }
      },
      {
        num: '08',
        title: { en: 'Built-in Iterables', km: '០៨. Built-in Iterables ក្នុង JavaScript' },
        terms: ['Array', 'String', 'Map', 'Set', 'TypedArray'],
        explanation: {
          en: 'Built-in iterables include `Array`, `String`, `Map`, `Set`, `TypedArray`, `arguments`, and DOM `NodeList`. Plain `{}` objects are NOT iterable unless you add `[Symbol.iterator]()`.',
          km: 'Built-in Iterables រួមមាន `Array`, `String`, `Map`, `Set`, `TypedArray` និង DOM `NodeList`។ ចំណែក `{}` ធម្មតាមិនមែនជា Iterable ទេ។'
        },
        useCase: {
          en: 'Converting any iterable into an array with `Array.from()` or `[...iterable]`.',
          km: 'បម្លែង Iterable ណាមួយទៅជា Array ដោយ `Array.from()` ឬ `[...iterable]`។'
        },
        syntax: `const s = new Set([1, 2, 2, 3]);
const m = new Map([["a", 1], ["b", 2]]);
console.log([...s].join(","), [...m.keys()].join(","));`,
        output: `1,2,3 a,b`,
        mistake: {
          bad: `[...{ a: 1, b: 2 }] // TypeError: object is not iterable`,
          good: `[...Object.values({ a: 1, b: 2 })]`
        },
        exercise: {
          en: 'Spread a `Map` into an array of `[key, value]` pairs and log its length.',
          km: 'ប្រើ Spread `[...map]` ដើម្បីបម្លែង Map ជា Array នៃ `[key, value]` រួចបង្ហាញប្រវែង។'
        }
      },
      {
        num: '09',
        title: { en: 'Custom Iterators', km: '០៩. Custom Iterators' },
        terms: ['custom iterable', 'range', 'for...of'],
        explanation: {
          en: 'By implementing `[Symbol.iterator]()` on your own object or class, you define exactly how `for...of` and `...` traverse your custom data structure.',
          km: 'ដោយសរសេរ `[Symbol.iterator]()` លើ Object ឬ Class ផ្ទាល់ខ្លួន អ្នកកំណត់របៀបដែល `for...of` និង `...` ដើរអានទិន្នន័យរបស់អ្នក។'
        },
        useCase: {
          en: 'Custom numeric ranges, linked lists, trees, or playlist queues.',
          km: 'ជួរលេខ Range, Linked Lists, Trees ឬបញ្ជីចាក់ចម្រៀង។'
        },
        syntax: `const stepRange = {
  start: 0, end: 6, step: 2,
  [Symbol.iterator]() {
    let cur = this.start;
    const { end, step } = this;
    return {
      next() {
        if (cur <= end) { const v = cur; cur += step; return { value: v, done: false }; }
        return { value: undefined, done: true };
      }
    };
  }
};
console.log([...stepRange].join(","));`,
        output: `0,2,4,6`,
        mistake: {
          bad: `// Storing iteration index directly on 'this' instead of inside [Symbol.iterator]()`,
          good: `// Keep 'let cur = this.start' local inside [Symbol.iterator]() so the object is reusable`
        },
        exercise: {
          en: 'Spread `stepRange` twice in a row and confirm both produce `0,2,4,6`.',
          km: 'ប្រើ `[...stepRange]` ពីរដងជាប់គ្នា ហើយបញ្ជាក់ថាទាំងពីរដងផ្តល់ `0,2,4,6`។'
        }
      },
      {
        num: '10',
        title: { en: 'Creating an Iterator Manually', km: '១០. ការបង្កើត Iterator ដោយដៃ' },
        terms: ['factory function', 'closure', 'iterable iterator'],
        explanation: {
          en: 'A manual iterator factory uses a closure to hold the cursor state and returns an object with `next()`. Adding `[Symbol.iterator]() { return this; }` makes it both an Iterator and an Iterable.',
          km: 'ការបង្កើត Iterator ដោយដៃប្រើ Closure រក្សាទីតាំង និងត្រឡប់ Object មាន `next()`។ ការបន្ថែម `[Symbol.iterator]() { return this; }` ធ្វើឱ្យវាប្រើ `for...of` បានផងដែរ។'
        },
        useCase: {
          en: 'Understanding the exact state machine that `function*` automates under the hood.',
          km: 'យល់ពីយន្តការ State Machine ពិតប្រាកដដែល `function*` ធ្វើដោយស្វ័យប្រវត្តិ។'
        },
        syntax: `function makeCounter(max) {
  let n = 1;
  return {
    next() { return n <= max ? { value: n++, done: false } : { value: undefined, done: true }; },
    [Symbol.iterator]() { return this; }
  };
}
console.log([...makeCounter(3)].join("-"));`,
        output: `1-2-3`,
        mistake: {
          bad: `// Forgetting [Symbol.iterator]() { return this; } when passing an iterator to for...of`,
          good: `// Include [Symbol.iterator]() { return this; } for iterable iterators`
        },
        exercise: {
          en: 'Build `makeCountdown(3)` manually so `[...makeCountdown(3)]` yields `[3, 2, 1]`.',
          km: 'បង្កើត `makeCountdown(3)` ដោយដៃដើម្បីឱ្យ `[...makeCountdown(3)]` ផ្តល់ `[3, 2, 1]`។'
        }
      },
      {
        num: '11',
        title: { en: 'Generator Functions', km: '១១. Generator Functions' },
        terms: ['generator', 'lazy evaluation', 'state machine'],
        explanation: {
          en: 'Generator Functions replace verbose manual iterator state machines with clean sequential code. Calling a generator function returns a Generator object without executing the body until the first `next()`.',
          km: 'Generator Functions ជំនួសកូដ Iterator វែងៗដោយកូដខ្លីងាយអាន។ ការហៅវាត្រឡប់ Generator Object ដោយមិនទាន់រត់កូដខាងក្នុងរហូតដល់ហៅ `next()` ដំបូង។'
        },
        useCase: {
          en: 'Writing custom iterables, lazy data pipelines, and step-by-step workflows.',
          km: 'សរសេរ Custom Iterables, Lazy Data Pipelines និងលំហូរការងារតាមជំហាន។'
        },
        syntax: `function* colors() {
  yield "cyan";
  yield "violet";
  yield "amber";
}
console.log([...colors()].join(","));`,
        output: `cyan,violet,amber`,
        mistake: {
          bad: `const g = ()* => {}; // SyntaxError: arrow functions cannot be generators`,
          good: `function* g() { yield 1; }`
        },
        exercise: {
          en: 'Write a generator `seasons()` yielding 4 strings and spread it into an array.',
          km: 'សរសេរ Generator `seasons()` ដែល `yield` រដូវទាំង ៤ រួចបម្លែងជា Array។'
        }
      },
      {
        num: '12',
        title: { en: 'function* Syntax', km: '១២. វាក្យសម្ព័ន្ធ function*' },
        terms: ['function*', 'generator method', 'class generator'],
        explanation: {
          en: 'The asterisk `*` marks a generator in function declarations (`function* gen()`), expressions (`const g = function* () {}`), and object/class methods (`*[Symbol.iterator]() {}`).',
          km: 'សញ្ញា `*` បញ្ជាក់ថាជា Generator ទាំងក្នុង Declaration (`function* gen()`), Expression និង Method ក្នុង Class ឬ Object (`*[Symbol.iterator]()`)។'
        },
        useCase: {
          en: 'Implementing `*[Symbol.iterator]()` on ES6 Classes in just 3 lines of code.',
          km: 'សរសេរ `*[Symbol.iterator]()` លើ ES6 Class ត្រឹម ៣ បន្ទាត់។'
        },
        syntax: `class Bag {
  constructor(items) { this.items = items; }
  *[Symbol.iterator]() {
    for (const x of this.items) yield x;
  }
}
console.log([...new Bag(["pen", "book"])].join("+"));`,
        output: `pen+book`,
        mistake: {
          bad: `new colors() // TypeError: generator functions cannot be called with 'new'`,
          good: `const iter = colors();`
        },
        exercise: {
          en: 'Add `*[Symbol.iterator]()` to a `Playlist` class so `for...of` iterates its tracks.',
          km: 'បន្ថែម `*[Symbol.iterator]()` លើ Class `Playlist` ដើម្បីប្រើ `for...of` បាន។'
        }
      },
      {
        num: '13',
        title: { en: 'yield Keyword', km: '១៣. ពាក្យគន្លឹះ yield' },
        terms: ['yield', 'suspend', 'lazy'],
        explanation: {
          en: '`yield expr` pauses the generator, outputs `{ value: expr, done: false }`, and preserves all local variables on the generator frame until the next `.next()` resumes execution.',
          km: '`yield expr` ផ្អាក Generator, បញ្ចេញ `{ value: expr, done: false }` និងរក្សាអថេរក្នុង Function ទាំងអស់រហូតដល់ `.next()` បន្ទាប់។'
        },
        useCase: {
          en: 'Computing expensive values lazily only when requested by the caller.',
          km: 'គណនាតម្លៃធំៗតែពេលអ្នកហៅត្រូវការ (Lazy Evaluation)។'
        },
        syntax: `function* squares(n) {
  for (let i = 1; i <= n; i += 1) yield i * i;
}
console.log([...squares(4)].join(","));`,
        output: `1,4,9,16`,
        mistake: {
          bad: `function* bad(arr) { arr.forEach((x) => yield x); } // SyntaxError: yield inside callback`,
          good: `function* good(arr) { for (const x of arr) yield x; }`
        },
        exercise: {
          en: 'Write `function* evens(n)` yielding even numbers from `2` up to `n`.',
          km: 'សរសេរ `function* evens(n)` ដែល `yield` លេខគូពី `2` ដល់ `n`។'
        }
      },
      {
        num: '14',
        title: { en: 'Generator Execution Flow', km: '១៤. លំហូរដំណើរការរបស់ Generator' },
        terms: ['suspended', 'running', 'completed'],
        explanation: {
          en: 'A generator runs only between `next()` calls: code before the first `yield` runs on the 1st `next()`, code between `yield` 1 and 2 runs on the 2nd `next()`, and code after the last `yield` runs on the final `next()`.',
          km: 'Generator រត់តែចន្លោះការហៅ `next()` ប៉ុណ្ណោះ៖ កូដមុន `yield` ទី១ រត់ពេលហៅ `next()` លើកទី១ ហើយផ្អាករង់ចាំរហូតដល់ `next()` បន្ទាប់។'
        },
        useCase: {
          en: 'Controlling step-by-step execution order in animations, parsers, or coroutines.',
          km: 'គ្រប់គ្រងលំដាប់ដំណើរការតាមជំហានក្នុងចលនា ឬ Parser។'
        },
        syntax: `const trace = [];
function* flow() {
  trace.push("start");
  yield 1;
  trace.push("mid");
  yield 2;
  trace.push("end");
}
const g = flow();
trace.push("created");
g.next();
g.next();
g.next();
console.log(trace.join("->"));`,
        output: `created->start->mid->end`,
        mistake: {
          bad: `// Expecting "start" to log immediately when calling flow() without .next()`,
          good: `// Calling flow() only creates the suspended generator; .next() starts execution`
        },
        exercise: {
          en: 'Trace when `"mid"` is pushed by calling `g.next()` only once.',
          km: 'ពិនិត្យថា `"mid"` មិនទាន់រត់ទេបើហៅ `g.next()` តែម្តង។'
        }
      },
      {
        num: '15',
        title: { en: 'Generator Parameters (Two-Way Communication)', km: '១៥. ការបញ្ជូនតម្លៃចូល Generator តាម next(val)' },
        terms: ['next(arg)', 'two-way', 'input'],
        explanation: {
          en: 'Passing an argument to `gen.next(value)` injects `value` as the result of the **currently paused `yield` expression**, enabling two-way communication. (The very first `next()` starts the generator, so its argument is ignored.)',
          km: 'ការបញ្ជូនតម្លៃក្នុង `gen.next(value)` ដាក់តម្លៃនោះជាលទ្ធផលនៃ `yield` ដែលកំពុងផ្អាក (សូមចំណាំ `next()` លើកទី១ គ្រាន់តែចាប់ផ្តើម Generator)។'
        },
        useCase: {
          en: 'Interactive state machines, dynamic accumulators, and coroutine runners.',
          km: 'State Machines អន្តរកម្ម និងការគណនាបូកបន្តតាមតម្លៃបញ្ចូល។'
        },
        syntax: `function* adder() {
  const a = yield "need a";
  const b = yield "need b";
  return a + b;
}
const g = adder();
console.log(g.next().value, g.next(10).value, g.next(15).value);`,
        output: `need a need b 25`,
        mistake: {
          bad: `g.next(10) // on the very first next(), 10 is ignored because no yield is paused yet`,
          good: `g.next(); g.next(10); // prime first, then send value`
        },
        exercise: {
          en: 'Send `7` and `8` into `adder()` and confirm the final returned value is `15`.',
          km: 'បញ្ជូន `7` និង `8` ចូល `adder()` ហើយបញ្ជាក់ថាលទ្ធផលចុងក្រោយជា `15`។'
        }
      },
      {
        num: '16',
        title: { en: 'yield* Delegation', km: '១៦. ការផ្ទេរការរត់ដោយ yield*' },
        terms: ['yield*', 'composition', 'recursion'],
        explanation: {
          en: '`yield* iterable` delegates control to another generator or any iterable (Array, String, Set), forwarding every yielded item and even capturing the inner generator\'s `return` value.',
          km: '`yield* iterable` ផ្ទេរការបញ្ចេញតម្លៃទៅ Generator ឬ Iterable ផ្សេង ហើយអាចទទួលយកតម្លៃ `return` របស់ Generator ខាងក្នុងផងដែរ។'
        },
        useCase: {
          en: 'Composing small generators or recursively traversing trees and scene graphs.',
          km: 'ផ្សំ Generator តូចៗ ឬដើរអានរចនាសម្ព័ន្ធ Tree និង 3D Scene Graph។'
        },
        syntax: `function* inner() { yield "B"; yield "C"; return "OK"; }
function* outer() {
  yield "A";
  const status = yield* inner();
  yield status;
}
console.log([...outer()].join(","));`,
        output: `A,B,C,OK`,
        mistake: {
          bad: `yield inner() // emits the Generator object itself instead of its values`,
          good: `yield* inner() // delegates and emits "B", "C"`
        },
        exercise: {
          en: 'Use `yield*` to flatten `["x", "y"]` inside a generator between `"start"` and `"end"`.',
          km: 'ប្រើ `yield*` បញ្ចូល `["x", "y"]` នៅចន្លោះ `"start"` និង `"end"`។'
        }
      },
      {
        num: '17',
        title: { en: 'Infinite Generators', km: '១៧. Infinite Generators' },
        terms: ['infinite sequence', 'while (true)', 'lazy'],
        explanation: {
          en: 'Because generators pause at every `yield`, a `while (true)` loop inside `function*` never hangs the browser — it computes the next ID or sequence number only when `next()` is called.',
          km: 'ដោយសារ Generator ផ្អាកនៅរាល់ `yield` នោះ `while (true)` ក្នុង `function*` មិនធ្វើឱ្យកម្មវិធីគាំងទេ ព្រោះវាគណនាតែពេលហៅ `next()`។'
        },
        useCase: {
          en: 'Unique ID generators, Fibonacci streams, and cyclic color/theme pickers.',
          km: 'បង្កើតលេខ ID បន្តបន្ទាប់, លំដាប់ Fibonacci ឬការប្តូរពណ៌វិលជុំ។'
        },
        syntax: `function* idStream(prefix) {
  let id = 1;
  while (true) yield prefix + "-" + id++;
}
const ids = idStream("MESH");
console.log(ids.next().value, ids.next().value, ids.next().value);`,
        output: `MESH-1 MESH-2 MESH-3`,
        mistake: {
          bad: `[...idStream("ID")] // hangs forever trying to exhaust an infinite sequence`,
          good: `// Pull fixed counts with next() or a take(gen, limit) helper`
        },
        exercise: {
          en: 'Write a `take(iter, count)` helper that collects the first `count` items from `idStream("N")`.',
          km: 'សរសេរ Helper `take(iter, count)` ដើម្បីទាញយកចំនួន `count` ដំបូងពី `idStream("N")`។'
        }
      },
      {
        num: '18',
        title: { en: 'Async Iterators', km: '១៨. Async Iterators' },
        terms: ['Symbol.asyncIterator', 'async function*', 'Promise'],
        explanation: {
          en: 'An Async Iterator implements `[Symbol.asyncIterator]()` whose `next()` returns a `Promise` resolving to `{ value, done }`. `async function*` lets you combine `await` and `yield` cleanly.',
          km: 'Async Iterator ប្រើ `[Symbol.asyncIterator]()` ដែល `next()` ត្រឡប់ `Promise` នៃ `{ value, done }`។ `async function*` អនុញ្ញាតឱ្យប្រើ `await` និង `yield` រួមគ្នា។'
        },
        useCase: {
          en: 'Reading paginated API endpoints, Web Streams, or chunked file downloads.',
          km: 'អានទិន្នន័យ API តាមទំព័រ, Web Streams ឬការទាញយកឯកសារជាដុំៗ។'
        },
        syntax: `async function* asyncNums() {
  yield await Promise.resolve(10);
  yield await Promise.resolve(20);
}
return (async () => {
  const it = asyncNums();
  const a = await it.next();
  const b = await it.next();
  const c = await it.next();
  console.log(a.value, b.value, c.done);
})();`,
        output: `10 20 true`,
        mistake: {
          bad: `const val = asyncNums().next().value; // undefined! next() returns a Promise`,
          good: `const { value } = await asyncNums().next();`
        },
        exercise: {
          en: 'Create an `async function*` that yields two resolved strings and read them with `await it.next()`.',
          km: 'បង្កើត `async function*` ដែល `yield` String ពីរ រួចអានដោយ `await it.next()`។'
        }
      },
      {
        num: '19',
        title: { en: 'for await...of Loop', km: '១៩. រង្វិលជុំ for await...of' },
        terms: ['for await...of', 'async loop'],
        explanation: {
          en: '`for await (const item of asyncIterable)` automatically awaits each `next()` Promise in order inside an `async` function until `done: true`.',
          km: '`for await (const item of asyncIterable)` រង់ចាំ (`await`) រាល់ `next()` Promise តាមលំដាប់ដោយស្វ័យប្រវត្តិក្នុង `async` Function រហូតដល់ `done: true`។'
        },
        useCase: {
          en: 'Consuming async generators, paginated fetch loops, or arrays of Promises sequentially.',
          km: 'អាន Async Generator ឬលំដាប់ Promise តាមលំដាប់លំដោយ។'
        },
        syntax: `async function* pages() {
  for (const p of ["P1", "P2", "P3"]) {
    yield await Promise.resolve(p);
  }
}
return (async () => {
  const seen = [];
  for await (const page of pages()) seen.push(page);
  console.log(seen.join(","));
})();`,
        output: `P1,P2,P3`,
        mistake: {
          bad: `for await (const x of pages()) {} // SyntaxError if used outside an async function`,
          good: `async function load() { for await (const x of pages()) { ... } }`
        },
        exercise: {
          en: 'Use `for await...of` over `[Promise.resolve(1), Promise.resolve(2)]` and sum them.',
          km: 'ប្រើ `for await...of` លើ `[Promise.resolve(1), Promise.resolve(2)]` រួចបូកបញ្ចូលគ្នា។'
        }
      },
      {
        num: '20',
        title: { en: 'Practical Data Iteration (Lazy Pipelines)', km: '២០. ការអនុវត្តជាក់ស្តែង៖ Lazy Data Pipelines' },
        terms: ['lazy filter', 'lazy map', 'memory efficient'],
        explanation: {
          en: 'Chaining generators (`map`, `filter`, `take`) processes massive datasets one item at a time without creating intermediate arrays in memory.',
          km: 'ការភ្ជាប់ Generator (`map`, `filter`, `take`) ដំណើរការទិន្នន័យធំៗម្តងមួយធាតុ ដោយមិនបង្កើត Array កណ្តាលស៊ីអង្គចងចាំឡើយ។'
        },
        useCase: {
          en: 'Scanning large logs, filtering 100k records for the first 5 matches.',
          km: 'ស្វែងរកលទ្ធផល ៥ ដំបូងពីទិន្នន័យរាប់សែនជួរដោយសន្សំ RAM។'
        },
        syntax: `function* filterGen(iter, pred) {
  for (const x of iter) if (pred(x)) yield x;
}
function* takeGen(iter, limit) {
  let c = 0;
  for (const x of iter) { if (c++ >= limit) return; yield x; }
}
const nums = [1, 2, 3, 4, 5, 6, 7, 8];
console.log([...takeGen(filterGen(nums, (n) => n % 2 === 0), 3)].join(","));`,
        output: `2,4,6`,
        mistake: {
          bad: `// Calling .filter().map().slice(0, 3) on 1M items allocates full intermediate arrays`,
          good: `// Lazy generator pipelines stop immediately after finding the 3rd match`
        },
        exercise: {
          en: 'Add a `mapGen(iter, fn)` generator and double the first 3 even numbers.',
          km: 'បន្ថែម `mapGen(iter, fn)` ដើម្បីគុណ ២ លើលេខគូ ៣ ដំបូង។'
        }
      },
      {
        num: '21',
        title: { en: 'DOM Collection Iteration', km: '២១. ការរត់រង្វិលជុំលើ DOM Collections' },
        terms: ['NodeList', 'HTMLCollection', 'Array.from'],
        explanation: {
          en: 'In browsers, `document.querySelectorAll(".card")` returns an iterable `NodeList`, so you can loop with `for...of` or convert with `[...nodes]` — even though it is not a full Array.',
          km: 'ក្នុង Browser នោះ `document.querySelectorAll(".card")` ត្រឡប់ `NodeList` ដែលជា Iterable អាចប្រើ `for...of` ឬ `[...nodes]` បានផ្ទាល់។'
        },
        useCase: {
          en: 'Updating classes, reading attributes, or binding listeners across matched DOM elements.',
          km: 'កែ Class ឬអាន Attribute លើ Element ទាំងអស់ដែលជ្រើសបានពី DOM។'
        },
        syntax: `// Simulating a DOM NodeList-like iterable collection
const mockNodeList = {
  0: { tag: "DIV" }, 1: { tag: "SPAN" }, length: 2,
  *[Symbol.iterator]() { for (let i = 0; i < this.length; i++) yield this[i]; }
};
console.log([...mockNodeList].map((el) => el.tag).join(","));`,
        output: `DIV,SPAN`,
        mistake: {
          bad: `document.querySelectorAll("div").map(...) // TypeError: NodeList has no .map()`,
          good: `[...document.querySelectorAll("div")].map(...)`
        },
        exercise: {
          en: 'Use `for...of` on `mockNodeList` to collect every `el.tag` in lowercase.',
          km: 'ប្រើ `for...of` លើ `mockNodeList` ដើម្បីប្រមូល `el.tag` ជាអក្សរតូច។'
        }
      },
      {
        num: '22',
        title: { en: 'Generator vs Manual Iterator', km: '២២. Generator ធៀបនឹង Manual Iterator' },
        terms: ['comparison', 'readability', 'control'],
        explanation: {
          en: 'Both produce `{ value, done }` via `next()`. Prefer **Generators (`function*`)** for 95% of cases because they eliminate manual index/state boilerplate and support `yield*`. Use a **manual iterator** only when you need custom object methods or ultra-lightweight hot-loop performance.',
          km: 'ទាំងពីរផ្តល់ `{ value, done }` តាម `next()` ដូចគ្នា។ គួរប្រើ **Generator (`function*`)** ព្រោះខ្លី ងាយអាន និងគាំទ្រ `yield*`; ប្រើ Manual Iterator តែពេលត្រូវការគ្រប់គ្រង Object ផ្ទាល់ខ្លួនពិសេស។'
        },
        useCase: {
          en: 'Choosing the cleanest abstraction when implementing `[Symbol.iterator]()` on classes.',
          km: 'ជ្រើសវិធីសរសេរស្អាតបំផុតពេលបង្កើត `[Symbol.iterator]()` លើ Class។'
        },
        syntax: `function* genRange(n) { for (let i = 1; i <= n; i++) yield i; }
const manual = {
  [Symbol.iterator]() {
    let i = 1;
    return { next: () => (i <= 3 ? { value: i++, done: false } : { value: undefined, done: true }) };
  }
};
console.log([...genRange(3)].join(",") === [...manual].join(","));`,
        output: `true`,
        mistake: {
          bad: `// Writing 20 lines of manual state flags when a 4-line function* suffices`,
          good: `// Default to function* and yield for readable, bug-free iterators`
        },
        exercise: {
          en: 'Rewrite a manual 1..4 iterator as a 3-line `function*` generator.',
          km: 'សរសេរឡើងវិញនូវ Manual Iterator 1..4 ទៅជា Generator `function*` ៣ បន្ទាត់។'
        }
      }
    ]
  },
  'stage-19': {
    id: 'stage-19',
    stageNumber: '19',
    category: 'data',
    dataVisualizer: 'event-loop',
    duration: { en: '42 min', km: '៤២ នាទី' },
    title: {
      en: 'Stage 19: JavaScript Event Loop & Concurrency',
      km: 'ដំណាក់កាលទី ១៩៖ Event Loop និងភាពស្របគ្នាក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Explain how the JavaScript runtime combines a single-threaded Call Stack with Web APIs, the Microtask Queue, the Task Queue, and the Event Loop.',
        'Predict exact execution order across synchronous code, `Promise.then()`, `queueMicrotask()`, `async/await`, and `setTimeout()`.',
        'Understand why the Event Loop drains the entire Microtask Queue (including nested microtasks) before starting the next Task Queue callback or browser repaint.',
        'Inspect live Call Stack, Web APIs, Microtask Queue, and Task Queue transitions in the Interactive Event Loop Visualizer and 3D Explorer.'
      ],
      km: [
        'ពន្យល់ពីរបៀបដែល JavaScript Runtime ភ្ជាប់ Call Stack (Single-threaded) ជាមួយ Web APIs, Microtask Queue, Task Queue និង Event Loop។',
        'ទស្សន៍ទាយលំដាប់ដំណើរការពិតប្រាកដរវាងកូដសមកាលិក, `Promise.then()`, `queueMicrotask()`, `async/await` និង `setTimeout()`។',
        'យល់ពីមូលហេតុដែល Event Loop ដំណើរការ Microtask Queue ទាំងអស់ឱ្យទទេ (រួមទាំង Nested Microtask) មុនយក Task Queue callback ឬការគូរអេក្រង់បន្ទាប់។',
        'តាមដានការផ្លាស់ទីរវាង Call Stack, Web APIs, Microtask Queue និង Task Queue ក្នុង Event Loop Visualizer និងឈុត 3D។'
      ]
    },
    concept: {
      en: 'JavaScript executes on a **single main thread** with one **Call Stack**, meaning only one function frame runs at any instant. Yet browsers stay smooth and responsive because asynchronous work (timers, network `fetch`, DOM events) is offloaded to **Web APIs**. When async operations finish, their callbacks do not interrupt the Call Stack — they wait in either the **Microtask Queue** (high priority: `Promise.then`, `await` continuations, `queueMicrotask`) or the **Task Queue / Callback Queue** (macrotasks: `setTimeout`, `setInterval`, DOM clicks). Whenever the Call Stack becomes empty, the **Event Loop** drains **every** pending microtask first, then picks **one** task from the Task Queue (and allows browser rendering in between).',
      km: 'JavaScript ដំណើរការលើ **Thread តែមួយ (Single-threaded)** ដែលមាន **Call Stack** តែមួយ គឺអាចដំណើរការ Function តែមួយក្នុងពេលតែមួយ។ ប៉ុន្តែកម្មវិធីមិនគាំងទេ ព្រោះការងារអសមកាលិក (Timer, `fetch`, ព្រឹត្តិការណ៍ DOM) ត្រូវបានផ្ទេរទៅ **Web APIs**។ ពេលការងារទាំងនោះចប់ Callback មិនអាចកាត់ផ្តាច់ Call Stack បានទេ — វាត្រូវរង់ចាំក្នុង **Microtask Queue** (អាទិភាពខ្ពស់៖ `Promise.then`, `await`, `queueMicrotask`) ឬ **Task Queue** (`setTimeout`, `setInterval`, ព្រឹត្តិការណ៍ចុច)។ រាល់ពេល Call Stack ទទេ **Event Loop** នឹងដំណើរការ Microtask ទាំងអស់ឱ្យចប់សិន រួចទើបយក Task មួយពី Task Queue មកដំណើរការ។'
    },
    khmerExplanation:
      'សូមគិតថា JavaScript ដូចជា **ហាងកាហ្វេដែលមានអ្នកឆុងកាហ្វេតែម្នាក់ (Call Stack)**៖ (១) អតិថិជនដែលមកដល់ភ្លាមត្រូវបម្រើតាមលំដាប់ (Synchronous)។ (២) បើមានការបញ្ជាទិញដែលត្រូវរង់ចាំដូចជាដុតនំ (`setTimeout` ឬ `fetch`) គាត់ផ្ទេរទៅឡដុត (**Web APIs**) ដើម្បីកុំឱ្យស្ទះជួរ។ (៣) ពេលចប់ ការងារបន្ទាន់ VIP (**Microtask Queue** ដូចជា `Promise.then` និង `await`) តែងតែត្រូវបម្រើឱ្យអស់មុនគេ ទើបគាត់បន្តទៅជួរធម្មតា (**Task Queue** ដូចជា `setTimeout`) ហើយអ្នកគ្រប់គ្រងជួរនោះគឺ **Event Loop**!',
    terms: [
      {
        term: 'Call Stack',
        en: 'A LIFO (Last-In, First-Out) stack storing currently executing function frames on JavaScript\'s single main thread.',
        km: 'រចនាសម្ព័ន្ធ LIFO (ចូលក្រោយចេញមុន) ដែលផ្ទុក Function កំពុងដំណើរការលើ Thread តែមួយរបស់ JavaScript។'
      },
      {
        term: 'Web APIs',
        en: 'Host-provided browser APIs (timers, `fetch`, DOM events) that run async work outside the JS Call Stack.',
        km: 'API របស់កម្មវិធីរុករក (Timers, `fetch`, DOM Events) ដែលដំណើរការការងារអសមកាលិកនៅក្រៅ Call Stack។'
      },
      {
        term: 'Microtask Queue',
        en: 'High-priority FIFO queue for `Promise.then/catch/finally`, `await` continuations, and `queueMicrotask()`. Always drained completely before the next Task.',
        km: 'ជួរ FIFO អាទិភាពខ្ពស់សម្រាប់ `Promise.then`, ការបន្ត `await` និង `queueMicrotask()`។ តែងដំណើរការឱ្យទទេមុន Task បន្ទាប់។'
      },
      {
        term: 'Task Queue (Callback Queue)',
        en: 'FIFO queue for macrotasks such as `setTimeout`, `setInterval`, and user interaction callbacks. One task runs per Event Loop turn.',
        km: 'ជួរ FIFO សម្រាប់ Macrotasks ដូចជា `setTimeout`, `setInterval` និងព្រឹត្តិការណ៍អ្នកប្រើ។ ដំណើរការម្តងមួយក្នុងមួយជុំ Event Loop។'
      },
      {
        term: 'Event Loop',
        en: 'The runtime coordinator that waits for the Call Stack to empty, drains all Microtasks, and then dequeues the next Task.',
        km: 'ឧបករណ៍សម្របសម្រួលដែលពិនិត្យពេល Call Stack ទទេ រួចដំណើរការ Microtask ទាំងអស់ ហើយបន្ទាប់មកយក Task មួយពី Task Queue។'
      },
      {
        term: 'Concurrency & Non-Blocking I/O',
        en: 'Handling multiple overlapping async operations cleanly on one thread without freezing UI rendering or user input.',
        km: 'ការគ្រប់គ្រងការងារអសមកាលិកច្រើនព្រមគ្នាលើ Thread តែមួយដោយមិនធ្វើឱ្យអេក្រង់ UI គាំង។'
      }
    ],
    syntax: `// Event Loop Execution Order
console.log("1. sync start");

setTimeout(() => console.log("4. setTimeout task"), 0);      // Task Queue
Promise.resolve().then(() => console.log("3. microtask"));   // Microtask Queue

console.log("2. sync end");`,
    steps: {
      en: [
        'Synchronous code executes immediately on the single-threaded Call Stack.',
        'Web APIs (like `setTimeout`) run outside the Call Stack and push finished callbacks into the Task Queue.',
        '`Promise.then()`, `await` continuations, and `queueMicrotask()` enter the high-priority Microtask Queue.',
        'Whenever the Call Stack empties, the Event Loop drains ALL pending microtasks first (including nested ones).',
        'After microtasks drain and optional browser rendering completes, the Event Loop runs ONE task from the Task Queue.'
      ],
      km: [
        'កូដសមកាលិកដំណើរការភ្លាមៗនៅលើ Call Stack (Thread តែមួយ)។',
        'Web APIs (ដូចជា `setTimeout`) ដំណើរការនៅក្រៅ Call Stack ហើយបញ្ជូន Callback ចូល Task Queue។',
        '`Promise.then()`, ការបន្ត `await` និង `queueMicrotask()` ចូលក្នុង Microtask Queue អាទិភាពខ្ពស់។',
        'រាល់ពេល Call Stack ទទេ Event Loop ដំណើរការ Microtask ទាំងអស់ឱ្យអស់មុនគេ (រួមទាំង Nested)។',
        'ក្រោយ Microtask ទទេ និងការគូរអេក្រង់ចប់ Event Loop យក Task មួយពី Task Queue មកដំណើរការ។'
      ]
    },
    visual3d: {
      mode: 'event-loop-explorer',
      title: {
        en: '3D Event Loop & Concurrency Explorer',
        km: 'ឈុត 3D រុករក Event Loop និងភាពស្របគ្នា'
      },
      caption: {
        en: 'Watch Call Stack blocks, Web APIs, Microtask Queue nodes, Task Queue cubes, and the central Event Loop controller synchronize in real time.',
        km: 'មើលដុំ Call Stack, Web APIs, Microtask Queue, Task Queue និង Event Loop កណ្តាលធ្វើសមកាលកម្មផ្ទាល់។'
      }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'What is the JavaScript Runtime?', km: 'តើ JavaScript Runtime ជាអ្វី?' },
        terms: ['JS Engine', 'Heap', 'Call Stack', 'Web APIs', 'Event Loop'],
        explanation: {
          en: 'A JavaScript Runtime (like a browser or Node.js) combines the JS Engine (Memory Heap + Call Stack) with host APIs (Web APIs), callback queues, and the Event Loop.',
          km: 'JavaScript Runtime (ដូចជា Browser ឬ Node.js) ផ្សំ JS Engine (Heap + Call Stack) ជាមួយ Web APIs, Queues និង Event Loop។'
        },
        useCase: {
          en: 'Knowing what lives in the JS engine vs. the host environment explains why `setTimeout` and `fetch` are not part of core ECMAScript.',
          km: 'ការយល់ពីភាពខុសគ្នារវាង Engine និង Host ជួយពន្យល់ថាហេតុអ្វី `setTimeout` និង `fetch` មកពី Web APIs។'
        },
        syntax: `const runtimeParts = ["Memory Heap", "Call Stack", "Web APIs", "Microtask Queue", "Task Queue", "Event Loop"];
console.log("Parts:", runtimeParts.length);
console.log("Core:", runtimeParts[1], "+", runtimeParts[5]);`,
        output: `Parts: 6
Core: Call Stack + Event Loop`,
        mistake: {
          bad: '// Thinking setTimeout is built into the V8 Call Stack itself',
          good: '// setTimeout is provided by Host/Web APIs and coordinated by the Event Loop'
        },
        exercise: {
          en: 'Name the 4 main parts that work alongside the Call Stack in a browser runtime.',
          km: 'ចូររៀបរាប់ផ្នែកសំខាន់ ៤ ដែលធ្វើការជាមួយ Call Stack ក្នុង Browser Runtime។'
        }
      },
      {
        num: 2,
        title: { en: 'Single-Threaded JavaScript', km: 'JavaScript ដំណើរការលើ Thread តែមួយ' },
        terms: ['Single Thread', 'Blocking', 'Run-to-Completion'],
        explanation: {
          en: 'JavaScript has one main execution thread and follows run-to-completion: once a synchronous function starts, no callback can interrupt it until it returns.',
          km: 'JavaScript មាន Thread មេតែមួយ ហើយអនុវត្តតាមគោលការណ៍ Run-to-Completion៖ ពេល Function សមកាលិកចាប់ផ្តើម គ្មាន Callback ណាអាចកាត់ផ្តាច់វាបានទេរហូតវាចប់។'
        },
        useCase: {
          en: 'Single-threaded execution prevents classic shared-memory race conditions on DOM nodes, while requiring us to avoid heavy synchronous loops.',
          km: 'Thread តែមួយការពារបញ្ហា Race Condition លើ DOM ប៉ុន្តែតម្រូវឱ្យយើងជៀសវាងរង្វិលជុំសមកាលិកធ្ងន់ៗ។'
        },
        syntax: `function work(name) {
  console.log("start", name);
  console.log("end", name);
}
work("A");
work("B");`,
        output: `start A
end A
start B
end B`,
        mistake: {
          bad: 'while (Date.now() < end) {} // freezes the entire page UI!',
          good: '// Offload waiting to timers/Promises or heavy math to Web Workers'
        },
        exercise: {
          en: 'Why does a 3-second synchronous `while` loop stop button clicks from responding?',
          km: 'ហេតុអ្វីរង្វិលជុំ `while` សមកាលិករយៈពេល ៣ វិនាទីធ្វើឱ្យការចុចប៊ូតុងមិនឆ្លើយតប?'
        }
      },
      {
        num: 3,
        title: { en: 'The Call Stack (LIFO)', km: 'Call Stack (ចូលក្រោយចេញមុន LIFO)' },
        terms: ['LIFO', 'Push', 'Pop', 'Stack Frame', 'Stack Overflow'],
        explanation: {
          en: 'Every function call pushes a frame onto the Call Stack; returning pops it off. The most recently called function always finishes first (Last-In, First-Out).',
          km: 'រាល់ការហៅ Function រុញ Frame មួយចូល Call Stack ហើយពេល Return វាចេញវិញ។ Function ដែលហៅក្រោយគេតែងចប់មុនគេ (LIFO)។'
        },
        useCase: {
          en: 'Stack traces in error messages literally print the current Call Stack from top to bottom so you can locate bugs fast.',
          km: 'Stack Trace ក្នុងសារ Error បង្ហាញ Call Stack ពីលើចុះក្រោមដើម្បីជួយរកកំហុសបានរហ័ស។'
        },
        syntax: `function third() { console.log("3: third"); }
function second() { console.log("2: second"); third(); }
function first() { console.log("1: first"); second(); }
first();`,
        output: `1: first
2: second
3: third`,
        mistake: {
          bad: 'function loop() { return loop(); } // RangeError: Maximum call stack size exceeded',
          good: 'function countdown(n) { if (n <= 0) return; countdown(n - 1); }'
        },
        exercise: {
          en: 'Trace which frame is on top of the Call Stack when `third()` executes above.',
          km: 'តើ Frame ណាដែលនៅកំពូល Call Stack ពេល `third()` កំពុងដំណើរការ?'
        }
      },
      {
        num: 4,
        title: { en: 'Execution Context & Function Execution', km: 'Execution Context និងដំណើរការ Function' },
        terms: ['Global Context', 'Function Context', 'Scope', 'Return'],
        explanation: {
          en: 'Each stack frame holds an Execution Context containing local variables, parameters, `this`, and a link to its outer scope. When the function returns, its context is popped.',
          km: 'Stack Frame នីមួយៗផ្ទុក Execution Context ដែលមានអថេរក្នុងស្រុក, Parameter, `this` និងតំណទៅ Scope ខាងក្រៅ។ ពេល Function បញ្ចប់ Context នោះត្រូវដកចេញ។'
        },
        useCase: {
          en: 'Explains why two calls to the same function maintain completely separate local variables on the stack.',
          km: 'ពន្យល់ថាហេតុអ្វីការហៅ Function ដដែលពីរដងមានអថេរក្នុងស្រុកដាច់ដោយឡែកពីគ្នា។'
        },
        syntax: `function multiply(a, b) {
  const result = a * b;
  return result;
}
function compute() {
  const x = multiply(3, 4);
  console.log("x =", x);
}
compute();`,
        output: `x = 12`,
        mistake: {
          bad: '// Expecting local variables inside multiply() to remain accessible after it pops',
          good: '// Return the value (or close over it) before the function context pops'
        },
        exercise: {
          en: 'What is the maximum Call Stack depth (including `global()`) during `compute()` above?',
          km: 'តើជម្រៅអតិបរមានៃ Call Stack (រួមទាំង `global()`) មានប៉ុន្មានពេលដំណើរការ `compute()`?'
        }
      },
      {
        num: 5,
        title: { en: 'Web APIs / Browser APIs', km: 'Web APIs / Browser APIs' },
        terms: ['setTimeout', 'fetch', 'DOM Events', 'Offloading'],
        explanation: {
          en: 'Web APIs handle timers, HTTP requests (`fetch`), and DOM listeners outside the JS Call Stack. Once complete, they place the registered callback into the appropriate queue.',
          km: 'Web APIs គ្រប់គ្រង Timer, សំណើ HTTP (`fetch`) និង DOM Listeners នៅក្រៅ Call Stack។ ពេលចប់ វាបញ្ជូន Callback ចូល Queue សមស្រប។'
        },
        useCase: {
          en: 'Allows a 3D app to load textures or wait for timers while keeping animations and buttons completely responsive.',
          km: 'អនុញ្ញាតឱ្យកម្មវិធី 3D ផ្ទុកទិន្នន័យ ឬរង់ចាំ Timer ខណៈ Animation និងប៊ូតុងនៅតែដំណើរការរលូន។'
        },
        syntax: `console.log("1. request started");
const timerId = setTimeout(() => {}, 10);
clearTimeout(timerId);
console.log("2. main thread stayed free");`,
        output: `1. request started
2. main thread stayed free`,
        mistake: {
          bad: '// Assuming setTimeout(fn, 100) pauses the next line of JS for 100ms',
          good: '// setTimeout hands off the timer to Web APIs and returns immediately'
        },
        exercise: {
          en: 'Why does `console.log("2. main thread stayed free")` run immediately after `setTimeout`?',
          km: 'ហេតុអ្វី `console.log("2. main thread stayed free")` ដំណើរការភ្លាមៗបន្ទាប់ពី `setTimeout`?'
        }
      },
      {
        num: 6,
        title: { en: 'Callback Queue / Task Queue (Macrotasks)', km: 'Callback Queue / Task Queue (Macrotasks)' },
        terms: ['Task Queue', 'Macrotask', 'FIFO', 'setTimeout'],
        explanation: {
          en: 'The Task Queue holds macrotask callbacks (timers, UI events, message events) in First-In, First-Out (FIFO) order. The Event Loop moves one task per turn when the stack and microtasks are empty.',
          km: 'Task Queue ផ្ទុក Macrotask Callbacks (Timers, ព្រឹត្តិការណ៍ UI) តាមលំដាប់ចូលមុនចេញមុន (FIFO)។ Event Loop យកម្តងមួយក្នុងមួយជុំពេល Stack និង Microtask ទទេ។'
        },
        useCase: {
          en: 'Spreading work across tasks lets the browser process clicks and paint frames between chunks.',
          km: 'ការបែងចែកការងារជា Task ជួយឱ្យ Browser អាចទទួលការចុច និងគូរអេក្រង់នៅចន្លោះការងារ។'
        },
        syntax: `const taskQueue = [];
taskQueue.push("click handler", "timer 1", "timer 2");
console.log("Next task (FIFO):", taskQueue.shift());
console.log("Remaining:", taskQueue.join(", "));`,
        output: `Next task (FIFO): click handler
Remaining: timer 1, timer 2`,
        mistake: {
          bad: '// Thinking setTimeout(fn, 0) runs immediately before the current script ends',
          good: '// Even with 0ms delay, setTimeout waits in the Task Queue until stack + microtasks clear'
        },
        exercise: {
          en: 'How many macrotasks does the Event Loop run before checking the Microtask Queue again?',
          km: 'តើ Event Loop ដំណើរការ Macrotask ប៉ុន្មានមុននឹងពិនិត្យ Microtask Queue ម្តងទៀត?'
        }
      },
      {
        num: 7,
        title: { en: 'Microtask Queue', km: 'Microtask Queue' },
        terms: ['Promise.then', 'queueMicrotask', 'High Priority', 'Drain'],
        explanation: {
          en: 'The Microtask Queue stores callbacks from `Promise.then/catch/finally`, `await` resumptions, and `queueMicrotask()`. After every Call Stack turn, the Event Loop drains ALL microtasks until the queue is empty.',
          km: 'Microtask Queue ផ្ទុក Callback ពី `Promise.then/catch/finally`, ការបន្ត `await` និង `queueMicrotask()`។ ក្រោយរាល់ជុំ Call Stack Event Loop ដំណើរការ Microtask ទាំងអស់ឱ្យទទេ។'
        },
        useCase: {
          en: 'Ensures Promise chains settle consistently right after the current synchronous operation, before timers or repaints.',
          km: 'ធានាថា Promise Chain បញ្ចប់ភ្លាមៗក្រោយកូដសមកាលិក មុន Timer ឬការគូរអេក្រង់។'
        },
        syntax: `return new Promise((resolve) => {
  const order = [];
  order.push("sync");
  queueMicrotask(() => {
    order.push("microtask");
    console.log(order.join(" -> "));
    resolve();
  });
});`,
        output: `sync -> microtask`,
        mistake: {
          bad: '// Recursively queueing infinite microtasks (starves timers and UI rendering!)',
          good: '// Yield to the Task Queue (setTimeout) if you need to break up long async loops'
        },
        exercise: {
          en: 'Which APIs enqueue callbacks directly into the Microtask Queue?',
          km: 'តើ API ណាខ្លះដែលបញ្ជូន Callback ផ្ទាល់ទៅក្នុង Microtask Queue?'
        }
      },
      {
        num: 8,
        title: { en: 'The Event Loop', km: 'Event Loop' },
        terms: ['Tick', 'Empty Stack', 'Drain Microtasks', 'Dequeue Task'],
        explanation: {
          en: 'The Event Loop repeats a simple cycle: (1) wait until the Call Stack is empty, (2) run EVERY callback in the Microtask Queue, (3) optionally paint a browser frame, (4) move ONE callback from the Task Queue to the Call Stack.',
          km: 'Event Loop ធ្វើជុំដដែលៗ៖ (១) រង់ចាំ Call Stack ទទេ (២) ដំណើរការ Microtask ទាំងអស់ឱ្យអស់ (៣) គូរអេក្រង់បើចាំបាច់ (៤) យក Task មួយពី Task Queue ទៅដាក់លើ Call Stack។'
        },
        useCase: {
          en: 'Once you memorize this 4-step loop, every tricky async ordering puzzle becomes 100% predictable.',
          km: 'ពេលចាំជុំ ៤ ជំហាននេះ អ្នកអាចទស្សន៍ទាយលំដាប់កូដអសមកាលិកគ្រប់ប្រភេទបាន ១០០%។'
        },
        syntax: `const cycle = ["1. Empty Call Stack", "2. Drain Microtasks", "3. Render (if needed)", "4. Run 1 Task"];
console.log(cycle.join(" | "));`,
        output: `1. Empty Call Stack | 2. Drain Microtasks | 3. Render (if needed) | 4. Run 1 Task`,
        mistake: {
          bad: '// Thinking the Event Loop runs tasks and microtasks at random',
          good: '// Microtasks ALWAYS drain completely before the next Task Queue callback'
        },
        exercise: {
          en: 'When can the Event Loop move a queued callback onto the Call Stack?',
          km: 'តើពេលណាទើប Event Loop អាចយក Callback ពី Queue ទៅដាក់លើ Call Stack បាន?'
        }
      },
      {
        num: 9,
        title: { en: 'Synchronous vs Asynchronous JavaScript', km: 'JavaScript សមកាលិក និង អសមកាលិក' },
        terms: ['Synchronous', 'Asynchronous', 'Non-blocking'],
        explanation: {
          en: 'Synchronous code runs line-by-line on the Call Stack immediately. Asynchronous code schedules future work via Web APIs or Promises so the rest of the script continues without waiting.',
          km: 'កូដសមកាលិកដំណើរការតាមលំដាប់បន្ទាត់ភ្លាមៗលើ Call Stack។ កូដអសមកាលិកកំណត់ការងារអនាគតតាម Web APIs ឬ Promise ដើម្បីឱ្យស្គ្រីបបន្តទៅមុខដោយមិនរង់ចាំ។'
        },
        useCase: {
          en: 'Combine synchronous setup with asynchronous data loading so users see the UI immediately.',
          km: 'ផ្សំការរៀបចំសមកាលិកជាមួយការផ្ទុកទិន្នន័យអសមកាលិក ដើម្បីឱ្យអ្នកប្រើឃើញ UI ភ្លាមៗ។'
        },
        syntax: `return new Promise((resolve) => {
  console.log("1. sync A");
  Promise.resolve().then(() => {
    console.log("3. async microtask");
    resolve();
  });
  console.log("2. sync B");
});`,
        output: `1. sync A
2. sync B
3. async microtask`,
        mistake: {
          bad: 'let data; Promise.resolve("ok").then(v => data = v); console.log(data); // undefined!',
          good: 'Promise.resolve("ok").then(v => console.log(v)); // use data inside .then or after await'
        },
        exercise: {
          en: 'Why does `"2. sync B"` print before `"3. async microtask"` even though the Promise is already resolved?',
          km: 'ហេតុអ្វី `"2. sync B"` បង្ហាញមុន `"3. async microtask"` ទោះបី Promise បាន Resolve រួចហើយក៏ដោយ?'
        }
      },
      {
        num: 10,
        title: { en: 'setTimeout() and setInterval()', km: 'setTimeout() និង setInterval()' },
        terms: ['Minimum Delay', 'Timer ID', 'clearTimeout', 'clearInterval'],
        explanation: {
          en: '`setTimeout(fn, ms)` schedules `fn` in the Task Queue after *at least* `ms` milliseconds. `setInterval(fn, ms)` repeats on a timer until stopped with `clearInterval(id)`.',
          km: '`setTimeout(fn, ms)` ដាក់ `fn` ចូល Task Queue បន្ទាប់ពីយ៉ាងហោចណាស់ `ms` មិល្លីវិនាទី។ `setInterval(fn, ms)` ដំណើរការដដែលៗរហូតដល់បញ្ឈប់ដោយ `clearInterval(id)`។'
        },
        useCase: {
          en: 'Debouncing search boxes, delaying tooltips, or polling status updates cleanly.',
          km: 'ប្រើសម្រាប់ Debounce ប្រអប់ស្វែងរក, ពន្យារពេល Tooltip ឬពិនិត្យស្ថានភាពតាមកាលកំណត់។'
        },
        syntax: `return new Promise((resolve) => {
  console.log("1. schedule");
  setTimeout(() => {
    console.log("3. timer fired");
    resolve();
  }, 0);
  console.log("2. after setTimeout");
});`,
        output: `1. schedule
2. after setTimeout
3. timer fired`,
        mistake: {
          bad: '// Expecting setTimeout(fn, 100) to run at EXACTLY 100.0ms even if the stack is busy',
          good: '// 100ms is the MINIMUM delay; the callback still waits for an empty Call Stack'
        },
        exercise: {
          en: 'Why is the delay argument in `setTimeout(fn, 50)` a minimum wait rather than an exact guarantee?',
          km: 'ហេតុអ្វីតម្លៃពេលក្នុង `setTimeout(fn, 50)` គ្រាន់តែជារយៈពេលរង់ចាំអប្បបរមា?'
        }
      },
      {
        num: 11,
        title: { en: 'Promise Execution (Executor vs Reaction)', km: 'ដំណើរការ Promise (Executor ទល់នឹង Reaction)' },
        terms: ['Executor', 'Pending', 'Fulfilled', 'Rejected'],
        explanation: {
          en: 'The executor function passed to `new Promise((resolve, reject) => ...)` runs **synchronously** right away! Only the `.then()` / `.catch()` / `.finally()` reactions are queued as microtasks.',
          km: 'អនុគមន៍ Executor ក្នុង `new Promise((resolve, reject) => ...)` ដំណើរការដោយ **សមកាលិកភ្លាមៗ**! មានតែ `.then()` / `.catch()` / `.finally()` ប៉ុណ្ណោះដែលចូល Microtask Queue។'
        },
        useCase: {
          en: 'Crucial for reading Promise code accurately without getting surprised by synchronous side effects inside the constructor.',
          km: 'សំខាន់ណាស់ក្នុងការអានកូដ Promise ឱ្យត្រឹមត្រូវ ដោយមិនភ្ញាក់ផ្អើលពេលកូដក្នុង Constructor ដំណើរការភ្លាមៗ។'
        },
        syntax: `return new Promise((resolve) => {
  const p = new Promise((res) => {
    console.log("1. executor runs sync");
    res("done");
  });
  p.then((val) => {
    console.log("3. then:", val);
    resolve();
  });
  console.log("2. after constructor");
});`,
        output: `1. executor runs sync
2. after constructor
3. then: done`,
        mistake: {
          bad: '// Assuming the new Promise(() => console.log(...)) callback is asynchronous',
          good: '// Executor is synchronous; .then() reactions are asynchronous microtasks'
        },
        exercise: {
          en: 'In the example above, why does `"1. executor runs sync"` print before `"2. after constructor"`?',
          km: 'ក្នុងឧទាហរណ៍ខាងលើ ហេតុអ្វី `"1. executor runs sync"` បង្ហាញមុន `"2. after constructor"`?'
        }
      },
      {
        num: 12,
        title: { en: 'Promise.then() & Microtask Chaining', km: 'Promise.then() និងការភ្ជាប់ Microtask' },
        terms: ['Chaining', 'Microtask', 'Return Value'],
        explanation: {
          en: 'Each `.then()` returns a new Promise and schedules its handler in the Microtask Queue once the previous Promise settles, allowing clean sequential async steps without callback pyramids.',
          km: 'រាល់ `.then()` ត្រឡប់ Promise ថ្មីមួយ ហើយដាក់ Handler របស់វាចូល Microtask Queue ពេល Promise មុនចប់ ជួយឱ្យកូដស្អាតគ្មាន Callback Hell។'
        },
        useCase: {
          en: 'Chaining `fetch(url).then(r => r.json()).then(render)` in order.',
          km: 'ភ្ជាប់ `fetch(url).then(r => r.json()).then(render)` តាមលំដាប់។'
        },
        syntax: `return Promise.resolve(2)
  .then((n) => n * 3)
  .then((n) => {
    console.log("chained result:", n);
  });`,
        output: `chained result: 6`,
        mistake: {
          bad: 'Promise.resolve(2).then((n) => { n * 3; }).then(console.log); // logs undefined!',
          good: 'Promise.resolve(2).then((n) => n * 3).then(console.log); // always return a value'
        },
        exercise: {
          en: 'What happens to the next `.then()` if the previous `.then()` forgets the `return` keyword?',
          km: 'តើ `.then()` បន្ទាប់ទទួលបានតម្លៃអ្វី បើ `.then()` មុនភ្លេចពាក្យ `return`?'
        }
      },
      {
        num: 13,
        title: { en: 'async/await Execution Flow', km: 'លំហូរដំណើរការ async/await' },
        terms: ['async', 'await', 'Suspension', 'Microtask Resume'],
        explanation: {
          en: 'An `async` function runs synchronously up to its first `await`. At `await`, it suspends and returns a pending Promise; the code after `await` resumes later as a microtask once the awaited Promise settles.',
          km: 'អនុគមន៍ `async` ដំណើរការសមកាលិករហូតដល់ `await` ដំបូង។ នៅត្រង់ `await` វាផ្អាកហើយត្រឡប់ Promise ហើយកូដបន្ទាប់ពី `await` នឹងបន្តជា Microtask។'
        },
        useCase: {
          en: 'Makes asynchronous flows read like top-to-bottom code while still being 100% non-blocking on the Event Loop.',
          km: 'ធ្វើឱ្យកូដអសមកាលិកងាយអានដូចកូដធម្មតា ប៉ុន្តែនៅតែមិនរាំងស្ទះ Event Loop។'
        },
        syntax: `async function demo() {
  console.log("2. before await");
  await Promise.resolve();
  console.log("4. after await");
}
console.log("1. start");
const p = demo();
console.log("3. sync continues");
return p;`,
        output: `1. start
2. before await
3. sync continues
4. after await`,
        mistake: {
          bad: '// Thinking await blocks the entire browser thread like sleep()',
          good: '// await only pauses that async function; other sync code runs right away'
        },
        exercise: {
          en: 'Why does `"3. sync continues"` log before `"4. after await"`?',
          km: 'ហេតុអ្វី `"3. sync continues"` បង្ហាញមុន `"4. after await"`?'
        }
      },
      {
        num: 14,
        title: { en: 'Microtask Priority vs Task Queue', km: 'អាទិភាព Microtask ទល់នឹង Task Queue' },
        terms: ['Priority', 'Drain', 'Nested Microtask', 'setTimeout'],
        explanation: {
          en: 'Microtasks ALWAYS have higher priority than Task Queue callbacks. Even if a microtask schedules another nested microtask, both finish before a `setTimeout(..., 0)` callback runs.',
          km: 'Microtask តែងតែមានអាទិភាពខ្ពស់ជាង Task Queue ជានិច្ច។ សូម្បី Microtask បង្កើត Nested Microtask មួយទៀត ក៏វានៅតែចប់មុន `setTimeout(..., 0)` ដែរ។'
        },
        useCase: {
          en: 'Essential for debugging state updates where Promises settle before timer callbacks.',
          km: 'សំខាន់សម្រាប់បំបាត់កំហុសពេល Promise បញ្ចប់មុន Timer Callback។'
        },
        syntax: `return new Promise((resolve) => {
  setTimeout(() => {
    console.log("4. setTimeout task");
    resolve();
  }, 0);
  Promise.resolve().then(() => {
    console.log("2. microtask 1");
    Promise.resolve().then(() => console.log("3. nested microtask 2"));
  });
  console.log("1. sync");
});`,
        output: `1. sync
2. microtask 1
3. nested microtask 2
4. setTimeout task`,
        mistake: {
          bad: '// Expecting setTimeout(..., 0) declared first to run before Promise.resolve().then()',
          good: '// Declaration order does not beat queue priority: Microtasks always run before Tasks'
        },
        exercise: {
          en: 'In what order do `sync`, `nested microtask`, and `setTimeout(0)` execute?',
          km: 'តើ `sync`, `nested microtask` និង `setTimeout(0)` ដំណើរការតាមលំដាប់ណា?'
        }
      },
      {
        num: 15,
        title: { en: 'Rendering & Browser Event Loop', km: 'ការគូរអេក្រង់ (Rendering) និង Browser Event Loop' },
        terms: ['60fps', '16.6ms', 'requestAnimationFrame', 'Main Thread'],
        explanation: {
          en: 'Browsers typically repaint around 60 times per second (~16.6ms per frame) on the same main thread. Rendering happens *after* microtasks drain and *between* tasks — so long sync work or endless microtasks cause dropped frames.',
          km: 'Browser គូរអេក្រង់ប្រហែល ៦០ ដងក្នុងមួយវិនាទី (~16.6ms ក្នុង ១ Frame) លើ Thread មេដដែល។ ការគូរអេក្រង់កើតឡើងក្រោយ Microtask ទទេ និងនៅចន្លោះ Task។'
        },
        useCase: {
          en: 'Use `requestAnimationFrame` for smooth visual updates and keep each task well under 16ms.',
          km: 'ប្រើ `requestAnimationFrame` សម្រាប់ចលនារលូន ហើយរក្សា Task នីមួយៗឱ្យខ្លីជាង 16ms។'
        },
        syntax: `const frameBudgetMs = Number((1000 / 60).toFixed(2));
console.log("60fps frame budget:", frameBudgetMs + "ms");`,
        output: `60fps frame budget: 16.67ms`,
        mistake: {
          bad: '// Updating DOM styles in a 500ms synchronous loop and expecting intermediate paints',
          good: '// Browser only paints after the Call Stack and Microtask Queue are empty'
        },
        exercise: {
          en: 'Why do animations stutter if a single synchronous function takes 100ms on the Call Stack?',
          km: 'ហេតុអ្វី Animation រអាក់រអួលបើ Function សមកាលិកមួយចំណាយពេល 100ms លើ Call Stack?'
        }
      },
      {
        num: 16,
        title: { en: 'Common Event Loop Mistakes', km: 'កំហុសទូទៅជាមួយ Event Loop' },
        terms: ['Blocking', 'Starvation', 'Unhandled Rejection', 'Missing Return'],
        explanation: {
          en: 'The biggest pitfalls are blocking the Call Stack with heavy loops, starving the Task Queue with recursive microtasks, reading async results synchronously, and forgetting `.catch()` / `try...catch` on async errors.',
          km: 'កំហុសធំៗរួមមាន ការរាំងស្ទះ Call Stack ដោយរង្វិលជុំធ្ងន់, ការបង្កើត Microtask មិនចេះចប់, ការអានលទ្ធផលអសមកាលិកភ្លាមៗ និងការភ្លេចចាប់ Error ដោយ `.catch()` ឬ `try...catch`។'
        },
        useCase: {
          en: 'Recognizing these patterns prevents frozen tabs, race conditions, and silent bugs in production apps.',
          km: 'ការស្គាល់កំហុសទាំងនេះជួយការពារផ្ទាំងគាំង និងកំហុសលាក់កំបាំងក្នុងកម្មវិធីពិត។'
        },
        syntax: `async function safeFetch() {
  try {
    await Promise.reject(new Error("Network offline"));
  } catch (err) {
    console.log("Caught:", err.message);
  }
}
return safeFetch();`,
        output: `Caught: Network offline`,
        mistake: {
          bad: 'try { Promise.reject("boom"); } catch (e) {} // try/catch misses non-awaited Promises!',
          good: 'try { await Promise.reject(new Error("boom")); } catch (e) { console.log(e.message); }'
        },
        exercise: {
          en: 'Why does a synchronous `try/catch` fail to catch an error thrown inside `setTimeout`?',
          km: 'ហេតុអ្វី `try/catch` សមកាលិកមិនអាចចាប់ Error ដែលកើតក្នុង `setTimeout` បានទេ?'
        }
      },
      {
        num: 17,
        title: { en: 'Real-World Asynchronous Execution Flow', km: 'ឧទាហរណ៍ដំណើរការអសមកាលិកក្នុងការងារពិត' },
        terms: ['Loading State', 'API Pipeline', 'Microtask + Task'],
        explanation: {
          en: 'In real apps, you show a loading indicator synchronously, start an async Promise/fetch pipeline, update UI state in microtasks, and schedule deferred cleanup or analytics in tasks.',
          km: 'ក្នុងកម្មវិធីពិត យើងបង្ហាញស្ថានភាពកំពុងផ្ទុកដោយសមកាលិក ដំណើរការ Promise/fetch ធ្វើបច្ចុប្បន្នភាព UI ក្នុង Microtask និងកំណត់ការងារបន្ទាប់បន្សំក្នុង Task។'
        },
        useCase: {
          en: 'Loading 3D scene metadata, updating status badges, and triggering a deferred toast notification in deterministic order.',
          km: 'ផ្ទុកទិន្នន័យឈុត 3D ធ្វើបច្ចុប្បន្នភាពស្ថានភាព និងបង្ហាញសារជូនដំណឹងតាមលំដាប់ច្បាស់លាស់។'
        },
        syntax: `return new Promise((resolve) => {
  console.log("1. UI: Loading...");
  setTimeout(() => {
    console.log("4. Task: Hide toast");
    resolve();
  }, 0);
  Promise.resolve("Scene Ready").then((msg) => {
    console.log("3. Microtask:", msg);
  });
  console.log("2. UI: Interactive");
});`,
        output: `1. UI: Loading...
2. UI: Interactive
3. Microtask: Scene Ready
4. Task: Hide toast`,
        mistake: {
          bad: '// Assuming a 0ms timer analytics call runs before Promise state updates',
          good: '// Promise state updates (microtasks) always finish before timer callbacks (tasks)'
        },
        exercise: {
          en: 'Trace all 4 log lines in the real-world UI pipeline above.',
          km: 'តាមដានបន្ទាត់ Log ទាំង ៤ ក្នុងលំហូរ UI ពិតប្រាកដខាងលើ។'
        }
      }
    ],
    starterCode: `// Stage 19: Event Loop & Concurrency
// Predict and run real Synchronous, Microtask, and Task Queue order!
return new Promise((resolve) => {
  const timeline = [];
  const log = (msg) => {
    timeline.push(msg);
    console.log(msg);
  };

  log("1. sync start");

  setTimeout(() => {
    log("4. setTimeout task");
    sceneAPI.syncEventLoop({
      mode: "timeout-vs-promise",
      status: "completed",
      activeFlow: "task->stack",
      callStack: [],
      webApis: [],
      microtaskQueue: [],
      taskQueue: [],
      output: timeline,
      currentAction: "All queues drained",
      log: timeline
    });
    resolve();
  }, 0);

  Promise.resolve().then(() => {
    log("3. Promise microtask");
  });

  log("2. sync end");
});`,
    expectedOutput: `1. sync start
2. sync end
3. Promise microtask
4. setTimeout task`,
    mistakes: [
      {
        title: {
          en: 'Assuming `setTimeout(fn, 0)` runs before `Promise.resolve().then()`',
          km: 'ស្មានថា `setTimeout(fn, 0)` ដំណើរការមុន `Promise.resolve().then()`'
        },
        wrong: `setTimeout(() => console.log("A"), 0);
Promise.resolve().then(() => console.log("B"));
// Wrong guess: A then B`,
        right: `// Actual order: B then A
// Promise.then() is a Microtask and ALWAYS runs before Task Queue timers.`,
        explanation: {
          en: 'Even when `setTimeout` appears earlier in code with a `0ms` delay, the Event Loop drains the entire Microtask Queue before taking any callback from the Task Queue.',
          km: 'ទោះបី `setTimeout` សរសេរមុនដោយពេល `0ms` ក៏ដោយ Event Loop ដំណើរការ Microtask Queue ទាំងអស់ឱ្យទទេមុនយក Callback ពី Task Queue។'
        }
      },
      {
        title: {
          en: 'Thinking the `new Promise(executor)` body is asynchronous',
          km: 'ស្មានថាកូដក្នុង `new Promise(executor)` ដំណើរការអសមកាលិក'
        },
        wrong: `new Promise(() => console.log("inside"));
console.log("after");
// Wrong guess: "after" then "inside"`,
        right: `// Actual order: "inside" then "after"
// The executor runs synchronously; only .then() callbacks are microtasks.`,
        explanation: {
          en: 'The Promise constructor invokes its executor immediately on the Call Stack. Asynchronous behavior starts only when `.then()`, `.catch()`, or `await` schedules a microtask.',
          km: 'Promise Constructor ដំណើរការ Executor ភ្លាមៗលើ Call Stack។ ភាពអសមកាលិកចាប់ផ្តើមតែពេល `.then()` ឬ `await` ដាក់ចូល Microtask Queue។'
        }
      },
      {
        title: {
          en: 'Forgetting that code before the first `await` runs synchronously',
          km: 'ភ្លេចថាកូដមុន `await` ដំបូងដំណើរការដោយសមកាលិក'
        },
        wrong: `async function f() { console.log("A"); await 1; console.log("C"); }
f(); console.log("B");
// Wrong guess: B, A, C`,
        right: `// Actual order: A, B, C
// "A" runs synchronously until await; "C" resumes later as a microtask.`,
        explanation: {
          en: 'Calling an `async` function executes synchronously up to the first `await`, then yields control back to the caller until the Microtask Queue runs.',
          km: 'ការហៅ `async` function ដំណើរការសមកាលិករហូតដល់ `await` ដំបូង រួចប្រគល់ការគ្រប់គ្រងទៅកូដខាងក្រៅសិន។'
        }
      },
      {
        title: {
          en: 'Starving timers and rendering with recursive microtasks',
          km: 'ធ្វើឱ្យ Timer និងការគូរអេក្រង់គាំងដោយបង្កើត Microtask ដដែលៗ'
        },
        wrong: `function flood() {
  Promise.resolve().then(flood); // blocks Task Queue & browser paint forever!
}`,
        right: `// Yield to the Task Queue with setTimeout when scheduling repeated async work
function tick() { setTimeout(tick, 16); }`,
        explanation: {
          en: 'Because the Event Loop drains microtasks until the queue is completely empty, endlessly queueing microtasks prevents timers, clicks, and rendering from ever running.',
          km: 'ដោយសារ Event Loop ដំណើរការ Microtask រហូតទទេ ការបន្ថែម Microtask មិនឈប់នឹងរារាំង Timer ការចុច និងការគូរអេក្រង់។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Build a mixed Event Loop trace that logs 5 real steps in order: `"1. sync start"`, `"2. sync end"`, `"3. microtask 1"`, `"4. nested microtask"`, and `"5. timer task"`. Return a Promise that resolves inside `setTimeout(..., 0)` after syncing the final `timeline` to 3D with `sceneAPI.syncEventLoop(...)`.',
        km: 'សរសេរកូដតាមដាន Event Loop ចម្រុះដែលបង្ហាញ ៥ ជំហានតាមលំដាប់ពិត៖ `"1. sync start"`, `"2. sync end"`, `"3. microtask 1"`, `"4. nested microtask"` និង `"5. timer task"`។ ត្រឡប់ Promise ដែល Resolve ក្នុង `setTimeout(..., 0)` ក្រោយបញ្ជូន `timeline` ទៅ 3D ដោយ `sceneAPI.syncEventLoop(...)`។'
      },
      hint: {
        en: 'Schedule `setTimeout` first, then `Promise.resolve().then(() => { ... Promise.resolve().then(...); })`, and log `"2. sync end"` synchronously before returning the Promise.',
        km: 'ហៅ `setTimeout` មុន រួច `Promise.resolve().then(() => { ... Promise.resolve().then(...); })` និងបង្ហាញ `"2. sync end"` ដោយសមកាលិក។'
      },
      starterCode: `return new Promise((resolve) => {
  const timeline = [];
  const log = (msg) => { timeline.push(msg); console.log(msg); };

  log("1. sync start");
  // TODO: add setTimeout(..., 0), nested Promise.resolve().then(), and sync end
  resolve();
});`,
      modelSolution: {
        code: `return new Promise((resolve) => {
  const timeline = [];
  const log = (msg) => {
    timeline.push(msg);
    console.log(msg);
  };

  log("1. sync start");

  setTimeout(() => {
    log("5. timer task");
    sceneAPI.syncEventLoop({
      mode: "nested-microtasks",
      status: "completed",
      activeFlow: "task->stack",
      callStack: [],
      webApis: [],
      microtaskQueue: [],
      taskQueue: [],
      output: timeline,
      currentAction: "Nested microtasks drained before timer task",
      log: timeline
    });
    resolve();
  }, 0);

  Promise.resolve().then(() => {
    log("3. microtask 1");
    Promise.resolve().then(() => {
      log("4. nested microtask");
    });
  });

  log("2. sync end");
});`,
        output: `1. sync start
2. sync end
3. microtask 1
4. nested microtask
5. timer task`,
        explanation: {
          en: 'Synchronous logs (1, 2) finish first on the Call Stack. Next, the Event Loop drains `microtask 1` (3) and its newly queued `nested microtask` (4) completely before finally executing `timer task` (5) from the Task Queue.',
          km: 'កូដសមកាលិក (1, 2) ចប់មុនលើ Call Stack។ បន្ទាប់មក Event Loop ដំណើរការ `microtask 1` (3) និង `nested microtask` (4) ឱ្យទទេសិន ទើបដំណើរការ `timer task` (5) ពី Task Queue។'
        }
      }
    }
  },
  'stage-20': {
    id: 'stage-20',
    stageNumber: '20',
    category: 'data',
    dataVisualizer: 'worker',
    duration: { en: '45 min', km: '៤៥ នាទី' },
    title: {
      en: 'Stage 20: JavaScript Web Workers & Multithreading',
      km: 'ដំណាក់កាលទី ២០៖ Web Workers និង Multithreading ក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Explain the difference between the browser Main Thread and background Worker Threads, including DOM access limits.',
        'Create, message, handle errors in, and terminate Dedicated Workers and understand Shared Workers (`MessagePort`).',
        'Move data efficiently with the Structured Clone Algorithm (`structuredClone()`), Transferable `ArrayBuffer`s, and understand `SharedArrayBuffer` + `Atomics` (with COOP/COEP capability detection and fallbacks).',
        'Architect non-blocking Three.js geometry pipelines by keeping CPU-heavy work on Workers and WebGL rendering on the Main Thread.'
      ],
      km: [
        'ពន្យល់ពីភាពខុសគ្នារវាង Main Thread និង Worker Thread ព្រមទាំងដែនកំណត់ការចូលប្រើ DOM។',
        'បង្កើត ផ្ញើសារ ចាប់កំហុស និងបញ្ឈប់ Dedicated Worker ព្រមទាំងយល់ពី SharedWorker (`MessagePort`)។',
        'ផ្ទេរទិន្នន័យឱ្យមានប្រសិទ្ធភាពដោយ Structured Clone (`structuredClone()`), Transferable `ArrayBuffer` និងយល់ពី `SharedArrayBuffer` + `Atomics` (រួមទាំងការពិនិត្យសមត្ថភាព និង Fallback)។',
        'រៀបចំលំហូរការងារ Three.js ដោយរក្សាការគណនាធ្ងន់លើ Worker និង WebGL Rendering លើ Main Thread។'
      ]
    },
    concept: {
      en: 'JavaScript on the **Main Thread** handles user clicks, layout, CSS, and WebGL rendering — so heavy CPU loops freeze the UI. **Web Workers** run scripts on separate OS-backed background threads and communicate via asynchronous message passing (`postMessage()` / `onmessage`). Workers cannot touch the DOM directly, which keeps UI state thread-safe. You can pass data by **copying** (Structured Clone Algorithm), **transferring ownership** (zero-copy Transferable `ArrayBuffer`), or **sharing memory** (`SharedArrayBuffer` + `Atomics` when Cross-Origin Isolated with COOP/COEP headers).',
      km: 'JavaScript នៅលើ **Main Thread** គ្រប់គ្រងការចុច UI, Layout, CSS និង WebGL Rendering — ដូច្នេះការគណនាធ្ងន់ៗនឹងធ្វើឱ្យអេក្រង់គាំង។ **Web Workers** ដំណើរការស្គ្រីបលើ Thread ផ្ទៃខាងក្រោយដាច់ដោយឡែក ហើយទាក់ទងគ្នាតាម `postMessage()` និង `onmessage`។ Worker មិនអាចកែ DOM ដោយផ្ទាល់បានទេ ដើម្បីសុវត្ថិភាព UI។ អ្នកអាចផ្ញើទិន្នន័យតាម **ការចម្លង** (Structured Clone), **ការផ្ទេរភាពជាម្ចាស់** (Transferable `ArrayBuffer` មិនចម្លង) ឬ **អង្គចងចាំរួម** (`SharedArrayBuffer` + `Atomics` ពេលមាន COOP/COEP headers)។'
    },
    khmerExplanation:
      'សូមគិតថា **Main Thread** ជា «បុគ្គលិកទទួលភ្ញៀវ» ដែលត្រូវញញឹម និងឆ្លើយតបភ្ញៀវ (UI & Three.js) ជានិច្ច ចំណែក **Web Worker** ជា «ផ្ទះបាយ» ខាងក្រោយដែលធ្វើការគណនាធ្ងន់ៗ។ បុគ្គលិកទទួលភ្ញៀវផ្ញើក្រដាសបញ្ជាទិញតាម `postMessage()` ហើយពេលចប់ ផ្ទះបាយផ្ញើលទ្ធផលត្រឡប់មកវិញ។ បើទិន្នន័យធំដូចជា `ArrayBuffer` អ្នកអាច **ផ្ទេរម្ចាស់ (Transfer)** ដើម្បីកុំឱ្យចំណាយពេលចម្លង! ចំណែក `SharedArrayBuffer` ត្រូវការសុវត្ថិភាព COOP/COEP ដូច្នេះលើ GitHub Pages ត្រូវតែមាន Fallback ជានិច្ច។',
    terms: [
      {
        term: 'Dedicated Worker',
        en: 'A background script (`new Worker(url)`) linked to one browser tab that communicates with the Main Thread via `postMessage()`.',
        km: 'ស្គ្រីបផ្ទៃខាងក្រោយ (`new Worker(url)`) ភ្ជាប់ទៅផ្ទាំង Browser តែមួយ ដែលទាក់ទងតាម `postMessage()`។'
      },
      {
        term: 'SharedWorker & MessagePort',
        en: 'A worker accessible from multiple same-origin tabs or iframes through individual `MessagePort` connections.',
        km: 'Worker ដែលអាចប្រើរួមគ្នាដោយផ្ទាំង Browser ឬ iframe ច្រើន (Same-origin) តាម `MessagePort`។'
      },
      {
        term: 'Structured Clone Algorithm',
        en: 'The built-in deep-copy algorithm behind `postMessage()` and `structuredClone()`. Supports Objects, Arrays, Maps, Sets, and TypedArrays — NOT functions or DOM nodes.',
        km: 'ក្បួនដោះស្រាយចម្លងទិន្នន័យជ្រៅរបស់ `postMessage()` និង `structuredClone()`។ មិនគាំទ្រ Function ឬ DOM nodes ទេ។'
      },
      {
        term: 'Transferable Objects',
        en: 'Objects like `ArrayBuffer` whose memory ownership moves zero-copy between threads via a transfer list, detaching the sender buffer.',
        km: 'Object ដូចជា `ArrayBuffer` ដែលផ្ទេរភាពជាម្ចាស់ដោយមិនចម្លង (Zero-copy) ហើយធ្វើឱ្យ Buffer ចាស់ Detached។'
      },
      {
        term: 'SharedArrayBuffer & COOP/COEP',
        en: 'Fixed-length raw binary buffer shared between threads. Requires Cross-Origin Isolation (`COOP`/`COEP` HTTP headers), which static hosts like GitHub Pages may not enable by default.',
        km: 'Buffer ទិន្នន័យរួមរវាង Thread ដែលទាមទារ Cross-Origin Isolation (`COOP`/`COEP`)។ GitHub Pages អាចមិនបើកវាដោយស្វ័យប្រវត្តិទេ។'
      },
      {
        term: 'Atomics',
        en: 'Static methods (`load`, `store`, `add`, `sub`, `compareExchange`, `wait`, `notify`) for race-free synchronization on `SharedArrayBuffer`. Note: `Atomics.wait()` is forbidden on the browser Main Thread.',
        km: 'Method ស្ទាទិកសម្រាប់ធ្វើសមកាលកម្មដោយគ្មាន Race Condition លើ `SharedArrayBuffer`។ ចំណាំ៖ `Atomics.wait()` ហាមប្រើលើ Main Thread។'
      }
    ],
    syntax: `// Creating and communicating with a Dedicated Worker
const worker = new Worker("worker.js");
worker.addEventListener("message", (event) => {
  console.log("Reply from Worker:", event.data);
});
worker.postMessage({ type: "compute", value: 42 });
// Always clean up when finished:
// worker.terminate();`,
    steps: {
      en: [
        'Keep UI, DOM updates, and WebGL rendering responsive on the Main Thread.',
        'Spawn a Dedicated Worker with `new Worker(url)` for CPU-intensive computation.',
        'Send data with `postMessage(data)` (Structured Clone) or `postMessage(msg, [buffer])` (Transferable).',
        'Detect `crossOriginIsolated && typeof SharedArrayBuffer === "function"` before using shared memory + `Atomics`, with a safe fallback.',
        'Receive results asynchronously, handle errors via the `error` event, and call `worker.terminate()` when done.'
      ],
      km: [
        'រក្សា UI, DOM និង WebGL Rendering ឱ្យរលូននៅលើ Main Thread។',
        'បង្កើត Dedicated Worker ដោយ `new Worker(url)` សម្រាប់ការគណនាធ្ងន់ៗ។',
        'ផ្ញើទិន្នន័យដោយ `postMessage(data)` (Structured Clone) ឬ `postMessage(msg, [buffer])` (Transferable)។',
        'ពិនិត្យ `crossOriginIsolated && typeof SharedArrayBuffer === "function"` មុនប្រើ `SharedArrayBuffer` + `Atomics` ដោយមាន Fallback។',
        'ទទួលលទ្ធផលអសមកាលិក ចាប់កំហុសតាម `error` event ហើយហៅ `worker.terminate()` ពេលចប់។'
      ]
    },
    visual3d: {
      mode: 'worker-explorer',
      title: {
        en: '3D Web Workers & Multithreading Explorer',
        km: 'ឈុត 3D រុករក Web Workers និង Multithreading'
      },
      caption: {
        en: 'Visualize Main Thread, Worker Thread, message transfer packets, and SharedArrayBuffer availability in the shared Three.js stage.',
        km: 'មើល Main Thread, Worker Thread, កញ្ចប់សារ `postMessage` និងស្ថានភាព SharedArrayBuffer ក្នុងឈុត 3D រួម។'
      }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: '20.1 — Understanding Web Workers', km: '20.1 — ស្វែងយល់ពី Web Workers' },
        terms: ['Main Thread', 'Worker Thread', 'DOM Limitation', 'Non-blocking UI'],
        explanation: {
          en: 'Web Workers run JavaScript on a separate background thread so heavy CPU math does not block clicks, scrolling, or 60fps animations on the Main Thread. Because Workers run in an isolated global scope (`self`), they cannot directly access `document` or `window.alert`.',
          km: 'Web Workers ដំណើរការ JavaScript លើ Thread ផ្ទៃខាងក្រោយដាច់ដោយឡែក ដើម្បីកុំឱ្យការគណនាធ្ងន់រាំងស្ទះ UI និង Animation 60fps លើ Main Thread។ Worker មិនអាចចូលប្រើ `document` ឬ `window.alert` ដោយផ្ទាល់បានទេ។'
        },
        useCase: {
          en: 'Image filters, CSV/JSON parsing of huge files, cryptography, physics, and 3D mesh generation.',
          km: 'កែរូបភាព វិភាគឯកសារ JSON/CSV ធំៗ ការគណនារូបវិទ្យា និងការបង្កើតទិន្នន័យ 3D Mesh។'
        },
        syntax: `const hasWorker = typeof Worker === "function";
const model = {
  mainThread: "UI, DOM, Events, WebGL",
  workerThread: "Heavy CPU math (no DOM access)"
};
console.log("Worker API:", hasWorker ? "available" : "unavailable");
console.log("Main:", model.mainThread);
console.log("Worker:", model.workerThread);`,
        output: `Worker API: unavailable
Main: UI, DOM, Events, WebGL
Worker: Heavy CPU math (no DOM access)`,
        mistake: {
          bad: '// Inside worker.js: document.getElementById("status").textContent = "Done";',
          good: '// Inside worker.js: self.postMessage({ status: "Done" }); // update DOM on Main Thread'
        },
        exercise: {
          en: 'Why are Web Workers prohibited from mutating DOM elements directly?',
          km: 'ហេតុអ្វី Web Workers មិនត្រូវបានអនុញ្ញាតឱ្យកែ DOM ដោយផ្ទាល់?'
        }
      },
      {
        num: 2,
        title: { en: '20.2 — Dedicated Workers', km: '20.2 — Dedicated Workers' },
        terms: ['new Worker()', 'postMessage()', 'onmessage', 'terminate()', 'error'],
        explanation: {
          en: 'A Dedicated Worker belongs to a single script/tab. You create it with `new Worker(url)`, send data with `worker.postMessage()`, listen with `worker.addEventListener("message", fn)` and `error`, and always clean up with `worker.terminate()` when finished.',
          km: 'Dedicated Worker ភ្ជាប់ទៅទំព័រតែមួយ។ បង្កើតដោយ `new Worker(url)`, ផ្ញើសារដោយ `worker.postMessage()`, ស្តាប់ដោយ `addEventListener("message", fn)` និង `error` រួចបញ្ឈប់ដោយ `worker.terminate()`។'
        },
        useCase: {
          en: 'Running an isolated background calculation tied to one interactive tool or visualizer.',
          km: 'ដំណើរការការគណនាផ្ទៃខាងក្រោយសម្រាប់ឧបករណ៍ ឬ Visualizer មួយ។'
        },
        syntax: `function handleWorkerMessage(msg) {
  if (!msg || typeof msg.value !== "number") return { error: "INVALID" };
  return { result: msg.value * 2 };
}
console.log(JSON.stringify(handleWorkerMessage({ value: 21 })));
console.log(JSON.stringify(handleWorkerMessage({ value: "bad" })));`,
        output: `{"result":42}
{"error":"INVALID"}`,
        mistake: {
          bad: '// Spawning new Worker() on every button click without calling worker.terminate()',
          good: '// Reuse a single Worker or call worker.terminate() + URL.revokeObjectURL(url)'
        },
        exercise: {
          en: 'Which method stops a running Dedicated Worker immediately from the Main Thread?',
          km: 'តើ Method ណាដែលបញ្ឈប់ Dedicated Worker ភ្លាមៗពី Main Thread?'
        }
      },
      {
        num: 3,
        title: { en: '20.3 — Shared Workers', km: '20.3 — Shared Workers' },
        terms: ['SharedWorker()', 'MessagePort', 'port.start()', 'Multi-tab'],
        explanation: {
          en: 'Unlike a Dedicated Worker (1 tab), a `SharedWorker` can be shared across multiple same-origin browser tabs or iframes. Each tab connects through its own `MessagePort` (`worker.port.start()`, `port.postMessage()`, `port.onmessage`). Note: browser support is narrower than Dedicated Workers (check `typeof SharedWorker === "function"`).',
          km: '`SharedWorker` អាចចែករំលែករវាងផ្ទាំង Browser ឬ iframe ច្រើន (Same-origin)។ ផ្ទាំងនីមួយៗទាក់ទងតាម `MessagePort` (`port.start()`, `port.postMessage()`, `port.onmessage`)។'
        },
        useCase: {
          en: 'Sharing a single WebSocket connection or cached authentication state across multiple open tabs.',
          km: 'ចែករំលែកការតភ្ជាប់ WebSocket ឬទិន្នន័យ Cache រវាងផ្ទាំង Browser ច្រើន។'
        },
        syntax: `const ports = [];
function onConnect(name) {
  ports.push(name);
  return "Connected tabs: " + ports.join(", ");
}
console.log(onConnect("tab-1"));
console.log(onConnect("tab-2"));`,
        output: `Connected tabs: tab-1
Connected tabs: tab-1, tab-2`,
        mistake: {
          bad: '// Using addEventListener("message") on SharedWorker port without calling port.start()',
          good: '// Call worker.port.start() when using addEventListener("message")'
        },
        exercise: {
          en: 'What is the key difference between `Worker` and `SharedWorker`?',
          km: 'តើភាពខុសគ្នាសំខាន់រវាង `Worker` និង `SharedWorker` គឺអ្វី?'
        }
      },
      {
        num: 4,
        title: { en: '20.4 — Structured Clone Algorithm', km: '20.4 — Structured Clone Algorithm' },
        terms: ['structuredClone()', 'Deep Copy', 'Unsupported Types'],
        explanation: {
          en: '`postMessage()` and `structuredClone()` deep-copy objects, arrays, Dates, Maps, Sets, RegExps, and TypedArrays — even circular references! However, they **cannot** clone functions, Symbols, or DOM nodes (throwing a `DataCloneError`).',
          km: '`postMessage()` និង `structuredClone()` ចម្លង Object, Array, Date, Map, Set, RegExp និង TypedArray (សូម្បី Circular Reference)។ ប៉ុន្តែមិនអាចចម្លង Function, Symbol ឬ DOM nodes បានទេ។'
        },
        useCase: {
          en: 'Safely sending complex nested configuration objects between threads without mutating the original object.',
          km: 'ផ្ញើ Object ស្មុគស្មាញរវាង Thread ដោយមិនប៉ះពាល់ Object ដើម។'
        },
        syntax: `const original = { scene: "studio", tags: ["3d", "js"], meta: new Map([["stage", 20]]) };
const cloned = structuredClone(original);
cloned.tags.push("worker");
console.log("orig tags:", original.tags.length, "cloned tags:", cloned.tags.length);
console.log("cloned Map stage:", cloned.meta.get("stage"));`,
        output: `orig tags: 2 cloned tags: 3
cloned Map stage: 20`,
        mistake: {
          bad: 'worker.postMessage({ fn: () => 42 }); // DataCloneError: functions cannot be cloned!',
          good: 'worker.postMessage({ type: "compute", value: 42 }); // send plain serializable data'
        },
        exercise: {
          en: 'Which two common JavaScript items cause `structuredClone()` to throw a `DataCloneError`?',
          km: 'តើអ្វីខ្លះក្នុង JavaScript ដែលធ្វើឱ្យ `structuredClone()` បោះ `DataCloneError`?'
        }
      },
      {
        num: 5,
        title: { en: '20.5 — Transferable Objects', km: '20.5 — Transferable Objects' },
        terms: ['ArrayBuffer', 'Transfer List', 'Zero-copy', 'Detached Buffer'],
        explanation: {
          en: 'Copying a 50 MB `Float32Array` with Structured Clone is slow and doubles RAM. Passing its `ArrayBuffer` in the **transfer list** (`postMessage(buf, [buf])`) transfers ownership instantaneously (zero-copy). The sender\'s buffer becomes **detached** (`byteLength === 0`).',
          km: 'ការចម្លង `Float32Array` ទំហំ 50 MB យឺត និងស៊ី RAM ទ្វេដង។ ការបញ្ជូន `ArrayBuffer` ក្នុង **transfer list** (`postMessage(buf, [buf])`) ផ្ទេរភាពជាម្ចាស់ភ្លាមៗ (Zero-copy) ហើយ Buffer ចាស់នឹង Detached (`byteLength === 0`)។'
        },
        useCase: {
          en: 'Sending huge 3D vertex buffers, audio samples, or pixel arrays between Worker and Main Thread with zero copy cost.',
          km: 'ផ្ញើទិន្នន័យ 3D vertex buffers, សំឡេង ឬ Pixel arrays ធំៗដោយគ្មានការចម្លង។'
        },
        syntax: `const vertices = new Float32Array([1.0, 2.0, 3.0, 4.0]);
const buffer = vertices.buffer;
const transferList = [buffer];
console.log("byteLength:", buffer.byteLength, "transferCount:", transferList.length);
console.log("after transfer sender byteLength becomes:", 0);`,
        output: `byteLength: 16 transferCount: 1
after transfer sender byteLength becomes: 0`,
        mistake: {
          bad: '// Reading vertices[0] on Main Thread right after postMessage(vertices, [vertices.buffer])',
          good: '// Transfer moves ownership; only the receiving thread may read the buffer afterwards'
        },
        exercise: {
          en: 'What is `buffer.byteLength` on the sending thread immediately after transferring `buffer`?',
          km: 'តើ `buffer.byteLength` លើ Thread អ្នកផ្ញើស្មើប៉ុន្មានភ្លាមៗក្រោយផ្ទេរ `buffer`?'
        }
      },
      {
        num: 6,
        title: { en: '20.6 — SharedArrayBuffer & Cross-Origin Isolation', km: '20.6 — SharedArrayBuffer និង Cross-Origin Isolation' },
        terms: ['SharedArrayBuffer', 'COOP', 'COEP', 'Capability Detection', 'Fallback'],
        explanation: {
          en: '`SharedArrayBuffer` lets the Main Thread and Workers read/write the **exact same memory** simultaneously. Because of security requirements (Spectre mitigations), browsers disable it unless the server sends `COOP: same-origin` and `COEP: require-corp` headers. Static hosts like **GitHub Pages** may not provide those headers by default, so always detect capability and provide a fallback.',
          km: '`SharedArrayBuffer` អនុញ្ញាតឱ្យ Main Thread និង Worker អាន/សរសេរអង្គចងចាំតែមួយ។ ដោយសារសុវត្ថិភាព វាទាមទារ HTTP headers `COOP` និង `COEP`។ **GitHub Pages** អាចមិនមាន headers ទាំងនេះទេ ដូច្នេះត្រូវតែពិនិត្យសមត្ថភាព និងមាន Fallback ជានិច្ច។'
        },
        useCase: {
          en: 'High-frequency shared state counters, audio worklets, and WebAssembly multithreading.',
          km: 'Counter ល្បឿនលឿន, AudioWorklet និង WebAssembly multithreading។'
        },
        syntax: `const canUseSAB =
  typeof SharedArrayBuffer === "function" &&
  typeof Atomics === "object" &&
  Boolean(globalThis.crossOriginIsolated);
const fallbackMode = canUseSAB ? "shared-memory" : "postMessage-fallback";
console.log("Mode:", fallbackMode);`,
        output: `Mode: postMessage-fallback`,
        mistake: {
          bad: 'const sab = new SharedArrayBuffer(16); // ReferenceError if COOP/COEP headers are absent!',
          good: '// Always guard with capability detection and fall back to postMessage/ArrayBuffer'
        },
        exercise: {
          en: 'Why must a GitHub Pages web app never crash when `SharedArrayBuffer` is unavailable?',
          km: 'ហេតុអ្វីកម្មវិធីលើ GitHub Pages មិនត្រូវគាំងពេលគ្មាន `SharedArrayBuffer`?'
        }
      },
      {
        num: 7,
        title: { en: '20.7 — Atomics & Race-Free Synchronization', km: '20.7 — Atomics និងការធ្វើសមកាលកម្មដោយសុវត្ថិភាព' },
        terms: ['Atomics.load', 'Atomics.store', 'Atomics.add', 'compareExchange', 'wait/notify'],
        explanation: {
          en: 'When two threads update shared memory at the same time, race conditions can lose updates. `Atomics` guarantees indivisible operations (`load`, `store`, `add`, `sub`, `compareExchange`) plus Worker-only sleeping/waking (`wait`/`notify`). **Important:** `Atomics.wait()` cannot be called on the browser Main Thread.',
          km: 'ពេល Thread ពីរកែអង្គចងចាំរួមព្រមគ្នា Race Condition អាចធ្វើឱ្យបាត់ទិន្នន័យ។ `Atomics` ធានាប្រតិបត្តិការដាច់ដោយឡែក (`load`, `store`, `add`, `sub`, `compareExchange`)។ ចំណាំ៖ **`Atomics.wait()` ហាមប្រើលើ Main Thread**។'
        },
        useCase: {
          en: 'Safe shared counters, lock-free flags, and coordinating multiple worker threads.',
          km: 'Counter រួមដែលមានសុវត្ថិភាព និងការសម្របសម្រួល Worker ច្រើន។'
        },
        syntax: `const hasSAB = typeof SharedArrayBuffer === "function";
const hasAtomics = typeof Atomics === "object";
if (hasSAB && hasAtomics) {
  const view = new Int32Array(new SharedArrayBuffer(4));
  Atomics.store(view, 0, 10);
  Atomics.add(view, 0, 5);
  Atomics.sub(view, 0, 3);
  Atomics.compareExchange(view, 0, 12, 20);
  console.log("atomic value:", Atomics.load(view, 0));
} else {
  console.log("atomic fallback:", 20);
}`,
        output: `atomic value: 20`,
        mistake: {
          bad: '// Calling Atomics.wait(view, 0, 0) on the browser Main Thread (throws TypeError!)',
          good: '// Only call Atomics.wait() inside a Worker Thread; use Atomics.load/store/add anywhere'
        },
        exercise: {
          en: 'Where is `Atomics.wait()` allowed, and where does it throw a `TypeError`?',
          km: 'តើ `Atomics.wait()` អាចប្រើនៅឯណា ហើយនៅឯណាដែលវាបោះ `TypeError`?'
        }
      },
      {
        num: 8,
        title: { en: '20.8 — Async Work & Performance Trade-offs', km: '20.8 — ការងារអសមកាលិក និងការថ្លឹងថ្លែងប្រសិទ្ធភាព' },
        terms: ['Overhead', 'Batching', 'performance.now()', 'Main vs Worker'],
        explanation: {
          en: 'Workers add message serialization overhead. Tiny tasks (e.g., summing 10 numbers) are faster on the Main Thread, while large CPU tasks (prime sieves, sorting 500k items, image processing) belong in Workers. Always measure honestly with `performance.now()`.',
          km: 'Worker មានការចំណាយលើការផ្ញើសារ។ ការងារតូចៗលឿនជាងលើ Main Thread ចំណែកការងារធំៗគួរផ្ទេរទៅ Worker។ ត្រូវវាស់ស្ទង់ពិតប្រាកដដោយ `performance.now()`។'
        },
        useCase: {
          en: 'Deciding whether to batch arrays into a Worker message instead of sending one message per item.',
          km: 'ការដាក់ទិន្នន័យជាកញ្ចប់ (Batch) មុនផ្ញើទៅ Worker ជំនួសឱ្យការផ្ញើម្តងមួយ។'
        },
        syntax: `const t0 = performance.now();
let sum = 0;
for (let i = 1; i <= 1000; i += 1) sum += i;
const elapsed = performance.now() - t0;
console.log("sum:", sum, "measured:", elapsed >= 0);`,
        output: `sum: 500500 measured: true`,
        mistake: {
          bad: '// Posting 100,000 tiny messages in a loop (message overhead ruins performance!)',
          good: '// Batch data into a single TypedArray and transfer its ArrayBuffer once'
        },
        exercise: {
          en: 'Why can sending 10,000 separate `postMessage()` calls be slower than running a simple loop on the Main Thread?',
          km: 'ហេតុអ្វីការផ្ញើ `postMessage()` ១០,០០០ ដងដាច់ពីគ្នាអាចយឺតជាងរត់លើ Main Thread?'
        }
      },
      {
        num: 9,
        title: { en: '20.9 — Web Workers with Three.js', km: '20.9 — ការប្រើ Web Workers ជាមួយ Three.js' },
        terms: ['CPU Geometry', 'Float32Array', 'Main Thread WebGL', 'OffscreenCanvas'],
        explanation: {
          en: 'Do **not** assume normal Three.js WebGL rendering moves straight into a Dedicated Worker — the DOM canvas lives on the Main Thread. Instead, compute **CPU-heavy geometry positions** in a Worker, transfer the `Float32Array` buffer back zero-copy, and update the shared Three.js `BufferGeometry` on the Main Thread. (`OffscreenCanvas` is an optional advanced API — always check `typeof OffscreenCanvas === "function"`.)',
          km: 'កុំស្មានថា WebGL Rendering អាចផ្លាស់ទៅ Dedicated Worker ភ្លាមៗបាន។ គួរគណនា **ទិន្នន័យ Geometry** លើ Worker រួចផ្ទេរ `Float32Array` ត្រឡប់មក Main Thread ដើម្បីអាប់ដេត Three.js តែមួយ។ (`OffscreenCanvas` ជា API កម្រិតខ្ពស់ជម្រើសបន្ថែម)។'
        },
        useCase: {
          en: 'Generating procedural terrain heights, particle layouts, or voxel meshes without dropping a single frame.',
          km: 'បង្កើតទិន្នន័យភ្នំ 3D, ភាគល្អិត ឬ Voxel Mesh ដោយមិនធ្លាក់ Frame។'
        },
        syntax: `const vertexCount = 3;
const positions = new Float32Array(vertexCount * 3);
for (let i = 0; i < vertexCount; i += 1) {
  positions[i * 3] = i;
  positions[i * 3 + 1] = i * 2;
  positions[i * 3 + 2] = 0;
}
console.log("Vertices:", vertexCount, "Bytes:", positions.byteLength);
console.log("OffscreenCanvas:", typeof OffscreenCanvas === "function");`,
        output: `Vertices: 3 Bytes: 36
OffscreenCanvas: false`,
        mistake: {
          bad: '// Creating a second THREE.WebGLRenderer() for every lesson or worker',
          good: '// Reuse ONE shared WebGLRenderer on Main Thread; compute Float32Array data in a Worker'
        },
        exercise: {
          en: 'Which part of a 3D app belongs in a Dedicated Worker, and which part stays on the Main Thread?',
          km: 'តើផ្នែកណានៃកម្មវិធី 3D គួរដាក់ក្នុង Worker ហើយផ្នែកណារក្សាលើ Main Thread?'
        }
      },
      {
        num: 10,
        title: { en: '20.10 — Real-World Worker Architecture', km: '20.10 — ស្ថាបត្យកម្ម Web Worker ក្នុងការងារពិត' },
        terms: ['Lifecycle', 'Progress Events', 'Error Recovery', 'Cleanup'],
        explanation: {
          en: 'Production Worker pipelines follow a clear lifecycle: (1) check capability, (2) spawn Worker & attach `message`/`error` listeners, (3) send validated tasks, (4) emit progress updates, (5) handle errors gracefully, and (6) call `worker.terminate()` + `URL.revokeObjectURL(url)` on unmount.',
          km: 'ប្រព័ន្ធ Worker ពិតប្រាកដមានវដ្តជីវិតច្បាស់លាស់៖ (១) ពិនិត្យសមត្ថភាព (២) បង្កើត Worker និងភ្ជាប់ Listener (៣) ផ្ញើ Task ដែលបានផ្ទៀងផ្ទាត់ (៤) បង្ហាញ Progress (៥) ចាប់ Error និង (៦) ហៅ `terminate()` និង `revokeObjectURL()` ពេលបញ្ចប់។'
        },
        useCase: {
          en: 'Powering the Interactive Web Worker Visualizer directly inside JS3D Studio Stage 20.',
          km: 'ដំណើរការ Web Worker Visualizer ផ្ទាល់នៅក្នុង JS3D Studio Stage 20។'
        },
        syntax: `const lifecycle = [
  "1. detect capabilities",
  "2. spawn Worker + listeners",
  "3. postMessage(task)",
  "4. progress -> result / error",
  "5. terminate() + revokeObjectURL()"
];
console.log(lifecycle.join(" -> "));`,
        output: `1. detect capabilities -> 2. spawn Worker + listeners -> 3. postMessage(task) -> 4. progress -> result / error -> 5. terminate() + revokeObjectURL()`,
        mistake: {
          bad: '// Ignoring worker.addEventListener("error") and leaving dangling Blob URLs',
          good: '// Always handle error events, revoke Blob URLs, and terminate idle Workers on destroy'
        },
        exercise: {
          en: 'List the two cleanup calls you should make when closing a Blob-URL Dedicated Worker.',
          km: 'ចូររៀបរាប់ការហៅសម្អាត (Cleanup) ២ ពេលបិទ Blob-URL Dedicated Worker។'
        }
      }
    ],
    starterCode: `// Stage 20: Web Workers & Multithreading Capability Check
const hasWorker = typeof Worker === "function";
const hasSAB = typeof SharedArrayBuffer === "function";
const hasAtomics = typeof Atomics === "object";
const isIsolated = Boolean(globalThis.crossOriginIsolated);

const mode = hasSAB && hasAtomics && isIsolated
  ? "shared-memory"
  : "postMessage-fallback";

console.log("Worker API:", hasWorker);
console.log("Shared Memory Ready:", mode === "shared-memory");
console.log("Active Strategy:", mode);

sceneAPI.syncWorker({
  status: "running",
  activeFlow: "main->worker",
  sharedMemoryAvailable: mode === "shared-memory",
  taskCount: 1,
  mainOutput: "Detected strategy: " + mode,
  workerOutput: "Ready for postMessage()",
  log: ["Strategy selected: " + mode]
});`,
    expectedOutput: `Worker API: false
Shared Memory Ready: false
Active Strategy: postMessage-fallback`,
    mistakes: [
      {
        title: {
          en: 'Trying to access the DOM directly inside a Web Worker',
          km: 'ព្យាយាមកែ DOM ដោយផ្ទាល់នៅក្នុង Web Worker'
        },
        wrong: `// worker.js
document.querySelector("#result").textContent = "42";`,
        right: `// worker.js
self.postMessage({ result: 42 }); // Main Thread updates the DOM`,
        explanation: {
          en: 'Workers execute outside the DOM thread so UI updates remain deterministic and thread-safe. Always pass results back via `postMessage()`.',
          km: 'Worker ដំណើរការនៅក្រៅ DOM Thread ដូច្នេះត្រូវផ្ញើលទ្ធផលត្រឡប់ទៅ Main Thread តាម `postMessage()` ដើម្បីអាប់ដេត DOM។'
        }
      },
      {
        title: {
          en: 'Calling `Atomics.wait()` on the browser Main Thread',
          km: 'ហៅ `Atomics.wait()` នៅលើ Main Thread របស់ Browser'
        },
        wrong: `// Main Thread
Atomics.wait(sharedView, 0, 0); // TypeError!`,
        right: `// Worker Thread only:
Atomics.wait(sharedView, 0, 0);`,
        explanation: {
          en: 'Blocking the browser Main Thread with `Atomics.wait()` would freeze the entire tab, so browsers throw a `TypeError`. Use `Atomics.wait()` only inside Workers.',
          km: 'ការបញ្ឈប់ Main Thread ដោយ `Atomics.wait()` នឹងធ្វើឱ្យផ្ទាំង Browser គាំង ដូច្នេះវាអនុញ្ញាតឱ្យប្រើតែក្នុង Worker ប៉ុណ្ណោះ។'
        }
      },
      {
        title: {
          en: 'Reading a transferred `ArrayBuffer` on the sender thread',
          km: 'អាន `ArrayBuffer` លើ Thread អ្នកផ្ញើក្រោយពេល Transfer'
        },
        wrong: `worker.postMessage(buf, [buf]);
console.log(buf.byteLength); // 0 — buffer is detached!`,
        right: `// Only access the buffer on the receiving thread after transferring ownership`,
        explanation: {
          en: 'Transferring an `ArrayBuffer` is a zero-copy move of ownership. The sending thread loses access and sees `byteLength === 0`.',
          km: 'ការ Transfer `ArrayBuffer` ផ្លាស់ប្តូរភាពជាម្ចាស់ដោយមិនចម្លង ដូច្នេះ Buffer លើអ្នកផ្ញើក្លាយជា Detached (`byteLength === 0`)។'
        }
      },
      {
        title: {
          en: 'Assuming `SharedArrayBuffer` works on every static host',
          km: 'ស្មានថា `SharedArrayBuffer` ដំណើរការលើគ្រប់ Static Host'
        },
        wrong: `const sab = new SharedArrayBuffer(16); // crashes without COOP/COEP headers`,
        right: `const hasSAB = typeof SharedArrayBuffer === "function" && Boolean(globalThis.crossOriginIsolated);`,
        explanation: {
          en: 'Static hosts like GitHub Pages may not send COOP/COEP headers. Always detect capability and gracefully fall back to `postMessage()` + Transferable `ArrayBuffer`.',
          km: 'GitHub Pages អាចមិនមាន COOP/COEP headers ទេ ដូច្នេះត្រូវពិនិត្យសមត្ថភាព និងមាន Fallback ជានិច្ច។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create a safe `Float32Array` vertex buffer of 4 points (`12` floats = `48` bytes), run `structuredClone()` on metadata `{ mesh: "terrain", points: 4 }`, check `SharedArrayBuffer` capability with a graceful fallback, log `"Vertices: 4"`, `"Bytes: 48"`, and `"Strategy: ..."`, then sync the status to 3D with `sceneAPI.syncWorker(...)`.',
        km: 'បង្កើត `Float32Array` សម្រាប់ ៤ ចំណុច (`12` floats = `48` bytes), ចម្លង metadata `{ mesh: "terrain", points: 4 }` ដោយ `structuredClone()`, ពិនិត្យសមត្ថភាព `SharedArrayBuffer` ដោយមាន Fallback, បង្ហាញ `"Vertices: 4"`, `"Bytes: 48"`, `"Strategy: ..."` រួចបញ្ជូនទៅ 3D ដោយ `sceneAPI.syncWorker(...)`។'
      },
      hint: {
        en: 'Allocate `new Float32Array(4 * 3)`, clone metadata via `structuredClone(...)`, and guard `SharedArrayBuffer` with `Boolean(globalThis.crossOriginIsolated)`.',
        km: 'បង្កើត `new Float32Array(4 * 3)` ចម្លង metadata ដោយ `structuredClone(...)` និងពិនិត្យ `globalThis.crossOriginIsolated`។'
      },
      starterCode: `const metadata = { mesh: "terrain", points: 4 };
// TODO: allocate Float32Array(12), structuredClone metadata, detect SAB fallback, and call sceneAPI.syncWorker()`,
      modelSolution: {
        code: `const metadata = { mesh: "terrain", points: 4 };
const clonedMeta = structuredClone(metadata);
const vertices = new Float32Array(clonedMeta.points * 3);

const canUseSAB =
  typeof SharedArrayBuffer === "function" &&
  typeof Atomics === "object" &&
  Boolean(globalThis.crossOriginIsolated);
const strategy = canUseSAB ? "shared-memory" : "transferable-fallback";

console.log("Vertices:", clonedMeta.points);
console.log("Bytes:", vertices.byteLength);
console.log("Strategy:", strategy);

sceneAPI.syncWorker({
  status: "running",
  activeFlow: "worker->main",
  sharedMemoryAvailable: canUseSAB,
  taskCount: 0,
  mainOutput: "Updated Three.js BufferGeometry (" + vertices.byteLength + "B)",
  workerOutput: "Generated " + clonedMeta.points + " vertices",
  log: [
    "cloned mesh: " + clonedMeta.mesh,
    "buffer bytes: " + vertices.byteLength,
    "strategy: " + strategy
  ]
});`,
        output: `Vertices: 4
Bytes: 48
Strategy: transferable-fallback`,
        explanation: {
          en: 'Allocates a 48-byte `Float32Array` for 4 3D vertices (`4 * 3 * 4 = 48` bytes), deep-copies metadata safely via `structuredClone()`, detects `SharedArrayBuffer` availability with a safe fallback, and syncs the architecture state to the shared 3D scene.',
          km: 'បង្កើត `Float32Array` ទំហំ 48 bytes សម្រាប់ ៤ ចំណុច 3D, ចម្លង metadata ដោយ `structuredClone()`, ពិនិត្យ `SharedArrayBuffer` ដោយមាន Fallback និងបញ្ជូនទៅឈុត 3D រួម។'
        }
      }
    }
  }
};

export const VISUAL_STEPS_STAGE_16_20 = {
  'stage-16': [
    {
      line: 2,
      code: 'const shapeProto = { role: "3D-Mesh", describe() { ... } };',
      vars: { 'shapeProto.role': '"3D-Mesh"', 'shapeProto.describe': 'shared method' },
      en: 'Create the shared parent prototype `shapeProto` with an inherited `role` property and shared `describe()` method.',
      km: 'បង្កើត Prototype មេ `shapeProto` ដែលមាន `role` និង Method រួម `describe()`។'
    },
    {
      line: 9,
      code: 'const cubeA = Object.create(shapeProto); cubeA.name = "cubeA"; cubeA.scale = 1.2;',
      vars: { '[[Prototype]]': 'shapeProto', 'cubeA own': 'name, scale' },
      en: 'Create `cubeA` linked to `shapeProto`. `name` and `scale` live directly on `cubeA`, while `role` and `describe` are inherited.',
      km: 'បង្កើត `cubeA` ភ្ជាប់ទៅ `shapeProto`។ `name` និង `scale` ជា Own Properties ចំណែក `role` និង `describe` ជា Inherited។'
    },
    {
      line: 13,
      code: 'const orbB = Object.create(shapeProto); orbB.describe = function () { ... };',
      vars: { 'orbB own': 'name, scale, color, describe', override: 'true' },
      en: 'Create `orbB` linked to the same `shapeProto`, then override `describe()` directly on `orbB` without modifying `shapeProto`.',
      km: 'បង្កើត `orbB` ភ្ជាប់ទៅ `shapeProto` ដូចគ្នា រួច Override `describe()` ផ្ទាល់លើ `orbB` ដោយមិនប៉ះពាល់ `shapeProto`។'
    },
    {
      line: 21,
      code: 'console.log(cubeA.describe()); console.log(orbB.describe());',
      vars: { 'cubeA.describe()': '"cubeA (3D-Mesh, x1.2)"', 'orbB.describe()': '"orbB [Custom Override] x1"' },
      en: 'Calling `cubeA.describe()` walks up to `shapeProto` with `this = cubeA`; calling `orbB.describe()` finds the own override immediately.',
      km: 'ការហៅ `cubeA.describe()` ដើរទៅរកក្នុង `shapeProto` ដោយ `this = cubeA` ចំណែក `orbB.describe()` រត់ Method Override ភ្លាម។'
    },
    {
      line: 23,
      code: 'Object.getPrototypeOf(cubeA) === shapeProto; Object.hasOwn(cubeA, "role");',
      vars: { 'getPrototypeOf match': 'true', 'hasOwn("name")': 'true', 'hasOwn("role")': 'false' },
      en: 'Inspect the prototype link and confirm `name` is an own property while `role` is inherited from `shapeProto`.',
      km: 'ត្រួតពិនិត្យតំណ Prototype និងបញ្ជាក់ថា `name` ជា Own Property ចំណែក `role` ជា Inherited Property។'
    },
    {
      line: 28,
      code: 'sceneAPI.syncPrototype({ pattern: "object-create", protoName: "shapeProto", ... });',
      vars: { '3D nodes': 'cubeA, orbB -> shapeProto -> Object.prototype' },
      en: 'Sync the prototype chain to the shared Three.js 3D Explorer, highlighting child nodes, parent prototype hub, and overridden methods.',
      km: 'បញ្ជូនខ្សែសង្វាក់ Prototype ទៅឈុត 3D Three.js ដើម្បីបង្ហាញ Object កូន, Prototype មេ និង Method ដែល Override។'
    }
  ],
  'stage-17': [
    {
      line: 2,
      code: 'const target = { name: "cubeA", scale: 1.2, role: "3D-Mesh", _secret: "KEY-17" };',
      vars: { 'target.scale': '1.2', 'target._secret': '"KEY-17"' },
      en: 'Initialize the underlying `target` object holding both public 3D properties and a private `_secret` field.',
      km: 'បង្កើត `target` Object ដែលផ្ទុកទាំង Property សាធារណៈ និង `_secret`។'
    },
    {
      line: 4,
      code: 'const proxy = new Proxy(target, { get, set, has, deleteProperty });',
      vars: { traps: 'get, set, has, deleteProperty', layer: 'Proxy + Reflect' },
      en: 'Wrap `target` in `new Proxy(target, handler)` so every read, write, `in`, and `delete` passes through the Handler traps.',
      km: 'រុំ `target` ក្នុង `new Proxy(target, handler)` ដើម្បីឱ្យរាល់ប្រតិបត្តិការឆ្លងកាត់ Handler Traps។'
    },
    {
      line: 25,
      code: 'console.log("name:", proxy.name); console.log("_secret:", proxy._secret);',
      vars: { 'proxy.name': '"cubeA"', 'proxy._secret': '"[REDACTED]"' },
      en: '`get` trap delegates `"name"` to `Reflect.get()`, intercepts `"_secret"` to return `"[REDACTED]"`, and returns `"N/A"` for `"missing"`.',
      km: '`get` Trap បញ្ជូន `"name"` ទៅ `Reflect.get()`, លាក់ `"_secret"` ជា `"[REDACTED]"` និងត្រឡប់ `"N/A"` សម្រាប់ `"missing"`។'
    },
    {
      line: 28,
      code: 'console.log("has _secret:", "_secret" in proxy);',
      vars: { '"_secret" in proxy': 'false', '"_secret" in target': 'true' },
      en: '`has` trap intercepts `"_secret" in proxy` and hides private `_`-prefixed keys by returning `false`.',
      km: '`has` Trap ចាប់យក `"_secret" in proxy` ហើយលាក់ Key ផ្តើមដោយ `_` ដោយត្រឡប់ `false`។'
    },
    {
      line: 29,
      code: 'proxy.scale = 2.0; console.log("updated scale:", proxy.scale);',
      vars: { 'target.scale': '2', 'Reflect.set': 'true' },
      en: '`set` trap validates that `2.0` is a positive number, then forwards the write via `Reflect.set(t, "scale", 2.0, receiver)`.',
      km: '`set` Trap ផ្ទៀងផ្ទាត់ថា `2.0` ជាលេខវិជ្ជមាន រួចបញ្ជូនទៅ `Reflect.set()` ដើម្បីកែ `target.scale`។'
    },
    {
      line: 32,
      code: 'sceneAPI.syncProxy({ accessMode: "proxy", activeTraps: [...], lastOp: "set", ... });',
      vars: { flow: 'User Op -> Proxy -> Handler.set -> Reflect -> Target' },
      en: 'Sync the Proxy -> Handler -> Reflect -> Target flow to the shared Three.js 3D Explorer.',
      km: 'បញ្ជូនផ្លូវដំណើរការ Proxy -> Handler -> Reflect -> Target ទៅឈុត 3D Three.js។'
    }
  ],
  'stage-18': [
    {
      line: 2,
      code: 'function* subShapes() { yield "cone"; yield "ring"; }',
      vars: { subShapes: 'inner generator', yields: '"cone", "ring"' },
      en: 'Define the inner generator `subShapes()` that will be delegated to via `yield*`.',
      km: 'បង្កើត Generator ខាងក្នុង `subShapes()` ដែលនឹងត្រូវហៅតាម `yield*`។'
    },
    {
      line: 7,
      code: 'function* sceneSequence() { yield "cube"; yield "orb"; yield* subShapes(); }',
      vars: { outer: 'sceneSequence', delegation: 'yield* subShapes()' },
      en: 'Define `sceneSequence()` which yields `"cube"` and `"orb"`, then delegates remaining steps to `subShapes()`.',
      km: 'បង្កើត `sceneSequence()` ដែល `yield` `"cube"`, `"orb"` រួចផ្ទេរទៅ `subShapes()` ដោយ `yield*`។'
    },
    {
      line: 13,
      code: 'const gen = sceneSequence(); const first = gen.next();',
      vars: { 'first.value': '"cube"', 'first.done': 'false', state: 'suspended' },
      en: 'Calling `sceneSequence()` creates a suspended generator; the 1st `gen.next()` runs until `yield "cube"` and pauses.',
      km: 'ការហៅ `sceneSequence()` បង្កើត Generator ផ្អាកទុក; `gen.next()` ទី១ រត់ដល់ `yield "cube"` រួចផ្អាក។'
    },
    {
      line: 15,
      code: 'const second = gen.next();',
      vars: { 'second.value': '"orb"', 'second.done': 'false', state: 'suspended' },
      en: 'The 2nd `gen.next()` resumes from `"cube"`, hits `yield "orb"`, and pauses again.',
      km: '`gen.next()` ទី២ បន្តពី `"cube"` រត់ដល់ `yield "orb"` រួចផ្អាកម្តងទៀត។'
    },
    {
      line: 16,
      code: 'const rest = [...gen]; console.log("after done:", gen.next().done);',
      vars: { rest: '["cone", "ring"]', 'gen.next().done': 'true' },
      en: 'Spread `[...gen]` pulls `"cone"` and `"ring"` via `yield* subShapes()` until `done: true`; further `next()` calls stay `done: true`.',
      km: '`[...gen]` ទាញ `"cone"` និង `"ring"` តាម `yield*` រហូតដល់ `done: true`។'
    },
    {
      line: 23,
      code: 'sceneAPI.syncIterator({ mode: "delegate", emitted: [...], done: true });',
      vars: { '3D flow': 'Iterable Source -> Generator (yield*) -> Output Stage' },
      en: 'Sync the Iterable Source, Generator hub, `yield*` delegation bridge, and emitted values to the shared Three.js 3D Explorer.',
      km: 'បញ្ជូន Iterable Source, Generator, `yield*` និងតម្លៃដែលបញ្ចេញទៅឈុត 3D Three.js។'
    }
  ],
  'stage-19': [
    {
      line: 10,
      code: 'log("1. sync start");',
      vars: { callStack: '["global()"]', microtaskQueue: '[]', taskQueue: '[]' },
      en: 'Step 1: Synchronous code runs immediately inside `global()` on the Call Stack and logs `"1. sync start"`.',
      km: 'ជំហានទី ១៖ កូដសមកាលិកដំណើរការភ្លាមៗក្នុង `global()` លើ Call Stack ហើយបង្ហាញ `"1. sync start"`។'
    },
    {
      line: 12,
      code: 'setTimeout(() => { log("4. setTimeout task"); ... }, 0);',
      vars: { webApis: '["Timer(0ms)"]', taskQueue: '[]' },
      en: 'Step 2: `setTimeout` hands the 0ms timer to Web APIs; once ready, its callback waits in the Task Queue.',
      km: 'ជំហានទី ២៖ `setTimeout` ផ្ទេរកម្មវិធីកំណត់ម៉ោង 0ms ទៅ Web APIs ហើយពេលចប់ Callback រង់ចាំក្នុង Task Queue។'
    },
    {
      line: 29,
      code: 'Promise.resolve().then(() => { log("3. Promise microtask"); });',
      vars: { microtaskQueue: '["Promise.then"]', taskQueue: '["timeout cb"]' },
      en: 'Step 3: `Promise.resolve().then(...)` enqueues its reaction into the high-priority Microtask Queue.',
      km: 'ជំហានទី ៣៖ `Promise.resolve().then(...)` ដាក់ Callback ចូលក្នុង Microtask Queue អាទិភាពខ្ពស់។'
    },
    {
      line: 33,
      code: 'log("2. sync end");',
      vars: { callStack: '[] (empties)', output: '["1. sync start", "2. sync end"]' },
      en: 'Step 4: Remaining synchronous code finishes and `global()` pops off, leaving the Call Stack empty.',
      km: 'ជំហានទី ៤៖ កូដសមកាលិកដែលនៅសល់ចប់ ហើយ `global()` ចេញពី Call Stack ធ្វើឱ្យ Call Stack ទទេ។'
    },
    {
      line: 30,
      code: '// Event Loop drains Microtask Queue -> log("3. Promise microtask")',
      vars: { activeFlow: 'microtask->stack', microtaskQueue: '[]', taskQueue: '["timeout cb"]' },
      en: 'Step 5: With the Call Stack empty, the Event Loop drains all Microtasks BEFORE checking the Task Queue.',
      km: 'ជំហានទី ៥៖ ពេល Call Stack ទទេ Event Loop ដំណើរការ Microtask ទាំងអស់មុនពិនិត្យ Task Queue។'
    },
    {
      line: 13,
      code: '// Event Loop runs Task Queue -> log("4. setTimeout task") & syncEventLoop()',
      vars: { activeFlow: 'task->stack', status: 'completed', order: '1 -> 2 -> 3 -> 4' },
      en: 'Step 6: Finally, the Event Loop moves `setTimeout` from the Task Queue to the Call Stack and syncs the 3D scene.',
      km: 'ជំហានទី ៦៖ ចុងក្រោយ Event Loop យក `setTimeout` ពី Task Queue មកដំណើរការ និងបញ្ជូនទៅឈុត 3D។'
    }
  ],
  'stage-20': [
    {
      line: 2,
      code: 'const hasWorker = typeof Worker === "function";',
      vars: { mainThread: 'UI + DOM + WebGL', workerThread: 'Background CPU' },
      en: 'Step 1: Always detect Web Worker support before spawning a background thread.',
      km: 'ជំហានទី ១៖ ត្រូវពិនិត្យសមត្ថភាព Web Worker ជានិច្ចមុនបង្កើត Background Thread។'
    },
    {
      line: 3,
      code: 'const hasSAB = typeof SharedArrayBuffer === "function";',
      vars: { requires: 'COOP + COEP headers', githubPages: 'Fallback ready' },
      en: 'Step 2: Check `SharedArrayBuffer` and `Atomics` availability since static hosts may disable Cross-Origin Isolation.',
      km: 'ជំហានទី ២៖ ពិនិត្យ `SharedArrayBuffer` និង `Atomics` ព្រោះ Static Host អាចមិនមាន COOP/COEP headers។'
    },
    {
      line: 5,
      code: 'const isIsolated = Boolean(globalThis.crossOriginIsolated);',
      vars: { crossOriginIsolated: 'true/false' },
      en: 'Step 3: `crossOriginIsolated` confirms whether COOP/COEP headers are active on the current origin.',
      km: 'ជំហានទី ៣៖ `crossOriginIsolated` បញ្ជាក់ថា COOP/COEP headers បើកដំណើរការឬអត់។'
    },
    {
      line: 7,
      code: 'const mode = hasSAB && hasAtomics && isIsolated ? "shared-memory" : "postMessage-fallback";',
      vars: { mode: 'postMessage-fallback' },
      en: 'Step 4: Select shared memory when isolated, or fall back gracefully to `postMessage()` + Transferable `ArrayBuffer`.',
      km: 'ជំហានទី ៤៖ ជ្រើស Shared Memory ពេលមាន Isolation ឬប្រើ `postMessage()` Fallback។'
    },
    {
      line: 11,
      code: 'console.log("Active Strategy:", mode);',
      vars: { status: 'Non-blocking UI' },
      en: 'Step 5: Log the active strategy cleanly without throwing errors on unsupported hosts.',
      km: 'ជំហានទី ៥៖ បង្ហាញយុទ្ធសាស្ត្រដែលបានជ្រើសដោយគ្មាន Error។'
    },
    {
      line: 15,
      code: 'sceneAPI.syncWorker({ status: "running", activeFlow: "main->worker", ... });',
      vars: { '3D stage': 'Main Thread <-> Worker Thread + SAB indicator' },
      en: 'Step 6: Synchronize Main Thread, Worker Thread, message packet, and SharedArrayBuffer status with the shared Three.js stage.',
      km: 'ជំហានទី ៦៖ បញ្ជូនស្ថានភាព Main Thread, Worker Thread និង SharedArrayBuffer ទៅឈុត 3D រួម។'
    }
  ]
};

export const LESSONS = LESSONS_STAGE_16_20;
export const VISUAL_STEPS = VISUAL_STEPS_STAGE_16_20;
