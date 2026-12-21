/**
 * Stage 05 – Stage 07 Modular Bilingual Lesson Content (Phase 3B)
 *
 * Loaded lazily on demand by js/data/lessons-registry.js via dynamic ES module import().
 * Milestone 3B.1: Stage 05 (Functions) implemented.
 * Milestone 3B.2: Stage 06 (Arrays) implemented.
 * Milestone 3B.3: Stage 07 (Objects) implemented.
 */

export const LESSONS = {
  'stage-05': {
    id: 'stage-05',
    stageNumber: '05',
    category: 'fundamentals',
    duration: { en: '18 min', km: '១៨ នាទី' },
    title: {
      en: 'Stage 05: Functions',
      km: 'ដំណាក់កាលទី ០៥៖ អនុគមន៍ (Functions)'
    },
    objectives: {
      en: [
        'Declare and call functions using function declarations, function expressions, and arrow functions.',
        'Pass arguments, define default parameters, and return computed values with return.',
        'Understand how local function scope keeps variables organized and separate from global scope.',
        'Build a reusable helper function to generate multiple parameterized 3D pillars in Three.js.'
      ],
      km: [
        'បង្កើត និងហៅប្រើ Function ដោយប្រើ Function Declaration, Function Expression និង Arrow Function។',
        'បញ្ជូន Arguments កំណត់ Default Parameters និងត្រឡប់តម្លៃដោយប្រើពាក្យគន្លឹះ return។',
        'យល់ដឹងពីវិសាលភាពអថេរ (Local Scope និង Global Scope) ដើម្បីឱ្យកូដមានរបៀប និងគ្មានការជាន់គ្នា។',
        'បង្កើត Helper Function ដែលអាចប្រើឡើងវិញបាន ដើម្បីសាងសង់សសរ 3D ច្រើនក្នុង Three.js។'
      ]
    },
    concept: {
      en: 'A Function is a reusable block of code designed to perform one clear task. Instead of copying and pasting the same lines over and over, you give the logic a name, accept inputs called parameters, and send back a result using return. JavaScript supports traditional function declarations, function expressions stored in const variables, and concise arrow functions (=>). Variables created inside a function stay in local scope, keeping your program clean and predictable.',
      km: 'Function គឺជាប្លុកកូដដែលអាចប្រើប្រាស់ឡើងវិញបាន សម្រាប់ធ្វើការងារជាក់លាក់ណាមួយ។ ជំនួសឱ្យការចម្លងកូដដដែលៗច្រើនដង អ្នកដាក់ឈ្មោះឱ្យកូដនោះ ទទួលទិន្នន័យចូលតាម Parameters ហើយត្រឡប់លទ្ធផលមកវិញដោយប្រើ return។ JavaScript គាំទ្រទាំង Function Declaration, Function Expression និង Arrow Function (=>)។ អថេរដែលបង្កើតនៅក្នុង Function ស្ថិតក្នុង Local Scope ជួយឱ្យកូដស្អាត និងមិនប៉ះពាល់អថេរខាងក្រៅ។'
    },
    khmerExplanation:
      'សូមគិតថា Function ដូចជាម៉ាស៊ីនធ្វើកាហ្វេមួយគ្រឿង៖ អ្នកដាក់គ្រឿងផ្សំចូល (Parameters ដូចជា តម្លៃ ឬពណ៌) ម៉ាស៊ីនដំណើរការខាងក្នុង រួចត្រឡប់លទ្ធផលចេញមកវិញ (return)។ នៅពេលអ្នកត្រូវការបង្កើតសសរ 3D ចំនួន ៣ ដែលមានទីតាំង កម្ពស់ និងពណ៌ខុសគ្នា អ្នកគ្រាន់តែសរសេរ Function ឈ្មោះ createPillar() ម្តង ហើយហៅវាប្រើ ៣ ដងជាការស្រេច។',
    terms: [
      {
        term: 'Function Declaration',
        en: 'A named function defined with the function keyword, e.g. function greet(name) { ... }.',
        km: 'ការប្រកាស Function ដែលមានឈ្មោះដោយប្រើពាក្យគន្លឹះ function ឧទាហរណ៍ function greet(name) { ... }។'
      },
      {
        term: 'Arrow Function (=>)',
        en: 'A shorter modern function syntax stored in a variable, e.g. const add = (a, b) => a + b.',
        km: 'ទម្រង់ Function ខ្លីទំនើបដែលផ្ទុកក្នុងអថេរ ឧទាហរណ៍ const add = (a, b) => a + b។'
      },
      {
        term: 'Parameter & Argument',
        en: 'A parameter is the placeholder name in the function definition; an argument is the real value passed when calling it.',
        km: 'Parameter គឺជាឈ្មោះអថេរទទួលតម្លៃក្នុងការកំណត់ Function ចំណែក Argument គឺជាតម្លៃពិតដែលបញ្ជូនចូលពេលហៅប្រើ។'
      },
      {
        term: 'return',
        en: 'Sends a computed value back to the caller and stops running the rest of the function.',
        km: 'បញ្ជូនលទ្ធផលដែលគណនាហើយត្រឡប់ទៅកន្លែងហៅប្រើវិញ និងបញ្ឈប់ការដំណើរការបន្តក្នុង Function។'
      },
      {
        term: 'Default Parameter',
        en: 'A fallback parameter value used when the caller omits that argument, e.g. (price, qty = 1).',
        km: 'តម្លៃលំនាំដើមរបស់ Parameter ដែលប្រើដោយស្វ័យប្រវត្តិពេលអ្នកហៅប្រើមិនបានបញ្ជូន Argument នោះមក។'
      },
      {
        term: 'Scope',
        en: 'The region of code where a variable can be accessed. Variables declared inside a function are local to that function.',
        km: 'ដែនកំណត់ដែលអាចប្រើអថេរបាន។ អថេរដែលប្រកាសក្នុង Function អាចប្រើបានតែក្នុង Function នោះប៉ុណ្ណោះ (Local Scope)។'
      }
    ],
    syntax: `// 1. Function Declaration
function greet(name) {
  return "Hello, " + name + "!";
}

// 2. Function Expression
const square = function (n) {
  return n * n;
};

// 3. Arrow Function with Default Parameter
const calcTotal = (price, qty = 1) => price * qty;`,
    starterCode: `// Stage 05: Functions — Reusable Logic & 3D Helpers
function createPillar(x, blocks, color) {
  for (let i = 0; i < blocks; i++) {
    sceneAPI.addBox(x, i * 0.85 - 0.8, 0, color, 0.72);
  }
  return blocks;
}

const calcTotal = (price, qty = 1) => price * qty;

sceneAPI.clearBoxes();
const leftBlocks = createPillar(-1.6, 2, "#38bdf8");
const centerBlocks = createPillar(0, 4, "#6366f1");
const rightBlocks = createPillar(1.6, 3, "#10b981");

console.log("Total 3D blocks:", leftBlocks + centerBlocks + rightBlocks);
console.log("Order total (default qty):", calcTotal(15));
console.log("Order total (qty 3):", calcTotal(15, 3));`,
    steps: {
      en: [
        'Lines 2–7 define createPillar(x, blocks, color), which stacks 3D boxes vertically and returns the block count.',
        'Line 9 defines an arrow function calcTotal(price, qty = 1) with a default parameter qty = 1.',
        'Line 11 clears the 3D viewport before building new pillars.',
        'Lines 12–14 call createPillar() three times with different arguments and store each returned number.',
        'Lines 16–18 log the summed block count and test calcTotal() both with and without the second argument.'
      ],
      km: [
        'ជួរទី ២–៧ បង្កើត Function ឈ្មោះ createPillar(x, blocks, color) ដើម្បីដាក់គូប 3D ត្រួតលើគ្នា និងត្រឡប់ចំនួនដុំគូប។',
        'ជួរទី ៩ បង្កើត Arrow Function ឈ្មោះ calcTotal(price, qty = 1) ដែលមានតម្លៃលំនាំដើម qty = 1។',
        'ជួរទី ១១ សម្អាតឈុត 3D មុននឹងសាងសង់សសរថ្មី។',
        'ជួរទី ១២–១៤ ហៅប្រើ createPillar() ចំនួន ៣ ដងជាមួយតម្លៃខុសគ្នា ហើយរក្សាទុកតម្លៃដែល return មកវិញ។',
        'ជួរទី ១៦–១៨ បង្ហាញចំនួនដុំគូបសរុប និងសាកល្បង calcTotal() ទាំងពេលមិនបញ្ជូន qty និងពេលបញ្ជូន qty = 3។'
      ]
    },
    expectedOutput: `Total 3D blocks: 9
Order total (default qty): 15
Order total (qty 3): 45`,
    mistakes: [
      {
        bad: 'function double(n) {\n  console.log(n * 2);\n}\nconst result = double(5); // undefined!',
        good: 'function double(n) {\n  return n * 2;\n}\nconst result = double(5); // 10',
        explanation: {
          en: 'console.log() only prints text to the console; it does not send a value back. Use return whenever the caller needs the result.',
          km: 'console.log() គ្រាន់តែបង្ហាញសារក្នុង Console ប៉ុណ្ណោះ វាមិនត្រឡប់តម្លៃមកវិញទេ។ ត្រូវប្រើ return នៅពេលត្រូវការយកលទ្ធផលទៅប្រើបន្ត។'
        }
      },
      {
        bad: 'const add = (a, b) => {\n  a + b;\n}; // returns undefined!',
        good: 'const add = (a, b) => a + b;\n// or: (a, b) => { return a + b; }',
        explanation: {
          en: 'In an arrow function, curly braces { ... } require an explicit return keyword. Omit braces only for a single expression.',
          km: 'ក្នុង Arrow Function ប្រសិនបើអ្នកប្រើសញ្ញាដង្កៀប { ... } អ្នកត្រូវតែសរសេរ return។ បើមានតែកន្សោមមួយជួរ អ្នកអាចមិនដាក់ដង្កៀបបាន។'
        }
      },
      {
        bad: 'function makeScore() {\n  const bonus = 10;\n}\nconsole.log(bonus); // ReferenceError',
        good: 'function makeScore() {\n  const bonus = 10;\n  return bonus;\n}\nconsole.log(makeScore()); // 10',
        explanation: {
          en: 'Variables declared inside a function belong to local scope and cannot be read from outside. Return the value instead.',
          km: 'អថេរដែលប្រកាសនៅក្នុង Function ស្ថិតក្នុង Local Scope មិនអាចអានពីខាងក្រៅបានទេ។ ត្រូវ return តម្លៃនោះចេញមកវិញ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Write a function calcDiscount(price, percent = 10) that returns the final price after the discount. Call it for $100 (default 10%) and $250 (20% off), and use a helper function addMarker(x, color) to place 2 glowing 3D boxes.',
        km: 'សរសេរ Function ឈ្មោះ calcDiscount(price, percent = 10) ដែលត្រឡប់តម្លៃចុងក្រោយបន្ទាប់ពីបញ្ចុះតម្លៃ។ ហៅប្រើវាសម្រាប់តម្លៃ 100 (បញ្ចុះ 10% លំនាំដើម) និង 250 (បញ្ចុះ 20%) ព្រមទាំងបង្កើត Helper Function ឈ្មោះ addMarker(x, color) ដើម្បីដាក់គូប 3D ចំនួន ២។'
      },
      starterCode: `// Exercise: Complete calcDiscount() and addMarker()
function calcDiscount(price, percent = 10) {
  // TODO: return the discounted price
  return price;
}

const addMarker = (x, color) => {
  sceneAPI.addBox(x, 0, 0, color, 0.9);
};

sceneAPI.clearBoxes();
addMarker(-1.2, "#22d3ee");
addMarker(1.2, "#10b981");

console.log("Item A (10% off):", calcDiscount(100));
console.log("Item B (20% off):", calcDiscount(250, 20));`,
      hint: {
        en: 'Compute the discount amount as price * (percent / 100) and return price - discount.',
        km: 'គណនាប្រាក់បញ្ចុះតម្លៃដោយ price * (percent / 100) រួច return price - discount។'
      },
      modelSolution: {
        code: `function calcDiscount(price, percent = 10) {
  const discount = price * (percent / 100);
  return price - discount;
}

const addMarker = (x, color) => {
  sceneAPI.addBox(x, 0, 0, color, 0.9);
};

sceneAPI.clearBoxes();
addMarker(-1.2, "#22d3ee");
addMarker(1.2, "#10b981");

console.log("Item A (10% off):", calcDiscount(100));
console.log("Item B (20% off):", calcDiscount(250, 20));`,
        explanation: {
          en: 'calcDiscount() calculates the discount using a local const variable and returns price - discount. Calling calcDiscount(100) uses the default percent = 10 (returning 90), while calcDiscount(250, 20) returns 200.',
          km: 'calcDiscount() គណនាចំនួនបញ្ចុះតម្លៃក្នុងអថេរ Local ឈ្មោះ discount ហើយ return price - discount។ ការហៅ calcDiscount(100) ប្រើតម្លៃលំនាំដើម 10% (បាន 90) ចំណែក calcDiscount(250, 20) ត្រឡប់ 200។'
        }
      }
    },
    visual3d: {
      mode: 'multi-box',
      title: {
        en: '3D Visual Demo: One Reusable Function Builds Multiple Pillars',
        km: 'ការបង្ហាញ 3D៖ Function តែមួយបង្កើតសសរ 3D ច្រើន'
      },
      caption: {
        en: 'Powered by Three.js — change the arguments passed to createPillar(x, blocks, color) and click Run to rebuild the 3D scene.',
        km: 'ដំណើរការដោយ Three.js — កែប្រែ Arguments ក្នុង createPillar(x, blocks, color) រួចចុចដំណើរការកូដ ដើម្បីបង្កើតឈុត 3D ឡើងវិញ។'
      }
    }
  },

  'stage-06': {
    id: 'stage-06',
    stageNumber: '06',
    category: 'data',
    dataVisualizer: 'array',
    duration: { en: '24 min', km: '២៤ នាទី' },
    title: {
      en: 'Stage 06: Arrays',
      km: 'ដំណាក់កាលទី ០៦៖ បញ្ជីទិន្នន័យ (Arrays)'
    },
    objectives: {
      en: [
        'Create arrays, read/update elements by zero-based index, and inspect .length.',
        'Modify arrays with mutating methods (push, pop, shift, unshift) and compare them with non-mutating methods.',
        'Iterate, transform, search, and aggregate data using for...of, forEach, map, filter, find, includes, and reduce.',
        'Connect arrays to HTML/DOM lists, arrays of objects, and synchronized 3D cubes in Three.js.'
      ],
      km: [
        'បង្កើត Array អាន ឬកែប្រែធាតុតាមលេខរៀង Index (ចាប់ពី 0) និងពិនិត្យប្រវែង .length។',
        'កែប្រែ Array ដោយប្រើ push, pop, shift, unshift និងប្រៀបធៀប Mutating ជាមួយ Non-mutating Methods។',
        'ដំណើរការ បម្លែង ស្វែងរក និងបូកសរុបទិន្នន័យដោយប្រើ for...of, forEach, map, filter, find, includes និង reduce។',
        'ប្រើប្រាស់ Array ជាមួយ HTML/DOM, Arrays of Objects និងគូប 3D Three.js ដែលភ្ជាប់ផ្ទាល់ជាមួយ Array Visualizer។'
      ]
    },
    concept: {
      en: 'An Array is an ordered list that stores multiple values inside a single variable, wrapped in square brackets [ ]. Every element has a zero-based index: the first item is at index 0, the second at index 1, and the last at arr.length - 1. JavaScript provides rich built-in methods to add/remove items (push, pop, shift, unshift) and to transform or query data cleanly without mutating the original list (map, filter, find, includes, reduce).',
      km: 'Array គឺជាបញ្ជីទិន្នន័យដែលមានលំដាប់លំដោយ សម្រាប់ផ្ទុកតម្លៃច្រើនក្នុងអថេរតែមួយ ដោយដាក់ក្នុងសញ្ញាដង្កៀបជ្រុង [ ]។ ធាតុនីមួយៗមានលេខរៀង (Index) ចាប់ផ្តើមពី 0៖ ធាតុទី ១ នៅ index 0, ធាតុទី ២ នៅ index 1 និងធាតុចុងក្រោយនៅ arr.length - 1។ JavaScript មាន Method ភ្ជាប់មកស្រាប់សម្រាប់បន្ថែម/ដកធាតុ (push, pop, shift, unshift) និងសម្រាប់បម្លែង ឬស្វែងរកទិន្នន័យដោយមិនកែបញ្ជីដើម (map, filter, find, includes, reduce)។'
    },
    khmerExplanation:
      'សូមគិតថា Array ដូចជាជួរប្រអប់ដែលមានលេខសម្គាល់ [0], [1], [2]... ជាប់ៗគ្នា។ នៅពេលអ្នកប្រើ push() ឬ pop() អ្នកកំពុងបន្ថែម ឬដកប្រអប់នៅខាងចុងជួរ។ នៅពេលអ្នកប្រើ map() ឬ filter() JavaScript បង្កើតជួរប្រអប់ថ្មីមួយទៀត ដោយរក្សាជួរដើមឱ្យនៅដដែល។ អ្នកអាចសាកល្បងចុចលើ Array Visualizer ខាងក្រោម ហើយមើលគូប 3D ផ្លាស់ប្តូរតាមភ្លាមៗ!',
    terms: [
      {
        term: 'Array & Index',
        en: 'An ordered collection [a, b, c] where each item is accessed by its zero-based position (0, 1, 2...).',
        km: 'បញ្ជីទិន្នន័យមានលំដាប់ [a, b, c] ដែលធាតុនីមួយៗត្រូវបានហៅប្រើតាមទីតាំង Index ចាប់ពី 0។'
      },
      {
        term: '.length',
        en: 'A property returning the total number of elements currently inside the array.',
        km: 'លក្ខណៈសម្បត្តិដែលប្រាប់ចំនួនធាតុសរុបដែលមាននៅក្នុង Array។'
      },
      {
        term: 'Mutating Methods',
        en: 'Methods like push(), pop(), shift(), unshift(), and splice() that change the original array in place.',
        km: 'Method ដូចជា push(), pop(), shift(), unshift(), splice() ដែលកែប្រែ Array ដើមផ្ទាល់តែម្តង។'
      },
      {
        term: 'Non-mutating Methods',
        en: 'Methods like map(), filter(), slice(), and reduce() that leave the original array untouched and return a new value.',
        km: 'Method ដូចជា map(), filter(), slice(), reduce() ដែលមិនកែ Array ដើមទេ តែត្រឡប់លទ្ធផលថ្មី។'
      },
      {
        term: 'map() / filter() / reduce()',
        en: 'Core functional methods: map transforms every item, filter keeps matching items, reduce combines all items into one value.',
        km: 'Method សំខាន់ៗទាំង ៣៖ map បម្លែងធាតុទាំងអស់, filter ជ្រើសធាតុត្រូវលក្ខខណ្ឌ, reduce បូកបញ្ចូលធាតុទាំងអស់ជាតម្លៃតែមួយ។'
      },
      {
        term: 'find() / includes()',
        en: 'Search helpers: find() returns the first matching item, includes() returns true or false.',
        km: 'Method ស្វែងរក៖ find() ត្រឡប់ធាតុដំបូងដែលត្រូវលក្ខខណ្ឌ, includes() ត្រឡប់ true ឬ false។'
      }
    ],
    syntax: `// Creating, indexing, mutating, and transforming arrays
const scores = [10, 25, 40, 15, 30];
scores.push(50);                               // Mutates: adds 50 at end
const passed = scores.filter((s) => s >= 20);  // Non-mutating: [25, 40, 30, 50]
const boosted = passed.map((s) => s + 5);      // Non-mutating: [30, 45, 35, 55]
const total = boosted.reduce((sum, s) => sum + s, 0); // 165`,
    starterCode: `// Stage 06: Arrays — Transform Data & Sync 3D Cubes
const scores = [10, 25, 40, 15, 30];
scores.push(50);

const passed = scores.filter((s) => s >= 20);
const boosted = passed.map((s) => s + 5);
const total = boosted.reduce((sum, s) => sum + s, 0);

console.log("Original length:", scores.length);
console.log("Passed (>= 20):", passed);
console.log("Boosted (+5):", boosted);
console.log("Total boosted:", total);

// Sync the boosted array into both the 3D cubes & 2D Array Visualizer:
sceneAPI.syncArray(boosted);`,
    steps: {
      en: [
        'Line 2 creates an array of 5 numbers: [10, 25, 40, 15, 30].',
        'Line 3 calls scores.push(50), mutating scores so its length becomes 6.',
        'Line 5 uses filter() to keep only scores >= 20 in a new array [25, 40, 30, 50].',
        'Line 6 uses map() to add +5 to each passing score, creating [30, 45, 35, 55].',
        'Line 7 uses reduce() starting from 0 to sum all boosted values into 165.',
        'Line 15 calls sceneAPI.syncArray(boosted) to render labeled 3D cubes and update the 2D Array Visualizer.'
      ],
      km: [
        'ជួរទី ២ បង្កើត Array លេខចំនួន ៥ ធាតុ៖ [10, 25, 40, 15, 30]។',
        'ជួរទី ៣ ហៅ scores.push(50) បន្ថែម 50 នៅខាងចុង ធ្វើឱ្យប្រវែងក្លាយជា 6។',
        'ជួរទី ៥ ប្រើ filter() ជ្រើសយកតែពិន្ទុ >= 20 បង្កើតជា Array ថ្មី [25, 40, 30, 50]។',
        'ជួរទី ៦ ប្រើ map() បូក +5 លើធាតុនីមួយៗ បាន [30, 45, 35, 55]។',
        'ជួរទី ៧ ប្រើ reduce() ចាប់ផ្តើមពី 0 ដើម្បីបូកសរុបបាន 165។',
        'ជួរទី ១៥ ហៅ sceneAPI.syncArray(boosted) ដើម្បីបង្ហាញគូប 3D មានស្លាក index/តម្លៃ និងធ្វើបច្ចុប្បន្នភាព Array Visualizer 2D។'
      ]
    },
    expectedOutput: `Original length: 6
Passed (>= 20): [25,40,30,50]
Boosted (+5): [30,45,35,55]
Total boosted: 165`,
    mistakes: [
      {
        bad: 'const arr = [10, 20, 30];\nconsole.log(arr[3]); // undefined!',
        good: 'const arr = [10, 20, 30];\nconsole.log(arr[arr.length - 1]); // 30',
        explanation: {
          en: 'Arrays are zero-indexed, so a 3-item array has indices 0, 1, and 2. arr[arr.length] is always undefined.',
          km: 'Array រាប់ Index ពី 0 ដូច្នេះ Array មាន ៣ ធាតុមាន Index 0, 1, 2។ arr[arr.length] តែងតែត្រឡប់ undefined។'
        }
      },
      {
        bad: 'const next = arr.push(99); // next is a NUMBER (length)!',
        good: 'arr.push(99);\n// or non-mutating: const next = [...arr, 99];',
        explanation: {
          en: 'push() mutates the array and returns its new length, not the array itself.',
          km: 'push() កែ Array ដើមផ្ទាល់ ហើយត្រឡប់ប្រវែងថ្មីជាលេខ មិនមែនត្រឡប់ Array ទេ។'
        }
      },
      {
        bad: 'const sum = [].reduce((acc, n) => acc + n); // TypeError!',
        good: 'const sum = [].reduce((acc, n) => acc + n, 0); // 0',
        explanation: {
          en: 'Always pass an initial value (like 0) to reduce() so it never crashes on an empty array.',
          km: 'ត្រូវបញ្ជូនតម្លៃចាប់ផ្តើម (ដូចជា 0) ក្នុង reduce() ជានិច្ច ដើម្បីកុំឱ្យមានកំហុសពេល Array ទទេ។'
        }
      }
    ],
    topicGuide: [
      {
        num: '01',
        title: { en: 'What is an Array?', km: '១. អ្វីទៅជា Array?' },
        terms: ['Array', 'Collection', 'Element'],
        explanation: {
          en: 'An array stores a list of related values in one ordered variable instead of creating separate variables like item1, item2, item3.',
          km: 'Array ផ្ទុកបញ្ជីតម្លៃច្រើនដែលពាក់ព័ន្ធគ្នាក្នុងអថេរតែមួយ ជំនួសឱ្យការបង្កើតអថេរដាច់ដោយឡែក item1, item2, item3។'
        },
        syntax: 'const colors = ["cyan", "indigo", "emerald"];\nconsole.log(colors);',
        output: '["cyan","indigo","emerald"]',
        mistake: {
          bad: 'const a = "cyan", b = "indigo"; // hard to loop',
          good: 'const colors = ["cyan", "indigo"]; // easy to loop'
        },
        exercise: {
          en: 'Create an array named fruits containing 3 fruit names and log it.',
          km: 'បង្កើត Array ឈ្មោះ fruits ដែលមានឈ្មោះផ្លែឈើ ៣ មុខ រួចបង្ហាញក្នុង Console។'
        }
      },
      {
        num: '02',
        title: { en: 'Creating Arrays', km: '២. ការបង្កើត Arrays' },
        terms: ['Array Literal []', 'Array.isArray()'],
        explanation: {
          en: 'Use square brackets [] (array literal) to create empty or pre-filled arrays. Check if a value is an array with Array.isArray().',
          km: 'ប្រើសញ្ញាដង្កៀបជ្រុង [] ដើម្បីបង្កើត Array ទទេ ឬមានទិន្នន័យស្រាប់។ ពិនិត្យថាជា Array ឬអត់ដោយប្រើ Array.isArray()។'
        },
        syntax: 'const empty = [];\nconst nums = [5, 10, 15];\nconsole.log(Array.isArray(nums));',
        output: 'true',
        mistake: {
          bad: 'typeof [1, 2] === "array" // false (typeof is "object")',
          good: 'Array.isArray([1, 2]) // true'
        },
        exercise: {
          en: 'Create an empty array tasks = [] and verify it with Array.isArray(tasks).',
          km: 'បង្កើត Array ទទេ tasks = [] រួចពិនិត្យដោយប្រើ Array.isArray(tasks)។'
        }
      },
      {
        num: '03',
        title: { en: 'Array Indexing', km: '៣. លេខរៀង Index ក្នុង Array' },
        terms: ['Zero-based Index', 'Bracket Notation', '.at()'],
        explanation: {
          en: 'Access or update any item with arr[index]. Counting starts at 0. Modern JS also supports arr.at(-1) for the last item.',
          km: 'ហៅ ឬកែធាតុដោយប្រើ arr[index] ដោយរាប់ពី 0។ JavaScript ទំនើបក៏មាន arr.at(-1) សម្រាប់យកធាតុចុងក្រោយដែរ។'
        },
        syntax: 'const langs = ["HTML", "CSS", "JS"];\nlangs[1] = "CSS3";\nconsole.log(langs[0], langs.at(-1));',
        output: 'HTML JS',
        mistake: {
          bad: 'langs[1] // thinks it is the 1st item',
          good: 'langs[0] // 1st item is always index 0'
        },
        exercise: {
          en: 'Replace the second item of ["A", "B", "C"] with "Z" and log index 1.',
          km: 'ជំនួសធាតុទី ២ នៃ ["A", "B", "C"] ដោយ "Z" រួចបង្ហាញ index 1។'
        }
      },
      {
        num: '04',
        title: { en: 'Array Length', km: '៤. ប្រវែង Array (.length)' },
        terms: ['.length', 'Last Index'],
        explanation: {
          en: 'arr.length tells you how many items are in the array and updates automatically when items are added or removed.',
          km: 'arr.length ប្រាប់ចំនួនធាតុសរុបក្នុង Array ហើយវាធ្វើបច្ចុប្បន្នភាពស្វ័យប្រវត្តិពេលបន្ថែម ឬលុបធាតុ។'
        },
        syntax: 'const nums = [10, 20, 30, 40];\nconsole.log(nums.length, nums[nums.length - 1]);',
        output: '4 40',
        mistake: {
          bad: 'nums.length() // TypeError: length is a property, not a function',
          good: 'nums.length // 4'
        },
        exercise: {
          en: 'Log both the length and the last element of [4, 8, 12, 16, 20].',
          km: 'បង្ហាញទាំងប្រវែង .length និងធាតុចុងក្រោយនៃ [4, 8, 12, 16, 20]។'
        }
      },
      {
        num: '05',
        title: { en: 'push() and pop()', km: '៥. push() និង pop()' },
        terms: ['push()', 'pop()', 'End of Array'],
        explanation: {
          en: 'push(item) adds to the end of an array and returns the new length. pop() removes and returns the last item.',
          km: 'push(item) បន្ថែមធាតុនៅខាងចុង ហើយត្រឡប់ប្រវែងថ្មី។ pop() ដកធាតុចុងក្រោយចេញ ហើយត្រឡប់ធាតុនោះ។'
        },
        syntax: 'const stack = [1, 2];\nstack.push(3);\nconst last = stack.pop();\nconsole.log(stack, last);',
        output: '[1,2] 3',
        mistake: {
          bad: 'const arr = [1, 2].push(3); // arr becomes 3!',
          good: 'const arr = [1, 2]; arr.push(3);'
        },
        exercise: {
          en: 'Start with [10, 20], push 30 and 40, then pop once and log the remaining array.',
          km: 'ចាប់ផ្តើមពី [10, 20], push 30 និង 40 រួច pop ១ ដង ហើយបង្ហាញ Array ដែលនៅសល់។'
        }
      },
      {
        num: '06',
        title: { en: 'shift() and unshift()', km: '៦. shift() និង unshift()' },
        terms: ['unshift()', 'shift()', 'Index Shift'],
        explanation: {
          en: 'unshift(item) adds to index 0; shift() removes index 0. Both shift the indices of all remaining items.',
          km: 'unshift(item) បន្ថែមនៅ index 0; shift() ដកធាតុនៅ index 0 ចេញ។ ទាំងពីរនេះរំកិល index នៃធាតុផ្សេងទៀតទាំងអស់។'
        },
        syntax: 'const queue = ["B", "C"];\nqueue.unshift("A");\nconst first = queue.shift();\nconsole.log(first, queue);',
        output: 'A ["B","C"]',
        mistake: {
          bad: 'Confusing shift (remove) with unshift (add)',
          good: 'unshift = longer word -> adds; shift = shorter word -> removes'
        },
        exercise: {
          en: 'Add "First" to the start of ["Second", "Third"] with unshift(), then remove it with shift().',
          km: 'បន្ថែម "First" នៅដើម ["Second", "Third"] ដោយ unshift() រួចដកវាចេញដោយ shift()។'
        }
      },
      {
        num: '07',
        title: { en: 'for...of and forEach()', km: '៧. for...of និង forEach()' },
        terms: ['for...of', 'forEach()', 'Callback'],
        explanation: {
          en: 'Use for...of for clean readable loops (supports break/continue) or forEach((item, index) => ...) to run a callback on every element.',
          km: 'ប្រើ for...of សម្រាប់ Loop ដែលងាយអាន (អាចប្រើ break/continue) ឬ forEach((item, index) => ...) ដើម្បីរត់កូដលើធាតុនីមួយៗ។'
        },
        syntax: 'const nums = [5, 10];\nfor (const n of nums) console.log(n);\nnums.forEach((n, i) => console.log(i, n));',
        output: '5\n10\n0 5\n1 10',
        mistake: {
          bad: 'const doubled = nums.forEach((n) => n * 2); // undefined!',
          good: 'const doubled = nums.map((n) => n * 2); // [10, 20]'
        },
        exercise: {
          en: 'Use forEach() to log each index and value of ["Cube", "Sphere", "Cone"].',
          km: 'ប្រើ forEach() ដើម្បីបង្ហាញ index និងតម្លៃនីមួយៗនៃ ["Cube", "Sphere", "Cone"]។'
        }
      },
      {
        num: '08',
        title: { en: 'map()', km: '៨. map()' },
        terms: ['map()', 'Transformation', 'New Array'],
        explanation: {
          en: 'map() creates a new array of the exact same length by transforming every element with your callback function.',
          km: 'map() បង្កើត Array ថ្មីដែលមានប្រវែងដូចដើម ដោយបម្លែងធាតុនីមួយៗតាម Function របស់អ្នក។'
        },
        syntax: 'const prices = [10, 20, 30];\nconst withTax = prices.map((p) => p * 1.1);\nconsole.log(withTax);',
        output: '[11,22,33]',
        mistake: {
          bad: 'prices.map((p) => { p * 2; }); // missing return -> [undefined, ...]',
          good: 'prices.map((p) => p * 2);'
        },
        exercise: {
          en: 'Use map() to double every number in [3, 6, 9] and log the new array.',
          km: 'ប្រើ map() ដើម្បីគុណលេខនីមួយៗក្នុង [3, 6, 9] នឹង 2 រួចបង្ហាញ Array ថ្មី។'
        }
      },
      {
        num: '09',
        title: { en: 'filter()', km: '៩. filter()' },
        terms: ['filter()', 'Predicate', 'Boolean'],
        explanation: {
          en: 'filter() tests every item with a true/false condition and returns a new array containing only the matching elements.',
          km: 'filter() ពិនិត្យធាតុនីមួយៗតាមលក្ខខណ្ឌ true/false ហើយត្រឡប់ Array ថ្មីដែលមានតែធាតុត្រូវលក្ខខណ្ឌ។'
        },
        syntax: 'const ages = [14, 19, 25, 16];\nconst adults = ages.filter((a) => a >= 18);\nconsole.log(adults);',
        output: '[19,25]',
        mistake: {
          bad: 'ages.filter((a) => a + 1); // does not transform, checks truthiness!',
          good: 'ages.filter((a) => a >= 18); // return a boolean condition'
        },
        exercise: {
          en: 'Filter [12, 45, 7, 30, 18] to keep only numbers greater than or equal to 18.',
          km: 'ប្រើ filter() លើ [12, 45, 7, 30, 18] ដើម្បីយកតែលេខ >= 18។'
        }
      },
      {
        num: '10',
        title: { en: 'find()', km: '១០. find()' },
        terms: ['find()', 'First Match', 'undefined'],
        explanation: {
          en: 'find() returns the FIRST element that satisfies your condition (not an array), or undefined if nothing matches.',
          km: 'find() ត្រឡប់ធាតុដំបូងគេដែលត្រូវលក្ខខណ្ឌ (មិនមែនជា Array ទេ) ឬត្រឡប់ undefined បើរកមិនឃើញ។'
        },
        syntax: 'const nums = [5, 18, 24, 30];\nconst firstOver20 = nums.find((n) => n > 20);\nconsole.log(firstOver20);',
        output: '24',
        mistake: {
          bad: 'Expecting find() to return all matches',
          good: 'Use find() for 1st match; use filter() for all matches'
        },
        exercise: {
          en: 'Use find() on [8, 15, 22, 40] to get the first number larger than 15.',
          km: 'ប្រើ find() លើ [8, 15, 22, 40] ដើម្បីរកលេខដំបូងដែលធំជាង 15។'
        }
      },
      {
        num: '11',
        title: { en: 'includes()', km: '១១. includes()' },
        terms: ['includes()', 'indexOf()', 'Boolean'],
        explanation: {
          en: 'includes(value) checks whether an exact value exists in the array and returns true or false.',
          km: 'includes(value) ពិនិត្យថាតើតម្លៃជាក់លាក់នោះមាននៅក្នុង Array ឬអត់ ហើយត្រឡប់ true ឬ false។'
        },
        syntax: 'const roles = ["admin", "student"];\nconsole.log(roles.includes("student"), roles.includes("guest"));',
        output: 'true false',
        mistake: {
          bad: 'roles.includes("Student") // false (case-sensitive)',
          good: 'roles.includes("student") // exact match'
        },
        exercise: {
          en: 'Check if ["js", "html", "css"] includes "js" and "python".',
          km: 'ពិនិត្យមើលថា ["js", "html", "css"] មាន "js" និង "python" ឬអត់ដោយប្រើ includes()។'
        }
      },
      {
        num: '12',
        title: { en: 'reduce()', km: '១២. reduce()' },
        terms: ['reduce()', 'Accumulator', 'Initial Value'],
        explanation: {
          en: 'reduce((acc, item) => ..., initialValue) combines every element in an array into a single final result such as a total sum.',
          km: 'reduce((acc, item) => ..., initialValue) បញ្ចូលធាតុទាំងអស់ក្នុង Array ឱ្យទៅជាតម្លៃចុងក្រោយតែមួយ ដូចជាផលបូកសរុប។'
        },
        syntax: 'const cart = [15, 25, 10];\nconst total = cart.reduce((sum, price) => sum + price, 0);\nconsole.log(total);',
        output: '50',
        mistake: {
          bad: 'cart.reduce((sum, p) => { sum + p; }, 0) // forgot return',
          good: 'cart.reduce((sum, p) => sum + p, 0)'
        },
        exercise: {
          en: 'Use reduce() to calculate the total sum of [10, 20, 30, 40].',
          km: 'ប្រើ reduce() ដើម្បីគណនាផលបូកសរុបនៃ [10, 20, 30, 40]។'
        }
      },
      {
        num: '13',
        title: { en: 'Mutating vs Non-mutating Methods', km: '១៣. Mutating ទល់នឹង Non-mutating Methods' },
        terms: ['Mutation', 'Immutability', 'Spread [...arr]'],
        explanation: {
          en: 'Mutating methods (push, pop, shift, unshift, splice, sort) modify the original array. Non-mutating methods (map, filter, slice, [...arr]) preserve the original.',
          km: 'Mutating Methods (push, pop, shift, unshift, splice, sort) កែ Array ដើមផ្ទាល់។ Non-mutating Methods (map, filter, slice, [...arr]) រក្សា Array ដើមឱ្យនៅដដែល។'
        },
        syntax: 'const orig = [3, 1, 2];\nconst copy = [...orig].sort((a, b) => a - b);\nconsole.log(orig, copy);',
        output: '[3,1,2] [1,2,3]',
        mistake: {
          bad: 'const sorted = orig.sort(); // mutates orig too!',
          good: 'const sorted = [...orig].sort((a, b) => a - b);'
        },
        exercise: {
          en: 'Copy [5, 2, 8] using spread [...arr], append 10 without changing the original, and log both.',
          km: 'ចម្លង [5, 2, 8] ដោយប្រើ [...arr] រួចបន្ថែម 10 ដោយមិនកែ Array ដើម ហើយបង្ហាញទាំងពីរ។'
        }
      },
      {
        num: '14',
        title: { en: 'Arrays with HTML and DOM', km: '១៤. Arrays ជាមួយ HTML និង DOM' },
        terms: ['DOM', 'map().join("")', 'innerHTML'],
        explanation: {
          en: 'In real web apps, map() converts a data array into HTML strings and join("") merges them cleanly for rendering inside a DOM container.',
          km: 'ក្នុងគេហទំព័រពិត map() បម្លែងទិន្នន័យ Array ទៅជាកូដ HTML ហើយ join("") ភ្ជាប់វាចូលគ្នាដើម្បីបង្ហាញក្នុង DOM។'
        },
        syntax: 'const tags = ["JS", "3D", "Web"];\nconst html = tags.map((t) => `<li>${t}</li>`).join("");\nconsole.log(html);',
        output: '<li>JS</li><li>3D</li><li>Web</li>',
        mistake: {
          bad: 'tags.map((t) => `<li>${t}</li>`).toString() // inserts unwanted commas!',
          good: 'tags.map((t) => `<li>${t}</li>`).join("")'
        },
        exercise: {
          en: 'Turn ["Home", "Lessons", "3D"] into a single string of <span> tags using map() and join("").',
          km: 'បម្លែង ["Home", "Lessons", "3D"] ទៅជាខ្សែអក្សរ <span> ដោយប្រើ map() និង join("")។'
        }
      },
      {
        num: '15',
        title: { en: 'Arrays of Objects', km: '១៥. Arrays of Objects' },
        terms: ['Array of Objects', 'Property Access', 'Pipeline'],
        explanation: {
          en: 'Real-world datasets store objects inside arrays (e.g. products or students), combining filter(), map(), and reduce() cleanly.',
          km: 'ទិន្នន័យពិតប្រាកដភាគច្រើនផ្ទុក Object នៅក្នុង Array (ដូចជាបញ្ជីទំនិញ ឬសិស្ស) ហើយប្រើ filter(), map(), reduce() រួមគ្នា។'
        },
        syntax: 'const items = [{ name: "Pen", price: 2 }, { name: "Book", price: 12 }];\nconst names = items.filter((i) => i.price > 5).map((i) => i.name);\nconsole.log(names);',
        output: '["Book"]',
        mistake: {
          bad: 'items.filter((i) => i > 5) // comparing whole object to number!',
          good: 'items.filter((i) => i.price > 5) // compare property'
        },
        exercise: {
          en: 'Given [{ name: "A", score: 50 }, { name: "B", score: 85 }], filter scores >= 60 and map their names.',
          km: 'ពី [{ name: "A", score: 50 }, { name: "B", score: 85 }] ប្រើ filter() យក score >= 60 រួច map() យកឈ្មោះ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Start with const nums = [8, 15, 22, 5, 30]. Keep only numbers >= 15 using filter(), double them using map(), compute their sum with reduce(), log all results, and call sceneAPI.syncArray(doubled) to update the 3D cubes.',
        km: 'ចាប់ផ្តើមពី const nums = [8, 15, 22, 5, 30]។ ប្រើ filter() ជ្រើសយកតែលេខ >= 15, ប្រើ map() គុណនឹង 2, ប្រើ reduce() បូកសរុប, បង្ហាញលទ្ធផលទាំងអស់ និងហៅ sceneAPI.syncArray(doubled) ដើម្បីធ្វើបច្ចុប្បន្នភាពគូប 3D។'
      },
      starterCode: `// Exercise: Filter >= 15, double with map(), sum with reduce(), and sync 3D!
const nums = [8, 15, 22, 5, 30];

const filtered = nums; // TODO: use filter((n) => n >= 15)
const doubled = filtered; // TODO: use map((n) => n * 2)
const sum = 0; // TODO: use reduce((acc, n) => acc + n, 0)

console.log("Filtered:", filtered);
console.log("Doubled:", doubled);
console.log("Sum:", sum);
sceneAPI.syncArray(doubled);`,
      hint: {
        en: 'Chain or write step by step: nums.filter((n) => n >= 15), then filtered.map((n) => n * 2), then doubled.reduce((acc, n) => acc + n, 0).',
        km: 'សរសេរជាជំហានៗ៖ nums.filter((n) => n >= 15), បន្ទាប់មក filtered.map((n) => n * 2), រួច doubled.reduce((acc, n) => acc + n, 0)។'
      },
      modelSolution: {
        code: `const nums = [8, 15, 22, 5, 30];

const filtered = nums.filter((n) => n >= 15);
const doubled = filtered.map((n) => n * 2);
const sum = doubled.reduce((acc, n) => acc + n, 0);

console.log("Filtered:", filtered);
console.log("Doubled:", doubled);
console.log("Sum:", sum);
sceneAPI.syncArray(doubled);`,
        explanation: {
          en: 'filter() keeps [15, 22, 30], map() doubles them to [30, 44, 60], reduce() sums them to 134, and sceneAPI.syncArray(doubled) updates both the 3D cubes and the 2D Array Visualizer.',
          km: 'filter() រក្សាទុក [15, 22, 30], map() គុណនឹង 2 បាន [30, 44, 60], reduce() បូកសរុបបាន 134 ហើយ sceneAPI.syncArray(doubled) ធ្វើបច្ចុប្បន្នភាពទាំងគូប 3D និង Array Visualizer 2D។'
        }
      }
    },
    visual3d: {
      mode: 'array-cubes',
      title: {
        en: '3D Visual Demo: Interactive Synchronized 3D Array Cubes',
        km: 'ការបង្ហាញ 3D៖ គូប Array 3D ដែលភ្ជាប់ផ្ទាល់ជាមួយ Visualizer'
      },
      caption: {
        en: 'Powered by Three.js — each cube represents one array element with its [index] and value. Use the Array Visualizer below or run code above to animate the 3D array live.',
        km: 'ដំណើរការដោយ Three.js — គូបនីមួយៗតំណាងឱ្យធាតុ Array មួយដែលមានស្លាក [index] និងតម្លៃ។ ចុច Array Visualizer ខាងក្រោម ឬ Run កូដខាងលើ ដើម្បីមើលចលនា 3D ផ្ទាល់។'
      }
    }
  },

  'stage-07': {
    id: 'stage-07',
    stageNumber: '07',
    category: 'data',
    dataVisualizer: 'object',
    duration: { en: '24 min', km: '២៤ នាទី' },
    title: {
      en: 'Stage 07: Objects',
      km: 'ដំណាក់កាលទី ០៧៖ វត្ថុទិន្នន័យ (Objects)'
    },
    objectives: {
      en: [
        'Model structured data with object literals and key-value pairs.',
        'Read, add, update, and delete properties using both dot notation and bracket notation.',
        'Work with nested objects, object methods, and the this keyword.',
        'Inspect objects with Object.keys(), Object.values(), Object.entries() and query arrays of objects while syncing live 3D configurations.'
      ],
      km: [
        'បង្កើតទិន្នន័យមានរចនាសម្ព័ន្ធដោយប្រើ Object Literal និងគូ Key-Value។',
        'អាន បន្ថែម កែប្រែ និងលុប Property ដោយប្រើទាំង Dot Notation (.) និង Bracket Notation ([ ])។',
        'ប្រើប្រាស់ Nested Objects, Object Methods និងពាក្យគន្លឹះ this។',
        'ពិនិត្យ Object ដោយប្រើ Object.keys(), Object.values(), Object.entries() និងប្រើ Arrays of Objects ភ្ជាប់ផ្ទាល់ជាមួយឈុត 3D Three.js។'
      ]
    },
    concept: {
      en: 'An Object groups related data and behavior together using named key-value pairs inside curly braces { }. While arrays organize items by numeric position (0, 1, 2), objects organize properties by descriptive names such as shape, color, scale, and speed. Objects can contain nested objects, functions called methods that read their own properties via this, and can be stored inside arrays to power real-world web apps and 3D scenes.',
      km: 'Object ចងក្រងទិន្នន័យ និងមុខងារដែលពាក់ព័ន្ធគ្នាចូលក្នុងអថេរតែមួយ ដោយប្រើគូឈ្មោះ និងតម្លៃ (Key-Value) នៅក្នុងសញ្ញាដង្កៀប { }។ ខណៈដែល Array រៀបទិន្នន័យតាមលេខរៀង (0, 1, 2) Object រៀបទិន្នន័យតាមឈ្មោះដែលមានន័យដូចជា shape, color, scale និង speed។ Object អាចផ្ទុក Nested Object ផ្សេងទៀត ផ្ទុក Method ដែលប្រើពាក្យគន្លឹះ this និងអាចដាក់ក្នុង Array សម្រាប់បង្កើតកម្មវិធីពិត និងឈុត 3D។'
    },
    khmerExplanation:
      'សូមគិតថា Object ដូចជាកាតព័ត៌មាននៃវត្ថុ 3D មួយ៖ វាមានលក្ខណៈសម្បត្តិដូចជា shape: "torus", color: "#38bdf8", scale: 1.2 និង speed: 1.0។ ពេលអ្នកប្តូរ sceneConfig.scale = 1.4 ឬប្តូរតម្លៃក្នុង Object Visualizer ខាងក្រោម ឈុត Three.js 3D នឹងផ្លាស់ប្តូររូបរាង ពណ៌ ទំហំ និងល្បឿនបង្វិលតាម Object របស់អ្នកភ្លាមៗ!',
    terms: [
      {
        term: 'Object Literal { }',
        en: 'Curly-brace syntax defining key-value pairs, e.g. { shape: "box", scale: 1.2 }.',
        km: 'ទម្រង់ដង្កៀប { } សម្រាប់បង្កើតគូ Key-Value ឧទាហរណ៍ { shape: "box", scale: 1.2 }។'
      },
      {
        term: 'Dot vs. Bracket Notation',
        en: 'Use obj.key for fixed identifier names; use obj[keyVar] for dynamic keys or keys with spaces/hyphens.',
        km: 'ប្រើ obj.key សម្រាប់ឈ្មោះ Key ថេរ និងប្រើ obj[keyVar] សម្រាប់ Key ក្នុងអថេរ ឬ Key ដែលមានដកឃ្លា/សញ្ញាដក។'
      },
      {
        term: 'Nested Object',
        en: 'An object stored as a property inside another object, accessed like config.material.wireframe.',
        km: 'Object ដែលផ្ទុកនៅក្នុង Property នៃ Object មួយទៀត ឧទាហរណ៍ config.material.wireframe។'
      },
      {
        term: 'Method & this',
        en: 'A function inside an object. Inside a regular method, this refers to the object that called it.',
        km: 'Function ដែលនៅក្នុង Object។ នៅក្នុង Method ធម្មតា ពាក្យគន្លឹះ this សំដៅលើ Object ខ្លួនឯង។'
      },
      {
        term: 'Object.keys / values / entries',
        en: 'Built-in helpers returning arrays of an object\'s keys, values, or [key, value] pairs.',
        km: 'Helper ភ្ជាប់មកស្រាប់ដែលត្រឡប់ជា Array នៃ Key, Value ឬគូ [key, value] របស់ Object។'
      },
      {
        term: 'delete operator',
        en: 'Removes a property from an object in place, e.g. delete user.tempToken.',
        km: 'ពាក្យគន្លឹះ delete ប្រើសម្រាប់លុប Property ចេញពី Object ឧទាហរណ៍ delete user.tempToken។'
      }
    ],
    syntax: `const sceneConfig = {
  shape: "torus",
  color: "#38bdf8",
  scale: 1.2,
  speed: 1.0,
  material: { wireframe: false },
  describe() {
    return \`\${this.shape} (\${this.color})\`;
  }
};
sceneConfig.scale = 1.4;             // Update property
delete sceneConfig.speed;            // Delete property
Object.keys(sceneConfig);            // ["shape", "color", "scale", "material", "describe"]`,
    starterCode: `// Stage 07: Objects — Structured State & 3D Config
const sceneConfig = {
  shape: "torus",
  color: "#38bdf8",
  scale: 1.2,
  speed: 1.0,
  material: { wireframe: false },
  describe() {
    return \`\${this.shape} (\${this.color}) x\${this.scale}\`;
  }
};

sceneConfig.scale = 1.4;
console.log("Summary:", sceneConfig.describe());
console.log("Keys:", Object.keys(sceneConfig));
console.log("Wireframe:", sceneConfig.material.wireframe);

// Sync object config to both the 3D scene & Object Visualizer:
sceneAPI.syncObject(sceneConfig);`,
    steps: {
      en: [
        'Lines 2–11 create sceneConfig with primitive properties, a nested material object, and a describe() method.',
        'Line 9 uses this.shape, this.color, and this.scale inside describe() to read the object\'s own values.',
        'Line 13 updates sceneConfig.scale from 1.2 to 1.4 using dot notation.',
        'Line 14 calls sceneConfig.describe(), which reads the updated scale (1.4).',
        'Lines 15–16 inspect all property names with Object.keys() and read nested property sceneConfig.material.wireframe.',
        'Line 19 calls sceneAPI.syncObject(sceneConfig) to update the Three.js 3D shape, color, scale, speed, and Object Visualizer.'
      ],
      km: [
        'ជួរទី ២–១១ បង្កើត sceneConfig ដែលមាន Property ធម្មតា, Nested Object ឈ្មោះ material និង Method ឈ្មោះ describe()។',
        'ជួរទី ៩ ប្រើ this.shape, this.color និង this.scale ក្នុង describe() ដើម្បីអានតម្លៃរបស់ Object ខ្លួនឯង។',
        'ជួរទី ១៣ កែប្រែ sceneConfig.scale ពី 1.2 ទៅ 1.4 ដោយប្រើ Dot Notation។',
        'ជួរទី ១៤ ហៅ sceneConfig.describe() ដែលអានតម្លៃ scale ថ្មី (1.4)។',
        'ជួរទី ១៥–១៦ ពិនិត្យឈ្មោះ Key ទាំងអស់ដោយ Object.keys() និងអាន Nested Property sceneConfig.material.wireframe។',
        'ជួរទី ១៩ ហៅ sceneAPI.syncObject(sceneConfig) ដើម្បីធ្វើបច្ចុប្បន្នភាពរូបរាង ពណ៌ ទំហំ ល្បឿន 3D និង Object Visualizer។'
      ]
    },
    expectedOutput: `Summary: torus (#38bdf8) x1.4
Keys: ["shape","color","scale","speed","material","describe"]
Wireframe: false`,
    mistakes: [
      {
        bad: 'const field = "color";\nconsole.log(sceneConfig.field); // undefined!',
        good: 'const field = "color";\nconsole.log(sceneConfig[field]); // "#38bdf8"',
        explanation: {
          en: 'Dot notation looks for a literal property named "field". Use bracket notation obj[field] when the key name is stored in a variable.',
          km: 'Dot Notation ស្វែងរក Property ដែលមានឈ្មោះ "field" ត្រង់ៗ។ ត្រូវប្រើ Bracket Notation obj[field] នៅពេលឈ្មោះ Key នៅក្នុងអថេរ។'
        }
      },
      {
        bad: 'const copy = sceneConfig;\ncopy.scale = 2.0; // mutates sceneConfig too!',
        good: 'const copy = { ...sceneConfig, scale: 2.0 };',
        explanation: {
          en: 'Assigning an object to another variable copies its reference, not its data. Use object spread { ...obj } to make a shallow copy.',
          km: 'ការផ្ទេរ Object ទៅអថេរថ្មីគ្រាន់តែចម្លងទីតាំងយោង (Reference) ប៉ុណ្ណោះ។ ប្រើ { ...obj } ដើម្បីបង្កើតច្បាប់ចម្លងថ្មី។'
        }
      },
      {
        bad: 'const obj = {\n  name: "Cube",\n  say: () => this.name // arrow function has no own this!\n};',
        good: 'const obj = {\n  name: "Cube",\n  say() { return this.name; }\n};',
        explanation: {
          en: 'Arrow functions do not bind their own this. Use method shorthand say() { ... } when accessing object properties with this.',
          km: 'Arrow Function មិនមាន this ផ្ទាល់ខ្លួនទេ។ ត្រូវប្រើ Method ធម្មតា say() { ... } ពេលចង់ប្រើ this ក្នុង Object។'
        }
      }
    ],
    topicGuide: [
      {
        num: '01',
        title: { en: 'Object Literals & Key-Value Pairs', km: '១. Object Literals និងគូ Key-Value' },
        terms: ['Object Literal', 'Key', 'Property'],
        explanation: {
          en: 'Create structured data by pairing descriptive property names (keys) with values inside curly braces { }.',
          km: 'បង្កើតទិន្នន័យមានរចនាសម្ព័ន្ធដោយផ្គូផ្គងឈ្មោះ Key ជាមួយតម្លៃក្នុងសញ្ញាដង្កៀប { }។'
        },
        syntax: 'const student = { name: "Dara", age: 20, active: true };\nconsole.log(student.name, student.age);',
        output: 'Dara 20',
        mistake: {
          bad: 'const student = { name = "Dara" }; // SyntaxError',
          good: 'const student = { name: "Dara" }; // use colon :'
        },
        exercise: {
          en: 'Create a book object with title, author, and pages properties, then log title.',
          km: 'បង្កើត Object ឈ្មោះ book ដែលមាន title, author និង pages រួចបង្ហាញ title។'
        }
      },
      {
        num: '02',
        title: { en: 'Dot Notation vs. Bracket Notation', km: '២. Dot Notation ទល់នឹង Bracket Notation' },
        terms: ['obj.key', 'obj["key"]', 'Dynamic Key'],
        explanation: {
          en: 'Use dot notation for standard keys (user.name) and bracket notation when the key is dynamic or contains spaces/hyphens (user["first-name"]).',
          km: 'ប្រើ Dot Notation សម្រាប់ Key ធម្មតា (user.name) និង Bracket Notation ពេល Key ជាអថេរ ឬមានសញ្ញាដក/ដកឃ្លា (user["first-name"])។'
        },
        syntax: 'const item = { "unit-price": 12, stock: 5 };\nconst key = "stock";\nconsole.log(item["unit-price"], item[key]);',
        output: '12 5',
        mistake: {
          bad: 'item.unit-price // subtracts price from item.unit!',
          good: 'item["unit-price"] // 12'
        },
        exercise: {
          en: 'Store a key name in const prop = "color" and read it from { color: "cyan" } using bracket notation.',
          km: 'រក្សាឈ្មោះ Key ក្នុង const prop = "color" រួចអានតម្លៃពី { color: "cyan" } ដោយប្រើ Bracket Notation។'
        }
      },
      {
        num: '03',
        title: { en: 'Add, Update, and Delete Properties', km: '៣. បន្ថែម កែប្រែ និងលុប Properties' },
        terms: ['Assign', 'Update', 'delete'],
        explanation: {
          en: 'Assigning to a new key adds it; assigning to an existing key updates it; delete obj.key removes it completely.',
          km: 'ការផ្តល់តម្លៃឱ្យ Key ថ្មីគឺបន្ថែម, ផ្តល់ឱ្យ Key ចាស់គឺកែប្រែ និង delete obj.key គឺលុប Property នោះចេញ។'
        },
        syntax: 'const cfg = { shape: "box", temp: true };\ncfg.color = "#10b981";\ncfg.shape = "sphere";\ndelete cfg.temp;\nconsole.log(cfg);',
        output: '{"shape":"sphere","color":"#10b981"}',
        mistake: {
          bad: 'cfg.temp = undefined // key still exists in Object.keys()',
          good: 'delete cfg.temp // completely removes the key'
        },
        exercise: {
          en: 'Start with { a: 1, b: 2 }, add c: 3, update a to 10, delete b, and log the object.',
          km: 'ចាប់ផ្តើមពី { a: 1, b: 2 }, បន្ថែម c: 3, កែ a ទៅ 10, លុប b រួចបង្ហាញ Object។'
        }
      },
      {
        num: '04',
        title: { en: 'Nested Objects', km: '៤. Nested Objects' },
        terms: ['Nested Property', 'Optional Chaining ?.'],
        explanation: {
          en: 'Objects can contain other objects for clean grouping. Chain dots (user.address.city) or use ?. to avoid crashing on missing branches.',
          km: 'Object អាចផ្ទុក Object ផ្សេងទៀតខាងក្នុង។ ប្រើសញ្ញាចុចតគ្នា (user.address.city) ឬ ?. ដើម្បីជៀសវាងកំហុសពេលគ្មានទិន្នន័យ។'
        },
        syntax: 'const mesh = { name: "Hero", material: { color: "#6366f1", wireframe: true } };\nconsole.log(mesh.material.color, mesh.physics?.mass);',
        output: '#6366f1 undefined',
        mistake: {
          bad: 'mesh.physics.mass // TypeError when physics is undefined',
          good: 'mesh.physics?.mass // safely returns undefined'
        },
        exercise: {
          en: 'Create a player object with a nested stats: { hp: 100, speed: 5 } object and log stats.hp.',
          km: 'បង្កើត Object ឈ្មោះ player ដែលមាន Nested Object stats: { hp: 100, speed: 5 } រួចបង្ហាញ stats.hp។'
        }
      },
      {
        num: '05',
        title: { en: 'Object Methods and this', km: '៥. Object Methods និងពាក្យគន្លឹះ this' },
        terms: ['Method', 'this'],
        explanation: {
          en: 'Methods are functions attached to an object. Inside a method, this points to the object itself so it can read or update its own properties.',
          km: 'Method គឺជា Function នៅក្នុង Object។ នៅក្នុង Method ពាក្យគន្លឹះ this សំដៅលើ Object ខ្លួនឯងសម្រាប់អាន ឬកែ Property របស់វា។'
        },
        syntax: 'const counter = {\n  value: 10,\n  double() { return this.value * 2; }\n};\nconsole.log(counter.double());',
        output: '20',
        mistake: {
          bad: 'double: () => this.value * 2 // arrow function breaks this',
          good: 'double() { return this.value * 2; }'
        },
        exercise: {
          en: 'Add a fullName() method to { first: "Sok", last: "Vanna" } using this and log its result.',
          km: 'បន្ថែម Method ឈ្មោះ fullName() ទៅក្នុង { first: "Sok", last: "Vanna" } ដោយប្រើ this រួចបង្ហាញលទ្ធផល។'
        }
      },
      {
        num: '06',
        title: { en: 'Object.keys(), Object.values(), Object.entries()', km: '៦. Object.keys(), Object.values(), Object.entries()' },
        terms: ['Object.keys()', 'Object.values()', 'Object.entries()'],
        explanation: {
          en: 'Convert an object\'s keys, values, or [key, value] pairs into arrays so you can count, filter, or loop over them.',
          km: 'បម្លែង Key, Value ឬគូ [key, value] របស់ Object ទៅជា Array ដើម្បីងាយរាប់ ជ្រើសរើស ឬ Loop។'
        },
        syntax: 'const scores = { js: 95, css: 88 };\nconsole.log(Object.keys(scores));\nconsole.log(Object.values(scores));\nconsole.log(Object.entries(scores));',
        output: '["js","css"]\n[95,88]\n[["js",95],["css",88]]',
        mistake: {
          bad: 'scores.keys() // TypeError: plain objects have no .keys() method',
          good: 'Object.keys(scores)'
        },
        exercise: {
          en: 'Log Object.keys() and Object.values() for { shape: "cone", scale: 1.5 }.',
          km: 'បង្ហាញ Object.keys() និង Object.values() សម្រាប់ { shape: "cone", scale: 1.5 }។'
        }
      },
      {
        num: '07',
        title: { en: 'Arrays of Objects with map(), filter(), find()', km: '៧. Arrays of Objects ជាមួយ map(), filter(), find()' },
        terms: ['Array of Objects', 'filter()', 'map()', 'find()'],
        explanation: {
          en: 'Combine Stage 06 array methods with Stage 07 object properties to query structured lists of products, users, or 3D meshes.',
          km: 'ផ្សំ Array Methods ពី Stage 06 ជាមួយ Object Properties ពី Stage 07 ដើម្បីគ្រប់គ្រងបញ្ជីទំនិញ អ្នកប្រើប្រាស់ ឬវត្ថុ 3D។'
        },
        syntax: 'const objs = [\n  { name: "Box", active: true },\n  { name: "Cone", active: false }\n];\nconsole.log(objs.filter((o) => o.active).map((o) => o.name));',
        output: '["Box"]',
        mistake: {
          bad: 'objs.find((o) => o === "Box") // comparing object to string',
          good: 'objs.find((o) => o.name === "Box")'
        },
        exercise: {
          en: 'From [{ name: "A", price: 5 }, { name: "B", price: 20 }], use find() to get the item with price > 10.',
          km: 'ពី [{ name: "A", price: 5 }, { name: "B", price: 20 }] ប្រើ find() រកទំនិញដែលមាន price > 10។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create a 3D robot config object with shape: "sphere", color: "#10b981", scale: 1.3, speed: 1.8, and nested material: { wireframe: false }. Update scale to 1.6, log Object.keys(robot), and call sceneAPI.syncObject(robot) to render your custom 3D sphere.',
        km: 'បង្កើត Object ឈ្មោះ robot ដែលមាន shape: "sphere", color: "#10b981", scale: 1.3, speed: 1.8 និង Nested material: { wireframe: false }។ កែ scale ទៅ 1.6 បង្ហាញ Object.keys(robot) រួចហៅ sceneAPI.syncObject(robot) ដើម្បីបង្ហាញរូបរាង 3D របស់អ្នក។'
      },
      starterCode: `// Exercise: Build and sync your own 3D Object configuration!
const robot = {
  shape: "box",       // TODO: change to "sphere"
  color: "#6366f1",   // TODO: change to "#10b981"
  scale: 1.3,
  speed: 1.8,
  material: { wireframe: false }
};

// TODO: update robot.scale to 1.6

console.log("Shape:", robot.shape);
console.log("Scale:", robot.scale);
console.log("Keys:", Object.keys(robot));
sceneAPI.syncObject(robot);`,
      hint: {
        en: 'Set shape: "sphere", color: "#10b981", and add robot.scale = 1.6; before logging and calling sceneAPI.syncObject(robot).',
        km: 'ប្តូរ shape ជា "sphere", color ជា "#10b981" ហើយបន្ថែម robot.scale = 1.6; មុននឹង console.log និងហៅ sceneAPI.syncObject(robot)។'
      },
      modelSolution: {
        code: `const robot = {
  shape: "sphere",
  color: "#10b981",
  scale: 1.3,
  speed: 1.8,
  material: { wireframe: false }
};

robot.scale = 1.6;

console.log("Shape:", robot.shape);
console.log("Scale:", robot.scale);
console.log("Keys:", Object.keys(robot));
sceneAPI.syncObject(robot);`,
        explanation: {
          en: 'Updating robot.scale to 1.6 mutates the property in place, Object.keys(robot) lists all 5 top-level keys, and sceneAPI.syncObject(robot) renders an emerald spinning 3D sphere at scale 1.6.',
          km: 'ការកែ robot.scale = 1.6 ធ្វើបច្ចុប្បន្នភាព Property ផ្ទាល់, Object.keys(robot) បង្ហាញ Key ទាំង ៥ ហើយ sceneAPI.syncObject(robot) បង្ហាញរូបស្វ៊ែរ 3D ពណ៌បៃតងទំហំ 1.6 ដែលវិលលឿន។'
        }
      }
    },
    visual3d: {
      mode: 'object-config',
      title: {
        en: '3D Visual Demo: Object Properties Drive a Live 3D Mesh',
        km: 'ការបង្ហាញ 3D៖ លក្ខណៈសម្បត្តិ Object បញ្ជារូបរាង 3D ផ្ទាល់'
      },
      caption: {
        en: 'Powered by Three.js — edit shape, color, scale, speed, or material.wireframe in the code editor or Object Visualizer below to transform the 3D scene live.',
        km: 'ដំណើរការដោយ Three.js — កែប្រែ shape, color, scale, speed ឬ material.wireframe ក្នុងប្រអប់កូដ ឬ Object Visualizer ខាងក្រោម ដើម្បីផ្លាស់ប្តូរឈុត 3D ផ្ទាល់។'
      }
    }
  }
};

export const VISUAL_STEPS = {
  'stage-05': [
    {
      line: '2–7',
      code: 'function createPillar(x, blocks, color) { ... return blocks; }',
      vars: { createPillar: 'Function defined', scope: 'Local (i, x, blocks, color)' },
      en: 'Defines the reusable createPillar function. Nothing runs inside yet until the function is called.',
      km: 'ប្រកាស Function ឈ្មោះ createPillar។ កូដខាងក្នុងមិនទាន់ដំណើរការទេ រហូតដល់មានការហៅប្រើ។'
    },
    {
      line: '9',
      code: 'const calcTotal = (price, qty = 1) => price * qty;',
      vars: { calcTotal: 'Arrow Function', defaultQty: '1' },
      en: 'Creates a concise arrow function with a default parameter qty = 1.',
      km: 'បង្កើត Arrow Function ខ្លីដែលមានតម្លៃលំនាំដើម qty = 1។'
    },
    {
      line: '12',
      code: 'const leftBlocks = createPillar(-1.6, 2, "#38bdf8");',
      vars: { x: '-1.6', blocks: '2', color: '"#38bdf8"', leftBlocks: '2' },
      en: 'Calls createPillar() for the left cyan pillar (2 cubes) and stores the returned value 2 in leftBlocks.',
      km: 'ហៅ createPillar() បង្កើតសសរពណ៌ខៀវខ្ចីខាងឆ្វេង (២ គូប) ហើយរក្សាទុកតម្លៃ return 2 ក្នុង leftBlocks។'
    },
    {
      line: '13–14',
      code: 'createPillar(0, 4, "#6366f1"); createPillar(1.6, 3, "#10b981");',
      vars: { leftBlocks: '2', centerBlocks: '4', rightBlocks: '3' },
      en: 'Reuses the exact same function twice more with new arguments to build the center (4) and right (3) pillars.',
      km: 'ប្រើ Function ដដែលនោះ ២ ដងទៀតជាមួយ Arguments ថ្មី ដើម្បីបង្កើតសសរកណ្តាល (៤) និងសសរខាងស្តាំ (៣)។'
    },
    {
      line: '16–18',
      code: 'console.log("Total 3D blocks:", leftBlocks + centerBlocks + rightBlocks);',
      vars: { totalBlocks: '9', 'calcTotal(15)': '15', 'calcTotal(15, 3)': '45' },
      en: 'Uses the returned values to print 9 total blocks, then tests calcTotal() with default qty (15) and explicit qty 3 (45).',
      km: 'ប្រើតម្លៃដែល return មកបង្ហាញដុំគូបសរុប 9 រួចសាកល្បង calcTotal() ជាមួយ qty លំនាំដើម (15) និង qty 3 (45)។'
    }
  ],

  'stage-06': [
    {
      line: '2',
      code: 'const scores = [10, 25, 40, 15, 30];',
      vars: { scores: '[10, 25, 40, 15, 30]', length: '5' },
      en: 'Creates an array of 5 numeric scores with indices 0 through 4.',
      km: 'បង្កើត Array ពិន្ទុចំនួន ៥ ធាតុដែលមានលេខរៀង index ពី 0 ដល់ 4។'
    },
    {
      line: '3',
      code: 'scores.push(50);',
      vars: { scores: '[10, 25, 40, 15, 30, 50]', length: '6', mutated: 'true' },
      en: 'Appends 50 to the end of scores (index 5) and increases length to 6.',
      km: 'បន្ថែម 50 នៅខាងចុង scores (index 5) ធ្វើឱ្យប្រវែងកើនដល់ 6។'
    },
    {
      line: '5',
      code: 'const passed = scores.filter((s) => s >= 20);',
      vars: { passed: '[25, 40, 30, 50]', skipped: '10, 15' },
      en: 'Creates a new array containing only the 4 scores greater than or equal to 20.',
      km: 'បង្កើត Array ថ្មីដែលមានតែពិន្ទុទាំង ៤ ដែលធំជាង ឬស្មើ 20។'
    },
    {
      line: '6',
      code: 'const boosted = passed.map((s) => s + 5);',
      vars: { boosted: '[30, 45, 35, 55]', length: '4' },
      en: 'Transforms every passing score by adding +5 into a brand-new array.',
      km: 'បម្លែងពិន្ទុជាប់នីមួយៗដោយបូក +5 បង្កើតជា Array ថ្មី។'
    },
    {
      line: '7',
      code: 'const total = boosted.reduce((sum, s) => sum + s, 0);',
      vars: { total: '165', expression: '30 + 45 + 35 + 55' },
      en: 'Accumulates all boosted numbers starting from 0 into the single total 165.',
      km: 'បូកបញ្ចូលលេខទាំងអស់ចាប់ពី 0 ឱ្យបានផលបូកសរុប 165។'
    },
    {
      line: '15',
      code: 'sceneAPI.syncArray(boosted);',
      vars: { cubes3D: '4 labeled cubes', visualizer2D: 'Synced' },
      en: 'Sends boosted to Three.js and the 2D Array Visualizer so both display [30, 45, 35, 55].',
      km: 'បញ្ជូន boosted ទៅកាន់ Three.js និង Array Visualizer 2D ដើម្បីបង្ហាញ [30, 45, 35, 55] ព្រមគ្នា។'
    }
  ],

  'stage-07': [
    {
      line: '2–11',
      code: 'const sceneConfig = { shape: "torus", color: "#38bdf8", scale: 1.2, ... };',
      vars: { shape: '"torus"', color: '"#38bdf8"', scale: '1.2', speed: '1.0' },
      en: 'Creates the sceneConfig object with 4 top-level settings, a nested material object, and a describe() method.',
      km: 'បង្កើត Object ឈ្មោះ sceneConfig ដែលមានការកំណត់ ៤, Nested Object ឈ្មោះ material និង Method describe()។'
    },
    {
      line: '13',
      code: 'sceneConfig.scale = 1.4;',
      vars: { scale: '1.2 → 1.4', mutated: 'true' },
      en: 'Updates the scale property directly using dot notation from 1.2 to 1.4.',
      km: 'កែប្រែ Property ឈ្មោះ scale ផ្ទាល់ពី 1.2 ទៅ 1.4 ដោយប្រើ Dot Notation។'
    },
    {
      line: '14',
      code: 'console.log("Summary:", sceneConfig.describe());',
      vars: { this: 'sceneConfig', returnValue: '"torus (#38bdf8) x1.4"' },
      en: 'Calls describe(). Inside the method, this refers to sceneConfig, so it reads the updated scale 1.4.',
      km: 'ហៅ describe()។ ក្នុង Method នេះ this សំដៅលើ sceneConfig ដូច្នេះវាអាន scale ថ្មី 1.4។'
    },
    {
      line: '15',
      code: 'console.log("Keys:", Object.keys(sceneConfig));',
      vars: { keysCount: '6' },
      en: 'Object.keys() returns an array of all 6 top-level property names.',
      km: 'Object.keys() ត្រឡប់ជា Array នៃឈ្មោះ Key ទាំង ៦ របស់ Object។'
    },
    {
      line: '16',
      code: 'console.log("Wireframe:", sceneConfig.material.wireframe);',
      vars: { 'material.wireframe': 'false' },
      en: 'Reads the nested boolean property inside sceneConfig.material.',
      km: 'អានតម្លៃ Boolean នៅក្នុង Nested Object sceneConfig.material.wireframe។'
    },
    {
      line: '19',
      code: 'sceneAPI.syncObject(sceneConfig);',
      vars: { mesh3D: 'Torus (#38bdf8, x1.4)', visualizer: 'Synced' },
      en: 'Synchronizes sceneConfig into both the Three.js 3D mesh and the 2D Object Visualizer.',
      km: 'ភ្ជាប់ sceneConfig ទៅកាន់ទាំងរូបរាង Three.js 3D និង Object Visualizer 2D។'
    }
  ]
};

export const LESSONS_STAGE_05_07 = LESSONS;
export const VISUAL_STEPS_STAGE_05_07 = VISUAL_STEPS;
