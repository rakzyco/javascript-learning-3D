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
  ]
};

export const LESSONS_STAGE_08_10 = LESSONS;
export const VISUAL_STEPS_STAGE_08_10 = VISUAL_STEPS;
