/**
 * Visual Code Explanation Traces for Stage 01 – Stage 04.
 * Each step highlights a line from the lesson starter code, displays active variable values,
 * and explains what happens in both English and Khmer.
 */

export const VISUAL_STEPS_STAGE_01_04 = {
  'stage-01': [
    {
      line: '1–2',
      code: '// Welcome to JavaScript!',
      vars: {},
      en: 'JavaScript skips comment lines starting with //. They are notes for humans only.',
      km: 'JavaScript រំលងជួរ Comment ដែលផ្តើមដោយ // ព្រោះវាជាកំណត់ចំណាំសម្រាប់មនុស្សអានប៉ុណ្ណោះ។'
    },
    {
      line: '4',
      code: 'console.log("Hello, JS3D Studio!");',
      vars: { consoleOutput: '"Hello, JS3D Studio!"' },
      en: 'Prints the first string message directly to the Console Output panel.',
      km: 'បង្ហាញសារអក្សរទី ១ ចេញមកក្នុងផ្ទាំង Console Output។'
    },
    {
      line: '5',
      code: 'console.log("Learning JavaScript step by step.");',
      vars: { consoleOutput: '"Learning JavaScript step by step."' },
      en: 'Execution moves top to bottom and prints the second line.',
      km: 'កូដដំណើរការពីលើចុះក្រោម ហើយបង្ហាញជួរទី ២ បន្ទាប់។'
    },
    {
      line: '6',
      code: 'console.log("2 + 3 =", 2 + 3);',
      vars: { expression: '2 + 3 → 5', consoleOutput: '"2 + 3 =" 5' },
      en: 'JavaScript evaluates the math expression 2 + 3 into 5 first, then logs both values.',
      km: 'JavaScript គណនា 2 + 3 ឱ្យបាន 5 ជាមុនសិន រួចទើបបង្ហាញទាំងអក្សរ និងលទ្ធផល 5។'
    }
  ],

  'stage-02': [
    {
      line: '2',
      code: 'const boxColor = "#22d3ee";',
      vars: { boxColor: '"#22d3ee" (String)' },
      en: 'Creates a constant variable boxColor holding a cyan hex color String.',
      km: 'បង្កើតអថេរថេរ boxColor ដែលផ្ទុកកូដពណ៌ជា String ("#22d3ee")។'
    },
    {
      line: '3',
      code: 'let boxSize = 1.4;',
      vars: { boxColor: '"#22d3ee"', boxSize: '1.4 (Number)' },
      en: 'Creates a changeable Number variable boxSize to store the cube scale.',
      km: 'បង្កើតអថេរប្រភេទ Number ឈ្មោះ boxSize ស្មើ 1.4 សម្រាប់កំណត់ទំហំគូប។'
    },
    {
      line: '4',
      code: 'let isWireframe = false;',
      vars: { boxColor: '"#22d3ee"', boxSize: '1.4', isWireframe: 'false (Boolean)' },
      en: 'Stores a Boolean switch (false) so the cube renders as a solid surface.',
      km: 'រក្សាទុកតម្លៃ Boolean (false) ដើម្បីឱ្យគូបបង្ហាញជាផ្ទៃពេញ មិនមែនខ្សែគ្រោងទេ។'
    },
    {
      line: '6–8',
      code: 'console.log("Color:", boxColor, "| Type:", typeof boxColor);',
      vars: { boxColor: '"#22d3ee"', boxSize: '1.4', isWireframe: 'false' },
      en: 'Logs each variable value and checks its data type with typeof.',
      km: 'បង្ហាញតម្លៃអថេរនីមួយៗ និងប្រភេទទិន្នន័យរបស់វាក្នុង Console ដោយប្រើ typeof។'
    },
    {
      line: '11–13',
      code: 'sceneAPI.setColor(boxColor); sceneAPI.setSize(boxSize);',
      vars: { boxColor: '"#22d3ee"', boxSize: '1.4', isWireframe: 'false', mesh3D: 'Updated' },
      en: 'Sends your variable values to Three.js so the 3D cube updates color, scale, and material.',
      km: 'បញ្ជូនតម្លៃអថេរទៅ Three.js ដើម្បីធ្វើបច្ចុប្បន្នភាពពណ៌ ទំហំ និងផ្ទៃគូប 3D ផ្ទាល់។'
    }
  ],

  'stage-03': [
    {
      line: '2–3',
      code: 'let energy = 85; let scale = 1.0;',
      vars: { energy: '85', scale: '1.0' },
      en: 'Initializes energy to 85 and sets a default scale of 1.0.',
      km: 'កំណត់តម្លៃដំបូង energy ស្មើ 85 និង scale ស្មើ 1.0។'
    },
    {
      line: '5',
      code: 'if (energy >= 80)',
      vars: { energy: '85', 'energy >= 80': 'true' },
      en: 'Compares 85 >= 80. Because the result is true, JavaScript enters the first branch.',
      km: 'ប្រៀបធៀប 85 >= 80។ ដោយសារលទ្ធផលពិត (true) JavaScript ចូលដំណើរការប្លុកទី ១។'
    },
    {
      line: '6–8',
      code: 'scale = 1.8; sceneAPI.setColor("#10b981");',
      vars: { energy: '85', scale: '1.8', cubeColor: '"#10b981"' },
      en: 'Updates scale to 1.8, turns the 3D cube emerald green, and logs High Energy.',
      km: 'ប្តូរ scale ទៅ 1.8 ដាក់ពណ៌គូប 3D ជាពណ៌បៃតង ហើយបង្ហាញសារ High Energy។'
    },
    {
      line: '9–17',
      code: 'else if (...) / else { ... }',
      vars: { energy: '85', scale: '1.8', skippedBranches: 'else if, else' },
      en: 'Skips the else if and else blocks because the first condition already matched.',
      km: 'រំលងប្លុក else if និង else ទាំងអស់ ព្រោះលក្ខខណ្ឌដំបូងបានពិតរួចហើយ។'
    },
    {
      line: '19–20',
      code: 'sceneAPI.setSize(scale); console.log("Applied 3D scale:", scale);',
      vars: { energy: '85', scale: '1.8', mesh3D: 'Scale 1.8' },
      en: 'Applies the updated scale (1.8) to the Three.js cube and prints the result.',
      km: 'យកតម្លៃ scale ថ្មី (1.8) ទៅពង្រីកគូប Three.js និងបង្ហាញលទ្ធផលក្នុង Console។'
    }
  ],

  'stage-04': [
    {
      line: '2–3',
      code: 'const count = 5; const spacing = 1.25;',
      vars: { count: '5', spacing: '1.25' },
      en: 'Sets how many cubes to build (5) and the distance between each cube (1.25 units).',
      km: 'កំណត់ចំនួនគូបត្រូវបង្កើត (5) និងចម្ងាយរវាងគូបនីមួយៗ (1.25)។'
    },
    {
      line: '5',
      code: 'sceneAPI.clearBoxes();',
      vars: { count: '5', spacing: '1.25', boxesInScene: '0' },
      en: 'Clears existing boxes from the 3D scene so the loop starts with a clean stage.',
      km: 'សម្អាតគូបចាស់ៗចេញពីឈុត 3D ដើម្បីឱ្យ Loop ចាប់ផ្តើមលើផ្ទៃស្អាត។'
    },
    {
      line: '7–11 (i = 0)',
      code: 'const x = (0 - 2) * 1.25; sceneAPI.addBox(-2.5, 0, 0, "#6366f1", 0.85);',
      vars: { i: '0', 'i < 5': 'true', x: '-2.50', color: '"#6366f1"', boxesInScene: '1' },
      en: 'Iteration 1: i is 0 (even), so it places an indigo cube at x = -2.50.',
      km: 'ជុំទី ១៖ i ស្មើ 0 (លេខគូ) បង្កើតគូបពណ៌ indigo នៅទីតាំង x = -2.50។'
    },
    {
      line: '7–11 (i = 1)',
      code: 'const x = (1 - 2) * 1.25; sceneAPI.addBox(-1.25, 0, 0, "#22d3ee", 0.85);',
      vars: { i: '1', 'i < 5': 'true', x: '-1.25', color: '"#22d3ee"', boxesInScene: '2' },
      en: 'Iteration 2: i++ increments i to 1 (odd), placing a cyan cube at x = -1.25.',
      km: 'ជុំទី ២៖ i++ បូក i ដល់ 1 (លេខសេស) បង្កើតគូបពណ៌ cyan នៅទីតាំង x = -1.25។'
    },
    {
      line: '7–11 (i = 2..4)',
      code: 'i = 2 (x = 0.00), i = 3 (x = 1.25), i = 4 (x = 2.50)',
      vars: { i: '4', 'i < 5': 'true', x: '2.50', boxesInScene: '5' },
      en: 'The loop repeats for i = 2, 3, and 4, completing a centered row of 5 alternating 3D cubes.',
      km: 'Loop បន្តរត់សម្រាប់ i = 2, 3 និង 4 បង្កើតបានជួរគូប 3D ចំនួន ៥ នៅចំកណ្តាល។'
    },
    {
      line: '7 (Exit)',
      code: 'i++ -> i = 5 -> (5 < 5) is false',
      vars: { i: '5', 'i < 5': 'false', boxesInScene: '5' },
      en: 'When i reaches 5, the condition i < 5 becomes false and the loop stops cleanly.',
      km: 'ពេល i ឡើងដល់ 5 លក្ខខណ្ឌ i < 5 ក្លាយជាមិនពិត ហើយ Loop បញ្ឈប់ដោយសុវត្ថិភាព។'
    }
  ]
};
