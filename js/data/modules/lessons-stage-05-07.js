/**
 * Stage 05 – Stage 07 Modular Bilingual Lesson Content (Phase 3B)
 *
 * Loaded lazily on demand by js/data/lessons-registry.js via dynamic ES module import().
 * Milestone 3B.1: Stage 05 (Functions) implemented.
 * Stage 06 (Arrays) and Stage 07 (Objects) will be added in Milestones 3B.2 and 3B.3.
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
  ]
};

export const LESSONS_STAGE_05_07 = LESSONS;
export const VISUAL_STEPS_STAGE_05_07 = VISUAL_STEPS;
