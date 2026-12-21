/**
 * Stage 01 – Stage 04 Complete Bilingual Lesson Content.
 * Every lesson includes all 11 structured sections:
 * 1. Learning Objectives
 * 2. What is this concept?
 * 3. Khmer Explanation
 * 4. English Technical Terms
 * 5. Syntax
 * 6. Code Examples (interactive)
 * 7. Step-by-step Code Explanation
 * 8. Expected Output
 * 9. Common Mistakes
 * 10. Practice Exercise
 * 11. Optional 3D Visual Example (real Three.js where helpful)
 */

export const LESSONS_STAGE_01_04 = {
  'stage-01': {
    id: 'stage-01',
    stageNumber: '01',
    category: 'fundamentals',
    duration: { en: '12 min', km: '១២ នាទី' },
    title: {
      en: 'Stage 01: JavaScript Fundamentals',
      km: 'ដំណាក់កាលទី ០១៖ មូលដ្ឋានគ្រឹះ JavaScript'
    },
    objectives: {
      en: [
        'Understand what JavaScript is and how the browser runs code from top to bottom.',
        'Print messages and values using console.log().',
        'Write clean statements and comments to explain your code.'
      ],
      km: [
        'យល់ដឹងថាអ្វីទៅជា JavaScript និងរបៀបដែល Browser អានកូដពីលើចុះក្រោម។',
        'បង្ហាញសារ និងតម្លៃផ្សេងៗដោយប្រើ console.log()។',
        'សរសេរឃ្លាបញ្ជា (Statements) និង Comment ឱ្យស្អាត និងងាយអាន។'
      ]
    },
    concept: {
      en: 'JavaScript is the programming language of the web. While HTML builds the structure of a page and CSS controls its appearance, JavaScript adds logic, calculations, and interactivity. The browser reads JavaScript statements one line at a time from top to bottom. Before building 3D scenes later, you first learn to communicate with JavaScript through the console.',
      km: 'JavaScript គឺជាភាសាសរសេរកម្មវិធីសម្រាប់គេហទំព័រ។ HTML បង្កើតរចនាសម្ព័ន្ធទំព័រ CSS តុបតែងរូបរាង ហើយ JavaScript បន្ថែមតក្កវិជ្ជា ការគណនា និងអន្តរកម្ម។ Browser អានឃ្លាបញ្ជា JavaScript មួយជួរម្តងៗពីលើចុះក្រោម។ មុននឹងបង្កើតឈុត 3D អ្នកត្រូវចេះទំនាក់ទំនងជាមួយ JavaScript តាមរយៈ Console ជាមុនសិន។'
    },
    khmerExplanation:
      'គិតថា JavaScript ដូចជាខួរក្បាលនៃគេហទំព័ររបស់អ្នក។ ពេលអ្នកសរសេរ console.log("សួស្តី") អ្នកកំពុងប្រាប់កុំព្យូទ័រឱ្យបង្ហាញសារនោះចេញមកក្នុងផ្ទាំង Console។ អ្នកក៏អាចប្រើសញ្ញា // ដើម្បីសរសេរកំណត់ចំណាំ (Comment) ដែលកុំព្យូទ័រនឹងរំលងមិនដំណើរការ តែវាជួយឱ្យមនុស្សអានកូដយល់បានងាយ។',
    terms: [
      {
        term: 'Statement',
        en: 'A single instruction executed by JavaScript (usually ending with a semicolon ;).',
        km: 'ឃ្លាបញ្ជាមួយជួរដែល JavaScript ត្រូវអនុវត្ត (ជាទូទៅបញ្ចប់ដោយសញ្ញា ;)។'
      },
      {
        term: 'console.log()',
        en: 'A built-in Function that displays values in the developer Console.',
        km: 'Function ភ្ជាប់មកស្រាប់សម្រាប់បង្ហាញតម្លៃ ឬសារនៅក្នុង Console។'
      },
      {
        term: 'Comment',
        en: 'Notes starting with // that JavaScript ignores when running code.',
        km: 'កំណត់ចំណាំផ្តើមដោយ // ដែល JavaScript មិនដំណើរការទេ ប្រើសម្រាប់ពន្យល់កូដ។'
      },
      {
        term: 'Expression',
        en: 'A piece of code that produces a value, such as 10 + 5.',
        km: 'ផ្នែកមួយនៃកូដដែលគណនាហើយបង្កើតបានជាតម្លៃមួយ ដូចជា 10 + 5។'
      }
    ],
    syntax: `// Single-line comment
console.log("Hello, JS3D Studio!");
console.log(10 + 5);`,
    starterCode: `// Welcome to JavaScript!
// Try editing the text or numbers below, then click Run.

console.log("Hello, JS3D Studio!");
console.log("Learning JavaScript step by step.");
console.log("2 + 3 =", 2 + 3);`,
    steps: {
      en: [
        'Lines starting with // are comments—JavaScript skips them completely.',
        'Line 4 calls console.log() with a text string inside double quotes.',
        'Line 5 runs next because JavaScript executes top to bottom.',
        'Line 6 evaluates the expression 2 + 3 into 5 before printing both values.'
      ],
      km: [
        'ជួរដែលផ្តើមដោយ // គឺជា Comment ដែល JavaScript រំលងមិនអាន។',
        'ជួរទី ៤ ហៅ console.log() ដើម្បីបង្ហាញអក្សរដែលនៅក្នុងសញ្ញាធ្មេញកណ្តុរ។',
        'ជួរទី ៥ ដំណើរការបន្ត ព្រោះ JavaScript អានកូដពីលើចុះក្រោម។',
        'ជួរទី ៦ គណនា 2 + 3 ឱ្យបានលទ្ធផល 5 មុននឹងបង្ហាញទាំងអក្សរ និងលេខ។'
      ]
    },
    expectedOutput: `Hello, JS3D Studio!
Learning JavaScript step by step.
2 + 3 = 5`,
    mistakes: [
      {
        bad: 'console.log(Hello World);',
        good: 'console.log("Hello World");',
        explanation: {
          en: 'Text must be wrapped in quotes ("..." or \'...\'). Without quotes, JavaScript thinks Hello is a variable name and throws a ReferenceError.',
          km: 'អក្សរត្រូវតែដាក់ក្នុងសញ្ញាធ្មេញកណ្តុរ ("..." ឬ \'...\')។ បើគ្មានសញ្ញាធ្មេញកណ្តុរទេ JavaScript នឹងគិតថា Hello ជាឈ្មោះអថេរ ហើយបង្ហាញកំហុស ReferenceError។'
        }
      },
      {
        bad: 'Console.log("Hi");',
        good: 'console.log("Hi");',
        explanation: {
          en: 'JavaScript is case-sensitive. Always write console in lowercase.',
          km: 'JavaScript ប្រកាន់អក្សរធំ និងអក្សរតូច។ ត្រូវសរសេរ console ជាអក្សរតូចជានិច្ច។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Print your name on line 1, then print the result of 12 * 4 on line 2 using console.log().',
        km: 'បង្ហាញឈ្មោះរបស់អ្នកនៅជួរទី ១ រួចបង្ហាញលទ្ធផលនៃ 12 * 4 នៅជួរទី ២ ដោយប្រើ console.log()។'
      },
      starterCode: `// Exercise: Print your name and the result of 12 * 4
console.log("My name is ...");
console.log(12 * 4);`,
      hint: {
        en: 'Replace "..." with your name inside quotes, then click Run to inspect the Console output.',
        km: 'ជំនួស "..." ដោយឈ្មោះរបស់អ្នកក្នុងសញ្ញាធ្មេញកណ្តុរ រួចចុច Run ដើម្បីមើលលទ្ធផលក្នុង Console។'
      }
    },
    visual3d: null
  },

  'stage-02': {
    id: 'stage-02',
    stageNumber: '02',
    category: 'fundamentals',
    duration: { en: '15 min', km: '១៥ នាទី' },
    title: {
      en: 'Stage 02: Variables and Data Types',
      km: 'ដំណាក់កាលទី ០២៖ អថេរ (Variables) និងប្រភេទទិន្នន័យ'
    },
    objectives: {
      en: [
        'Declare variables using const (fixed value) and let (changeable value).',
        'Identify the three core primitive data types: String, Number, and Boolean.',
        'Use variables to dynamically update a real Three.js 3D cube.'
      ],
      km: [
        'ប្រកាសអថេរដោយប្រើ const (តម្លៃថេរ) និង let (តម្លៃអាចផ្លាស់ប្តូរបាន)។',
        'ស្គាល់ប្រភេទទិន្នន័យមូលដ្ឋានទាំង ៣៖ String (អក្សរ), Number (លេខ) និង Boolean (ពិត/មិនពិត)។',
        'ប្រើអថេរដើម្បីផ្លាស់ប្តូរលក្ខណៈនៃគូប 3D ពិតប្រាកដក្នុង Three.js។'
      ]
    },
    concept: {
      en: 'A variable is a labeled box in computer memory that stores a value so you can reuse or change it later. Use const when the value should not be reassigned, and let when the value needs to change. Every value has a data type—such as a String for text ("#22d3ee"), a Number for measurements (1.6), or a Boolean for on/off switches (true or false).',
      km: 'អថេរ (Variable) គឺដូចជាប្រអប់ដែលមានស្លាកឈ្មោះសម្រាប់ផ្ទុកទិន្នន័យ ដើម្បីយកមកប្រើ ឬកែប្រែពេលក្រោយ។ ប្រើ const នៅពេលតម្លៃមិនផ្លាស់ប្តូរ និងប្រើ let នៅពេលតម្លៃត្រូវផ្លាស់ប្តូរ។ ទិន្នន័យនីមួយៗមានប្រភេទរបស់វា ដូចជា String សម្រាប់អក្សរ Number សម្រាប់លេខ និង Boolean សម្រាប់ស្ថានភាពពិត ឬមិនពិត (true / false)។'
    },
    khmerExplanation:
      'ក្នុងកម្មវិធី 3D លក្ខណៈទាំងអស់របស់វត្ថុមួយដូចជា ទំហំ (Number) ពណ៌ (String) និងរបៀបបង្ហាញខ្សែគ្រោង (Boolean) សុទ្ធតែត្រូវបានរក្សាទុកក្នុងអថេរ។ ពេលអ្នកប្តូរតម្លៃអថេរ ហើយចុច Run ឈុត Three.js នឹងផ្លាស់ប្តូររូបរាងភ្លាមៗតាមកូដរបស់អ្នក។',
    terms: [
      {
        term: 'const / let',
        en: 'Keywords used to create variables. Prefer const by default; use let when reassigning.',
        km: 'ពាក្យគន្លឹះសម្រាប់បង្កើតអថេរ។ ប្រើ const ជាលំនាំដើម ហើយប្រើ let ពេលត្រូវប្តូរតម្លៃថ្មី។'
      },
      {
        term: 'String',
        en: 'Text data enclosed in quotes, e.g. "#6366f1" or "Cube".',
        km: 'ទិន្នន័យជាអក្សរដែលនៅក្នុងសញ្ញាធ្មេញកណ្តុរ ឧទាហរណ៍ "#6366f1"។'
      },
      {
        term: 'Number',
        en: 'Numeric values (integers or decimals) used for math and 3D sizes, e.g. 1.5.',
        km: 'តម្លៃលេខ (លេខគត់ ឬទសភាគ) សម្រាប់គណនា និងកំណត់ទំហំ 3D ឧទាហរណ៍ 1.5។'
      },
      {
        term: 'Boolean',
        en: 'A logical value that is either true or false.',
        km: 'តម្លៃតក្កវិជ្ជាដែលមានតែពីរជម្រើសគឺ true (ពិត) ឬ false (មិនពិត)។'
      }
    ],
    syntax: `const shapeName = "Cube";   // String
let boxSize = 1.4;          // Number
let isWireframe = false;    // Boolean`,
    starterCode: `// Try changing boxSize (0.5 to 2.4), boxColor, or isWireframe!
const boxColor = "#22d3ee";   // String (Hex color)
let boxSize = 1.4;            // Number (Size in 3D units)
let isWireframe = false;      // Boolean (true or false)

console.log("Color:", boxColor, "| Type:", typeof boxColor);
console.log("Size:", boxSize, "| Type:", typeof boxSize);
console.log("Wireframe:", isWireframe, "| Type:", typeof isWireframe);

// Send your variable values to the Three.js 3D scene:
sceneAPI.setColor(boxColor);
sceneAPI.setSize(boxSize);
sceneAPI.setWireframe(isWireframe);`,
    steps: {
      en: [
        'Line 2 stores a hex color string ("#22d3ee") in a const variable.',
        'Line 3 stores a Number (1.4) in let boxSize to control the cube dimensions.',
        'Line 4 stores a Boolean (false) in let isWireframe.',
        'Lines 6–8 print each value and its data type using the typeof operator.',
        'Lines 11–13 pass your variables into sceneAPI so the Three.js cube updates live.'
      ],
      km: [
        'ជួរទី ២ រក្សាទុកកូដពណ៌ជា String ("#22d3ee") ក្នុងអថេរ const។',
        'ជួរទី ៣ រក្សាទុកលេខ (1.4) ក្នុង let boxSize ដើម្បីកំណត់ទំហំគូប។',
        'ជួរទី ៤ រក្សាទុក Boolean (false) ក្នុង let isWireframe។',
        'ជួរទី ៦–៨ បង្ហាញតម្លៃ និងប្រភេទទិន្នន័យនីមួយៗដោយប្រើ typeof។',
        'ជួរទី ១១–១៣ បញ្ជូនតម្លៃអថេរទៅកាន់ sceneAPI ដើម្បីធ្វើបច្ចុប្បន្នភាពគូប Three.js ផ្ទាល់។'
      ]
    },
    expectedOutput: `Color: #22d3ee | Type: string
Size: 1.4 | Type: number
Wireframe: false | Type: boolean`,
    mistakes: [
      {
        bad: 'const boxSize = 1.2;\nboxSize = 2.0;',
        good: 'let boxSize = 1.2;\nboxSize = 2.0;',
        explanation: {
          en: 'You cannot reassign a const variable. Use let when a value needs to change.',
          km: 'អ្នកមិនអាចផ្តល់តម្លៃថ្មីឱ្យអថេរ const បានទេ។ ត្រូវប្រើ let នៅពេលត្រូវប្តូរតម្លៃ។'
        }
      },
      {
        bad: 'let isWireframe = "false";',
        good: 'let isWireframe = false;',
        explanation: {
          en: 'Putting quotes around false turns it into a String instead of a Boolean.',
          km: 'ការដាក់សញ្ញាធ្មេញកណ្តុរលើពាក្យ false ធ្វើឱ្យវាក្លាយជា String មិនមែន Boolean ទេ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Change the cube to emerald green ("#10b981"), set boxSize to 2.0, turn isWireframe to true, and log all three values.',
        km: 'ប្តូរពណ៌គូបទៅជាពណ៌បៃតង ("#10b981") កំណត់ boxSize ស្មើ 2.0 បើក isWireframe ជា true ហើយបង្ហាញតម្លៃទាំង ៣ ក្នុង Console។'
      },
      starterCode: `// Exercise: Update the variables and run to transform the 3D cube
const boxColor = "#6366f1";
let boxSize = 1.0;
let isWireframe = false;

sceneAPI.setColor(boxColor);
sceneAPI.setSize(boxSize);
sceneAPI.setWireframe(isWireframe);
console.log(boxColor, boxSize, isWireframe);`,
      hint: {
        en: 'Update boxColor to "#10b981", boxSize to 2.0, and isWireframe to true, then click Run.',
        km: 'កែ boxColor ជា "#10b981", boxSize ជា 2.0 និង isWireframe ជា true រួចចុច Run។'
      }
    },
    visual3d: {
      mode: 'single-box',
      title: {
        en: '3D Visual Demo: Variables Control 3D Properties',
        km: 'ការបង្ហាញ 3D៖ អថេរគ្រប់គ្រងលក្ខណៈវត្ថុ 3D'
      },
      caption: {
        en: 'Powered by Three.js — edit boxColor, boxSize, or isWireframe and click Run. Drag to rotate.',
        km: 'ដំណើរការដោយ Three.js — កែប្រែ boxColor, boxSize ឬ isWireframe រួចចុច Run។ អូសដើម្បីបង្វិល។'
      }
    }
  },

  'stage-03': {
    id: 'stage-03',
    stageNumber: '03',
    category: 'fundamentals',
    duration: { en: '16 min', km: '១៦ នាទី' },
    title: {
      en: 'Stage 03: Operators and Conditions',
      km: 'ដំណាក់កាលទី ០៣៖ សញ្ញាប្រមាណវិធី (Operators) និងលក្ខខណ្ឌ'
    },
    objectives: {
      en: [
        'Use arithmetic (+, -, *, /) and comparison (>, <, >=, ===) operators.',
        'Control program flow with if, else if, and else statements.',
        'Change a Three.js 3D object state automatically based on a condition.'
      ],
      km: [
        'ប្រើសញ្ញាប្រមាណវិធី (+, -, *, /) និងសញ្ញាប្រៀបធៀប (>, <, >=, ===)។',
        'គ្រប់គ្រងលំហូរកម្មវិធីដោយប្រើ if, else if និង else។',
        'ផ្លាស់ប្តូរស្ថានភាពវត្ថុ 3D ក្នុង Three.js ដោយស្វ័យប្រវត្តិតាមលក្ខខណ្ឌ។'
      ]
    },
    concept: {
      en: 'Operators let you calculate and compare values. Conditions (if / else) let your program make decisions based on whether a comparison is true or false. For example, in a 3D game or app, you might check if energy >= 80 to color an object green, or else turn it amber or red.',
      km: 'សញ្ញាប្រមាណវិធី (Operators) ជួយឱ្យអ្នកគណនា និងប្រៀបធៀបតម្លៃ។ លក្ខខណ្ឌ (if / else) អនុញ្ញាតឱ្យកម្មវិធីសម្រេចចិត្តដោយផ្អែកលើលទ្ធផលពិត ឬមិនពិត។ ឧទាហរណ៍ ក្នុងកម្មវិធី 3D អ្នកអាចពិនិត្យថា energy >= 80 ដើម្បីប្តូរពណ៌វត្ថុជាបៃតង ឬពណ៌ផ្សេងបើតិចជាងនោះ។'
    },
    khmerExplanation:
      'សញ្ញា === ប្រើសម្រាប់ពិនិត្យថា តម្លៃទាំងពីរដូចគ្នាទាំងតម្លៃ និងប្រភេទទិន្នន័យឬអត់។ នៅពេលលក្ខខណ្ឌក្នុង if (...) ពិត (true) JavaScript នឹងដំណើរការកូដក្នុងប្លុក { ... } នោះ ហើយរំលងប្លុក else។ សាកល្បងប្តូរតម្លៃ energy ខាងក្រោមដើម្បីមើលគូប 3D ប្តូរពណ៌ និងទំហំ!',
    terms: [
      {
        term: 'Operator',
        en: 'A symbol that performs math or comparison, like +, -, >, ===.',
        km: 'សញ្ញាដែលធ្វើប្រមាណវិធី ឬប្រៀបធៀប ដូចជា +, -, >, ===។'
      },
      {
        term: 'Strict Equality (===)',
        en: 'Checks if two values AND their data types are identical.',
        km: 'ពិនិត្យមើលថាតម្លៃទាំងពីរ និងប្រភេទទិន្នន័យរបស់វាដូចគ្នាបេះបិទឬអត់។'
      },
      {
        term: 'Condition (if / else)',
        en: 'Runs different blocks of code depending on whether a test is true or false.',
        km: 'ដំណើរការប្លុកកូដផ្សេងគ្នាអាស្រ័យលើលក្ខខណ្ឌពិត (true) ឬមិនពិត (false)។'
      }
    ],
    syntax: `if (score >= 80) {
  console.log("High");
} else if (score >= 50) {
  console.log("Medium");
} else {
  console.log("Low");
}`,
    starterCode: `// Try changing energy to 90, 60, or 25 and click Run!
let energy = 85;
let scale = 1.0;

if (energy >= 80) {
  scale = 1.8;
  sceneAPI.setColor("#10b981"); // Emerald green
  console.log("Status: High Energy (Green)");
} else if (energy >= 50) {
  scale = 1.3;
  sceneAPI.setColor("#f59e0b"); // Amber
  console.log("Status: Medium Energy (Amber)");
} else {
  scale = 0.8;
  sceneAPI.setColor("#ef4444"); // Red
  console.log("Status: Low Energy (Red)");
}

sceneAPI.setSize(scale);
console.log("Applied 3D scale:", scale);`,
    steps: {
      en: [
        'Line 2 sets energy to 85.',
        'Line 5 tests energy >= 80. Since 85 >= 80 is true, the first block runs.',
        'Inside that block, scale becomes 1.8 and the Three.js cube turns green.',
        'JavaScript skips else if and else because a matching branch already ran.',
        'Line 19 applies the final scale to the 3D cube and logs it.'
      ],
      km: [
        'ជួរទី ២ កំណត់ energy ស្មើ 85។',
        'ជួរទី ៥ ពិនិត្យ energy >= 80។ ដោយសារ 85 >= 80 ពិត ដូច្នេះប្លុកដំបូងដំណើរការ។',
        'ក្នុងប្លុកនោះ scale ក្លាយជា 1.8 ហើយគូប Three.js ប្តូរជាពណ៌បៃតង។',
        'JavaScript រំលង else if និង else ព្រោះលក្ខខណ្ឌដំបូងពិតរួចហើយ។',
        'ជួរទី ១៩ យក scale ទៅកំណត់ទំហំគូប 3D និងបង្ហាញក្នុង Console។'
      ]
    },
    expectedOutput: `Status: High Energy (Green)
Applied 3D scale: 1.8`,
    mistakes: [
      {
        bad: 'if (energy = 80) { ... }',
        good: 'if (energy === 80) { ... }',
        explanation: {
          en: 'A single = assigns a value instead of comparing. Always use === for equality checks.',
          km: 'សញ្ញា = តែមួយប្រើសម្រាប់ផ្តល់តម្លៃ មិនមែនប្រៀបធៀបទេ។ ត្រូវប្រើ === ដើម្បីប្រៀបធៀបស្មើគ្នា។'
        }
      },
      {
        bad: 'if (energy > 50); {\n  console.log("OK");\n}',
        good: 'if (energy > 50) {\n  console.log("OK");\n}',
        explanation: {
          en: 'Do not place a semicolon right after if (...). It ends the condition early.',
          km: 'កុំដាក់សញ្ញា ; ភ្លាមៗក្រោយ if (...) ព្រោះវានឹងបញ្ចប់លក្ខខណ្ឌមុនប្លុកកូដ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Write an if / else check for a variable temperature: if temperature > 30, color the cube "#ef4444" and set size 1.7; otherwise color it "#38bdf8" and set size 1.1.',
        km: 'សរសេរលក្ខខណ្ឌ if / else សម្រាប់អថេរ temperature៖ បើ temperature > 30 ប្តូរពណ៌គូបជា "#ef4444" និងទំហំ 1.7 បើមិនដូច្នោះទេ ដាក់ពណ៌ "#38bdf8" និងទំហំ 1.1។'
      },
      starterCode: `let temperature = 34;

if (temperature > 30) {
  sceneAPI.setColor("#ef4444");
  sceneAPI.setSize(1.7);
  console.log("Hot mode");
} else {
  sceneAPI.setColor("#38bdf8");
  sceneAPI.setSize(1.1);
  console.log("Cool mode");
}`,
      hint: {
        en: 'Test both temperature = 34 and temperature = 22 to verify both branches update the 3D cube.',
        km: 'សាកល្បងទាំង temperature = 34 និង temperature = 22 ដើម្បីផ្ទៀងផ្ទាត់ថាលក្ខខណ្ឌទាំងពីរដំណើរការត្រឹមត្រូវ។'
      }
    },
    visual3d: {
      mode: 'single-box',
      title: {
        en: '3D Visual Demo: Conditions Drive Visual State',
        km: 'ការបង្ហាញ 3D៖ លក្ខខណ្ឌគ្រប់គ្រងស្ថានភាពវត្ថុ 3D'
      },
      caption: {
        en: 'Powered by Three.js — change energy and click Run to watch your if / else logic update color and scale.',
        km: 'ដំណើរការដោយ Three.js — ប្តូរតម្លៃ energy រួចចុច Run ដើម្បីមើល if / else ប្តូរពណ៌ និងទំហំ។'
      }
    }
  },

  'stage-04': {
    id: 'stage-04',
    stageNumber: '04',
    category: 'fundamentals',
    duration: { en: '18 min', km: '១៨ នាទី' },
    title: {
      en: 'Stage 04: Loops',
      km: 'ដំណាក់កាលទី ០៤៖ រង្វិលជុំ (Loops)'
    },
    objectives: {
      en: [
        'Understand why loops eliminate repetitive code.',
        'Write a for loop with an initializer, condition, and step increment.',
        'Generate multiple 3D cubes along the X axis in a real Three.js scene.'
      ],
      km: [
        'យល់ពីមូលហេតុដែល Loop ជួយកាត់បន្ថយការសរសេរកូដដដែលៗ។',
        'សរសេរ for loop ដែលមានតម្លៃចាប់ផ្តើម លក្ខខណ្ឌបញ្ឈប់ និងការបន្ថែមជំហាន។',
        'បង្កើតគូប 3D ច្រើនតម្រៀបតាមអ័ក្ស X ក្នុងឈុត Three.js ពិតប្រាកដ។'
      ]
    },
    concept: {
      en: 'A loop repeats a block of code automatically until a condition becomes false. Instead of writing 5 separate commands to place 5 cubes in a 3D scene, a single for loop uses a counter variable (commonly named i) to calculate each position and create every cube cleanly.',
      km: 'Loop (រង្វិលជុំ) ដំណើរការប្លុកកូដដដែលៗដោយស្វ័យប្រវត្តិរហូតដល់លក្ខខណ្ឌក្លាយជាមិនពិត។ ជំនួសឱ្យការសរសេរកូដ ៥ ដងដើម្បីបង្កើតគូប 3D ៥ ដុំ អ្នកអាចប្រើ for loop តែមួយជាមួយអថេររាប់ (ជាទូទៅដាក់ឈ្មោះថា i) ដើម្បីគណនាទីតាំង និងបង្កើតគូបទាំងអស់យ៉ាងស្អាត។'
    },
    khmerExplanation:
      'រចនាសម្ព័ន្ធ for (let i = 0; i < 5; i++) មាន ៣ ផ្នែក៖ (១) let i = 0 ចាប់ផ្តើមរាប់ពី 0, (២) i < 5 នៅបន្តរត់ដរាបណា i តូចជាង 5, និង (៣) i++ បូក 1 រាល់ពេលចប់មួយជុំ។ ក្នុងឈុត 3D ខាងក្រោម ជុំនីមួយៗនឹងបង្កើតគូបថ្មីមួយនៅទីតាំង x ផ្សេងគ្នា។',
    terms: [
      {
        term: 'Loop',
        en: 'A control structure that repeats code while a condition remains true.',
        km: 'រចនាសម្ព័ន្ធបញ្ជាដែលដំណើរការកូដដដែលៗដរាបណាលក្ខខណ្ឌនៅពិត។'
      },
      {
        term: 'Iteration',
        en: 'One single pass through the body of a loop.',
        km: 'ការដំណើរការមួយជុំនៅក្នុង Loop។'
      },
      {
        term: 'Increment (i++)',
        en: 'Shorthand for i = i + 1, advancing the loop counter by 1.',
        km: 'ទម្រង់ខ្លីនៃ i = i + 1 សម្រាប់បន្ថែមតម្លៃអថេររាប់ម្តង ១។'
      },
      {
        term: 'Infinite Loop',
        en: 'A bug where the loop condition never becomes false.',
        km: 'កំហុសកូដដែលលក្ខខណ្ឌ Loop មិនចេះចប់ (ប្រព័ន្ធ Sandbox នឹងបញ្ឈប់វាដោយស្វ័យប្រវត្តិ)។'
      }
    ],
    syntax: `for (let i = 0; i < 5; i++) {
  console.log("Step:", i);
}`,
    starterCode: `// Try changing count (1 to 8) or spacing to see the Three.js row update!
const count = 5;
const spacing = 1.25;

sceneAPI.clearBoxes();

for (let i = 0; i < count; i++) {
  const x = (i - (count - 1) / 2) * spacing;
  const color = i % 2 === 0 ? "#6366f1" : "#22d3ee";

  sceneAPI.addBox(x, 0, 0, color, 0.85);
  console.log("Created box #" + (i + 1) + " at x =", x.toFixed(2));
}`,
    steps: {
      en: [
        'Line 5 clears any previous boxes from the Three.js scene.',
        'Line 7 starts a for loop with i = 0, running while i < count (5).',
        'Line 8 centers the row by computing each box X coordinate from i.',
        'Line 9 alternates between indigo and cyan using the remainder operator (%).',
        'Line 11 adds a real Three.js box at (x, 0, 0) on every iteration.'
      ],
      km: [
        'ជួរទី ៥ សម្អាតគូបចាស់ៗចេញពីឈុត Three.js។',
        'ជួរទី ៧ ចាប់ផ្តើម for loop ពី i = 0 ហើយរត់ដរាបណា i < count (5)។',
        'ជួរទី ៨ គណនាទីតាំងអ័ក្ស X របស់គូបនីមួយៗឱ្យនៅចំកណ្តាល។',
        'ជួរទី ៩ ប្តូរពណ៌ឆ្លាស់គ្នាដោយប្រើសញ្ញាសំណល់ (%)។',
        'ជួរទី ១១ បង្កើតគូប Three.js ពិតប្រាកដនៅទីតាំង (x, 0, 0) រាល់មួយជុំ។'
      ]
    },
    expectedOutput: `Created box #1 at x = -2.50
Created box #2 at x = -1.25
Created box #3 at x = 0.00
Created box #4 at x = 1.25
Created box #5 at x = 2.50`,
    mistakes: [
      {
        bad: 'for (let i = 0; i < 5; i--) {\n  console.log(i);\n}',
        good: 'for (let i = 0; i < 5; i++) {\n  console.log(i);\n}',
        explanation: {
          en: 'Using i-- makes i decrease forever (0, -1, -2...) so i < 5 is always true—causing an infinite loop.',
          km: 'ការប្រើ i-- ធ្វើឱ្យ i ថយចុះជារៀងរហូត ហើយ i < 5 ពិតជានិច្ច បង្កើតជា Infinite Loop។'
        }
      },
      {
        bad: 'for (let i = 1; i < 5; i++) // only 4 boxes',
        good: 'for (let i = 0; i < 5; i++) // 5 boxes',
        explanation: {
          en: 'Watch off-by-one counts: starting at 0 with i < 5 runs 5 times (0, 1, 2, 3, 4).',
          km: 'ប្រយ័ត្នចំនួនជុំលើស ឬខ្វះ ១៖ ចាប់ផ្តើមពី 0 ជាមួយ i < 5 នឹងរត់ ៥ ដង (0, 1, 2, 3, 4)។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Use a for loop to build a 3D staircase of 5 boxes where both x and y increase on each step (e.g., y = i * 0.45).',
        km: 'ប្រើ for loop ដើម្បីបង្កើតជណ្តើរគូប 3D ចំនួន ៥ ដុំ ដែលទាំងទីតាំង x និង y កើនឡើងតាមជំហាននីមួយៗ (ឧទាហរណ៍ y = i * 0.45)។'
      },
      starterCode: `sceneAPI.clearBoxes();

for (let i = 0; i < 5; i++) {
  const x = (i - 2) * 1.1;
  const y = i * 0.45 - 0.8;
  sceneAPI.addBox(x, y, 0, "#10b981", 0.75);
  console.log("Step", i + 1, "-> y:", y.toFixed(2));
}`,
      hint: {
        en: 'Multiply i by a vertical step like 0.45 for the y argument in sceneAPI.addBox(x, y, z, color, size).',
        km: 'គុណ i ជាមួយជំហានកម្ពស់ដូចជា 0.45 សម្រាប់តម្លៃ y ក្នុង sceneAPI.addBox(x, y, z, color, size)។'
      }
    },
    visual3d: {
      mode: 'multi-box',
      title: {
        en: '3D Visual Demo: Loops Generate Multiple 3D Objects',
        km: 'ការបង្ហាញ 3D៖ Loop បង្កើតវត្ថុ 3D ច្រើនដង'
      },
      caption: {
        en: 'Powered by Three.js — modify count, spacing, or y height inside your loop and click Run.',
        km: 'ដំណើរការដោយ Three.js — កែប្រែ count, spacing ឬកម្ពស់ y ក្នុង Loop រួចចុច Run។'
      }
    }
  }
};
