/**
 * Stage 08–10 Lesson Data Module (Phase 3C — Milestone 3C.1)
 * Currently implements:
 *  - stage-08: Strings (21-topic complete bilingual guide + Interactive String Visualizer + 3D Character Blocks Sync)
 *
 * Stages 09–10 remain locked in curriculum.js until subsequent Phase 3C milestones.
 */

export const LESSONS = {
  'stage-08': {
    id: 'stage-08',
    stageNumber: '08',
    category: 'data',
    dataVisualizer: 'string',
    duration: { en: '26 min', km: '២៦ នាទី' },
    title: {
      en: 'Stage 08: Strings',
      km: 'ដំណាក់កាលទី ០៨៖ ខ្សែអក្សរ (Strings)'
    },
    objectives: {
      en: [
        'Create Strings using single quotes, double quotes, and backtick Template Literals with ${expression} interpolation.',
        'Inspect .length and read characters safely with bracket indexing, at(), and charAt().',
        'Search, slice, clean, replace, and split text with includes(), startsWith(), endsWith(), indexOf(), slice(), trim(), replaceAll(), and split().',
        'Understand String immutability and synchronize live Strings with the Interactive String Visualizer and Three.js 3D character blocks.'
      ],
      km: [
        'បង្កើត String ដោយប្រើសញ្ញាដកស្រង់ទោល ទ្វេ និង Template Literals (`...`) ជាមួយ ${expression}។',
        'ពិនិត្យប្រវែង .length និងអានតួអក្សរដោយសុវត្ថិភាពតាមរយៈ Index, at() និង charAt()។',
        'ស្វែងរក កាត់ សម្អាត ជំនួស និងបំបែកអក្សរដោយប្រើ includes(), startsWith(), endsWith(), indexOf(), slice(), trim(), replaceAll() និង split()។',
        'យល់ដឹងពីលក្ខណៈ Immutable របស់ String និងភ្ជាប់ផ្ទាល់ទៅកាន់ Interactive String Visualizer និងដុំតួអក្សរ 3D ក្នុង Three.js។'
      ]
    },
    concept: {
      en: 'A String is a sequence of characters wrapped in single quotes (\'...\'), double quotes ("..."), or backticks (`...`). Every character has a 0-based index, spaces count toward .length, and Strings are immutable — every method like trim(), toUpperCase(), or replace() returns a brand-new string instead of editing the original. Nearly every real web feature relies on strings: cleaning usernames, validating search queries, formatting product labels, building HTML cards, and labeling 3D scenes in Three.js.',
      km: 'String គឺជាលំដាប់តួអក្សរដែលស្ថិតក្នុងសញ្ញាដកស្រង់ទោល (\'...\'), ទ្វេ ("...") ឬ Backticks (`...`)។ តួអក្សរនីមួយៗមានលេខរៀងចាប់ពី 0, ដកឃ្លាក៏រាប់បញ្ចូលក្នុង .length ដែរ ហើយ String មានលក្ខណៈ Immutable (មិនអាចកែផ្ទាល់) — ដូច្នេះ Method ដូចជា trim(), toUpperCase() ឬ replace() តែងតែបង្កើត និងត្រឡប់ String ថ្មីមួយ។ ស្ទើរតែគ្រប់មុខងារលើគេហទំព័រសុទ្ធតែប្រើអក្សរ៖ សម្អាត Username ផ្ទៀងផ្ទាត់ពាក្យស្វែងរក រៀបចំឈ្មោះផលិតផល និងដាក់ស្លាកវត្ថុ 3D ក្នុង Three.js។'
    },
    khmerExplanation:
      'សូមគិតថា String ដូចជាជួរដុំអក្សរដែលមានលេខរៀង [0], [1], [2]... ជាប់ៗគ្នា រួមទាំងដកឃ្លា (␣) ផងដែរ។ ភាពខុសគ្នាសំខាន់ពី Array គឺ String ជាទិន្នន័យ Immutable — អ្នកមិនអាចប្តូរតួអក្សរមួយក្នុង String ដើមផ្ទាល់បានទេ តែរាល់ Method ដូចជា trim(), replace() ឬ toUpperCase() នឹងបង្កើត String ថ្មីមួយឱ្យអ្នករក្សាទុក។ សាកល្បងចុចលើ String Visualizer ខាងក្រោម ហើយមើលដុំតួអក្សរ 3D ផ្លាស់ប្តូរតាមភ្លាមៗ!',
    terms: [
      {
        term: 'String & .length',
        en: 'An ordered sequence of characters (letters, digits, spaces, symbols) where .length counts every character including spaces.',
        km: 'លំដាប់តួអក្សរ (អក្សរ លេខ ដកឃ្លា និមិត្តសញ្ញា) ដែល .length រាប់គ្រប់តួអក្សរទាំងអស់ រួមទាំងដកឃ្លា។'
      },
      {
        term: 'Immutability',
        en: 'Strings cannot be changed in place — methods like trim() and replace() always return a new string.',
        km: 'String មិនអាចកែផ្ទាល់បានទេ — Method ដូចជា trim() និង replace() តែងតែបង្កើត និងត្រឡប់ String ថ្មី។'
      },
      {
        term: 'Template Literal (`...`)',
        en: 'Backtick strings that support multi-line text and embedded JavaScript expressions via ${expression}.',
        km: 'ខ្សែអក្សរប្រើ Backticks ដែលអាចសរសេរច្រើនបន្ទាត់ និងបញ្ចូលអថេរ ឬការគណនាក្នុង ${expression}។'
      },
      {
        term: 'at() & slice()',
        en: 'Modern indexing and extraction methods that support negative indices counting from the end of the string.',
        km: 'Method អាន និងកាត់អក្សរទំនើប ដែលគាំទ្រលេខរៀងអវិជ្ជមានរាប់ពីខាងចុង String។'
      },
      {
        term: 'includes() & indexOf()',
        en: 'Case-sensitive search methods: includes() returns true/false, while indexOf() returns the matching index or -1.',
        km: 'Method ស្វែងរកប្រកាន់អក្សរធំ-តូច៖ includes() ត្រឡប់ true/false ចំណែក indexOf() ត្រឡប់លេខរៀង ឬ -1។'
      },
      {
        term: 'split() & replaceAll()',
        en: 'split() breaks a string into an Array by a separator; replaceAll() substitutes every matching substring.',
        km: 'split() បំបែក String ទៅជា Array តាមសញ្ញាបំបែក ចំណែក replaceAll() ជំនួសរាល់ពាក្យដែលត្រូវគ្នាទាំងអស់។'
      }
    ],
    syntax: `// 1. Create & clean text (immutable -> store the returned string!)
const raw = "  JS3D Studio  ";
const clean = raw.trim();                    // "JS3D Studio"
const upper = clean.toUpperCase();           // "JS3D STUDIO"

// 2. Inspect, search, slice & split
clean.length;                                // 11
clean.at(-1);                                // "o"
clean.includes("JS3D");                      // true
clean.slice(0, 4);                           // "JS3D"
clean.replace("Studio", "Lab");              // "JS3D Lab"
clean.split(" ");                            // ["JS3D", "Studio"]

// 3. Template Literal with expression
const badge = \`Project: \${clean} (\${clean.length} chars)\`;`,
    starterCode: `// Stage 08: Strings + Live 3D Character Blocks
const rawTitle = "  JS3D Studio  ";
const cleanTitle = rawTitle.trim();
const updated = cleanTitle.replace("Studio", "Lab");
const firstWord = updated.slice(0, 4);
const hasJS = updated.toLowerCase().includes("js3d");
const words = updated.split(" ");

console.log("Raw length:", rawTitle.length);
console.log("Clean:", cleanTitle, "| length:", cleanTitle.length);
console.log("Updated:", updated);
console.log("Slice(0,4):", firstWord, "| hasJS:", hasJS);
console.log("Words:", JSON.stringify(words));

// Send the string to the 3D character blocks & String Visualizer!
// Highlight indices 0..3 ("JS3D")
sceneAPI.syncString(updated, [0, 1, 2, 3]);`,
    expectedOutput: `Raw length: 15
Clean: JS3D Studio | length: 11
Updated: JS3D Lab
Slice(0,4): JS3D | hasJS: true
Words: ["JS3D","Lab"]`,
    steps: {
      en: [
        'Start with rawTitle = "  JS3D Studio  ". Its .length is 15 because the 2 leading and 2 trailing spaces count as characters.',
        'Call rawTitle.trim() to remove outer spaces and store the new string "JS3D Studio" (length 11) in cleanTitle.',
        'Call cleanTitle.replace("Studio", "Lab") to create "JS3D Lab" without changing cleanTitle.',
        'Use slice(0, 4) to extract "JS3D" (indices 0, 1, 2, 3 — index 4 is excluded) and toLowerCase().includes("js3d") for a case-insensitive check.',
        'Use split(" ") to break the sentence into an array of words ["JS3D", "Lab"].',
        'Call sceneAPI.syncString(updated, [0, 1, 2, 3]) to render each character as a labeled 3D block and highlight "JS3D".'
      ],
      km: [
        'ចាប់ផ្តើមពី rawTitle = "  JS3D Studio  " ដែលមាន .length ស្មើ 15 ព្រោះដកឃ្លាខាងដើម 2 និងខាងចុង 2 ក៏រាប់ជាតួអក្សរដែរ។',
        'ហៅ rawTitle.trim() ដើម្បីលុបដកឃ្លាខាងក្រៅ ហើយរក្សាទុក String ថ្មី "JS3D Studio" (ប្រវែង 11) ក្នុង cleanTitle។',
        'ហៅ cleanTitle.replace("Studio", "Lab") ដើម្បីបង្កើត "JS3D Lab" ដោយមិនកែប្រែ cleanTitle ដើម។',
        'ប្រើ slice(0, 4) ដើម្បីកាត់យក "JS3D" (លេខរៀង 0, 1, 2, 3 — មិនរាប់ 4) និងប្រើ toLowerCase().includes("js3d") សម្រាប់ស្វែងរកមិនប្រកាន់អក្សរធំ-តូច។',
        'ប្រើ split(" ") ដើម្បីបំបែកពាក្យទៅជា Array ["JS3D", "Lab"]។',
        'ហៅ sceneAPI.syncString(updated, [0, 1, 2, 3]) ដើម្បីបង្ហាញតួអក្សរនីមួយៗជាដុំ 3D មានស្លាកលេខរៀង និងបន្លិចពាក្យ "JS3D"។'
      ]
    },
    mistakes: [
      {
        bad: `let name = "  dara  ";
name.trim(); // Result is thrown away!
console.log(name); // Still "  dara  "`,
        good: `let name = "  dara  ";
name = name.trim(); // Save the new string
console.log(name); // "dara"`,
        explanation: {
          en: 'Strings are immutable! Calling trim(), toUpperCase(), or replace() never edits the original variable unless you assign the returned string.',
          km: 'String មិនអាចកែផ្ទាល់បានទេ (Immutable)! ការហៅ trim(), toUpperCase() ឬ replace() មិនកែអថេរដើមឡើយ លុះត្រាតែអ្នករក្សាទុកតម្លៃថ្មីដែលវាត្រឡប់។'
        }
      },
      {
        bad: `const msg = "Hello JS";
console.log(msg.includes("hello")); // false!`,
        good: `const msg = "Hello JS";
console.log(msg.toLowerCase().includes("hello")); // true`,
        explanation: {
          en: 'String searches (includes, indexOf, startsWith, endsWith) are case-sensitive. Normalize both sides with toLowerCase() when matching user search input.',
          km: 'ការស្វែងរកក្នុង String (includes, indexOf, startsWith, endsWith) ប្រកាន់អក្សរធំ-តូច។ គួរបម្លែងជា toLowerCase() ទាំងសងខាងពេលស្វែងរកពាក្យដែលអ្នកប្រើវាយ។'
        }
      },
      {
        bad: `const label = "Cube";
label[0] = "T"; // Silently fails (or throws in strict mode)!`,
        good: `const label = "Cube";
const fixed = "T" + label.slice(1); // "Tube"`,
        explanation: {
          en: 'You cannot assign a character by index because Strings are immutable. Build a new string using slice(), replace(), or Template Literals instead.',
          km: 'អ្នកមិនអាចប្តូរតួអក្សរតាមលេខរៀង (label[0] = "T") បានទេ ព្រោះ String ជា Immutable។ ត្រូវបង្កើត String ថ្មីដោយប្រើ slice(), replace() ឬ Template Literals ជំនួសវិញ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Clean the raw product label "  pro 3d cube  ": trim spaces, replace "cube" with "sphere", convert to uppercase, log the final string and its length, and call sceneAPI.syncString(finalLabel).',
        km: 'សម្អាតស្លាកទំនិញ "  pro 3d cube  "៖ លុបដកឃ្លាខាងក្រៅដោយ trim(), ជំនួស "cube" ដោយ "sphere", បម្លែងជាអក្សរធំ (toUpperCase), បង្ហាញលទ្ធផល និងប្រវែង រួចហៅ sceneAPI.syncString(finalLabel)។'
      },
      hint: {
        en: 'Chain methods step by step: raw.trim().replace("cube", "sphere").toUpperCase(), then pass it to sceneAPI.syncString(finalLabel).',
        km: 'ភ្ជាប់ Method ជាជំហានៗ៖ raw.trim().replace("cube", "sphere").toUpperCase() រួចបញ្ជូនទៅ sceneAPI.syncString(finalLabel)។'
      },
      starterCode: `const raw = "  pro 3d cube  ";

// TODO 1: trim(), replace "cube" with "sphere", and convert to uppercase
const finalLabel = raw;

// TODO 2: log finalLabel and its length
console.log("Label:", finalLabel);
console.log("Length:", finalLabel.length);

// TODO 3: sync to the 3D character blocks
sceneAPI.syncString(finalLabel);`,
      modelSolution: {
        code: `const raw = "  pro 3d cube  ";

const finalLabel = raw.trim().replace("cube", "sphere").toUpperCase();

console.log("Label:", finalLabel);
console.log("Length:", finalLabel.length);

sceneAPI.syncString(finalLabel, [0, 1, 2]);`,
        explanation: {
          en: 'Because Strings are immutable, each method returns a new string that feeds directly into the next: trim() removes outer spaces, replace("cube", "sphere") updates the shape name, and toUpperCase() formats the final 13-character label "PRO 3D SPHERE".',
          km: 'ដោយសារ String ជា Immutable រាល់ Method ត្រឡប់ String ថ្មីបន្តគ្នា៖ trim() លុបដកឃ្លាខាងក្រៅ, replace("cube", "sphere") ប្តូរឈ្មោះរូបរាង និង toUpperCase() បម្លែងជា "PRO 3D SPHERE" ប្រវែង 13 តួអក្សរ។'
        }
      }
    },
    visual3d: {
      mode: 'string-blocks',
      title: {
        en: '3D Character Blocks (Live String Sync)',
        km: 'ដុំតួអក្សរ 3D (ភ្ជាប់ផ្ទាល់ជាមួយ String)'
      },
      caption: {
        en: 'Every character in your string becomes a labeled 3D block [index] + char. Highlighted characters rise in green when you search, slice, or run sceneAPI.syncString().',
        km: 'តួអក្សរនីមួយៗក្នុង String ក្លាយជាដុំ 3D មានស្លាក [លេខរៀង] + តួអក្សរ។ តួអក្សរដែលត្រូវបានជ្រើស ឬរកឃើញ នឹងលោតឡើងពណ៌បៃតងពេលអ្នកសាកល្បង Visualizer ឬដំណើរការ sceneAPI.syncString()។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'What is a String?', km: '០១. តើ String ជាអ្វី?' },
        terms: ['String', 'primitive', 'characters'],
        explanation: {
          en: 'A String is a primitive data type used to store text — letters, numbers as text, spaces, punctuation, and emoji — in an ordered sequence.',
          km: 'String គឺជាប្រភេទទិន្នន័យមូលដ្ឋាន (Primitive) សម្រាប់ផ្ទុកអក្សរ — រួមមានតួអក្សរ លេខជាអក្សរ ដកឃ្លា សញ្ញាវណ្ណយុត្តិ និង Emoji តាមលំដាប់។'
        },
        syntax: `const greeting = "Hello Cambodia";
console.log(typeof greeting);`,
        output: `string`,
        useCase: {
          en: 'Storing user names, chat messages, product titles, and status labels.',
          km: 'ផ្ទុកឈ្មោះអ្នកប្រើ សារជជែក ឈ្មោះផលិតផល និងស្លាកស្ថានភាព។'
        },
        mistake: {
          bad: `const code = 007; // Number -> 7`,
          good: `const code = "007"; // Keeps leading zeros`
        },
        exercise: {
          en: 'Create a string variable storing your favorite 3D shape name and log typeof it.',
          km: 'បង្កើតអថេរ String ផ្ទុកឈ្មោះរូបរាង 3D ដែលអ្នកចូលចិត្ត រួច log ប្រភេទ typeof របស់វា។'
        }
      },
      {
        num: '02',
        title: { en: 'Creating Strings', km: '០២. ការបង្កើត Strings' },
        terms: ['literal', 'String()'],
        explanation: {
          en: 'Create strings using string literals (quotes) or convert other values to text with String(value). Prefer literals over new String().',
          km: 'បង្កើត String ដោយប្រើសញ្ញាដកស្រង់ (Literal) ឬបម្លែងតម្លៃផ្សេងទៅជាអក្សរដោយ String(value)។ គួរជៀសវាង new String() ព្រោះវាបង្កើត Object។'
        },
        syntax: `const name = "Sokha";
const scoreText = String(95);
console.log(name, scoreText);`,
        output: `Sokha 95`,
        useCase: {
          en: 'Converting numeric IDs or prices into displayable text strings.',
          km: 'បម្លែងលេខសម្គាល់ (ID) ឬតម្លៃជាលេខទៅជាអក្សរសម្រាប់បង្ហាញលើអេក្រង់។'
        },
        mistake: {
          bad: `const s = new String("Hi"); // typeof is "object"`,
          good: `const s = "Hi"; // typeof is "string"`
        },
        exercise: {
          en: 'Convert the number 2026 into a string using String() and log its typeof.',
          km: 'បម្លែងលេខ 2026 ទៅជា String ដោយប្រើ String() រួច log typeof របស់វា។'
        }
      },
      {
        num: '03',
        title: { en: 'Single Quotes, Double Quotes & Template Literals', km: '០៣. សញ្ញាដកស្រង់ទោល ទ្វេ និង Template Literals' },
        terms: ["'...'", '"..."', '`...`'],
        explanation: {
          en: 'Single and double quotes work identically for single-line text. Backticks (`...`) create Template Literals that support multi-line text and ${expression} interpolation.',
          km: 'សញ្ញាដកស្រង់ទោល និងទ្វេដំណើរការដូចគ្នាសម្រាប់អក្សរ 1 បន្ទាត់។ Backticks (`...`) បង្កើត Template Literals ដែលអាចសរសេរច្រើនបន្ទាត់ និងដាក់ ${expression} ខាងក្នុងបាន។'
        },
        syntax: `const a = 'Single';
const b = "It's easy";
const c = \`Hello \${a}\`;
console.log(b, "|", c);`,
        output: `It's easy | Hello Single`,
        useCase: {
          en: 'Using double quotes around contractions ("It\'s") and backticks for dynamic UI messages.',
          km: 'ប្រើសញ្ញាទ្វេពេលមានសញ្ញា \' ខាងក្នុង ("It\'s") និងប្រើ Backticks សម្រាប់សារដែលមានអថេរ។'
        },
        mistake: {
          bad: `const msg = "Hello \${name}"; // Prints literal \${name}`,
          good: `const msg = \`Hello \${name}\`; // Evaluates variable`
        },
        exercise: {
          en: 'Write a Template Literal greeting that inserts a city variable inside backticks.',
          km: 'សរសេរសារស្វាគមន៍ដោយប្រើ Template Literal ដែលដាក់អថេរឈ្មោះទីក្រុងក្នុង Backticks។'
        }
      },
      {
        num: '04',
        title: { en: 'String Length', km: '០៤. ប្រវែង String (.length)' },
        terms: ['.length', 'whitespace'],
        explanation: {
          en: 'The .length property returns the total number of characters in a string, including spaces and punctuation. Note: .length is a property, not a function.',
          km: 'លក្ខណៈសម្បត្តិ .length ត្រឡប់ចំនួនតួអក្សរសរុបក្នុង String រួមទាំងដកឃ្លា និងសញ្ញាវណ្ណយុត្តិ។ ចំណាំ៖ .length ជា Property មិនមានវង់ក្រចក () ទេ។'
        },
        syntax: `const word = "JS 3D";
console.log(word.length);`,
        output: `5`,
        useCase: {
          en: 'Checking password minimum length or enforcing character limits on comments.',
          km: 'ពិនិត្យប្រវែងពាក្យសម្ងាត់អប្បបរមា ឬកំណត់ដែនតួអក្សរលើប្រអប់មតិយោបល់។'
        },
        mistake: {
          bad: `word.length(); // TypeError: not a function`,
          good: `word.length;   // 5`
        },
        exercise: {
          en: 'Log the .length of "  hi  " and notice how spaces increase the count.',
          km: 'Log តម្លៃ .length របស់ "  hi  " ហើយសង្កេតមើលថាដកឃ្លាក៏ត្រូវបានរាប់ដែរ។'
        }
      },
      {
        num: '05',
        title: { en: 'Accessing Characters with Index', km: '០៥. ចូលអានតួអក្សរតាមលេខរៀង (Index)' },
        terms: ['str[0]', '0-based'],
        explanation: {
          en: 'Strings are 0-indexed: str[0] is the first character and str[str.length - 1] is the last character. Reading past the end returns undefined.',
          km: 'String រាប់លេខរៀងចាប់ពី 0៖ str[0] ជាតួអក្សរទីមួយ ហើយ str[str.length - 1] ជាតួអក្សរចុងក្រោយ។ បើអានលើសប្រវែង វាត្រឡប់ undefined។'
        },
        syntax: `const lang = "JS3D";
console.log(lang[0], lang[lang.length - 1]);`,
        output: `J D`,
        useCase: {
          en: 'Extracting initials from a user\'s first and last name for avatar badges.',
          km: 'ដកស្រង់អក្សរកាត់ដំបូងនៃឈ្មោះអ្នកប្រើ សម្រាប់បង្ហាញលើ Avatar។'
        },
        mistake: {
          bad: `lang[lang.length]; // undefined (off-by-one!)`,
          good: `lang[lang.length - 1]; // "D"`
        },
        exercise: {
          en: 'Read the first and last character of "Cambodia" using bracket notation.',
          km: 'អានតួអក្សរទីមួយ និងចុងក្រោយនៃពាក្យ "Cambodia" ដោយប្រើវង់ក្រចកជ្រុង []។'
        }
      },
      {
        num: '06',
        title: { en: 'at()', km: '០៦. Method at()' },
        terms: ['.at()', 'negative index'],
        explanation: {
          en: 'at(index) reads a character at a positive or negative index. at(-1) cleanly returns the last character without writing str[str.length - 1].',
          km: 'at(index) អានតួអក្សរតាមលេខរៀងវិជ្ជមាន ឬអវិជ្ជមាន។ at(-1) ងាយស្រួលអានតួអក្សរចុងក្រោយ ដោយមិនបាច់សរសេរ str[str.length - 1]។'
        },
        syntax: `const code = "STUDIO";
console.log(code.at(0), code.at(-1), code.at(-2));`,
        output: `S O I`,
        useCase: {
          en: 'Checking the last character of a URL path (like a trailing "/").',
          km: 'ពិនិត្យតួអក្សរចុងក្រោយនៃ URL (ដូចជាសញ្ញា "/" ខាងចុង)។'
        },
        mistake: {
          bad: `code[-1]; // undefined (brackets don't support negative)`,
          good: `code.at(-1); // "O"`
        },
        exercise: {
          en: 'Use at(-1) and at(-3) on "JavaScript" to inspect characters from the end.',
          km: 'ប្រើ at(-1) និង at(-3) លើពាក្យ "JavaScript" ដើម្បីអានតួអក្សរពីខាងចុង។'
        }
      },
      {
        num: '07',
        title: { en: 'charAt()', km: '០៧. Method charAt()' },
        terms: ['.charAt()'],
        explanation: {
          en: 'charAt(index) returns the character at a non-negative index, or an empty string "" (instead of undefined) if the index is out of range.',
          km: 'charAt(index) ត្រឡប់តួអក្សរនៅលេខរៀងវិជ្ជមាន ឬត្រឡប់ String ទទេ "" (ជំនួសឱ្យ undefined) បើលេខរៀងលើសដែនកំណត់។'
        },
        syntax: `const s = "Mesh";
console.log(s.charAt(1), JSON.stringify(s.charAt(99)));`,
        output: `e ""`,
        useCase: {
          en: 'Safely reading a character when you always want a string result rather than undefined.',
          km: 'អានតួអក្សរដោយសុវត្ថិភាព ពេលអ្នកចង់បានលទ្ធផលជា String ជានិច្ច មិនមែន undefined។'
        },
        mistake: {
          bad: `s.charAt(-1); // "" (does NOT read last char!)`,
          good: `s.at(-1);     // "h"`
        },
        exercise: {
          en: 'Compare s.charAt(10) and s[10] on "Cube" to see the difference.',
          km: 'ប្រៀបធៀប s.charAt(10) និង s[10] លើពាក្យ "Cube" ដើម្បីមើលភាពខុសគ្នា។'
        }
      },
      {
        num: '08',
        title: { en: 'includes()', km: '០៨. Method includes()' },
        terms: ['.includes()', 'boolean'],
        explanation: {
          en: 'includes(search) returns true if a string contains the given substring, otherwise false. It is case-sensitive.',
          km: 'includes(search) ត្រឡប់ true បើ String មានផ្ទុកពាក្យដែលស្វែងរក បើគ្មានត្រឡប់ false។ វាប្រកាន់អក្សរធំ និងអក្សរតូច។'
        },
        syntax: `const bio = "Learning 3D with JavaScript";
console.log(bio.includes("3D"), bio.includes("python"));`,
        output: `true false`,
        useCase: {
          en: 'Filtering search bars, checking whether an email contains "@", or detecting keywords.',
          km: 'តម្រងប្រអប់ស្វែងរក ពិនិត្យមើលថាអ៊ីមែលមាន "@" ឬរកពាក្យគន្លឹះក្នុងអត្ថបទ។'
        },
        mistake: {
          bad: `bio.includes("javascript"); // false (case mismatch)`,
          good: `bio.toLowerCase().includes("javascript"); // true`
        },
        exercise: {
          en: 'Check if "Three.js Studio" includes "studio" in a case-insensitive way.',
          km: 'ពិនិត្យមើលថា "Three.js Studio" មានពាក្យ "studio" ឬទេ ដោយមិនប្រកាន់អក្សរធំ-តូច។'
        }
      },
      {
        num: '09',
        title: { en: 'startsWith() & endsWith()', km: '០៩. Method startsWith() និង endsWith()' },
        terms: ['.startsWith()', '.endsWith()'],
        explanation: {
          en: 'startsWith(prefix) checks the beginning of a string, while endsWith(suffix) checks the end. Both return a boolean (true or false).',
          km: 'startsWith(prefix) ពិនិត្យផ្នែកខាងដើមនៃ String ចំណែក endsWith(suffix) ពិនិត្យផ្នែកខាងចុង។ ទាំងពីរត្រឡប់ true ឬ false។'
        },
        syntax: `const file = "model_hero.glb";
console.log(file.startsWith("model_"), file.endsWith(".glb"));`,
        output: `true true`,
        useCase: {
          en: 'Validating URLs ("https://"), phone prefixes ("+855"), and file extensions (".png", ".glb").',
          km: 'ផ្ទៀងផ្ទាត់ URL ("https://"), លេខកូដប្រទេស ("+855") និងកន្ទុយឯកសារ (".png", ".glb")។'
        },
        mistake: {
          bad: `" https://a.com".startsWith("https://"); // false (space!)`,
          good: `" https://a.com".trim().startsWith("https://"); // true`
        },
        exercise: {
          en: 'Check if "avatar.png" ends with ".png" and if "https://js3d.dev" starts with "https://".',
          km: 'ពិនិត្យថា "avatar.png" បញ្ចប់ដោយ ".png" និង "https://js3d.dev" ចាប់ផ្តើមដោយ "https://" ឬទេ។'
        }
      },
      {
        num: '10',
        title: { en: 'indexOf() & lastIndexOf()', km: '១០. Method indexOf() និង lastIndexOf()' },
        terms: ['.indexOf()', '.lastIndexOf()', '-1'],
        explanation: {
          en: 'indexOf(search) finds the first index of a substring; lastIndexOf(search) finds the last index. Both return -1 when not found.',
          km: 'indexOf(search) រកលេខរៀងទីតាំងដំបូងនៃពាក្យ ចំណែក lastIndexOf(search) រកលេខរៀងទីតាំងចុងក្រោយ។ បើរកមិនឃើញ ទាំងពីរត្រឡប់ -1។'
        },
        syntax: `const path = "js/data/app.js";
console.log(path.indexOf("js"), path.lastIndexOf("js"), path.indexOf("css"));`,
        output: `0 12 -1`,
        useCase: {
          en: 'Finding where the last "." appears in a filename to extract its file extension.',
          km: 'រកទីតាំងសញ្ញាចុច "." ចុងក្រោយក្នុងឈ្មោះឯកសារ ដើម្បីកាត់យកកន្ទុយឯកសារ។'
        },
        mistake: {
          bad: `if (path.indexOf("js")) { /* skips index 0 because 0 is falsy! */ }`,
          good: `if (path.indexOf("js") !== -1) { /* safe! */ }`
        },
        exercise: {
          en: 'Find the first and last position of "a" in "banana".',
          km: 'រកលេខរៀងដំបូង និងចុងក្រោយនៃអក្សរ "a" ក្នុងពាក្យ "banana"។'
        }
      },
      {
        num: '11',
        title: { en: 'slice() & substring()', km: '១១. Method slice() និង substring()' },
        terms: ['.slice()', '.substring()'],
        explanation: {
          en: 'Both extract text from start up to (but NOT including) end. Prefer slice() because it supports negative indices like slice(-4).',
          km: 'ទាំងពីរកាត់យកអក្សរពី start ដល់មុន end (មិនរាប់ end)។ គួរជ្រើសប្រើ slice() ព្រោះវាគាំទ្រលេខអវិជ្ជមានដូចជា slice(-4)។'
        },
        syntax: `const text = "JavaScript";
console.log(text.slice(0, 4), text.slice(-6), text.substring(4, 10));`,
        output: `Java Script Script`,
        useCase: {
          en: 'Creating short text previews ("Title..." with slice(0, 20)) or reading the last 4 digits of a code.',
          km: 'កាត់អត្ថបទខ្លីសម្រាប់បង្ហាញមុន (slice(0, 20)) ឬអានលេខ 4 ខ្ទង់ចុងក្រោយនៃកូដ។'
        },
        mistake: {
          bad: `text.slice(0, 3); // "Jav" — remember end index is excluded!`,
          good: `text.slice(0, 4); // "Java"`
        },
        exercise: {
          en: 'Extract "Studio" from "JS3D Studio" using slice().',
          km: 'កាត់យកពាក្យ "Studio" ពី "JS3D Studio" ដោយប្រើ slice()។'
        }
      },
      {
        num: '12',
        title: { en: 'toUpperCase() & toLowerCase()', km: '១២. Method toUpperCase() និង toLowerCase()' },
        terms: ['.toUpperCase()', '.toLowerCase()'],
        explanation: {
          en: 'toUpperCase() returns a new ALL-CAPS string; toLowerCase() returns a new all-lowercase string. Original text is never changed.',
          km: 'toUpperCase() ត្រឡប់ String អក្សរធំទាំងអស់ ចំណែក toLowerCase() ត្រឡប់ String អក្សរតូចទាំងអស់។ អក្សរដើមមិនត្រូវបានកែប្រែទេ។'
        },
        syntax: `const user = "DaraDev";
console.log(user.toLowerCase(), user.toUpperCase());`,
        output: `daradev DARADEV`,
        useCase: {
          en: 'Normalizing emails/usernames before saving to a database, or styling status badges.',
          km: 'ធ្វើឱ្យអ៊ីមែល ឬ Username ក្លាយជាអក្សរតូចទាំងអស់មុនរក្សាទុក ឬធ្វើស្លាកអក្សរធំ។'
        },
        mistake: {
          bad: `user.toLowerCase(); // Return value ignored`,
          good: `const normalized = user.toLowerCase();`
        },
        exercise: {
          en: 'Capitalize only the first letter of "phnom penh" by combining [0].toUpperCase() and slice(1).',
          km: 'ធ្វើឱ្យតួអក្សរទីមួយនៃ "phnom penh" ជាអក្សរធំ ដោយផ្សំ [0].toUpperCase() និង slice(1)។'
        }
      },
      {
        num: '13',
        title: { en: 'trim(), trimStart() & trimEnd()', km: '១៣. Method trim(), trimStart() និង trimEnd()' },
        terms: ['.trim()', '.trimStart()', '.trimEnd()'],
        explanation: {
          en: 'trim() removes whitespace from both ends of a string. trimStart() cleans only the left side, and trimEnd() cleans only the right side.',
          km: 'trim() លុបដកឃ្លាទាំងសងខាងនៃ String។ trimStart() លុបតែខាងដើម ហើយ trimEnd() លុបតែខាងចុង។'
        },
        syntax: `const input = "   hello world   ";
console.log(JSON.stringify(input.trim()));
console.log(JSON.stringify(input.trimStart()));`,
        output: `"hello world"
"hello world   "`,
        useCase: {
          en: 'Cleaning accidental spaces pasted into login forms, search boxes, and coupon inputs.',
          km: 'សម្អាតដកឃ្លាដែលអ្នកប្រើច្រឡំវាយ ឬ Copy ចូលក្នុងទម្រង់ Login ឬប្រអប់ស្វែងរក។'
        },
        mistake: {
          bad: `"  a  b  ".trim(); // Expecting "ab" — inner spaces stay!`,
          good: `"  a  b  ".trim(); // "a  b"`
        },
        exercise: {
          en: 'Use trim() on "   JS3D   " and check its length before and after.',
          km: 'ប្រើ trim() លើ "   JS3D   " ហើយពិនិត្យប្រវែងមុន និងក្រោយពេល trim។'
        }
      },
      {
        num: '14',
        title: { en: 'replace() & replaceAll()', km: '១៤. Method replace() និង replaceAll()' },
        terms: ['.replace()', '.replaceAll()'],
        explanation: {
          en: 'replace(find, next) replaces only the FIRST match. replaceAll(find, next) replaces EVERY match in the string.',
          km: 'replace(find, next) ជំនួសតែពាក្យដែលរកឃើញដំបូងគេប៉ុណ្ណោះ។ replaceAll(find, next) ជំនួសរាល់ពាក្យដែលត្រូវគ្នាទាំងអស់ក្នុង String។'
        },
        syntax: `const tags = "js-3d-js";
console.log(tags.replace("js", "JS"));
console.log(tags.replaceAll("js", "JS"));`,
        output: `JS-3d-js
JS-3d-JS`,
        useCase: {
          en: 'Turning spaces into hyphens for URL slugs ("3d cube" -> "3d-cube") or updating product labels.',
          km: 'ប្តូរដកឃ្លាទៅជាសញ្ញាដកសម្រាប់ URL ("3d cube" -> "3d-cube") ឬកែពាក្យក្នុងឈ្មោះទំនិញ។'
        },
        mistake: {
          bad: `"a b c".replace(" ", "-"); // "a-b c" (missed 2nd space!)`,
          good: `"a b c".replaceAll(" ", "-"); // "a-b-c"`
        },
        exercise: {
          en: 'Replace all "-" with " " in "learn-javascript-3d" using replaceAll().',
          km: 'ជំនួសសញ្ញា "-" ទាំងអស់ដោយដកឃ្លា " " ក្នុង "learn-javascript-3d" ដោយប្រើ replaceAll()។'
        }
      },
      {
        num: '15',
        title: { en: 'split()', km: '១៥. Method split()' },
        terms: ['.split()', 'Array'],
        explanation: {
          en: 'split(separator) cuts a string wherever the separator appears and returns a new Array of parts. Passing "" splits every character.',
          km: 'split(separator) កាត់ String តាមសញ្ញាបំបែក ហើយត្រឡប់ជា Array ថ្មីនៃផ្នែកនីមួយៗ។ ការបញ្ជូន "" បំបែកគ្រប់តួអក្សរ។'
        },
        syntax: `const csv = "cube,sphere,torus";
const shapes = csv.split(",");
console.log(shapes.length, shapes[1]);`,
        output: `3 sphere`,
        useCase: {
          en: 'Parsing comma-separated tags, counting words with split(" "), or reading CSV rows.',
          km: 'បំបែកស្លាកដែលខណ្ឌដោយក្បៀស រាប់ចំនួនពាក្យដោយ split(" ") ឬអានទិន្នន័យ CSV។'
        },
        mistake: {
          bad: `"a, b".split(","); // ["a", " b"] (extra space in 2nd item)`,
          good: `"a, b".split(",").map((s) => s.trim()); // ["a", "b"]`
        },
        exercise: {
          en: 'Split "red|green|blue" by "|" and log the resulting array length.',
          km: 'បំបែក "red|green|blue" ដោយសញ្ញា "|" រួច log ប្រវែង Array លទ្ធផល។'
        }
      },
      {
        num: '16',
        title: { en: 'repeat()', km: '១៦. Method repeat()' },
        terms: ['.repeat()'],
        explanation: {
          en: 'repeat(count) returns a new string with the original text repeated count times (count must be 0 or a positive integer).',
          km: 'repeat(count) ត្រឡប់ String ថ្មីដែលធ្វើឡើងវិញនូវអក្សរដើមចំនួន count ដង (count ត្រូវតែ >= 0)។'
        },
        syntax: `const stars = "★".repeat(5);
const line = "-".repeat(8);
console.log(stars, line);`,
        output: `★★★★★ --------`,
        useCase: {
          en: 'Rendering star ratings, text progress bars, or indentation spacers in logs.',
          km: 'បង្ហាញផ្កាយវាយតម្លៃ របារវឌ្ឍនភាពជាអក្សរ ឬខ្សែបន្ទាត់បែងចែកក្នុង Console។'
        },
        mistake: {
          bad: `"*".repeat(-1); // RangeError!`,
          good: `"*".repeat(Math.max(0, rating));`
        },
        exercise: {
          en: 'Generate a 3-star rating string with "★".repeat(3) + "☆".repeat(2).',
          km: 'បង្កើតផ្កាយវាយតម្លៃ 3 លើ 5 ដោយប្រើ "★".repeat(3) + "☆".repeat(2)។'
        }
      },
      {
        num: '17',
        title: { en: 'String Concatenation', km: '១៧. ការភ្ជាប់ String (+)' },
        terms: ['+', 'concatenation'],
        explanation: {
          en: 'The + operator joins two or more strings together. Watch out: if either side is a string, + converts numbers into strings instead of adding them.',
          km: 'សញ្ញា + ភ្ជាប់ String ពីរ ឬច្រើនចូលគ្នា។ សូមប្រយ័ត្ន៖ បើម្ខាងជា String សញ្ញា + នឹងបម្លែងលេខទៅជាអក្សរ ជំនួសឱ្យការបូកលេខ។'
        },
        syntax: `const first = "JS3D";
const second = "Studio";
console.log(first + " " + second);`,
        output: `JS3D Studio`,
        useCase: {
          en: 'Joining short labels or building simple strings when Template Literals aren\'t needed.',
          km: 'ភ្ជាប់ស្លាកខ្លីៗ ឬបង្កើតពាក្យសាមញ្ញពេលមិនទាន់ត្រូវការ Template Literals។'
        },
        mistake: {
          bad: `"Total: " + 10 + 5; // "Total: 105" (string join!)`,
          good: `"Total: " + (10 + 5); // "Total: 15"`
        },
        exercise: {
          en: 'Join firstName and lastName with a space between them using +.',
          km: 'ភ្ជាប់ firstName និង lastName ដោយមានដកឃ្លានៅចន្លោះ ដោយប្រើសញ្ញា +។'
        }
      },
      {
        num: '18',
        title: { en: 'Template Literals & Expressions', km: '១៨. Template Literals និង Expressions' },
        terms: ['`...`', '${expr}'],
        explanation: {
          en: 'Template Literals (wrapped in backticks) let you embed variables, math calculations, function calls, and multi-line text cleanly inside ${...}.',
          km: 'Template Literals (ប្រើ Backticks) អនុញ្ញាតឱ្យអ្នកដាក់អថេរ ការគណនា ការហៅ Function និងអក្សរច្រើនបន្ទាត់យ៉ាងស្អាតក្នុង ${...}។'
        },
        syntax: `const item = "3D Cube";
const price = 12;
const qty = 3;
console.log(\`\${item}: $\${price * qty} (\${qty} pcs)\`);`,
        output: `3D Cube: $36 (3 pcs)`,
        useCase: {
          en: 'Formatting receipts, notification messages, API URLs, and dynamic HTML templates.',
          km: 'រៀបចំវិក្កយបត្រ សារជូនដំណឹង URL សម្រាប់ API និងគំរូ HTML ដែលមានទិន្នន័យផ្លាស់ប្តូរ។'
        },
        mistake: {
          bad: `'Total: \${price * qty}' // Single quotes do not interpolate!`,
          good: `\`Total: \${price * qty}\` // Backticks evaluate the math`
        },
        exercise: {
          en: 'Build a Template Literal showing a product name and its 10% discounted price.',
          km: 'បង្កើត Template Literal បង្ហាញឈ្មោះទំនិញ និងតម្លៃក្រោយបញ្ចុះ 10%។'
        }
      },
      {
        num: '19',
        title: { en: 'String Immutability', km: '១៩. លក្ខណៈមិនអាចកែផ្ទាល់ (String Immutability)' },
        terms: ['immutable', 'new string'],
        explanation: {
          en: 'Once a String is created, its characters can never be modified in place. Every String method returns a brand-new string, leaving the original untouched.',
          km: 'ពេល String ត្រូវបានបង្កើត តួអក្សររបស់វាមិនអាចកែផ្ទាល់បានឡើយ។ រាល់ String Method ទាំងអស់តែងបង្កើត និងត្រឡប់ String ថ្មី ដោយទុក String ដើមដដែល។'
        },
        syntax: `const original = "hello";
const loud = original.toUpperCase();
console.log(original, "->", loud);`,
        output: `hello -> HELLO`,
        useCase: {
          en: 'Keeping original user input intact while displaying formatted or masked versions in the UI.',
          km: 'រក្សាទិន្នន័យដើមរបស់អ្នកប្រើឱ្យនៅដដែល ខណៈពេលបង្ហាញទម្រង់ដែលបានរៀបចំរួចលើ UI។'
        },
        mistake: {
          bad: `let s = "cat"; s[0] = "b"; // Still "cat"`,
          good: `let s = "cat"; s = "b" + s.slice(1); // "bat"`
        },
        exercise: {
          en: 'Call trim() on a string without reassigning, then log it to verify it did not change.',
          km: 'ហៅ trim() លើ String ដោយមិនផ្តល់តម្លៃវិញ រួច log មើលដើម្បីផ្ទៀងផ្ទាត់ថាវាមិនផ្លាស់ប្តូរ។'
        }
      },
      {
        num: '20',
        title: { en: 'Practical String Manipulation with HTML & DOM', km: '២០. ការប្រើ String ជាមួយ HTML និង DOM' },
        terms: ['textContent', 'Template Literal', 'HTML'],
        explanation: {
          en: 'In real apps, you clean data with trim()/replace(), format it with Template Literals, and render it safely into DOM elements (using textContent for untrusted text).',
          km: 'ក្នុងកម្មវិធីពិត អ្នកសម្អាតទិន្នន័យដោយ trim()/replace(), រៀបចំដោយ Template Literals រួចបង្ហាញលើ DOM (ប្រើ textContent សម្រាប់អក្សរដែលអ្នកប្រើវាយ ដើម្បីសុវត្ថិភាព)។'
        },
        syntax: `const rawName = "  mini cube  ";
const title = rawName.trim().toUpperCase();
const cardHTML = \`<div class="card"><h3>\${title}</h3></div>\`;
console.log(cardHTML);`,
        output: `<div class="card"><h3>MINI CUBE</h3></div>`,
        useCase: {
          en: 'Rendering product cards, search highlights, badges, and dynamic headings in web pages.',
          km: 'បង្ហាញកាតផលិតផល លទ្ធផលស្វែងរក ស្លាកព័ត៌មាន និងចំណងជើងលើគេហទំព័រ។'
        },
        mistake: {
          bad: `el.innerHTML = userInput; // Unsafe XSS risk if unescaped!`,
          good: `el.textContent = userInput.trim(); // Safe plain text`
        },
        exercise: {
          en: 'Format a trimmed username into a "<span class=\\"badge\\">@user</span>" string.',
          km: 'រៀបចំ Username ដែលបាន trim រួចទៅជា String "<span class=\\"badge\\">@user</span>"។'
        }
      },
      {
        num: '21',
        title: { en: 'Common String Mistakes', km: '២១. កំហុសញឹកញាប់ជាមួយ Strings' },
        terms: ['immutability', 'case-sensitive', 'off-by-one'],
        explanation: {
          en: 'Watch out for the top 4 traps: (1) forgetting to save method return values, (2) case-sensitive comparisons, (3) treating .length as a function, and (4) forgetting slice(start, end) excludes end.',
          km: 'ប្រយ័ត្នកំហុសធំៗ 4៖ (1) ភ្លេចរក្សាទុកតម្លៃដែល Method ត្រឡប់, (2) ភ្លេចថាការប្រៀបធៀបប្រកាន់អក្សរធំ-តូច, (3) ដាក់វង់ក្រចកលើ .length(), និង (4) ភ្លេចថា slice(start, end) មិនរាប់ end។'
        },
        syntax: `const clean = "  Admin  ".trim().toLowerCase();
const isAdmin = clean === "admin";
console.log(clean, isAdmin, clean.length);`,
        output: `admin true 5`,
        useCase: {
          en: 'Writing bug-free form validation, login checks, and search filters on the first try.',
          km: 'សរសេរការផ្ទៀងផ្ទាត់ទម្រង់ ការចូលគណនី និងតម្រងស្វែងរកដោយមិនងាយមានកំហុស។'
        },
        mistake: {
          bad: `" Admin ".toLowerCase() === "admin"; // false (spaces!)`,
          good: `" Admin ".trim().toLowerCase() === "admin"; // true`
        },
        exercise: {
          en: 'Fix "  KhmerJS  " so comparing it to "khmerjs" returns true.',
          km: 'កែសម្រួល "  KhmerJS  " ដើម្បីឱ្យការប្រៀបធៀបជាមួយ "khmerjs" ត្រឡប់ true។'
        }
      }
    ]
  },

  'stage-09': {
    id: 'stage-09',
    stageNumber: '09',
    category: 'data',
    dataVisualizer: 'number',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: {
      en: 'Stage 09: Numbers & Math',
      km: 'ដំណាក់កាលទី ០៩៖ ចំនួនលេខ និងគណិតវិទ្យា (Numbers & Math)'
    },
    objectives: {
      en: [
        'Work with JavaScript integers, floating-point decimals, arithmetic operators, operator precedence, and assignment shortcuts.',
        'Round and transform values accurately with Math.round(), Math.floor(), Math.ceil(), Math.trunc(), Math.abs(), Math.pow(), and Math.sqrt().',
        'Generate bounded random numbers with Math.random() and compare ranges with Math.min() and Math.max().',
        'Convert strings safely with Number(), parseInt(), parseFloat(), guard NaN/Infinity with Number.isNaN()/Number.isFinite(), and format decimals with toFixed().'
      ],
      km: [
        'ប្រើប្រាស់ចំនួនគត់ ចំនួនទសភាគ សញ្ញាគណនា លំដាប់អាទិភាពគណនា និង Assignment Operators ក្នុង JavaScript។',
        'បង្គត់ និងគណនាលេខដោយត្រឹមត្រូវជាមួយ Math.round(), Math.floor(), Math.ceil(), Math.trunc(), Math.abs(), Math.pow() និង Math.sqrt()។',
        'បង្កើតលេខចៃដន្យក្នុងដែនកំណត់ដោយ Math.random() និងប្រៀបធៀបតម្លៃដោយ Math.min() និង Math.max()។',
        'បម្លែងអក្សរជាលេខដោយសុវត្ថិភាពជាមួយ Number(), parseInt(), parseFloat(), ពិនិត្យ NaN/Infinity ដោយ Number.isNaN()/Number.isFinite() និងរៀបចំខ្ទង់ទសភាគដោយ toFixed()។'
      ]
    },
    concept: {
      en: 'JavaScript uses a single Number type (64-bit IEEE-754 floating-point) for both integers and decimals, plus special numeric values NaN and Infinity. The built-in Math object provides essential functions for rounding, randomness, absolute distance, powers, square roots, and min/max clamping. Mastering Numbers and Math is essential for pricing, scores, timers, charts, and 3D positions, scales, and rotations in Three.js.',
      km: 'JavaScript ប្រើប្រភេទទិន្នន័យ Number តែមួយ (64-bit floating-point) សម្រាប់ទាំងចំនួនគត់ និងចំនួនទសភាគ ព្រមទាំងតម្លៃពិសេស NaN និង Infinity។ Object Math ដែលមានស្រាប់ផ្តល់មុខងារសំខាន់ៗដូចជា ការបង្គត់ លេខចៃដន្យ តម្លៃដាច់ខាត ស្វ័យគុណ ឫសការ៉េ និង min/max។ ការយល់ច្បាស់ពី Numbers & Math គឺចាំបាច់សម្រាប់គណនាតម្លៃ ពិន្ទុ កម្មវិធីកំណត់ម៉ោង និងទីតាំង/ទំហំ 3D ក្នុង Three.js។'
    },
    khmerExplanation:
      'សូមគិតថា Number ដូចជាម៉ាស៊ីនគិតលេខឆ្លាតវៃក្នុង JavaScript៖ អ្នកអាចបូក ដក គុណ ចែក និងប្រើ Math.round()/Math.floor()/Math.ceil() ដើម្បីបង្គត់លេខតាមតម្រូវការ។ ចំណុចសំខាន់ដែលអ្នកចាប់ផ្តើមត្រូវចាំគឺ៖ (1) ពេលបម្លែងអក្សរពី Input ទៅជាលេខ សូមពិនិត្យដោយ Number.isFinite() ជៀសវាង NaN ឬ Infinity, និង (2) .toFixed(2) ត្រឡប់ជា String សម្រាប់បង្ហាញ មិនមែន Number ទេ។ សាកល្បងចុចលើ Number Visualizer ខាងក្រោម ហើយមើលសសរ 3D ប្តូរកម្ពស់តាមភ្លាមៗ!',
    terms: [
      {
        term: 'Number & Float',
        en: 'JavaScript stores both whole integers (42) and decimals (3.14) in one 64-bit floating-point Number type.',
        km: 'JavaScript ផ្ទុកទាំងចំនួនគត់ (42) និងចំនួនទសភាគ (3.14) ក្នុងប្រភេទ Number តែមួយ។'
      },
      {
        term: 'Math Object',
        en: 'Built-in static utility object offering Math.round, floor, ceil, trunc, random, min, max, abs, pow, and sqrt.',
        km: 'Object គណិតវិទ្យាមានស្រាប់ដែលផ្តល់ Math.round, floor, ceil, trunc, random, min, max, abs, pow និង sqrt។'
      },
      {
        term: 'NaN & Number.isNaN()',
        en: 'NaN means Not-a-Number (e.g. Number("abc")). Because NaN !== NaN, always detect it with Number.isNaN(x).',
        km: 'NaN មានន័យថាមិនមែនលេខ (ឧ. Number("abc"))។ ដោយសារ NaN !== NaN ត្រូវពិនិត្យវាដោយ Number.isNaN(x)។'
      },
      {
        term: 'Infinity & Number.isFinite()',
        en: 'Dividing by zero gives Infinity. Number.isFinite(x) returns true only for real, finite numbers (rejecting NaN and Infinity).',
        km: 'ការចែកនឹង 0 បង្កើត Infinity។ Number.isFinite(x) ត្រឡប់ true តែសម្រាប់លេខពិតដែលមានដែនកំណត់ប៉ុណ្ណោះ។'
      },
      {
        term: 'parseInt() & parseFloat()',
        en: 'Parse leading integer or decimal numbers from strings like "42.5px" (always pass radix 10 to parseInt).',
        km: 'បម្លែងលេខគត់ ឬទសភាគពីខាងដើម String ដូចជា "42.5px" (គួរដាក់ radix 10 ក្នុង parseInt)។'
      },
      {
        term: 'toFixed(n)',
        en: 'Formats a number to n decimal places as a String (e.g. (19.5).toFixed(2) -> "19.50").',
        km: 'រៀបចំលេខឱ្យមាន n ខ្ទង់ក្រោយក្បៀសជា String (ឧ. (19.5).toFixed(2) -> "19.50")។'
      }
    ],
    syntax: `// 1. Arithmetic, Precedence & Math Rounding
const price = 19.95;
const total = (price * 2) + 3;                 // 42.9
console.log(Math.round(total), Math.floor(total), Math.ceil(total));

// 2. Min/Max, Abs, Power & Square Root
const dist = Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2)); // 5
const clamped = Math.min(Math.max(120, 0), 100);         // 100

// 3. Parsing, Safety Checks & Formatting
const width = parseFloat("48.75px");           // 48.75
console.log(Number.isFinite(width), width.toFixed(2));   // true "48.75"`,
    starterCode: `// Stage 09: Numbers & Math + Live 3D Math Pillar
const rawWidth = "12.68px";
const width = parseFloat(rawWidth);
const doubled = width * 2;
const rounded = Math.round(doubled);
const distance = Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2));
const highest = Math.max(width, rounded, distance);

console.log("Parsed width:", width);
console.log("Doubled:", doubled.toFixed(2));
console.log("Rounded:", rounded);
console.log("3-4-5 Distance:", distance);
console.log("Max value:", highest, "| Finite:", Number.isFinite(highest));

// Send before & after values to the 3D Math Pillars & Number Visualizer!
sceneAPI.syncNumber(rounded, "rounded", width);`,
    expectedOutput: `Parsed width: 12.68
Doubled: 25.36
Rounded: 25
3-4-5 Distance: 5
Max value: 25 | Finite: true`,
    steps: {
      en: [
        'Line 2 starts with a CSS-like string rawWidth = "12.68px".',
        'Line 3 calls parseFloat(rawWidth) to extract the numeric value 12.68 and ignore the trailing "px".',
        'Line 4 multiplies width * 2 to get 25.36, and doubled.toFixed(2) formats it cleanly to 2 decimal places.',
        'Line 5 calls Math.round(25.36) to round to the nearest integer: 25.',
        'Line 6 computes the 3-4-5 right-triangle hypotenuse using Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2)) = 5, and Math.max() finds the largest value (25).',
        'Line 16 calls sceneAPI.syncNumber(rounded, "rounded", width) to render side-by-side 3D comparison pillars for 12.68 and 25.'
      ],
      km: [
        'ជួរទី ២ ចាប់ផ្តើមពី String ប្រភេទ CSS rawWidth = "12.68px"។',
        'ជួរទី ៣ ហៅ parseFloat(rawWidth) ដើម្បីដកស្រង់តម្លៃលេខ 12.68 ដោយមិនយកពាក្យ "px" ខាងចុង។',
        'ជួរទី ៤ គុណ width * 2 បាន 25.36 ហើយ doubled.toFixed(2) រៀបចំបង្ហាញ 2 ខ្ទង់ក្រោយក្បៀស។',
        'ជួរទី ៥ ហៅ Math.round(25.36) ដើម្បីបង្គត់ទៅចំនួនគត់ជិតបំផុតគឺ 25។',
        'ជួរទី ៦ គណនាអ៊ីប៉ូតេនុសត្រីកោណកែង 3-4-5 ដោយ Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2)) = 5 និងរកតម្លៃធំបំផុតដោយ Math.max() (25)។',
        'ជួរទី ១៦ ហៅ sceneAPI.syncNumber(rounded, "rounded", width) ដើម្បីបង្ហាញសសរ 3D ប្រៀបធៀបគ្នារវាង 12.68 និង 25។'
      ]
    },
    mistakes: [
      {
        bad: `const val = Number("abc");
console.log(val === NaN); // false! NaN never equals itself`,
        good: `const val = Number("abc");
console.log(Number.isNaN(val)); // true`,
        explanation: {
          en: 'NaN is the only JavaScript value not equal to itself (NaN === NaN is false). Always use Number.isNaN(val) instead.',
          km: 'NaN ជាតម្លៃតែមួយគត់ក្នុង JavaScript ដែលមិនស្មើនឹងខ្លួនឯង (NaN === NaN គឺ false)។ ត្រូវប្រើ Number.isNaN(val) ជានិច្ច។'
        }
      },
      {
        bad: `const price = (10.5).toFixed(2);
console.log(price + 5); // "10.505" (String concatenation!)`,
        good: `const price = 10.5;
console.log((price + 5).toFixed(2)); // "15.50"`,
        explanation: {
          en: 'toFixed() returns a String, not a Number! Always finish all arithmetic with Numbers first, and call toFixed() only at the end for display.',
          km: 'toFixed() ត្រឡប់ជា String មិនមែន Number ទេ! ត្រូវគណនាលេខឱ្យចប់សិន រួចសឹមហៅ toFixed() នៅចុងក្រោយសម្រាប់បង្ហាញ។'
        }
      },
      {
        bad: `console.log(0.1 + 0.2 === 0.3); // false (0.30000000000000004)`,
        good: `const sum = Math.round((0.1 + 0.2) * 100) / 100;
console.log(sum === 0.3); // true`,
        explanation: {
          en: 'Binary floating-point math can leave tiny rounding errors like 0.30000000000000004. Round to cents (or fixed precision) before comparing money values.',
          km: 'ការគណនាទសភាគប្រព័ន្ធ Binary អាចបន្សល់កំហុសតូចដូចជា 0.30000000000000004។ គួរបង្គត់ដោយ Math.round(n * 100) / 100 មុនប្រៀបធៀបតម្លៃប្រាក់។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Parse the price string "24.99USD" using parseFloat(), add 10% tax, round to 2 decimal places as a Number (using Math.round(x * 100) / 100), log the final formatted price with toFixed(2), and call sceneAPI.syncNumber(finalPrice, "withTax", basePrice).',
        km: 'បម្លែង String តម្លៃ "24.99USD" ដោយ parseFloat(), បូកពន្ធ 10%, បង្គត់ជា 2 ខ្ទង់ក្រោយក្បៀសជា Number (ប្រើ Math.round(x * 100) / 100), log តម្លៃចុងក្រោយដោយ toFixed(2) រួចហៅ sceneAPI.syncNumber(finalPrice, "withTax", basePrice)។'
      },
      hint: {
        en: 'const basePrice = parseFloat("24.99USD"); const finalPrice = Math.round(basePrice * 1.1 * 100) / 100;',
        km: 'const basePrice = parseFloat("24.99USD"); const finalPrice = Math.round(basePrice * 1.1 * 100) / 100;'
      },
      starterCode: `const rawPrice = "24.99USD";

// TODO 1: parse basePrice with parseFloat()
const basePrice = 0;

// TODO 2: add 10% tax and round to 2 decimals as a Number
const finalPrice = 0;

console.log("Base:", basePrice.toFixed(2));
console.log("Final:", finalPrice.toFixed(2));
sceneAPI.syncNumber(finalPrice, "withTax", basePrice);`,
      modelSolution: {
        code: `const rawPrice = "24.99USD";

const basePrice = parseFloat(rawPrice);
const finalPrice = Math.round(basePrice * 1.1 * 100) / 100;

console.log("Base:", basePrice.toFixed(2));
console.log("Final:", finalPrice.toFixed(2));
sceneAPI.syncNumber(finalPrice, "withTax", basePrice);`,
        explanation: {
          en: 'parseFloat("24.99USD") extracts 24.99, multiplying by 1.1 gives 27.489, Math.round(x * 100) / 100 rounds cleanly to 27.49 as a Number, and toFixed(2) formats it as "27.49".',
          km: 'parseFloat("24.99USD") ដកស្រង់បាន 24.99, គុណ 1.1 បាន 27.489, Math.round(x * 100) / 100 បង្គត់បាន 27.49 ជា Number ហើយ toFixed(2) បង្ហាញជា "27.49"។'
        }
      }
    },
    visual3d: {
      mode: 'number-bars',
      title: {
        en: '3D Math Pillars (Live Number Sync)',
        km: 'សសរគណិតវិទ្យា 3D (ភ្ជាប់ផ្ទាល់ជាមួយ Number)'
      },
      caption: {
        en: 'Watch 3D pillar height and color react live to your math operations: positive values rise in indigo/emerald, negative values dip in rose, and Infinity/NaN trigger warning states.',
        km: 'មើលកម្ពស់ និងពណ៌សសរ 3D ផ្លាស់ប្តូរតាមការគណនា៖ លេខវិជ្ជមានឡើងលើពណ៌ខៀវ/បៃតង, លេខអវិជ្ជមានចុះក្រោមពណ៌ក្រហម ហើយ Infinity/NaN បង្ហាញពណ៌ព្រមាន។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'JavaScript Number Type', km: '០១. ប្រភេទទិន្នន័យ Number ក្នុង JavaScript' },
        terms: ['number', 'typeof', 'IEEE-754'],
        explanation: {
          en: 'Unlike many languages that separate int and float, JavaScript has one primary Number type for whole numbers, decimals, negative values, NaN, and Infinity.',
          km: 'ខុសពីភាសាខ្លះដែលបែងចែក int និង float, JavaScript មានប្រភេទ Number តែមួយសម្រាប់ចំនួនគត់ ទសភាគ លេខអវិជ្ជមាន NaN និង Infinity។'
        },
        syntax: `const count = 10;
const pi = 3.14;
console.log(typeof count, typeof pi);`,
        output: `number number`,
        useCase: {
          en: 'Storing prices, scores, coordinates, health points, and animation speeds.',
          km: 'ផ្ទុកតម្លៃទំនិញ ពិន្ទុ កូអរដោនេ និងល្បឿន Animation។'
        },
        mistake: {
          bad: `const age = "20"; // String, not Number!`,
          good: `const age = 20;   // Number`
        },
        exercise: {
          en: 'Declare one integer and one decimal variable and log typeof for both.',
          km: 'ប្រកាសអថេរចំនួនគត់ 1 និងចំនួនទសភាគ 1 រួច log ប្រភេទ typeof ទាំងពីរ។'
        }
      },
      {
        num: '02',
        title: { en: 'Integers and Floating-Point Numbers', km: '០២. ចំនួនគត់ និងចំនួនទសភាគ' },
        terms: ['Number.isInteger()', 'float'],
        explanation: {
          en: 'Use Number.isInteger(n) to check if a number has no fractional part. Floating-point binary math can introduce tiny inaccuracies like 0.1 + 0.2 = 0.30000000000000004.',
          km: 'ប្រើ Number.isInteger(n) ដើម្បីពិនិត្យថាលេខជាចំនួនគត់ឬទេ។ ការគណនាទសភាគប្រព័ន្ធ Binary អាចមានកំហុសតូចដូចជា 0.1 + 0.2 = 0.30000000000000004។'
        },
        syntax: `console.log(Number.isInteger(5), Number.isInteger(5.2));
console.log(Math.round((0.1 + 0.2) * 100) / 100);`,
        output: `true false
0.3`,
        useCase: {
          en: 'Validating whole item quantities (integers) vs. currency amounts (decimals).',
          km: 'ផ្ទៀងផ្ទាត់បរិមាណទំនិញជាចំនួនគត់ ធៀបនឹងតម្លៃប្រាក់ដែលមានទសភាគ។'
        },
        mistake: {
          bad: `0.1 + 0.2 === 0.3 // false!`,
          good: `Math.round((0.1 + 0.2) * 100) / 100 === 0.3 // true`
        },
        exercise: {
          en: 'Check Number.isInteger(4.0) and Number.isInteger(4.5) in the sandbox.',
          km: 'សាកល្បង Number.isInteger(4.0) និង Number.isInteger(4.5) ក្នុងប្រអប់កូដ។'
        }
      },
      {
        num: '03',
        title: { en: 'Number Literals', km: '០៣. ការសរសេរ Number Literals' },
        terms: ['1_000_000', '1e6', '0xff'],
        explanation: {
          en: 'JavaScript supports readable numeric separators (1_000_000), scientific notation (2.5e3 = 2500), and hexadecimal literals (0xff = 255) used for colors.',
          km: 'JavaScript គាំទ្រសញ្ញាខណ្ឌងាយអាន (1_000_000), ទម្រង់វិទ្យាសាស្ត្រ (2.5e3 = 2500) និងលេខ Hexadecimal (0xff = 255) សម្រាប់កូដពណ៌ 3D។'
        },
        syntax: `const budget = 1_500_000;
const hexBlue = 0x38bdf8;
console.log(budget, 2.5e3, hexBlue);`,
        output: `1500000 2500 3718648`,
        useCase: {
          en: 'Writing readable large numbers (1_000_000) and Three.js hex colors (0x6366f1).',
          km: 'សរសេរលេខធំៗងាយអាន (1_000_000) និងពណ៌ Hex ក្នុង Three.js (0x6366f1)។'
        },
        mistake: {
          bad: `const n = 1,000,000; // SyntaxError / comma operator!`,
          good: `const n = 1_000_000; // Valid numeric separator`
        },
        exercise: {
          en: 'Write 2 million using underscores and log it alongside 5e2.',
          km: 'សរសេរលេខ 2 លានដោយប្រើសញ្ញា _ រួច log វាជាមួយ 5e2។'
        }
      },
      {
        num: '04',
        title: { en: 'Arithmetic Operators', km: '០៤. សញ្ញាគណនា (Arithmetic Operators)' },
        terms: ['+', '-', '*', '/', '%', '**'],
        explanation: {
          en: 'Use + (add), - (subtract), * (multiply), / (divide), % (remainder/modulo), and ** (exponentiation).',
          km: 'ប្រើ + (បូក), - (ដក), * (គុណ), / (ចែក), % (សំណល់ចែក) និង ** (ស្វ័យគុណ)។'
        },
        syntax: `console.log(10 + 3, 10 - 3, 10 * 3);
console.log(10 % 3, 2 ** 4);`,
        output: `13 7 30
1 16`,
        useCase: {
          en: 'Using % (modulo) to check even/odd numbers or cycle through colors in a loop.',
          km: 'ប្រើ % ដើម្បីពិនិត្យលេខគូ/សេស ឬបង្វិលពណ៌វិលជុំក្នុង Loop។'
        },
        mistake: {
          bad: `2 ^ 4 // Bitwise XOR (gives 6, NOT 16!)`,
          good: `2 ** 4 // Exponentiation (16)`
        },
        exercise: {
          en: 'Use % to check if 17 is odd (17 % 2) and compute 3 ** 3.',
          km: 'ប្រើ % ពិនិត្យសំណល់ 17 % 2 និងគណនា 3 ** 3។'
        }
      },
      {
        num: '05',
        title: { en: 'Operator Precedence', km: '០៥. លំដាប់អាទិភាពគណនា (Operator Precedence)' },
        terms: ['( )', '**', '* / %', '+ -'],
        explanation: {
          en: 'Parentheses () run first, then **, then * / %, and finally + -. Use parentheses whenever an expression could confuse a reader.',
          km: 'វង់ក្រចក () គណនាមុនគេ បន្ទាប់មក **, បន្ទាប់មក * / % និងចុងក្រោយ + -។ គួរដាក់វង់ក្រចកដើម្បីឱ្យកូដច្បាស់លាស់។'
        },
        syntax: `console.log(2 + 3 * 4);
console.log((2 + 3) * 4);`,
        output: `14
20`,
        useCase: {
          en: 'Computing averages ((a + b + c) / 3) and percentage discounts cleanly.',
          km: 'គណនាមធ្យមភាគ ((a + b + c) / 3) និងការបញ្ចុះតម្លៃភាគរយឱ្យត្រឹមត្រូវ។'
        },
        mistake: {
          bad: `const avg = 10 + 20 / 2; // 20 (divided 20 only!)`,
          good: `const avg = (10 + 20) / 2; // 15`
        },
        exercise: {
          en: 'Compute the average of 80, 90, and 100 using parentheses.',
          km: 'គណនាមធ្យមភាគនៃ 80, 90 និង 100 ដោយប្រើវង់ក្រចក ()។'
        }
      },
      {
        num: '06',
        title: { en: 'Increment and Decrement', km: '០៦. ការបង្កើន និងបន្ថយតម្លៃ (++ / --)' },
        terms: ['++', '--', 'prefix vs postfix'],
        explanation: {
          en: 'x++ increases x by 1 (returning the old value first); ++x increases x by 1 and returns the new value. Prefer x += 1 for maximum clarity.',
          km: 'x++ បូក 1 លើ x (ត្រឡប់តម្លៃចាស់សិន) ចំណែក ++x បូក 1 ហើយត្រឡប់តម្លៃថ្មី។ គួរប្រើ x += 1 ដើម្បីងាយអាន។'
        },
        syntax: `let lives = 3;
lives--;
lives++;
console.log(lives);`,
        output: `3`,
        useCase: {
          en: 'Counting loop steps, tracking game scores, or stepping through slides.',
          km: 'រាប់ជំហាន Loop រាប់ពិន្ទុហ្គេម ឬរំកិលទំព័រមេរៀន។'
        },
        mistake: {
          bad: `const n = 5; n++; // TypeError: Assignment to constant`,
          good: `let n = 5; n++;   // Use let for counters`
        },
        exercise: {
          en: 'Start let score = 10, increment it twice, decrement once, and log score.',
          km: 'ចាប់ផ្តើម let score = 10, បង្កើន 2 ដង, បន្ថយ 1 ដង រួច log score។'
        }
      },
      {
        num: '07',
        title: { en: 'Assignment Operators', km: '០៧. សញ្ញាផ្តល់តម្លៃ (Assignment Operators)' },
        terms: ['+=', '-=', '*=', '/='],
        explanation: {
          en: 'Compound assignment operators combine arithmetic and assignment: total += 5 is a clean shorthand for total = total + 5.',
          km: 'សញ្ញា Assignment ផ្សំជួយសរសេរខ្លី៖ total += 5 មានន័យដូចគ្នានឹង total = total + 5។'
        },
        syntax: `let coins = 10;
coins += 15;
coins *= 2;
console.log(coins);`,
        output: `50`,
        useCase: {
          en: 'Accumulating cart totals, updating 3D object velocity, and adjusting player HP.',
          km: 'បូកបន្ថែមតម្លៃកន្ត្រកទំនិញ និងធ្វើបច្ចុប្បន្នភាពល្បឿនវត្ថុ 3D។'
        },
        mistake: {
          bad: `coins =+ 15; // Sets coins to +15 instead of adding!`,
          good: `coins += 15; // Adds 15 to coins`
        },
        exercise: {
          en: 'Start let hp = 100, subtract 25 with -=, then double with *= 2.',
          km: 'ចាប់ផ្តើម let hp = 100, ដក 25 ដោយ -= រួចគុណ 2 ដោយ *= 2។'
        }
      },
      {
        num: '08',
        title: { en: 'Comparison Operators', km: '០៨. សញ្ញាប្រៀបធៀប (Comparison Operators)' },
        terms: ['===', '!==', '>', '<', '>=', '<='],
        explanation: {
          en: 'Comparison operators compare two numbers and return a boolean (true or false). Always prefer strict equality (=== / !==) over loose (==).',
          km: 'សញ្ញាប្រៀបធៀបផ្ទៀងផ្ទាត់លេខពីរ ហើយត្រឡប់ true ឬ false។ ត្រូវជ្រើសប្រើ === និង !== ជានិច្ច ជំនួស ==។'
        },
        syntax: `console.log(10 === 10, 10 === "10");
console.log(15 >= 12, 8 < 5);`,
        output: `true false
true false`,
        useCase: {
          en: 'Checking passing scores (>= 60), stock availability (> 0), and age limits.',
          km: 'ពិនិត្យពិន្ទុជាប់ (>= 60), ចំនួនទំនិញក្នុងស្តុក (> 0) និងដែនកំណត់អាយុ។'
        },
        mistake: {
          bad: `10 == "10"  // true (unexpected type coercion)`,
          good: `10 === "10" // false (strict type check)`
        },
        exercise: {
          en: 'Check whether a score of 75 is >= 60 and !== 100.',
          km: 'ពិនិត្យថាពិន្ទុ 75 ធំជាងឬស្មើ 60 និងខុសពី 100 ឬទេ។'
        }
      },
      {
        num: '09',
        title: { en: 'Math.round()', km: '០៩. Method Math.round()' },
        terms: ['Math.round()'],
        explanation: {
          en: 'Math.round(x) rounds to the nearest integer: .5 and above rounds up, below .5 rounds down.',
          km: 'Math.round(x) បង្គត់ទៅចំនួនគត់ជិតបំផុត៖ ចាប់ពី .5 ឡើងទៅបង្គត់ឡើង, ក្រោម .5 បង្គត់ចុះ។'
        },
        syntax: `console.log(Math.round(4.4), Math.round(4.5), Math.round(4.9));`,
        output: `4 5 5`,
        useCase: {
          en: 'Displaying clean whole-number percentages (e.g. 67%) on progress bars.',
          km: 'បង្ហាញភាគរយជាចំនួនគត់ស្អាត (ឧ. 67%) លើរបារវឌ្ឍនភាព។'
        },
        mistake: {
          bad: `Math.round(3.14159, 2); // 2nd argument is ignored!`,
          good: `Math.round(3.14159 * 100) / 100; // 3.14`
        },
        exercise: {
          en: 'Round 7.49 and 7.5 with Math.round() and compare the outputs.',
          km: 'បង្គត់ 7.49 និង 7.5 ដោយ Math.round() រួចប្រៀបធៀបលទ្ធផល។'
        }
      },
      {
        num: '10',
        title: { en: 'Math.floor()', km: '១០. Method Math.floor()' },
        terms: ['Math.floor()'],
        explanation: {
          en: 'Math.floor(x) always rounds DOWN to the next lower or equal integer (for negative numbers, Math.floor(-2.1) is -3!).',
          km: 'Math.floor(x) តែងតែបង្គត់ចុះក្រោមទៅចំនួនគត់តូចជាង ឬស្មើ (សម្រាប់លេខអវិជ្ជមាន Math.floor(-2.1) គឺ -3!)។'
        },
        syntax: `console.log(Math.floor(4.9), Math.floor(-2.1));`,
        output: `4 -3`,
        useCase: {
          en: 'Converting seconds into full minutes (Math.floor(135 / 60) -> 2) and array indices.',
          km: 'បម្លែងវិនាទីទៅជានាទីពេញ (Math.floor(135 / 60) -> 2) និងរកលេខរៀង Index។'
        },
        mistake: {
          bad: `Math.floor(-4.2) // Expecting -4, actually returns -5!`,
          good: `Math.trunc(-4.2) // -4 (drops decimal toward zero)`
        },
        exercise: {
          en: 'Find how many full hours are in 200 minutes using Math.floor(200 / 60).',
          km: 'គណនាចំនួនម៉ោងពេញក្នុង 200 នាទីដោយប្រើ Math.floor(200 / 60)។'
        }
      },
      {
        num: '11',
        title: { en: 'Math.ceil()', km: '១១. Method Math.ceil()' },
        terms: ['Math.ceil()'],
        explanation: {
          en: 'Math.ceil(x) always rounds UP to the next higher or equal integer — even 4.01 becomes 5.',
          km: 'Math.ceil(x) តែងតែបង្គត់ឡើងលើទៅចំនួនគត់ធំជាង ឬស្មើ — សូម្បី 4.01 ក៏ក្លាយជា 5។'
        },
        syntax: `console.log(Math.ceil(4.01), Math.ceil(4.0), Math.ceil(-2.9));`,
        output: `5 4 -2`,
        useCase: {
          en: 'Calculating pagination pages (Math.ceil(23 items / 10 per page) = 3 pages).',
          km: 'គណនាចំនួនទំព័រ Pagination (ទំនិញ 23 ÷ 10 ក្នុង 1 ទំព័រ = 3 ទំព័រ)។'
        },
        mistake: {
          bad: `Math.round(21 / 10) // 2 pages (loses the 21st item!)`,
          good: `Math.ceil(21 / 10)  // 3 pages (fits all items)`
        },
        exercise: {
          en: 'Calculate how many boxes of 6 items are needed for 19 items with Math.ceil().',
          km: 'គណនាចំនួនប្រអប់ដែលត្រូវការសម្រាប់ទំនិញ 19 គ្រឿង (1 ប្រអប់ដាក់បាន 6) ដោយ Math.ceil()។'
        }
      },
      {
        num: '12',
        title: { en: 'Math.trunc()', km: '១២. Method Math.trunc()' },
        terms: ['Math.trunc()'],
        explanation: {
          en: 'Math.trunc(x) simply removes the fractional decimal digits and keeps the integer part — moving toward zero for both positive and negative numbers.',
          km: 'Math.trunc(x) គ្រាន់តែកាត់ផ្នែកទសភាគចោល ដោយរក្សាផ្នែកចំនួនគត់ — ដំណើរការដូចគ្នាទាំងលេខវិជ្ជមាន និងអវិជ្ជមាន។'
        },
        syntax: `console.log(Math.trunc(4.9), Math.trunc(-4.9));`,
        output: `4 -4`,
        useCase: {
          en: 'Stripping decimals from signed coordinates or offsets without shifting negative numbers down.',
          km: 'កាត់ផ្នែកទសភាគពីកូអរដោនេមានសញ្ញាដក ដោយមិនបង្គត់ចុះទៅលេខតូចជាង។'
        },
        mistake: {
          bad: `Math.floor(-4.9) // -5`,
          good: `Math.trunc(-4.9) // -4`
        },
        exercise: {
          en: 'Compare Math.trunc(-9.8) and Math.floor(-9.8) in the console.',
          km: 'ប្រៀបធៀប Math.trunc(-9.8) និង Math.floor(-9.8) ក្នុង Console។'
        }
      },
      {
        num: '13',
        title: { en: 'Math.random()', km: '១៣. Method Math.random()' },
        terms: ['Math.random()', 'min..max'],
        explanation: {
          en: 'Math.random() returns a pseudo-random decimal >= 0 and < 1. To get a random integer from min to max inclusive, use Math.floor(Math.random() * (max - min + 1)) + min.',
          km: 'Math.random() ត្រឡប់លេខទសភាគចៃដន្យ >= 0 និង < 1។ ដើម្បីបានចំនួនគត់ចន្លោះពី min ដល់ max សូមប្រើ Math.floor(Math.random() * (max - min + 1)) + min។'
        },
        syntax: `const dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice (1-6):", dice >= 1 && dice <= 6);`,
        output: `Dice (1-6): true`,
        useCase: {
          en: 'Rolling dice, picking random quiz questions, or scattering 3D stars in Three.js.',
          km: 'បោះគ្រាប់ឡុកឡាក់ ជ្រើសសំណួរចៃដន្យ ឬរាយផ្កាយ 3D ក្នុង Three.js។'
        },
        mistake: {
          bad: `Math.floor(Math.random() * 6); // Gives 0..5 (never 6!)`,
          good: `Math.floor(Math.random() * 6) + 1; // Gives 1..6`
        },
        exercise: {
          en: 'Generate a random integer between 10 and 20 inclusive.',
          km: 'បង្កើតចំនួនគត់ចៃដន្យចន្លោះពី 10 ដល់ 20 (រួមទាំង 10 និង 20)។'
        }
      },
      {
        num: '14',
        title: { en: 'Math.max() and Math.min()', km: '១៤. Method Math.max() និង Math.min()' },
        terms: ['Math.max()', 'Math.min()', 'clamp'],
        explanation: {
          en: 'Math.max(...) returns the largest argument and Math.min(...) returns the smallest. Combine them to clamp a value inside [min, max].',
          km: 'Math.max(...) ត្រឡប់លេខធំបំផុត ហើយ Math.min(...) ត្រឡប់លេខតូចបំផុត។ ផ្សំទាំងពីរដើម្បីកំណត់ដែនតម្លៃក្នុង [min, max]។'
        },
        syntax: `const scores = [45, 92, 78];
console.log(Math.max(...scores), Math.min(...scores));
console.log("Clamped:", Math.min(Math.max(150, 0), 100));`,
        output: `92 45
Clamped: 100`,
        useCase: {
          en: 'Finding highest/lowest prices and clamping 3D camera zoom or slider ranges.',
          km: 'រកតម្លៃខ្ពស់បំផុត/ទាបបំផុត និងកំណត់ដែន Zoom របស់កាមេរ៉ា 3D។'
        },
        mistake: {
          bad: `Math.max([45, 92, 78]); // NaN! (expects separate args)`,
          good: `Math.max(...[45, 92, 78]); // 92 (use spread ...)`
        },
        exercise: {
          en: 'Clamp the value -5 into the range 0..10 using Math.min and Math.max.',
          km: 'កំណត់តម្លៃ -5 ឱ្យស្ថិតក្នុងដែន 0..10 ដោយប្រើ Math.min និង Math.max។'
        }
      },
      {
        num: '15',
        title: { en: 'Math.abs()', km: '១៥. Method Math.abs()' },
        terms: ['Math.abs()', 'distance'],
        explanation: {
          en: 'Math.abs(x) returns the absolute (non-negative) value of a number — turning negative numbers positive while leaving positive numbers unchanged.',
          km: 'Math.abs(x) ត្រឡប់តម្លៃដាច់ខាត (មិនអវិជ្ជមាន) — បម្លែងលេខដកទៅជាលេខបូក និងទុកលេខបូកដដែល។'
        },
        syntax: `const diff = Math.abs(12 - 20);
console.log(diff, Math.abs(-3.5));`,
        output: `8 3.5`,
        useCase: {
          en: 'Measuring 1D distance between two points regardless of which side is larger.',
          km: 'វាស់ចម្ងាយរវាងចំណុចពីរ ដោយមិនគិតថាចំណុចណាធំជាង។'
        },
        mistake: {
          bad: `const gap = a - b; // Could be negative!`,
          good: `const gap = Math.abs(a - b); // Always >= 0`
        },
        exercise: {
          en: 'Find the positive distance between x1 = -4 and x2 = 9 using Math.abs().',
          km: 'រកចម្ងាយវិជ្ជមានរវាង x1 = -4 និង x2 = 9 ដោយប្រើ Math.abs()។'
        }
      },
      {
        num: '16',
        title: { en: 'Math.pow() and Math.sqrt()', km: '១៦. Method Math.pow() និង Math.sqrt()' },
        terms: ['Math.pow()', 'Math.sqrt()', 'Pythagoras'],
        explanation: {
          en: 'Math.pow(base, exp) raises base to exp (same as base ** exp). Math.sqrt(x) computes the square root of non-negative x (returns NaN if x < 0).',
          km: 'Math.pow(base, exp) គណនាស្វ័យគុណ (ដូច base ** exp)។ Math.sqrt(x) គណនាឫសការ៉េនៃ x >= 0 (ត្រឡប់ NaN បើ x < 0)។'
        },
        syntax: `const area = Math.pow(5, 2);
const side = Math.sqrt(area);
console.log(area, side);`,
        output: `25 5`,
        useCase: {
          en: 'Computing 2D/3D Euclidean distance between objects and compound growth.',
          km: 'គណនាចម្ងាយរវាងវត្ថុក្នុង 2D/3D និងអត្រាកំណើន។'
        },
        mistake: {
          bad: `Math.sqrt(-9); // NaN (negative input)`,
          good: `Math.sqrt(Math.abs(-9)); // 3`
        },
        exercise: {
          en: 'Compute the distance of point (6, 8) from origin (0, 0) using Math.pow and Math.sqrt.',
          km: 'គណនាចម្ងាយពី (0, 0) ទៅ (6, 8) ដោយប្រើ Math.pow និង Math.sqrt។'
        }
      },
      {
        num: '17',
        title: { en: 'Number()', km: '១៧. អនុគមន៍ Number()' },
        terms: ['Number()', 'strict conversion'],
        explanation: {
          en: 'Number(value) converts an entire string or boolean into a Number. It is strict: if any non-numeric character appears (like "42px"), it returns NaN.',
          km: 'Number(value) បម្លែងអក្សរទាំងមូល ឬ Boolean ទៅជាលេខ។ វាមានលក្ខណៈតឹងរ៉ឹង៖ បើមានអក្សរមិនមែនលេខ (ដូច "42px") វាត្រឡប់ NaN។'
        },
        syntax: `console.log(Number("42.5"), Number("  10  "), Number("42px"));`,
        output: `42.5 10 NaN`,
        useCase: {
          en: 'Converting clean form input strings (e.g. input.value) where trailing text should be rejected.',
          km: 'បម្លែងតម្លៃពីប្រអប់ Input ដែលតម្រូវឱ្យជាលេខសុទ្ធ។'
        },
        mistake: {
          bad: `Number("") // 0 (empty string silently becomes 0!)`,
          good: `raw.trim() === "" ? NaN : Number(raw)`
        },
        exercise: {
          en: 'Test Number("99"), Number(true), and Number("99kg") and inspect the outputs.',
          km: 'សាកល្បង Number("99"), Number(true) និង Number("99kg") រួចមើលលទ្ធផល។'
        }
      },
      {
        num: '18',
        title: { en: 'parseInt() and parseFloat()', km: '១៨. អនុគមន៍ parseInt() និង parseFloat()' },
        terms: ['parseInt(s, 10)', 'parseFloat()'],
        explanation: {
          en: 'parseInt(str, 10) reads a leading integer; parseFloat(str) reads a leading decimal. Both stop cleanly at trailing units like "px" or "USD".',
          km: 'parseInt(str, 10) អានចំនួនគត់ពីខាងដើម String; parseFloat(str) អានចំនួនទសភាគ។ ទាំងពីរឈប់អានត្រឹមឯកតាដូច "px" ឬ "USD"។'
        },
        syntax: `console.log(parseInt("42.9px", 10), parseFloat("42.9px"));`,
        output: `42 42.9`,
        useCase: {
          en: 'Reading CSS pixel values ("120px"), prices ("19.99USD"), or URL query numbers.',
          km: 'អានតម្លៃ CSS ("120px"), តម្លៃទំនិញ ("19.99USD") ឬលេខពី URL។'
        },
        mistake: {
          bad: `parseInt("price: 50", 10); // NaN (must start with a digit!)`,
          good: `parseInt("50 USD", 10);    // 50`
        },
        exercise: {
          en: 'Parse "18.75rem" with both parseInt(..., 10) and parseFloat() and compare.',
          km: 'បម្លែង "18.75rem" ដោយប្រើទាំង parseInt(..., 10) និង parseFloat() រួចប្រៀបធៀប។'
        }
      },
      {
        num: '19',
        title: { en: 'Number.isNaN() and NaN', km: '១៩. Number.isNaN() និង NaN' },
        terms: ['NaN', 'Number.isNaN()'],
        explanation: {
          en: 'NaN ("Not-a-Number") signals failed math or parsing. Prefer Number.isNaN(x) over global isNaN(x) because Number.isNaN() does not coerce strings.',
          km: 'NaN ("មិនមែនលេខ") បង្ហាញថាការគណនា ឬបម្លែងលេខបរាជ័យ។ គួរប្រើ Number.isNaN(x) ជាជាង isNaN(x) ព្រោះវាមិនបម្លែង String ដោយស្វ័យប្រវត្តិ។'
        },
        syntax: `const bad = Number("hello");
console.log(Number.isNaN(bad), Number.isNaN("hello"));`,
        output: `true false`,
        useCase: {
          en: 'Guarding calculator inputs so invalid text shows an error instead of breaking totals.',
          km: 'ការពារប្រអប់គណនា កុំឱ្យអក្សរខុសធ្វើឱ្យផលបូកក្លាយជា NaN។'
        },
        mistake: {
          bad: `if (x === NaN) { /* never runs! */ }`,
          good: `if (Number.isNaN(x)) { /* works! */ }`
        },
        exercise: {
          en: 'Check Number.isNaN(0 / 0) and Number.isNaN(42) in the sandbox.',
          km: 'ពិនិត្យ Number.isNaN(0 / 0) និង Number.isNaN(42) ក្នុងប្រអប់កូដ។'
        }
      },
      {
        num: '20',
        title: { en: 'Infinity and Number.isFinite()', km: '២០. Infinity និង Number.isFinite()' },
        terms: ['Infinity', '-Infinity', 'Number.isFinite()'],
        explanation: {
          en: 'Dividing a non-zero number by 0 produces Infinity or -Infinity. Number.isFinite(x) is the safest all-in-one check: it rejects NaN, Infinity, -Infinity, and non-numbers.',
          km: 'ការចែកលេខខុសពី 0 នឹង 0 បង្កើត Infinity ឬ -Infinity។ Number.isFinite(x) ជាការពិនិត្យមានសុវត្ថិភាពបំផុត ព្រោះវាបដិសេធទាំង NaN, Infinity និងតម្លៃមិនមែនលេខ។'
        },
        syntax: `console.log(10 / 0, Number.isFinite(10 / 0), Number.isFinite(42));`,
        output: `Infinity false true`,
        useCase: {
          en: 'Validating user numbers and API metrics before updating charts or 3D positions.',
          km: 'ផ្ទៀងផ្ទាត់លេខពីអ្នកប្រើ ឬ API មុននឹងបញ្ជូនទៅគំនូសតាង ឬកូអរដោនេ 3D។'
        },
        mistake: {
          bad: `typeof (1 / 0) === "number" // true, even though it's Infinity!`,
          good: `Number.isFinite(1 / 0)      // false (safely caught)`
        },
        exercise: {
          en: 'Test Number.isFinite() on 100, NaN, Infinity, and "100".',
          km: 'សាកល្បង Number.isFinite() លើ 100, NaN, Infinity និង "100"។'
        }
      },
      {
        num: '21',
        title: { en: 'toFixed() and Number Formatting', km: '២១. toFixed() និងការរៀបចំទម្រង់លេខ' },
        terms: ['.toFixed()', 'toLocaleString()'],
        explanation: {
          en: 'num.toFixed(2) rounds and formats a number to 2 decimal places as a String. For thousands separators (like 1,250,000), use num.toLocaleString("en-US").',
          km: 'num.toFixed(2) បង្គត់ និងបង្ហាញលេខ 2 ខ្ទង់ក្រោយក្បៀសជា String។ សម្រាប់ដាក់ក្បៀសខណ្ឌខ្ទង់ពាន់ (1,250,000) សូមប្រើ num.toLocaleString("en-US")។'
        },
        syntax: `const total = 1250.5;
console.log("$" + total.toFixed(2), total.toLocaleString("en-US"));`,
        output: `$1250.50 1,250.5`,
        useCase: {
          en: 'Formatting currency receipts, invoice totals, and dashboard KPI readouts.',
          km: 'រៀបចំតម្លៃលើវិក្កយបត្រ ផលបូកការបញ្ជាទិញ និងតួលេខលើ Dashboard។'
        },
        mistake: {
          bad: `(12.5).toFixed(2) + 1 // "12.501" (it's a string!)`,
          good: `(12.5 + 1).toFixed(2) // "13.50"`
        },
        exercise: {
          en: 'Format 9.4 as "$9.40" using toFixed(2) and Template Literals.',
          km: 'រៀបចំលេខ 9.4 ឱ្យចេញជា "$9.40" ដោយប្រើ toFixed(2) និង Template Literals។'
        }
      },
      {
        num: '22',
        title: {
          en: 'Floating-Point Precision & Number Properties',
          km: '២២. កំហុសទសភាគ (0.1 + 0.2) និង Number Properties'
        },
        terms: ['0.1 + 0.2', 'Number.MAX_SAFE_INTEGER', 'Number.isInteger()'],
        explanation: {
          en: 'JavaScript stores all numbers in 64-bit binary floating-point format (IEEE 754), so 0.1 + 0.2 equals 0.30000000000000004. For money or exact decimals, scale to integer cents or round with Math.round(n * 100) / 100. Use Number.MAX_SAFE_INTEGER (9007199254740991) and Number.isInteger() to check safe integer limits.',
          km: 'JavaScript រក្សាទុកលេខជាទម្រង់ Binary 64-bit (IEEE 754) ដូច្នេះ 0.1 + 0.2 ស្មើ 0.30000000000000004។ សម្រាប់លុយ ឬទសភាគជាក់លាក់ សូមគណនាជាសេន (ចំនួនគត់) ឬបង្គត់ដោយ Math.round(n * 100) / 100 និងប្រើ Number.MAX_SAFE_INTEGER ឬ Number.isInteger() ដើម្បីពិនិត្យព្រំដែនចំនួនគត់។'
        },
        useCase: {
          en: 'Preventing $0.30000000000000004 bugs in shopping carts, invoices, and high-ID database keys.',
          km: 'ការពារកំហុស $0.30000000000000004 ក្នុងកន្ត្រកទំនិញ វិក្កយបត្រ និងលេខ ID ធំៗក្នុង Database។'
        },
        syntax: `const raw = 0.1 + 0.2;
const fixed = Math.round(raw * 100) / 100;
console.log(raw, fixed);
console.log(Number.isInteger(42), Number.MAX_SAFE_INTEGER);`,
        output: `0.30000000000000004 0.3
true 9007199254740991`,
        mistake: {
          bad: `if (0.1 + 0.2 === 0.3) { /* false! */ }`,
          good: `if (Math.round((0.1 + 0.2) * 100) / 100 === 0.3) { /* true */ }`
        },
        exercise: {
          en: 'Add 0.1 + 0.2 and round it safely to 0.3 as a Number.',
          km: 'បូក 0.1 + 0.2 ហើយបង្គត់ដោយសុវត្ថិភាពទៅជា 0.3 ជាប្រភេទ Number។'
        }
      },
      {
        num: '23',
        title: {
          en: 'Practical Number Examples (HTML/DOM & UI)',
          km: '២៣. ឧទាហរណ៍លេខជាក់ស្តែងជាមួយ HTML/DOM និង UI'
        },
        terms: ['input.value', 'parseFloat()', 'clamp', 'progress %'],
        explanation: {
          en: 'In real web apps, values read from HTML <input> elements (input.value) are always Strings—even for <input type="number">. Always convert with Number() or parseFloat(), validate with Number.isFinite(), clamp to valid min/max ranges, and format cleanly for UI labels.',
          km: 'ក្នុងគេហទំព័រពិត តម្លៃដែលអានពី HTML <input> (input.value) តែងតែជា String ទោះជា <input type="number"> ក៏ដោយ។ ត្រូវបម្លែងជាលេខដោយ Number() ឬ parseFloat(), ពិនិត្យដោយ Number.isFinite(), កំណត់ព្រំដែន min/max និងរៀបចំទម្រង់មុនបង្ហាញលើ UI។'
        },
        useCase: {
          en: 'Reading HTML quantity/price inputs, calculating completion percentages, and clamping 3D slider controls.',
          km: 'អានតម្លៃចំនួនទំនិញពី HTML Form គណនាភាគរយវឌ្ឍនភាព និងកំណត់ព្រំដែន Slider សម្រាប់វត្ថុ 3D។'
        },
        syntax: `// Simulated HTML <input> value (always a String!)
const qtyInput = "3";
const unitPrice = 14.5;
const qty = Math.max(1, parseInt(qtyInput, 10) || 1);
const total = Math.round(qty * unitPrice * 100) / 100;
console.log(\`Qty: \${qty}, Total: $\${total.toFixed(2)}\`);`,
        output: `Qty: 3, Total: $43.50`,
        mistake: {
          bad: `const qty = "3";
console.log(qty + 1); // "31" (string concatenation!)`,
          good: `const qty = Number("3");
console.log(qty + 1); // 4`
        },
        exercise: {
          en: 'Convert input string "5" to a number, clamp it between 1 and 10, and multiply by 12.5.',
          km: 'បម្លែង String "5" ទៅជាលេខ កំណត់ព្រំដែនចន្លោះ 1 ដល់ 10 រួចគុណនឹង 12.5។'
        }
      }
    ]
  },

  'stage-10': {
    id: 'stage-10',
    stageNumber: '10',
    category: 'data',
    dataVisualizer: 'date',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: {
      en: 'Stage 10: Dates & Time',
      km: 'ដំណាក់កាលទី ១០៖ កាលបរិច្ឆេទ និងពេលវេលា (Dates & Time)'
    },
    objectives: {
      en: [
        'Create Date objects accurately with new Date(), timestamps, ISO strings, and numeric arguments (year, monthIndex, day) without silent rollover bugs.',
        'Extract and update date/time parts with getFullYear(), getMonth() (0–11), getDate(), getDay(), getHours(), and setter methods.',
        'Format dates for humans and APIs (toDateString, toTimeString, toISOString, toLocaleDateString/TimeString) and distinguish UTC from local time.',
        'Compare dates via timestamps (getTime(), Date.now()), compute DST-safe day differences with Date.UTC(), validate Invalid Date, and build countdown timers.'
      ],
      km: [
        'បង្កើត Date Object ឱ្យត្រឹមត្រូវដោយ new Date(), Timestamp, ISO String និងតម្លៃលេខ (year, monthIndex, day) ដោយជៀសវាងកំហុសខែលើសថ្ងៃ។',
        'ទាញយក និងកំណត់ផ្នែកកាលបរិច្ឆេទ/ម៉ោងដោយ getFullYear(), getMonth() (0–11), getDate(), getDay(), getHours() និង Setter Methods។',
        'រៀបចំទម្រង់កាលបរិច្ឆេទសម្រាប់អ្នកប្រើ និង API (toDateString, toTimeString, toISOString, toLocaleDateString/TimeString) និងយល់ពី UTC ធៀបនឹង Local Time។',
        'ប្រៀបធៀបកាលបរិច្ឆេទដោយ Timestamp (getTime(), Date.now()), គណនាគម្លាតថ្ងៃត្រឹមត្រូវដោយ Date.UTC(), ពិនិត្យ Invalid Date និងបង្កើតកម្មវិធីរាប់ថយក្រោយ។'
      ]
    },
    concept: {
      en: 'JavaScript represents a specific moment in time using the built-in Date object, which internally stores the number of milliseconds elapsed since the Unix Epoch (January 1, 1970 00:00:00 UTC). From that single timestamp, Date methods let you read or modify local and UTC calendar components, format strings for any locale, measure exact durations, and power live clocks, schedules, and countdown timers.',
      km: 'JavaScript តំណាងឱ្យពេលវេលាជាក់លាក់មួយដោយប្រើ Date Object ដែលផ្ទុកចំនួនមិល្លីវិនាទីរាប់ចាប់ពី Unix Epoch (ថ្ងៃទី ១ ខែមករា ឆ្នាំ ១៩៧០ ម៉ោង 00:00:00 UTC)។ ពីតម្លៃ Timestamp តែមួយនោះ អ្នកអាចអាន ឬកែប្រែកាលបរិច្ឆេទតាមម៉ោងក្នុងតំបន់ (Local) ឬ UTC, រៀបចំទម្រង់បង្ហាញ, គណនាគម្លាតពេលវេលា និងបង្កើតនាឡិកាផ្ទាល់ ឬកម្មវិធីរាប់ថយក្រោយ។'
    },
    khmerExplanation:
      'សូមគិតថា Date Object ដូចជានាឡិកាឌីជីថល និងប្រតិទិនសកលក្នុង JavaScript៖ ខាងក្នុងវាផ្ទុកតែលេខមិល្លីវិនាទី (Timestamp) ប៉ុណ្ណោះ ប៉ុន្តែវាអាចបង្ហាញជាឆ្នាំ ខែ ថ្ងៃ ម៉ោង នាទី វិនាទី ទាំងតាមម៉ោងក្នុងតំបន់ និងម៉ោងសកល UTC។ ចំណុចសំខាន់ ៣ ដែលអ្នកចាប់ផ្តើមត្រូវចាំជានិច្ច៖ (1) getMonth() រាប់ពី 0 ដល់ 11 (មករា = 0, ធ្នូ = 11), (2) getDate() ជាថ្ងៃក្នុងខែ (1–31) ចំណែក getDay() ជាថ្ងៃក្នុងសប្តាហ៍ (0=អាទិត្យ ដល់ 6=សៅរ៍), និង (3) ត្រូវពិនិត្យ Invalid Date ដោយ Number.isNaN(d.getTime())។',
    terms: [
      {
        term: 'Date Object',
        en: 'Built-in JavaScript object representing a single instant in time in milliseconds since 1970-01-01T00:00:00.000Z.',
        km: 'Object មានស្រាប់ក្នុង JavaScript សម្រាប់ផ្ទុកពេលវេលាជាក់លាក់មួយគិតជាមិល្លីវិនាទីចាប់ពី 1970-01-01 UTC។'
      },
      {
        term: 'Timestamp (Epoch ms)',
        en: 'Numeric milliseconds since the Unix Epoch returned by date.getTime() or Date.now() — ideal for math and comparisons.',
        km: 'លេខមិល្លីវិនាទីរាប់ពី Unix Epoch ដែលបានពី date.getTime() ឬ Date.now() — ងាយស្រួលបំផុតសម្រាប់គណនា និងប្រៀបធៀប។'
      },
      {
        term: 'getMonth() (0–11)',
        en: 'Returns a zero-based month index where January is 0 and December is 11. Always add +1 for human display.',
        km: 'ត្រឡប់លេខរៀងខែចាប់ពី 0 ដល់ 11 (មករា = 0, ធ្នូ = 11)។ ត្រូវបូក +1 ជានិច្ចពេលបង្ហាញដល់អ្នកប្រើ។'
      },
      {
        term: 'getDate() vs getDay()',
        en: 'getDate() returns the day of the month (1–31), while getDay() returns the weekday index (0 = Sunday .. 6 = Saturday).',
        km: 'getDate() ត្រឡប់ថ្ងៃក្នុងខែ (1–31) ចំណែក getDay() ត្រឡប់ថ្ងៃក្នុងសប្តាហ៍ (0 = អាទិត្យ ដល់ 6 = សៅរ៍)។'
      },
      {
        term: 'UTC vs Local Time',
        en: 'UTC is the global timezone-neutral reference (toISOString(), getUTCHours()), while Local Time uses the user device timezone.',
        km: 'UTC ជាម៉ោងស្តង់ដារសកលមិនអាស្រ័យតំបន់ (toISOString(), getUTCHours()) ចំណែក Local Time ប្រើម៉ោងតាមឧបករណ៍អ្នកប្រើ។'
      },
      {
        term: 'Invalid Date',
        en: 'A Date created from invalid input has NaN as its timestamp. Detect it reliably with Number.isNaN(d.getTime()).',
        km: 'Date ដែលបង្កើតពីទិន្នន័យខុសមាន Timestamp ជា NaN។ ពិនិត្យវាដោយ Number.isNaN(d.getTime())។'
      }
    ],
    syntax: `// 1. Create Dates (Local components: monthIndex is 0-11!)
const launch = new Date(2026, 5, 15, 9, 30, 0); // June 15, 2026 09:30 local
const nowMs = Date.now();                        // Current Epoch timestamp (ms)

// 2. Read & Format Date Parts
console.log(launch.getFullYear(), launch.getMonth() + 1, launch.getDate());
console.log(launch.toDateString(), "|", launch.toISOString());

// 3. Compare Timestamps & Validate
const bad = new Date("not-a-date");
console.log("Is invalid:", Number.isNaN(bad.getTime()));`,
    starterCode: `// Stage 10: Dates & Time + Live 3D Timeline Sync
const eventDate = new Date(Date.UTC(2026, 5, 15, 12, 0, 0)); // June 15, 2026 UTC
const targetDate = new Date(Date.UTC(2026, 5, 20, 18, 30, 0)); // June 20, 2026 UTC

const diffMs = targetDate.getTime() - eventDate.getTime();
const totalDays = Math.floor(diffMs / 86400000);
const remHours = Math.floor((diffMs % 86400000) / 3600000);
const remMinutes = Math.floor((diffMs % 3600000) / 60000);

console.log("Event ISO (UTC):", eventDate.toISOString());
console.log("UTC Year/Month/Day:", eventDate.getUTCFullYear(), eventDate.getUTCMonth() + 1, eventDate.getUTCDate());
console.log("Valid Date:", !Number.isNaN(eventDate.getTime()));
console.log("Gap to Target:", totalDays + "d " + remHours + "h " + remMinutes + "m");

// Sync markers onto the 3D Timeline!
sceneAPI.syncDate({
  mode: "difference",
  selectedIso: eventDate.toISOString(),
  startIso: eventDate.toISOString(),
  endIso: targetDate.toISOString(),
  targetIso: targetDate.toISOString()
});`,
    expectedOutput: `Event ISO (UTC): 2026-06-15T12:00:00.000Z
UTC Year/Month/Day: 2026 6 15
Valid Date: true
Gap to Target: 5d 6h 30m`,
    steps: {
      en: [
        'Line 2 creates eventDate using Date.UTC(2026, 5, 15, 12, 0, 0). Remember monthIndex 5 means June (month 6).',
        'Line 3 creates targetDate 5 days, 6 hours, and 30 minutes later in UTC.',
        'Line 5 subtracts eventDate.getTime() from targetDate.getTime() to get the exact difference in milliseconds (diffMs).',
        'Lines 6–8 convert diffMs into whole days (86,400,000 ms/day), remaining hours (3,600,000 ms/hour), and remaining minutes (60,000 ms/minute).',
        'Lines 10–13 log the ISO-8601 UTC string, UTC year/month+1/day, validity via !Number.isNaN(eventDate.getTime()), and the formatted gap.',
        'Lines 16–22 call sceneAPI.syncDate(...) to update the 3D Timeline markers and Interactive Date Visualizer live.'
      ],
      km: [
        'ជួរទី ២ បង្កើត eventDate ដោយ Date.UTC(2026, 5, 15, 12, 0, 0)។ ចងចាំថា monthIndex 5 គឺខែមិថុនា (ខែទី ៦)។',
        'ជួរទី ៣ បង្កើត targetDate ដែលស្ថិតនៅ ៥ ថ្ងៃ ៦ ម៉ោង និង ៣០ នាទីខាងមុខក្នុង UTC។',
        'ជួរទី ៥ ដក eventDate.getTime() ចេញពី targetDate.getTime() ដើម្បីបានគម្លាតគិតជាមិល្លីវិនាទី (diffMs)។',
        'ជួរទី ៦–៨ បម្លែង diffMs ទៅជាចំនួនថ្ងៃពេញ (86,400,000 ms/ថ្ងៃ), ម៉ោងដែលសល់ និងនាទីដែលសល់។',
        'ជួរទី ១០–១៣ log ទម្រង់ ISO-8601 UTC, ឆ្នាំ/ខែ+1/ថ្ងៃ, ការពិនិត្យសុពលភាពដោយ !Number.isNaN(eventDate.getTime()) និងគម្លាតពេលវេលា។',
        'ជួរទី ១៦–២២ ហៅ sceneAPI.syncDate(...) ដើម្បីធ្វើបច្ចុប្បន្នភាពបន្ទាត់ពេលវេលា 3D និង Date Visualizer ផ្ទាល់។'
      ]
    },
    mistakes: [
      {
        bad: `const d = new Date(2026, 1, 15); // Expecting January 15
console.log(d.getMonth()); // 1 (Actually February!)`,
        good: `const d = new Date(2026, 0, 15); // 0 = January
console.log(d.getMonth() + 1); // 1 (January)`,
        explanation: {
          en: 'Months in JavaScript Date are 0-indexed (0 = Jan .. 11 = Dec). Always subtract 1 when passing a month number and add +1 when displaying getMonth().',
          km: 'ខែក្នុង JavaScript Date រាប់ពី 0 ដល់ 11 (0 = មករា .. 11 = ធ្នូ)។ ត្រូវដក 1 ពេលបញ្ចូល និងបូក +1 ពេលបង្ហាញ getMonth()។'
        }
      },
      {
        bad: `const d = new Date(2026, 5, 15);
console.log("Day of month:", d.getDay()); // 1 (Monday, NOT 15!)`,
        good: `const d = new Date(2026, 5, 15);
console.log("Day of month:", d.getDate()); // 15`,
        explanation: {
          en: 'getDay() returns the weekday (0 = Sunday .. 6 = Saturday). Use getDate() to get the calendar day of the month (1–31).',
          km: 'getDay() ត្រឡប់ថ្ងៃក្នុងសប្តាហ៍ (0 = អាទិត្យ .. 6 = សៅរ៍)។ ត្រូវប្រើ getDate() ដើម្បីយកថ្ងៃក្នុងខែ (1–31)។'
        }
      },
      {
        bad: `const d = new Date("2026-06-15");
// Parsed as UTC midnight — in negative UTC offsets it shows June 14 locally!`,
        good: `const d = new Date(2026, 5, 15); // Explicit local midnight
// Or use Date.UTC(2026, 5, 15) when you intentionally want UTC`,
        explanation: {
          en: 'Date-only ISO strings like "2026-06-15" are parsed as UTC midnight, which can shift backward by a day in timezones west of UTC. Use new Date(y, m - 1, d) for local calendar dates.',
          km: 'String កាលបរិច្ឆេទតែឯងដូច "2026-06-15" ត្រូវបានអានជាម៉ោង 00:00 UTC ដែលអាចរំកិលថយក្រោយ ១ ថ្ងៃនៅតំបន់ម៉ោងខ្លះ។ ប្រើ new Date(y, m - 1, d) សម្រាប់កាលបរិច្ឆេទក្នុងតំបន់។'
        }
      },
      {
        bad: `const d = new Date("invalid");
if (d === NaN) { console.log("Bad"); } // Never runs!`,
        good: `const d = new Date("invalid");
if (Number.isNaN(d.getTime())) { console.log("Invalid Date"); }`,
        explanation: {
          en: 'An Invalid Date is still an object, and NaN never equals itself. Always check Number.isNaN(date.getTime()) before using a Date.',
          km: 'Invalid Date នៅតែជា Object ហើយ NaN មិនស្មើនឹងខ្លួនឯងទេ។ ត្រូវពិនិត្យ Number.isNaN(date.getTime()) ជានិច្ចមុនប្រើ Date។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create two UTC dates: start = new Date(Date.UTC(2026, 0, 1)) and end = new Date(Date.UTC(2026, 0, 11, 12, 0)). Compute whole days and remaining hours between them, log both, and call sceneAPI.syncDate({ mode: "difference", startIso: start.toISOString(), endIso: end.toISOString(), selectedIso: end.toISOString() }).',
        km: 'បង្កើតកាលបរិច្ឆេទ UTC ពីរ៖ start = new Date(Date.UTC(2026, 0, 1)) និង end = new Date(Date.UTC(2026, 0, 11, 12, 0))។ គណនាចំនួនថ្ងៃពេញ និងម៉ោងដែលសល់រវាងទាំងពីរ, log លទ្ធផល រួចហៅ sceneAPI.syncDate({ mode: "difference", startIso: start.toISOString(), endIso: end.toISOString(), selectedIso: end.toISOString() })។'
      },
      hint: {
        en: 'const diffMs = end.getTime() - start.getTime(); const days = Math.floor(diffMs / 86400000); const hours = Math.floor((diffMs % 86400000) / 3600000);',
        km: 'const diffMs = end.getTime() - start.getTime(); const days = Math.floor(diffMs / 86400000); const hours = Math.floor((diffMs % 86400000) / 3600000);'
      },
      starterCode: `const start = new Date(Date.UTC(2026, 0, 1, 0, 0));
const end = new Date(Date.UTC(2026, 0, 11, 12, 0));

// TODO 1: calculate diffMs using getTime()
const diffMs = 0;

// TODO 2: convert diffMs to whole days and remaining hours
const days = 0;
const hours = 0;

console.log("Days:", days, "| Hours:", hours);
sceneAPI.syncDate({
  mode: "difference",
  startIso: start.toISOString(),
  endIso: end.toISOString(),
  selectedIso: end.toISOString()
});`,
      modelSolution: {
        code: `const start = new Date(Date.UTC(2026, 0, 1, 0, 0));
const end = new Date(Date.UTC(2026, 0, 11, 12, 0));

const diffMs = end.getTime() - start.getTime();
const days = Math.floor(diffMs / 86400000);
const hours = Math.floor((diffMs % 86400000) / 3600000);

console.log("Days:", days, "| Hours:", hours);
sceneAPI.syncDate({
  mode: "difference",
  startIso: start.toISOString(),
  endIso: end.toISOString(),
  selectedIso: end.toISOString()
});`,
        explanation: {
          en: 'Subtracting start.getTime() from end.getTime() yields 907,200,000 ms, which equals 10 whole days and 12 remaining hours.',
          km: 'ការដក start.getTime() ចេញពី end.getTime() បាន 907,200,000 ms ដែលស្មើនឹង ១០ ថ្ងៃពេញ និង ១២ ម៉ោងដែលសល់។'
        }
      }
    },
    visual3d: {
      mode: 'date-timeline',
      title: {
        en: '3D Interactive Timeline (Past · Now · Selected · Future)',
        km: 'បន្ទាត់ពេលវេលា 3D អន្តរកម្ម (អតីតកាល · បច្ចុប្បន្ន · ជ្រើសរើស · អនាគត)'
      },
      caption: {
        en: 'Explore time spatially along the 3D rail: emerald marks Now, indigo/amber tracks your Selected date, cyan marks the Future countdown target, and the progress bar updates live.',
        km: 'ស្វែងយល់ពីពេលវេលាលើបន្ទាត់ 3D៖ ពណ៌បៃតងជាបច្ចុប្បន្ន (Now), ពណ៌ខៀវ/ទឹកក្រូចជាកាលបរិច្ឆេទដែលជ្រើស, ពណ៌ផ្ទៃមេឃជាគោលដៅអនាគត ហើយរបារវឌ្ឍនភាពប្តូរតាមផ្ទាល់។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'Date Object Fundamentals', km: '០១. មូលដ្ឋានគ្រឹះនៃ Date Object' },
        terms: ['new Date()', 'Epoch', 'milliseconds'],
        explanation: {
          en: 'A JavaScript Date stores one exact instant as milliseconds since Jan 1, 1970 00:00:00 UTC (the Unix Epoch). Calling new Date() without arguments captures the current system time.',
          km: 'Date ក្នុង JavaScript ផ្ទុកពេលវេលាជាក់លាក់មួយជាមិល្លីវិនាទីរាប់ចាប់ពីថ្ងៃទី ១ មករា ១៩៧០ ម៉ោង 00:00:00 UTC។ ការហៅ new Date() ទទេ នឹងយកម៉ោងបច្ចុប្បន្ន។'
        },
        useCase: {
          en: 'Timestamping user actions, logging analytics events, and displaying current dates in dashboards.',
          km: 'កត់ត្រាពេលវេលាសកម្មភាពអ្នកប្រើ និងបង្ហាញកាលបរិច្ឆេទបច្ចុប្បន្នលើផ្ទាំងគ្រប់គ្រង។'
        },
        syntax: `const now = new Date();
console.log(typeof now, now instanceof Date);`,
        output: `object true`,
        mistake: {
          bad: `const now = Date(); // Returns a String, NOT a Date object!`,
          good: `const now = new Date(); // Returns a real Date instance`
        },
        exercise: {
          en: 'Create a Date instance with new Date() and verify both typeof and instanceof Date.',
          km: 'បង្កើត Date ដោយ new Date() រួចផ្ទៀងផ្ទាត់ typeof និង instanceof Date។'
        }
      },
      {
        num: '02',
        title: { en: 'Creating Dates (4 Main Ways)', km: '០២. របៀបបង្កើតកាលបរិច្ឆេទ (៤ វិធីសំខាន់ៗ)' },
        terms: ['new Date()', 'ms', 'ISO string', '(y, m, d)'],
        explanation: {
          en: 'You can create Dates from: (1) current time new Date(), (2) milliseconds new Date(0), (3) full ISO string new Date("2026-06-15T09:30:00Z"), or (4) local numeric parts new Date(2026, 5, 15) where monthIndex is 0–11.',
          km: 'អ្នកអាចបង្កើត Date តាម ៤ វិធី៖ (1) new Date(), (2) មិល្លីវិនាទី new Date(0), (3) ISO String new Date("2026-06-15T09:30:00Z"), ឬ (4) តម្លៃលេខក្នុងតំបន់ new Date(2026, 5, 15) ដែលខែរាប់ពី 0–11។'
        },
        useCase: {
          en: 'Parsing API timestamps, building calendar events, and initializing form date pickers safely.',
          km: 'អាន Timestamp ពី API, បង្កើតព្រឹត្តិការណ៍ប្រតិទិន និងកំណត់តម្លៃដើមលើ Date Picker។'
        },
        syntax: `const epoch = new Date(0);
const iso = new Date("2026-06-15T12:00:00Z");
const local = new Date(2026, 5, 15, 9, 30);
console.log(epoch.toISOString(), iso.getUTCFullYear(), local.getDate());`,
        output: `1970-01-01T00:00:00.000Z 2026 15`,
        mistake: {
          bad: `new Date(2025, 1, 29); // Silent rollover to March 1, 2025!`,
          good: `// Always verify y/m/d match after constructing local Dates (2025 is not a leap year)`
        },
        exercise: {
          en: 'Create a Date for December 25, 2026 using numeric arguments (remember monthIndex 11).',
          km: 'បង្កើត Date សម្រាប់ថ្ងៃទី ២៥ ធ្នូ ២០២៦ ដោយប្រើតម្លៃលេខ (ចងចាំថាខែធ្នូគឺលេខ 11)។'
        }
      },
      {
        num: '03',
        title: { en: 'Date.now()', km: '០៣. វិធីសាស្ត្រ Date.now()' },
        terms: ['Date.now()', 'performance', 'timestamp'],
        explanation: {
          en: 'Date.now() is a fast static method that returns the current Unix timestamp in milliseconds directly as a Number without allocating a new Date object.',
          km: 'Date.now() ជា Static Method រហ័សដែលត្រឡប់ Timestamp បច្ចុប្បន្នគិតជាមិល្លីវិនាទីជា Number ផ្ទាល់ ដោយមិនបាច់បង្កើត Date Object ថ្មី។'
        },
        useCase: {
          en: 'Measuring elapsed time, generating unique IDs, cache expiration checks, and countdown ticks.',
          km: 'វាស់រយៈពេលដំណើរការកូដ បង្កើត ID ពិនិត្យផុតកំណត់ Cache និងគណនា Countdown។'
        },
        syntax: `const startMs = Date.now();
console.log(typeof startMs, startMs > 1_700_000_000_000);`,
        output: `number true`,
        mistake: {
          bad: `const ts = new Date().now(); // TypeError: now is not a function`,
          good: `const ts = Date.now(); // Static method on Date constructor`
        },
        exercise: {
          en: 'Store Date.now() in a variable and compute a timestamp 1 hour (3_600_000 ms) in the future.',
          km: 'រក្សាទុក Date.now() ក្នុងអថេរ រួចគណនា Timestamp ១ ម៉ោង (3_600_000 ms) ខាងមុខ។'
        }
      },
      {
        num: '04',
        title: { en: 'Getting Date Values', km: '០៤. ការទាញយកតម្លៃកាលបរិច្ឆេទ (Getters)' },
        terms: ['getFullYear()', 'getMonth()', 'getDate()', 'getDay()'],
        explanation: {
          en: 'Use getFullYear() for the 4-digit year, getMonth() for 0–11 month index, getDate() for day of month (1–31), and getDay() for weekday (0 = Sunday .. 6 = Saturday).',
          km: 'ប្រើ getFullYear() យកឆ្នាំ ៤ ខ្ទង់, getMonth() យកខែ (0–11), getDate() យកថ្ងៃក្នុងខែ (1–31) និង getDay() យកថ្ងៃក្នុងសប្តាហ៍ (0=អាទិត្យ .. 6=សៅរ៍)។'
        },
        useCase: {
          en: 'Rendering custom calendars, birthday checks, and weekday badges (e.g. Weekend vs Weekday).',
          km: 'បង្កើតប្រតិទិនផ្ទាល់ខ្លួន ពិនិត្យថ្ងៃខួបកំណើត និងបង្ហាញថ្ងៃក្នុងសប្តាហ៍។'
        },
        syntax: `const d = new Date(2026, 3, 14); // April 14, 2026 (Tuesday)
console.log(d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getDay());`,
        output: `2026 4 14 2`,
        mistake: {
          bad: `d.getYear(); // Deprecated! Returns 126 instead of 2026`,
          good: `d.getFullYear(); // Always returns full 4-digit year (2026)`
        },
        exercise: {
          en: 'Create a Date for 2026-07-04 locally and log year, month (1–12), date, and weekday index.',
          km: 'បង្កើត Date សម្រាប់ 2026-07-04 រួច log ឆ្នាំ ខែ (1–12) ថ្ងៃ និងលេខថ្ងៃក្នុងសប្តាហ៍។'
        }
      },
      {
        num: '05',
        title: { en: 'Getting Time Values', km: '០៥. ការទាញយកតម្លៃម៉ោង (Time Getters)' },
        terms: ['getHours()', 'getMinutes()', 'getSeconds()', 'getMilliseconds()'],
        explanation: {
          en: 'Read clock components with getHours() (0–23), getMinutes() (0–59), getSeconds() (0–59), and getMilliseconds() (0–999). Pad single digits with String(n).padStart(2, "0") for HH:MM:SS clocks.',
          km: 'អានផ្នែកម៉ោងដោយ getHours() (0–23), getMinutes() (0–59), getSeconds() (0–59) និង getMilliseconds() (0–999)។ ប្រើ padStart(2, "0") ដើម្បីបង្ហាញទម្រង់ 09:05:03។'
        },
        useCase: {
          en: 'Building digital clocks, workout stopwatches, and timestamped chat message labels.',
          km: 'បង្កើតនាឡិកាឌីជីថល កម្មវិធីចាប់ម៉ោង និងបង្ហាញម៉ោងផ្ញើសារក្នុងកម្មវិធីជជែក។'
        },
        syntax: `const t = new Date(2026, 0, 1, 8, 5, 9, 250);
const hh = String(t.getHours()).padStart(2, "0");
const mm = String(t.getMinutes()).padStart(2, "0");
console.log(\`\${hh}:\${mm} (\${t.getMilliseconds()}ms)\`);`,
        output: `08:05 (250ms)`,
        mistake: {
          bad: `\`\${t.getHours()}:\${t.getMinutes()}\` // "8:5" (missing leading zero)`,
          good: `\`\${String(t.getHours()).padStart(2, "0")}:\${String(t.getMinutes()).padStart(2, "0")}\` // "08:05"`
        },
        exercise: {
          en: 'Format 7 hours, 4 minutes, 2 seconds as "07:04:02" using padStart(2, "0").',
          km: 'រៀបចំម៉ោង 7 នាទី 4 វិនាទី 2 ទៅជា "07:04:02" ដោយប្រើ padStart(2, "0")។'
        }
      },
      {
        num: '06',
        title: { en: 'Setting Date Values & Month Rollover', km: '០៦. ការកែប្រែតម្លៃកាលបរិច្ឆេទ (Setters & Rollover)' },
        terms: ['setFullYear()', 'setMonth()', 'setDate()', 'setHours()'],
        explanation: {
          en: 'Setter methods mutate a Date in place (e.g. d.setDate(d.getDate() + 7) adds 7 days). Watch out for month rollover: calling setMonth(1) on Jan 31 rolls over into March because Feb has no 31st day!',
          km: 'Setter Methods កែប្រែ Date ដោយផ្ទាល់ (ឧ. d.setDate(d.getDate() + 7) បូក ៧ ថ្ងៃ)។ ប្រយ័ត្នការលើសថ្ងៃខែ៖ ការហៅ setMonth(1) លើថ្ងៃ ៣១ មករា នឹងរំកិលទៅខែមីនា ព្រោះខែកុម្ភៈគ្មានថ្ងៃ ៣១ ទេ!'
        },
        useCase: {
          en: 'Calculating invoice due dates (+30 days), rescheduling meetings, and resetting time to midnight.',
          km: 'គណនាថ្ងៃផុតកំណត់វិក្កយបត្រ (+៣០ ថ្ងៃ) និងកែម៉ោងប្រជុំ។'
        },
        syntax: `const d = new Date(2026, 0, 28); // Jan 28, 2026
d.setDate(d.getDate() + 5);      // Safely rolls into Feb 2!
console.log(d.getFullYear(), d.getMonth() + 1, d.getDate());`,
        output: `2026 2 2`,
        mistake: {
          bad: `const d = new Date(2026, 0, 31); d.setMonth(1); // Rolls to March 3!`,
          good: `const d = new Date(2026, 0, 31); d.setDate(1); d.setMonth(1); // Feb 1`
        },
        exercise: {
          en: 'Clone a Date with new Date(orig.getTime()) and add 10 days using setDate() without mutating orig.',
          km: 'ចម្លង Date ដោយ new Date(orig.getTime()) រួចបូក ១០ ថ្ងៃដោយ setDate() ដោយមិនកែប្រែ Date ដើម។'
        }
      },
      {
        num: '07',
        title: { en: 'Date Formatting Methods', km: '០៧. ការរៀបចំទម្រង់បង្ហាញកាលបរិច្ឆេទ (Formatting)' },
        terms: ['toDateString()', 'toTimeString()', 'toISOString()', 'toLocaleDateString()'],
        explanation: {
          en: 'Use toISOString() for databases and APIs (always UTC, sortable). Use toLocaleDateString() and toLocaleTimeString() for user-friendly local display, or toDateString()/toTimeString() for quick English readable strings.',
          km: 'ប្រើ toISOString() សម្រាប់ Database និង API (ជា UTC ជានិច្ច)។ ប្រើ toLocaleDateString() និង toLocaleTimeString() សម្រាប់បង្ហាញដល់អ្នកប្រើតាមតំបន់ ឬ toDateString()/toTimeString()។'
        },
        useCase: {
          en: 'Sending ISO-8601 strings to backend APIs while rendering localized dates in the browser UI.',
          km: 'ផ្ញើទម្រង់ ISO-8601 ទៅកាន់ Server ខណៈបង្ហាញកាលបរិច្ឆេទងាយអានដល់អ្នកប្រើ។'
        },
        syntax: `const d = new Date(Date.UTC(2026, 5, 15, 14, 30));
console.log(d.toISOString());
console.log(d.toLocaleDateString("en-US", { timeZone: "UTC", dateStyle: "medium" }));`,
        output: `2026-06-15T14:30:00.000Z
Jun 15, 2026`,
        mistake: {
          bad: `new Date("invalid").toISOString(); // Throws RangeError!`,
          good: `if (!Number.isNaN(d.getTime())) console.log(d.toISOString());`
        },
        exercise: {
          en: 'Call toDateString(), toISOString(), and toLocaleDateString() on a valid Date and compare outputs.',
          km: 'ហៅ toDateString(), toISOString() និង toLocaleDateString() លើ Date មួយ រួចប្រៀបធៀបលទ្ធផល។'
        }
      },
      {
        num: '08',
        title: { en: 'Date Comparison', km: '០៨. ការប្រៀបធៀបកាលបរិច្ឆេទ (Date Comparison)' },
        terms: ['>', '<', 'getTime()', '=== pitfall'],
        explanation: {
          en: 'Operators < and > compare Dates by timestamp automatically, but === checks object reference — two separate Date objects with the exact same instant are NOT ===! Always compare equality with a.getTime() === b.getTime().',
          km: 'សញ្ញា < និង > ប្រៀបធៀប Date តាម Timestamp ដោយស្វ័យប្រវត្តិ ប៉ុន្តែ === ប្រៀបធៀបទីតាំងអង្គចងចាំ (Object Reference)! ដូច្នេះត្រូវប្រៀបធៀបភាពស្មើគ្នាដោយ a.getTime() === b.getTime() ជានិច្ច។'
        },
        useCase: {
          en: 'Checking whether a coupon is expired, sorting events chronologically, or testing equal timestamps.',
          km: 'ពិនិត្យថាគូប៉ុងផុតកំណត់ឬនៅ និងតម្រៀបព្រឹត្តិការណ៍តាមលំដាប់ពេលវេលា។'
        },
        syntax: `const a = new Date("2026-06-15T00:00:00Z");
const b = new Date("2026-06-15T00:00:00Z");
console.log("Object ===:", a === b, "| Timestamp ===:", a.getTime() === b.getTime());`,
        output: `Object ===: false | Timestamp ===: true`,
        mistake: {
          bad: `if (dateA === dateB) { /* Always false for two instances! */ }`,
          good: `if (dateA.getTime() === dateB.getTime()) { /* Accurate! */ }`
        },
        exercise: {
          en: 'Sort an array of 3 Date objects from earliest to latest using (a, b) => a.getTime() - b.getTime().',
          km: 'តម្រៀប Array នៃ Date ៣ ពីមុនទៅក្រោយដោយប្រើ (a, b) => a.getTime() - b.getTime()។'
        }
      },
      {
        num: '09',
        title: { en: 'Timestamps & Unix Seconds', km: '០៩. Timestamp និង Unix Seconds' },
        terms: ['getTime()', 'Date.now()', 'Unix seconds'],
        explanation: {
          en: 'JavaScript timestamps are in milliseconds (13 digits), whereas many backend APIs (JWT exp, Stripe, SQL) use Unix seconds (10 digits). Convert between them by dividing or multiplying by 1000.',
          km: 'Timestamp ក្នុង JavaScript គិតជាមិល្លីវិនាទី (១៣ ខ្ទង់) ចំណែក API ខ្លះប្រើ Unix Seconds (១០ ខ្ទង់)។ បម្លែងរវាងទាំងពីរដោយចែក ឬគុណនឹង 1000។'
        },
        useCase: {
          en: 'Validating JWT token expiration (exp * 1000) and computing exact durations between two moments.',
          km: 'ផ្ទៀងផ្ទាត់ការផុតកំណត់ Token (exp * 1000) និងគណនារយៈពេលរវាងពេលវេលាពីរ។'
        },
        syntax: `const d = new Date("2026-01-01T00:00:00Z");
const ms = d.getTime();
const unixSeconds = Math.floor(ms / 1000);
console.log(ms, unixSeconds);`,
        output: `1767225600000 1767225600`,
        mistake: {
          bad: `new Date(1767225600); // Treated as ms -> Jan 21, 1970!`,
          good: `new Date(1767225600 * 1000); // Correctly Jan 1, 2026`
        },
        exercise: {
          en: 'Convert Unix timestamp 1767225600 (seconds) into a Date and log its ISO string.',
          km: 'បម្លែង Unix Timestamp 1767225600 (វិនាទី) ទៅជា Date រួច log ជា ISO String។'
        }
      },
      {
        num: '10',
        title: { en: 'UTC vs Local Time & DST-Safe Days', km: '១០. ម៉ោង UTC ធៀបនឹង Local និងការគណនាថ្ងៃសុវត្ថិភាព DST' },
        terms: ['Date.UTC()', 'getUTCHours()', 'DST'],
        explanation: {
          en: 'Local time changes by timezone and Daylight Saving Time (DST can make a day 23 or 25 hours!). For pure calendar-day differences, normalize both dates with Date.UTC(y, m, d) and divide by 86,400,000.',
          km: 'ម៉ោង Local ប្រែប្រួលតាមតំបន់ និង Daylight Saving Time (ថ្ងៃខ្លះមាន ២៣ ឬ ២៥ ម៉ោង)។ ដើម្បីគណនាចំនួនថ្ងៃប្រតិទិនឱ្យត្រឹមត្រូវ ត្រូវប្រើ Date.UTC(y, m, d) រួចចែកនឹង 86,400,000។'
        },
        useCase: {
          en: 'Global flight schedules, hotel night counts, and birthday countdowns that stay accurate in every timezone.',
          km: 'កាលវិភាគជើងហោះហើរ ចំនួនយប់ស្នាក់នៅសណ្ឋាគារ និងការរាប់ថ្ងៃខួបកំណើតត្រឹមត្រូវគ្រប់តំបន់។'
        },
        syntax: `const utc1 = Date.UTC(2026, 2, 1);  // March 1, 2026
const utc2 = Date.UTC(2026, 2, 15); // March 15, 2026
console.log("DST-safe calendar days:", (utc2 - utc1) / 86400000);`,
        output: `DST-safe calendar days: 14`,
        mistake: {
          bad: `Math.floor((localEnd - localStart) / 86400000); // Off by 1 across DST spring-forward!`,
          good: `Math.round((Date.UTC(y2, m2, d2) - Date.UTC(y1, m1, d1)) / 86400000);`
        },
        exercise: {
          en: 'Use Date.UTC() to compute exact calendar days between 2024-02-28 and 2024-03-01 (leap year!).',
          km: 'ប្រើ Date.UTC() គណនាចំនួនថ្ងៃរវាង 2024-02-28 និង 2024-03-01 (ឆ្នាំបង្គ្រប់ ២៩ កុម្ភៈ)។'
        }
      },
      {
        num: '11',
        title: { en: 'Countdown Timer (Drift-Free)', km: '១១. កម្មវិធីរាប់ថយក្រោយ (Drift-Free Countdown)' },
        terms: ['target - Date.now()', 'days/hours/min/sec', 'expired'],
        explanation: {
          en: 'Never decrement a counter variable (seconds--) in setInterval — browser tabs throttle timers and drift! Always recompute remainingMs = targetTimestamp - Date.now() on every tick, and stop when remainingMs <= 0.',
          km: 'កុំដក seconds-- ក្នុង setInterval ព្រោះ Browser អាចពន្យឺត Timer ធ្វើឱ្យម៉ោងខុស! ត្រូវគណនា remainingMs = targetTimestamp - Date.now() ឡើងវិញរាល់វិនាទី ហើយឈប់ពេល remainingMs <= 0។'
        },
        useCase: {
          en: 'Flash sales, exam timers, rocket launch countdowns, and event start banners.',
          km: 'ការបញ្ចុះតម្លៃកំណត់ម៉ោង កម្មវិធីកំណត់ម៉ោងប្រឡង និងផ្ទាំងរាប់ថយក្រោយព្រឹត្តិការណ៍។'
        },
        syntax: `const remainingMs = 93_784_000; // 1d 2h 3m 4s
const d = Math.floor(remainingMs / 86400000);
const h = Math.floor((remainingMs % 86400000) / 3600000);
const m = Math.floor((remainingMs % 3600000) / 60000);
const s = Math.floor((remainingMs % 60000) / 1000);
console.log(\`\${d}d \${h}h \${m}m \${s}s\`);`,
        output: `1d 2h 3m 4s`,
        mistake: {
          bad: `let sec = 60; setInterval(() => sec--, 1000); // Drifts & goes negative!`,
          good: `const rem = Math.max(0, targetMs - Date.now()); // Accurate & clamped at 0`
        },
        exercise: {
          en: 'Break down 100_000_000 milliseconds into days, hours, minutes, and seconds.',
          km: 'បំបែក 100_000_000 មិល្លីវិនាទីទៅជា ថ្ងៃ ម៉ោង នាទី និងវិនាទី។'
        }
      },
      {
        num: '12',
        title: { en: 'Practical HTML/DOM Date Applications', km: '១២. ការអនុវត្ត Date ជាមួយ HTML/DOM ក្នុងកម្មវិធីពិត' },
        terms: ['setInterval()', 'clearInterval()', 'input[type=date]'],
        explanation: {
          en: 'In real UIs, HTML <input type="date"> returns a "YYYY-MM-DD" string — split it into numbers for new Date(y, m - 1, d) to avoid UTC shift. For live clocks or countdowns, always store the interval ID and call clearInterval(id) on cleanup to prevent memory leaks.',
          km: 'ក្នុង UI ពិត <input type="date"> ត្រឡប់ String "YYYY-MM-DD" — បំបែកវាជាលេខសម្រាប់ new Date(y, m - 1, d) ដើម្បីជៀសវាងការខុសតំបន់ម៉ោង។ សម្រាប់នាឡិកាផ្ទាល់ ត្រូវហៅ clearInterval(id) ពេលបិទ ដើម្បីការពារការលេចធ្លាយអង្គចងចាំ។'
        },
        useCase: {
          en: 'Live header clocks, booking date forms, and reusable countdown widgets in web apps.',
          km: 'នាឡិកាផ្ទាល់លើគេហទំព័រ ទម្រង់កក់កាលបរិច្ឆេទ និងផ្ទាំងរាប់ថយក្រោយ។'
        },
        syntax: `// Safe local parse from HTML <input type="date"> value
const inputVal = "2026-08-20";
const [y, m, d] = inputVal.split("-").map(Number);
const localDate = new Date(y, m - 1, d);
console.log(localDate.getFullYear(), localDate.getMonth() + 1, localDate.getDate());`,
        output: `2026 8 20`,
        mistake: {
          bad: `setInterval(updateClock, 1000); // Never cleared -> leaks timers on view switch!`,
          good: `const id = setInterval(updateClock, 1000); // Later: clearInterval(id);`
        },
        exercise: {
          en: 'Parse "2026-12-31" into a local Date without UTC shifting and log its month (1–12) and day.',
          km: 'បម្លែង "2026-12-31" ទៅជា Local Date ដោយមិនខុសតំបន់ម៉ោង រួច log ខែ (1–12) និងថ្ងៃ។'
        }
      }
    ]
  }
};

export const VISUAL_STEPS = {
  'stage-08': [
    {
      line: 2,
      code: 'const rawTitle = "  JS3D Studio  ";',
      vars: { rawTitle: '"  JS3D Studio  "', 'rawTitle.length': '15' },
      en: 'Create rawTitle with 2 leading and 2 trailing spaces — spaces count toward .length (15).',
      km: 'បង្កើត rawTitle ដែលមានដកឃ្លាខាងដើម 2 និងខាងចុង 2 — ដកឃ្លាក៏រាប់ក្នុង .length (15)។'
    },
    {
      line: 3,
      code: 'const cleanTitle = rawTitle.trim();',
      vars: { cleanTitle: '"JS3D Studio"', 'cleanTitle.length': '11' },
      en: 'trim() returns a brand-new string "JS3D Studio" (length 11) without modifying rawTitle.',
      km: 'trim() បង្កើត String ថ្មី "JS3D Studio" (ប្រវែង 11) ដោយមិនកែប្រែ rawTitle ដើម។'
    },
    {
      line: 4,
      code: 'const updated = cleanTitle.replace("Studio", "Lab");',
      vars: { updated: '"JS3D Lab"', 'updated.length': '8' },
      en: 'replace() swaps "Studio" for "Lab" and stores the new string "JS3D Lab" in updated.',
      km: 'replace() ជំនួស "Studio" ដោយ "Lab" ហើយរក្សាទុក String ថ្មី "JS3D Lab" ក្នុង updated។'
    },
    {
      line: 5,
      code: 'const firstWord = updated.slice(0, 4);',
      vars: { firstWord: '"JS3D"' },
      en: 'slice(0, 4) extracts characters at indices 0, 1, 2, 3 ("JS3D"). Index 4 (space) is excluded.',
      km: 'slice(0, 4) កាត់យកតួអក្សរលេខរៀង 0, 1, 2, 3 ("JS3D")។ លេខរៀង 4 (ដកឃ្លា) មិនត្រូវបានរាប់ទេ។'
    },
    {
      line: 6,
      code: 'const hasJS = updated.toLowerCase().includes("js3d");',
      vars: { hasJS: 'true', words: '["JS3D", "Lab"]' },
      en: 'Normalizing with toLowerCase() before includes("js3d") makes search case-insensitive, and split(" ") creates a word array.',
      km: 'ការបម្លែងជា toLowerCase() មុនហៅ includes("js3d") ធ្វើឱ្យការស្វែងរកមិនប្រកាន់អក្សរធំ-តូច ហើយ split(" ") បំបែកជា Array នៃពាក្យ។'
    },
    {
      line: 16,
      code: 'sceneAPI.syncString(updated, [0, 1, 2, 3]);',
      vars: { '3D blocks': '8 chars', highlighted: '[0, 1, 2, 3]' },
      en: 'syncString() renders each character as a labeled 3D block and lifts indices 0..3 ("JS3D") in green!',
      km: 'syncString() បង្ហាញតួអក្សរនីមួយៗជាដុំ 3D មានស្លាក ហើយលើកលេខរៀង 0..3 ("JS3D") ឡើងពណ៌បៃតង!'
    }
  ],

  'stage-09': [
    {
      line: 2,
      code: 'const rawWidth = "12.68px";',
      vars: { rawWidth: '"12.68px"' },
      en: 'Start with rawWidth = "12.68px", a common CSS-style text value containing a number and a unit.',
      km: 'ចាប់ផ្តើមពី rawWidth = "12.68px" ដែលជាអក្សរប្រភេទ CSS មានទាំងលេខ និងឯកតា។'
    },
    {
      line: 3,
      code: 'const width = parseFloat(rawWidth);',
      vars: { width: '12.68' },
      en: 'parseFloat() extracts the floating-point number 12.68 and stops cleanly at "px".',
      km: 'parseFloat() ដកស្រង់បានលេខទសភាគ 12.68 ហើយឈប់ត្រឹមពាក្យ "px"។'
    },
    {
      line: 4,
      code: 'const doubled = width * 2;',
      vars: { doubled: '25.36', 'doubled.toFixed(2)': '"25.36"' },
      en: 'Arithmetic multiplication produces 25.36, and toFixed(2) formats it to 2 decimal places for display.',
      km: 'ការគុណបង្កើតបាន 25.36 ហើយ toFixed(2) រៀបចំបង្ហាញ 2 ខ្ទង់ក្រោយក្បៀស។'
    },
    {
      line: 5,
      code: 'const rounded = Math.round(doubled);',
      vars: { rounded: '25' },
      en: 'Math.round(25.36) rounds to the nearest whole integer: 25.',
      km: 'Math.round(25.36) បង្គត់ទៅចំនួនគត់ជិតបំផុតគឺ 25។'
    },
    {
      line: 6,
      code: 'const distance = Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2));',
      vars: { distance: '5', highest: '25', isFinite: 'true' },
      en: 'Math.pow() and Math.sqrt() compute the 3-4-5 hypotenuse (5), Math.max() finds 25, and Number.isFinite() confirms it is valid.',
      km: 'Math.pow() និង Math.sqrt() គណនាចម្ងាយបាន 5, Math.max() រកបាន 25 ហើយ Number.isFinite() បញ្ជាក់ថាជាលេខត្រឹមត្រូវ។'
    },
    {
      line: 16,
      code: 'sceneAPI.syncNumber(rounded, "rounded", width);',
      vars: { '3D primary': '25', '3D secondary': '12.68' },
      en: 'syncNumber() renders side-by-side 3D comparison pillars for 12.68 (before) and 25 (after)!',
      km: 'syncNumber() បង្ហាញសសរ 3D ប្រៀបធៀបគ្នារវាង 12.68 (មុន) និង 25 (ក្រោយ)!'
    }
  ],

  'stage-10': [
    {
      line: 2,
      code: 'const eventDate = new Date(Date.UTC(2026, 5, 15, 12, 0, 0));',
      vars: { eventDate: '"2026-06-15T12:00:00.000Z"', monthIndex: '5 (June)' },
      en: 'Create eventDate in UTC. Notice monthIndex 5 represents June (month 6) because JavaScript months are 0-indexed.',
      km: 'បង្កើត eventDate ក្នុង UTC។ សូមចំណាំថា monthIndex 5 តំណាងឱ្យខែមិថុនា (ខែទី ៦) ព្រោះខែក្នុង JS រាប់ពី 0។'
    },
    {
      line: 3,
      code: 'const targetDate = new Date(Date.UTC(2026, 5, 20, 18, 30, 0));',
      vars: { targetDate: '"2026-06-20T18:30:00.000Z"' },
      en: 'Create a future targetDate 5 days, 6 hours, and 30 minutes ahead of eventDate.',
      km: 'បង្កើត targetDate នៅអនាគត ៥ ថ្ងៃ ៦ ម៉ោង និង ៣០ នាទីបន្ទាប់ពី eventDate។'
    },
    {
      line: 5,
      code: 'const diffMs = targetDate.getTime() - eventDate.getTime();',
      vars: { diffMs: '455400000' },
      en: 'Subtract Unix timestamps in milliseconds with getTime() to compute the exact elapsed gap.',
      km: 'ដក Unix Timestamp គិតជាមិល្លីវិនាទីដោយ getTime() ដើម្បីរកគម្លាតពេលវេលាជាក់លាក់។'
    },
    {
      line: 6,
      code: 'const totalDays = Math.floor(diffMs / 86400000);',
      vars: { totalDays: '5', remHours: '6', remMinutes: '30' },
      en: 'Divide diffMs by 86,400,000 ms/day for whole days, then use modulo (%) for remaining hours and minutes.',
      km: 'ចែក diffMs នឹង 86,400,000 ms/ថ្ងៃ ដើម្បីបានចំនួនថ្ងៃពេញ រួចប្រើសំណល់ (%) រកម៉ោង និងនាទីដែលសល់។'
    },
    {
      line: 12,
      code: 'console.log("Valid Date:", !Number.isNaN(eventDate.getTime()));',
      vars: { valid: 'true', iso: '"2026-06-15T12:00:00.000Z"' },
      en: 'Validate Date objects safely with !Number.isNaN(d.getTime()) before formatting or running calculations.',
      km: 'ផ្ទៀងផ្ទាត់សុពលភាព Date ដោយ !Number.isNaN(d.getTime()) មុនរៀបចំទម្រង់ ឬគណនា។'
    },
    {
      line: 16,
      code: 'sceneAPI.syncDate({ mode: "difference", startIso, endIso, targetIso });',
      vars: { '3D Timeline': 'Synced', gap: '5d 6h 30m' },
      en: 'syncDate() positions the 3D Timeline markers (Past, Now, Selected, Target) and updates the Date Visualizer!',
      km: 'syncDate() រៀបចំចំណុចលើបន្ទាត់ពេលវេលា 3D (អតីតកាល បច្ចុប្បន្ន ជ្រើសរើស គោលដៅ) និងធ្វើបច្ចុប្បន្នភាព Date Visualizer!'
    }
  ]
};

export const LESSONS_STAGE_08_10 = LESSONS;
export const VISUAL_STEPS_STAGE_08_10 = VISUAL_STEPS;
