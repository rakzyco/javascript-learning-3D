/**
 * Lesson Content Module — Stages 11 to 15 (Phase 3C.4+)
 * Currently implements Stage 11 (RegExp) and Stage 12 (JSON).
 * Stages 13–15 remain locked in curriculum.js until their respective milestones.
 */

export const LESSONS = {
  'stage-11': {
    id: 'stage-11',
    stageNumber: '11',
    category: 'data',
    dataVisualizer: 'regex',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: {
      en: 'Stage 11: Regular Expressions (RegExp)',
      km: 'ដំណាក់កាលទី ១១៖ កន្សោមធម្មតា (Regular Expressions / RegExp)'
    },
    objectives: {
      en: [
        'Create Regular Expressions with literal syntax (/pattern/flags) and new RegExp(pattern, flags), and apply flags g, i, m, and s.',
        'Search, inspect, and transform strings using test(), exec(), match(), matchAll(), replace(), and search().',
        'Build expressive patterns with character classes (\\d, \\w, \\s, [a-z]), quantifiers (*, +, ?, {n,m}), groups (...), alternation (|), and anchors (^, $, \\b).',
        'Validate real-world user inputs (emails, usernames, codes) safely while avoiding stateful /g lastIndex and unescaped metacharacter bugs.'
      ],
      km: [
        'បង្កើត Regular Expression ដោយទម្រង់ Literal (/pattern/flags) និង new RegExp(pattern, flags) ព្រមទាំងប្រើ Flags g, i, m និង s។',
        'ស្វែងរក ពិនិត្យ និងជំនួសអក្សរដោយប្រើ test(), exec(), match(), matchAll(), replace() និង search()។',
        'សរសេរលំនាំ Pattern ដោយប្រើ Character Classes (\\d, \\w, \\s, [a-z]), Quantifiers (*, +, ?, {n,m}), Groups (...), ជម្រើស (|) និង Anchors (^, $, \\b)។',
        'ផ្ទៀងផ្ទាត់ទិន្នន័យអ្នកប្រើ (អ៊ីមែល ឈ្មោះអ្នកប្រើ កូដ) ដោយសុវត្ថិភាព និងជៀសវាងកំហុស lastIndex របស់ /g ឬភ្លេច Escape សញ្ញាពិសេស។'
      ]
    },
    concept: {
      en: 'A Regular Expression (RegExp) is a compact pattern language built into JavaScript for finding, validating, extracting, and replacing text. Instead of writing long chains of if-statements and loops to inspect characters, one readable RegExp pattern can check an email format, pull out every hashtag or number from a paragraph, or mask sensitive digits in a single line.',
      km: 'Regular Expression (RegExp) គឺជាភាសាលំនាំខ្លីមួយដែលមានស្រាប់ក្នុង JavaScript សម្រាប់ស្វែងរក ផ្ទៀងផ្ទាត់ ដកស្រង់ និងជំនួសអក្សរ។ ជំនួសឱ្យការសរសេរ if និង Loop វែងៗដើម្បីពិនិត្យតួអក្សរម្តងមួយៗ អ្នកអាចប្រើ RegExp តែមួយជួរដើម្បីពិនិត្យទម្រង់អ៊ីមែល ទាញយក Hashtag ឬលេខទាំងអស់ ឬបិទបាំងលេខសម្ងាត់បានយ៉ាងរហ័ស។'
    },
    khmerExplanation:
      'សូមគិតថា RegExp ដូចជា «ពុម្ពស្វែងរកអក្សរឆ្លាតវៃ»៖ អ្នកកំណត់ច្បាប់ថាត្រូវរកអ្វី (ឧទាហរណ៍ \\d+ មានន័យថាលេខ ១ ខ្ទង់ ឬច្រើនខ្ទង់) ហើយ JavaScript នឹងស្កេនអត្ថបទទាំងមូលដើម្បីរកទីតាំងដែលត្រូវនឹងពុម្ពនោះ។ ចំណុចសំខាន់ ៣ ដែលអ្នកចាប់ផ្តើមត្រូវចាំ៖ (1) Flag g រកទាំងអស់ ហើយ Flag i មិនប្រកាន់អក្សរធំ-តូច, (2) ប្រើ ^ និង $ ពេលចង់ផ្ទៀងផ្ទាត់អត្ថបទទាំងមូល (ឧ. ទម្រង់អ៊ីមែល), និង (3) ត្រូវដាក់ \\ ពីមុខសញ្ញាពិសេសដូច \\. ពេលចង់រកសញ្ញាចុចពិតប្រាកដ។',
    terms: [
      {
        term: 'RegExp Literal (/.../)',
        en: 'Shorthand syntax /pattern/flags compiled at parse time — best for static patterns like /\\d+/g.',
        km: 'ទម្រង់ខ្លី /pattern/flags ដែលប្រើសម្រាប់ Pattern ថេរដូចជា /\\d+/g។'
      },
      {
        term: 'Flags (g, i, m, s)',
        en: 'Modifiers after the closing slash: g (global all matches), i (ignore case), m (multiline ^/$), s (dotAll . matches newline).',
        km: 'សញ្ញាកំណត់លក្ខណៈខាងចុង៖ g (រកទាំងអស់), i (មិនប្រកាន់អក្សរធំ-តូច), m (ច្រើនជួរ ^/$), s (ចុច . ត្រូវនឹងចុះបន្ទាត់)។'
      },
      {
        term: 'Character Class',
        en: 'Matches one character from a set: \\d (digit), \\w (word char), \\s (space), [a-z] (range), or [^0-9] (negated).',
        km: 'ផ្គូផ្គងតួអក្សរ ១ ពីក្រុម៖ \\d (លេខ), \\w (អក្សរ/លេខ/_), \\s (ដកឃ្លា), [a-z] (ដែន) ឬ [^0-9] (លើកលែង)។'
      },
      {
        term: 'Quantifier',
        en: 'Specifies repetition count: * (0+), + (1+), ? (0 or 1), {n}, {n,m}, and lazy *? / +?.',
        km: 'កំណត់ចំនួនដងដែលត្រូវមាន៖ * (០ ឬច្រើន), + (១ ឬច្រើន), ? (០ ឬ ១), {n}, {n,m} និង Lazy *? / +?។'
      },
      {
        term: 'Capturing Group (...)',
        en: 'Groups tokens together and captures matched substrings for extraction or backreferences ($1, $2) in replace().',
        km: 'ចងក្រុមលំនាំ និងចាប់យកផ្នែកអក្សរដែលត្រូវគ្នា សម្រាប់ដកស្រង់ ឬប្រើឡើងវិញ ($1, $2) ក្នុង replace()។'
      },
      {
        term: 'Anchors (^, $, \\b)',
        en: 'Zero-width position assertions: ^ (start), $ (end), and \\b (word boundary) match positions rather than characters.',
        km: 'សញ្ញាចង្អុលទីតាំង៖ ^ (ដើមអត្ថបទ), $ (ចុងអត្ថបទ) និង \\b (ព្រំដែនពាក្យ)។'
      }
    ],
    syntax: `// 1. Literal & Constructor Syntax
const tagRe = /#[a-z0-9_]+/gi;
const wordRe = new RegExp("\\\\bjs\\\\b", "i");

// 2. Test, Match & Replace
const note = "Learn #JS3D and #RegExp in 2026!";
console.log(tagRe.test(note));                     // true
console.log(note.match(/#[a-z0-9_]+/gi));          // ["#JS3D", "#RegExp"]
console.log(note.replace(/\\d{4}/g, "NEXT"));       // "Learn #JS3D and #RegExp in NEXT!"`,
    starterCode: `// Stage 11: Regular Expressions + Live 3D Match Explorer
const text = "Order #A104 and #B209 ready";
const pattern = "#[A-Z]\\\\d{3}";
const flags = "g";
const regex = new RegExp(pattern, flags);

const matches = [...text.matchAll(regex)];
const masked = text.replace(regex, "#XXXX");

console.log("Pattern:", "/" + pattern + "/" + flags);
console.log("Match count:", matches.length);
console.log("First match:", matches[0][0], "at index", matches[0].index);
console.log("Second match:", matches[1][0], "at index", matches[1].index);
console.log("Masked:", masked);

// Sync live matches onto the 3D Match Explorer & Regex Visualizer!
sceneAPI.syncRegex({
  pattern: pattern,
  flags: flags,
  text: text,
  replaceWith: "#XXXX"
});`,
    expectedOutput: `Pattern: /#[A-Z]\\d{3}/g
Match count: 2
First match: #A104 at index 6
Second match: #B209 at index 16
Masked: Order #XXXX and #XXXX ready`,
    steps: {
      en: [
        'Line 2 defines the sample string text = "Order #A104 and #B209 ready".',
        'Lines 3–5 build a RegExp with pattern "#[A-Z]\\d{3}" and flag "g" to find every "#" followed by 1 uppercase letter and 3 digits.',
        'Line 7 calls [...text.matchAll(regex)] to collect every match object with its matched substring and exact starting index.',
        'Line 8 calls text.replace(regex, "#XXXX") to produce a new string with every order code masked.',
        'Lines 10–14 print the pattern, match count (2), both matched codes with indices (6 and 16), and the masked output.',
        'Lines 17–22 call sceneAPI.syncRegex(...) to highlight matched blocks in the 3D Match Explorer and Regex Visualizer.'
      ],
      km: [
        'ជួរទី ២ កំណត់អត្ថបទគំរូ text = "Order #A104 and #B209 ready"។',
        'ជួរទី ៣–៥ បង្កើត RegExp ដែលមានលំនាំ "#[A-Z]\\d{3}" និង Flag "g" ដើម្បីរក "#" តាមដោយអក្សរធំ ១ និងលេខ ៣ ខ្ទង់។',
        'ជួរទី ៧ ហៅ [...text.matchAll(regex)] ដើម្បីប្រមូលលទ្ធផល Match ទាំងអស់ ព្រមទាំងលេខរៀង Index ចាប់ផ្តើម។',
        'ជួរទី ៨ ហៅ text.replace(regex, "#XXXX") ដើម្បីបង្កើតអត្ថបទថ្មីដែលបិទបាំងកូដបញ្ជាទិញ។',
        'ជួរទី ១០–១៤ log លំនាំ ចំនួន Match (2), កូដទាំងពីរជាមួយ Index (6 និង 16) និងអត្ថបទដែលបានជំនួស។',
        'ជួរទី ១៧–២២ ហៅ sceneAPI.syncRegex(...) ដើម្បីបំភ្លឺដុំតួអក្សរដែលត្រូវគ្នាក្នុង 3D Match Explorer និង Regex Visualizer។'
      ]
    },
    mistakes: [
      {
        bad: `const re = /\\d+/g;
console.log(re.test("123")); // true (lastIndex becomes 3)
console.log(re.test("123")); // false! Stateful /g bug`,
        good: `const re = /\\d+/; // Omit /g for single validation checks
console.log(re.test("123"), re.test("123")); // true true`,
        explanation: {
          en: 'A RegExp with the /g flag stores state in regex.lastIndex after each test() or exec() call. Omit /g when validating whole strings with test().',
          km: 'RegExp ដែលមាន Flag /g រក្សាទុកទីតាំងក្នុង regex.lastIndex ក្រោយរាល់ការហៅ test() ឬ exec()។ កុំដាក់ /g ពេលប្រើ test() ដើម្បីផ្ទៀងផ្ទាត់អត្ថបទតែមួយ។'
        }
      },
      {
        bad: `const dotRe = /a.b/;
console.log(dotRe.test("axb")); // true (unescaped . matches ANY char!)`,
        good: `const dotRe = /a\\.b/;
console.log(dotRe.test("axb"), dotRe.test("a.b")); // false true`,
        explanation: {
          en: 'An unescaped dot (.) is a wildcard matching almost any character. Escape it as \\. whenever you want a literal period (like in domain names or decimals).',
          km: 'សញ្ញាចុច (.) ដែលមិនបាន Escape ត្រូវនឹងតួអក្សរស្ទើរតែទាំងអស់។ ត្រូវសរសេរ \\. ជានិច្ចពេលចង់រកសញ្ញាចុចពិតប្រាកដ (ឧ. .com ឬទសភាគ)។'
        }
      },
      {
        bad: `const pinRe = /\\d{4}/;
console.log(pinRe.test("PIN: 123456")); // true! (matched substring inside)`,
        good: `const pinRe = /^\\d{4}$/;
console.log(pinRe.test("123456"), pinRe.test("1234")); // false true`,
        explanation: {
          en: 'Without ^ and $ anchors, /\\d{4}/ succeeds if 4 digits appear anywhere inside a longer string. Always wrap full-string validators with ^...$.',
          km: 'បើគ្មាន ^ និង $, /\\d{4}/ នឹងត្រឡប់ true ឱ្យតែមានលេខ ៤ ខ្ទង់នៅត្រង់ណាមួយ។ ត្រូវដាក់ ^...$ ជានិច្ចពេលផ្ទៀងផ្ទាត់ទិន្នន័យទាំងមូល។'
        }
      },
      {
        bad: `const re = new RegExp("\\d+"); // Single backslash lost in string!`,
        good: `const re = new RegExp("\\\\d+"); // Double backslash in string literal`,
        explanation: {
          en: 'Inside a JavaScript string passed to new RegExp(...), backslashes must be doubled ("\\\\d+") because the string parser consumes the first backslash.',
          km: 'ក្នុង String ដែលផ្ញើទៅ new RegExp(...) ត្រូវសរសេរសញ្ញា \\ ពីរដង ("\\\\d+") ព្រោះ String កាត់យក \\ ទីមួយមុន។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Write a RegExp with pattern "\\b\\d{3}\\b" and flag "g" to find all 3-digit codes in "Rooms 101, 2020, and 305", log the matches array with text.match(re), replace them with "XXX", and call sceneAPI.syncRegex({ pattern: "\\\\b\\\\d{3}\\\\b", flags: "g", text, replaceWith: "XXX" }).',
        km: 'សរសេរ RegExp ដែលមានលំនាំ "\\b\\d{3}\\b" និង Flag "g" ដើម្បីរកលេខ ៣ ខ្ទង់ទាំងអស់ក្នុង "Rooms 101, 2020, and 305", log Array លទ្ធផលដោយ text.match(re), ជំនួសដោយ "XXX" រួចហៅ sceneAPI.syncRegex({ pattern: "\\\\b\\\\d{3}\\\\b", flags: "g", text, replaceWith: "XXX" })។'
      },
      hint: {
        en: 'const re = /\\b\\d{3}\\b/g; const found = text.match(re) || []; const out = text.replace(re, "XXX");',
        km: 'const re = /\\b\\d{3}\\b/g; const found = text.match(re) || []; const out = text.replace(re, "XXX");'
      },
      starterCode: `const text = "Rooms 101, 2020, and 305";

// TODO 1: create regex matching exact 3-digit numbers using word boundaries \\b
const re = /TODO/g;

// TODO 2: extract matches and replace with "XXX"
const found = [];
const replaced = text;

console.log("Found:", found);
console.log("Replaced:", replaced);
sceneAPI.syncRegex({
  pattern: "\\\\b\\\\d{3}\\\\b",
  flags: "g",
  text: text,
  replaceWith: "XXX"
});`,
      modelSolution: {
        code: `const text = "Rooms 101, 2020, and 305";

const re = /\\b\\d{3}\\b/g;
const found = text.match(re) || [];
const replaced = text.replace(re, "XXX");

console.log("Found:", found);
console.log("Replaced:", replaced);
sceneAPI.syncRegex({
  pattern: "\\\\b\\\\d{3}\\\\b",
  flags: "g",
  text: text,
  replaceWith: "XXX"
});`,
        explanation: {
          en: 'Word boundaries \\b ensure 101 and 305 match while 2020 (4 digits) is skipped cleanly, producing ["101", "305"] and "Rooms XXX, 2020, and XXX".',
          km: 'ព្រំដែនពាក្យ \\b ធានាថា 101 និង 305 ត្រូវគ្នា ចំណែក 2020 (៤ ខ្ទង់) មិនត្រូវបានរាប់ទេ ដោយបាន ["101", "305"] និង "Rooms XXX, 2020, and XXX"។'
        }
      }
    },
    visual3d: {
      mode: 'regex-explorer',
      title: {
        en: '3D Match Explorer (Live Pattern Sync)',
        km: '3D Match Explorer (ភ្ជាប់ផ្ទាល់ជាមួយ RegExp)'
      },
      caption: {
        en: 'Each character of your test string appears as a 3D tile: matched spans rise and glow in emerald/cyan while unmatched characters stay grounded on the baseline.',
        km: 'តួអក្សរនីមួយៗនៃអត្ថបទសាកល្បងបង្ហាញជាដុំ 3D៖ ផ្នែកដែលត្រូវនឹង RegExp នឹងលើកឡើង និងភ្លឺពណ៌បៃតង/ផ្ទៃមេឃ ចំណែកតួអក្សរមិនត្រូវគ្នានៅលើបន្ទាត់គោល។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'RegExp Fundamentals', km: '០១. មូលដ្ឋានគ្រឹះនៃ RegExp' },
        terms: ['RegExp', 'pattern', 'match'],
        explanation: {
          en: 'A Regular Expression describes a text pattern rather than a single fixed string. JavaScript executes RegExp patterns natively via RegExp methods and String methods.',
          km: 'Regular Expression ពិពណ៌នាអំពីលំនាំអក្សរ (Pattern) ជំនួសឱ្យពាក្យថេរតែមួយ។ JavaScript ដំណើរការ RegExp ផ្ទាល់តាមរយៈ RegExp Methods និង String Methods។'
        },
        useCase: {
          en: 'Validating emails, extracting hashtags, parsing logs, and cleaning messy user input.',
          km: 'ផ្ទៀងផ្ទាត់អ៊ីមែល ដកស្រង់ Hashtag អាន Log និងសម្អាតទិន្នន័យអ្នកប្រើ។'
        },
        syntax: `const re = /js3d/i;
console.log(re instanceof RegExp, re.test("Welcome to JS3D"));`,
        output: `true true`,
        mistake: {
          bad: `const re = "/js3d/i"; // That is a plain String, not a RegExp!`,
          good: `const re = /js3d/i;   // Real RegExp literal`
        },
        exercise: {
          en: 'Test whether /khmer/i matches "Learn Khmer JS".',
          km: 'សាកល្បងថា /khmer/i ត្រូវនឹង "Learn Khmer JS" ឬទេ។'
        }
      },
      {
        num: '02',
        title: { en: 'Literal vs Constructor Syntax', km: '០២. ទម្រង់ Literal ធៀបនឹង new RegExp()' },
        terms: ['/pattern/flags', 'new RegExp()'],
        explanation: {
          en: 'Use literal syntax (/\\d+/g) when the pattern is known upfront. Use new RegExp(dynamicStr, "gi") when building a pattern from variables — remembering to double backslashes inside strings.',
          km: 'ប្រើទម្រង់ Literal (/\\d+/g) ពេល Pattern ថេរ។ ប្រើ new RegExp(dynamicStr, "gi") ពេលបង្កើតពីអថេរ ហើយត្រូវសរសេរ \\\\ ពីរដងក្នុង String។'
        },
        useCase: {
          en: 'Highlighting a user-typed search keyword dynamically with new RegExp().',
          km: 'បំភ្លឺពាក្យស្វែងរកដែលអ្នកប្រើវាយចូលដោយប្រើ new RegExp()។'
        },
        syntax: `const lit = /\\d{3}/g;
const dyn = new RegExp("\\\\d{3}", "g");
console.log(lit.source === dyn.source, dyn.flags);`,
        output: `true g`,
        mistake: {
          bad: `new RegExp("\\d{3}"); // Becomes /d{3}/ (matches "ddd"!)`,
          good: `new RegExp("\\\\d{3}"); // Correctly becomes /\\d{3}/`
        },
        exercise: {
          en: 'Build a case-insensitive RegExp for the word "cube" using new RegExp().',
          km: 'បង្កើត RegExp មិនប្រកាន់អក្សរធំ-តូចសម្រាប់ពាក្យ "cube" ដោយប្រើ new RegExp()។'
        }
      },
      {
        num: '03',
        title: { en: 'Global Flag (g) & Case-Insensitive Flag (i)', km: '០៣. Flags g (ទាំងអស់) និង i (មិនប្រកាន់ធំ-តូច)' },
        terms: ['g', 'i', 'gi'],
        explanation: {
          en: 'Without g, matching stops after the first hit. Adding g finds every match in the string. Adding i ignores uppercase/lowercase differences.',
          km: 'បើគ្មាន g ការស្វែងរកឈប់ត្រឹមលទ្ធផលដំបូង។ ដាក់ g ដើម្បីរកទាំងអស់ ហើយដាក់ i ដើម្បីមិនប្រកាន់អក្សរធំ ឬតូច។'
        },
        useCase: {
          en: 'Replacing every occurrence of a word regardless of capitalization.',
          km: 'ជំនួសពាក្យដដែលៗទាំងអស់ក្នុងអត្ថបទ ដោយមិនគិតអក្សរធំ-តូច។'
        },
        syntax: `const s = "JS and js and Js";
console.log(s.match(/js/gi));`,
        output: `["JS","js","Js"]`,
        mistake: {
          bad: `"a a a".replace(/a/, "b"); // "b a a" (only first!)`,
          good: `"a a a".replace(/a/g, "b"); // "b b b"`
        },
        exercise: {
          en: 'Count how many times "cat" appears in "Cat, cat, CAT" using /cat/gi.',
          km: 'រាប់ចំនួនដងដែល "cat" មានក្នុង "Cat, cat, CAT" ដោយប្រើ /cat/gi។'
        }
      },
      {
        num: '04',
        title: { en: 'Multiline (m) & DotAll (s) Flags', km: '០៤. Flags m (ច្រើនជួរ) និង s (DotAll)' },
        terms: ['m', 's', '^/$ per line'],
        explanation: {
          en: 'Flag m makes ^ and $ match the start and end of EACH line (not just the whole string). Flag s lets the wildcard dot (.) also match newline characters (\\n).',
          km: 'Flag m ធ្វើឱ្យ ^ និង $ ត្រូវនឹងដើម និងចុងនៃជួរនីមួយៗ។ Flag s ធ្វើឱ្យសញ្ញាចុច (.) អាចត្រូវនឹងការចុះបន្ទាត់ (\\n) ផងដែរ។'
        },
        useCase: {
          en: 'Parsing multi-line log files (^ERROR:) or extracting multi-line comment blocks.',
          km: 'អានឯកសារ Log ច្រើនជួរ (^ERROR:) ឬដកស្រង់អត្ថបទឆ្លងបន្ទាត់។'
        },
        syntax: `const log = "INFO: ok\\nERROR: fail";
console.log(/^ERROR/m.test(log));
console.log(/ok.ERROR/s.test(log));`,
        output: `true
true`,
        mistake: {
          bad: `/^ERROR/.test("INFO\\nERROR"); // false without m flag!`,
          good: `/^ERROR/m.test("INFO\\nERROR"); // true`
        },
        exercise: {
          en: 'Use the m flag to match every line starting with a digit in "1: A\\n2: B".',
          km: 'ប្រើ Flag m ដើម្បីរកជួរនីមួយៗដែលផ្តើមដោយលេខក្នុង "1: A\\n2: B"។'
        }
      },
      {
        num: '05',
        title: { en: 'regex.test()', km: '០៥. វិធីសាស្ត្រ regex.test()' },
        terms: ['test()', 'boolean'],
        explanation: {
          en: 'regex.test(str) returns a fast boolean (true or false) indicating whether the pattern matches anywhere in str. Ideal for form validation and if-conditions.',
          km: 'regex.test(str) ត្រឡប់ true ឬ false យ៉ាងរហ័ស ដើម្បីប្រាប់ថា Pattern ត្រូវនឹង str ឬទេ។ ល្អបំផុតសម្រាប់លក្ខខណ្ឌ if និងផ្ទៀងផ្ទាត់ Form។'
        },
        useCase: {
          en: 'Checking whether a password contains at least one digit (/[0-9]/.test(pw)).',
          km: 'ពិនិត្យថាពាក្យសម្ងាត់មានលេខយ៉ាងតិច ១ ខ្ទង់ឬទេ (/[0-9]/.test(pw))។'
        },
        syntax: `console.log(/\\d/.test("pass9"), /\\d/.test("pass"));`,
        output: `true false`,
        mistake: {
          bad: `const r = /\\d/g; r.test("a1"); r.test("a1"); // true then false!`,
          good: `const r = /\\d/; r.test("a1"); r.test("a1"); // true then true`
        },
        exercise: {
          en: 'Check if "hello123" contains an uppercase letter using /[A-Z]/.test(...).',
          km: 'ពិនិត្យថា "hello123" មានអក្សរធំឬទេ ដោយប្រើ /[A-Z]/.test(...)។'
        }
      },
      {
        num: '06',
        title: { en: 'regex.exec()', km: '០៦. វិធីសាស្ត្រ regex.exec()' },
        terms: ['exec()', 'index', 'lastIndex'],
        explanation: {
          en: 'regex.exec(str) returns a detailed match array (with matched text, captured groups, and .index) or null. With /g, repeated calls step through matches one by one.',
          km: 'regex.exec(str) ត្រឡប់ Array លម្អិត (អក្សរដែលត្រូវ, Groups និង .index) ឬ null។ ជាមួយ /g ការហៅម្តងៗនឹងរំកិលទៅ Match បន្ទាប់។'
        },
        useCase: {
          en: 'Stepping through matches with exact positions when writing custom parsers.',
          km: 'អាន Match ម្តងមួយៗជាមួយទីតាំង Index ជាក់លាក់ពេលសរសេរ Parser។'
        },
        syntax: `const re = /(\\w+)=(\\d+)/;
const m = re.exec("x=42");
console.log(m[0], m[1], m[2], m.index);`,
        output: `x=42 x 42 0`,
        mistake: {
          bad: `while (re.exec(str)) { /* infinite loop if re lacks /g! */ }`,
          good: `// Always include /g when looping with exec() — or use matchAll()`
        },
        exercise: {
          en: 'Run /(\\d+)/.exec("ID: 507") and log m[0] and m.index.',
          km: 'ដំណើរការ /(\\d+)/.exec("ID: 507") រួច log m[0] និង m.index។'
        }
      },
      {
        num: '07',
        title: { en: 'String.prototype.match()', km: '០៧. វិធីសាស្ត្រ str.match()' },
        terms: ['match()', 'null fallback'],
        explanation: {
          en: 'With /g, str.match(re) returns an array of all matched strings — or null if nothing matched! Always guard with || [] before reading .length.',
          km: 'ជាមួយ /g, str.match(re) ត្រឡប់ Array នៃអក្សរដែលត្រូវទាំងអស់ ឬ null បើគ្មាន Match! ត្រូវដាក់ || [] ជានិច្ចមុនអាន .length។'
        },
        useCase: {
          en: 'Pulling all numbers, prices, or @mentions out of a message.',
          km: 'ទាញយកលេខ តម្លៃ ឬ @mentions ទាំងអស់ចេញពីសារ។'
        },
        syntax: `const nums = "3 cubes, 12 lights".match(/\\d+/g) || [];
console.log(nums, nums.length);`,
        output: `["3","12"] 2`,
        mistake: {
          bad: `"abc".match(/\\d+/g).length; // TypeError: Cannot read properties of null`,
          good: `("abc".match(/\\d+/g) || []).length; // 0`
        },
        exercise: {
          en: 'Extract all words from "JS 3D Studio" using /[a-z0-9]+/gi and fallback || [].',
          km: 'ដកស្រង់ពាក្យទាំងអស់ពី "JS 3D Studio" ដោយ /[a-z0-9]+/gi និង || []។'
        }
      },
      {
        num: '08',
        title: { en: 'String.prototype.matchAll()', km: '០៨. វិធីសាស្ត្រ str.matchAll()' },
        terms: ['matchAll()', 'iterator', 'groups + index'],
        explanation: {
          en: 'str.matchAll(re) requires the /g flag and returns an iterator of full match objects — giving you BOTH all matches AND each match index and capture groups cleanly.',
          km: 'str.matchAll(re) តម្រូវឱ្យមាន Flag /g ហើយត្រឡប់ Iterator នៃលទ្ធផល Match ពេញលេញ ដោយមានទាំងអក្សរ, Index និង Capture Groups។'
        },
        useCase: {
          en: 'Extracting key=value pairs along with their exact character offsets for syntax highlighters.',
          km: 'ដកស្រង់គូ key=value ព្រមទាំងទីតាំង Index សម្រាប់ Syntax Highlighter។'
        },
        syntax: `const list = [..."a1 b22".matchAll(/([a-z])(\\d+)/g)];
console.log(list.map((m) => m[1] + ":" + m[2] + "@" + m.index));`,
        output: `["a:1@0","b:22@3"]`,
        mistake: {
          bad: `"a1".matchAll(/\\d/); // TypeError: matchAll requires /g flag!`,
          good: `[..."a1".matchAll(/\\d/g)];`
        },
        exercise: {
          en: 'Use [...str.matchAll(/#\\w+/g)] on "#js #3d" and log each match index.',
          km: 'ប្រើ [...str.matchAll(/#\\w+/g)] លើ "#js #3d" រួច log ទីតាំង Index នីមួយៗ។'
        }
      },
      {
        num: '09',
        title: { en: 'String.prototype.replace() & Backreferences', km: '០៩. ការជំនួសអក្សរ str.replace() និង $1/$2' },
        terms: ['replace()', '$1', 'callback'],
        explanation: {
          en: 'str.replace(re, replacement) returns a new string. Use $1, $2 to reference captured groups, or pass a function (match, g1) => ... for custom formatting.',
          km: 'str.replace(re, replacement) បង្កើត String ថ្មី។ អ្នកអាចប្រើ $1, $2 ដើម្បីហៅ Capture Groups ឬផ្ញើ Function (match, g1) => ... ដើម្បីកែតាមចិត្ត។'
        },
        useCase: {
          en: 'Reformatting dates ("2026-06-15" -> "15/06/2026") or masking phone/card numbers.',
          km: 'ប្តូរទម្រង់កាលបរិច្ឆេទ ("2026-06-15" -> "15/06/2026") ឬបិទបាំងលេខទូរស័ព្ទ។'
        },
        syntax: `const iso = "2026-06-15";
console.log(iso.replace(/(\\d{4})-(\\d{2})-(\\d{2})/, "$3/$2/$1"));`,
        output: `15/06/2026`,
        mistake: {
          bad: `"hi hi".replace(/hi/, "yo"); // "yo hi" (forgot /g)`,
          good: `"hi hi".replace(/hi/g, "yo"); // "yo yo"`
        },
        exercise: {
          en: 'Swap "First Last" to "Last, First" using replace(/(\\w+) (\\w+)/, "$2, $1").',
          km: 'ប្តូរ "First Last" ទៅជា "Last, First" ដោយ replace(/(\\w+) (\\w+)/, "$2, $1")។'
        }
      },
      {
        num: '10',
        title: { en: 'String.prototype.search() & split()', km: '១០. វិធីសាស្ត្រ str.search() និង str.split(regex)' },
        terms: ['search()', 'split()', '-1'],
        explanation: {
          en: 'str.search(re) returns the index of the first match (or -1 if not found). str.split(re) splits text using a flexible separator like /[,;\\s]+/.',
          km: 'str.search(re) ត្រឡប់ Index នៃ Match ដំបូង (ឬ -1 បើរកមិនឃើញ)។ str.split(re) បំបែកអត្ថបទដោយសញ្ញាចម្រុះដូច /[,;\\s]+/។'
        },
        useCase: {
          en: 'Splitting CSV/tag inputs separated by commas, semicolons, or extra spaces.',
          km: 'បំបែកបញ្ជី Tag ដែលខណ្ឌដោយក្បៀស សញ្ញា ; ឬដកឃ្លាច្រើន។'
        },
        syntax: `console.log("Stage 11".search(/\\d+/));
console.log("a, b;  c".split(/[,;\\s]+/));`,
        output: `6
["a","b","c"]`,
        mistake: {
          bad: `"a,  b".split(","); // ["a", "  b"] (leaves spaces!)`,
          good: `"a,  b".split(/,\\s*/); // ["a", "b"]`
        },
        exercise: {
          en: 'Find the first digit index in "Room B9" with search(/\\d/).',
          km: 'រក Index នៃលេខដំបូងក្នុង "Room B9" ដោយ search(/\\d/)។'
        }
      },
      {
        num: '11',
        title: { en: 'Shorthand Character Classes (\\d, \\w, \\s)', km: '១១. Character Classes ខ្លីៗ (\\d, \\w, \\s)' },
        terms: ['\\d / \\D', '\\w / \\W', '\\s / \\S'],
        explanation: {
          en: '\\d matches digits (0–9), \\w matches word characters (A-Z, a-z, 0-9, _), and \\s matches whitespace. Capital versions (\\D, \\W, \\S) match the exact opposite!',
          km: '\\d ត្រូវនឹងលេខ (0–9), \\w ត្រូវនឹងអក្សរ/លេខ/_, ហើយ \\s ត្រូវនឹងដកឃ្លា។ អក្សរធំ (\\D, \\W, \\S) មានន័យផ្ទុយវិញ!'
        },
        useCase: {
          en: 'Stripping all non-digits from a phone input with str.replace(/\\D/g, "").',
          km: 'លុបតួអក្សរមិនមែនលេខទាំងអស់ចេញពីលេខទូរស័ព្ទដោយ str.replace(/\\D/g, "")។'
        },
        syntax: `console.log("(012) 345-678".replace(/\\D/g, ""));`,
        output: `012345678`,
        mistake: {
          bad: `/\\w+/ // Does NOT match hyphens "-" or Khmer Unicode letters`,
          good: `/[\\w-]+/ // Explicitly include "-" when matching slugs`
        },
        exercise: {
          en: 'Remove all whitespace from "J S 3 D" using replace(/\\s+/g, "").',
          km: 'លុបដកឃ្លាទាំងអស់ពី "J S 3 D" ដោយ replace(/\\s+/g, "")។'
        }
      },
      {
        num: '12',
        title: { en: 'Custom Sets [abc] & Negated Sets [^abc]', km: '១២. ក្រុមតួអក្សរ [abc] និងក្រុមបដិសេធ [^abc]' },
        terms: ['[a-z]', '[0-9A-F]', '[^...]'],
        explanation: {
          en: 'Square brackets match ANY single character inside them (e.g. [aeiou] for vowels, [0-9a-f] for hex). A leading ^ inside brackets negates the set: [^0-9] matches any non-digit.',
          km: 'វង់ក្រចកជ្រុង [...] ត្រូវនឹងតួអក្សរ ១ ណាមួយខាងក្នុង (ឧ. [aeiou], [0-9a-f])។ សញ្ញា ^ នៅខាងដើមក្នុង [...] មានន័យថា «លើកលែង» ([^0-9])។'
        },
        useCase: {
          en: 'Validating hex color codes (#[0-9a-fA-F]{6}) and filtering allowed filename characters.',
          km: 'ផ្ទៀងផ្ទាត់កូដពណ៌ Hex (#[0-9a-fA-F]{6}) និងតម្រងឈ្មោះឯកសារ។'
        },
        syntax: `console.log(/^#[0-9a-f]{6}$/i.test("#6366F1"));
console.log("a1b2".match(/[^0-9]/g));`,
        output: `true
["a","b"]`,
        mistake: {
          bad: `/[a-z^]/ // ^ only negates when it is the FIRST char inside [...]!`,
          good: `/[^a-z]/ // Correctly negates a-z`
        },
        exercise: {
          en: 'Match all vowels in "JavaScript" using /[aeiou]/gi.',
          km: 'រកស្រៈទាំងអស់ក្នុង "JavaScript" ដោយប្រើ /[aeiou]/gi។'
        }
      },
      {
        num: '13',
        title: { en: 'Quantifiers: *, +, and ?', km: '១៣. Quantifiers៖ *, + និង ?' },
        terms: ['* (0+)', '+ (1+)', '? (optional)'],
        explanation: {
          en: '* repeats 0 or more times, + repeats 1 or more times, and ? makes the previous token optional (0 or 1 time — great for "https?" or "colou?r").',
          km: '* មានន័យថា ០ ឬច្រើនដង, + មានន័យថា ១ ឬច្រើនដង, និង ? មានន័យថាមាន ឬគ្មានក៏បាន (០ ឬ ១ ដង ឧ. "https?")។'
        },
        useCase: {
          en: 'Matching both http:// and https:// URLs with /^https?:\\/\\//.',
          km: 'ផ្គូផ្គងទាំង http:// និង https:// ដោយ /^https?:\\/\\//។'
        },
        syntax: `console.log(/^https?:\\/\\//.test("https://js3d.dev"));
console.log(/^https?:\\/\\//.test("http://js3d.dev"));`,
        output: `true
true`,
        mistake: {
          bad: `/\\d*/.test("abc"); // true! (* matches 0 digits!)`,
          good: `/\\d+/.test("abc"); // false (+ requires at least 1 digit)`
        },
        exercise: {
          en: 'Test /colou?r/ on both "color" and "colour".',
          km: 'សាកល្បង /colou?r/ លើទាំង "color" និង "colour"។'
        }
      },
      {
        num: '14',
        title: { en: 'Exact & Range Quantifiers {n}, {n,}, {n,m}', km: '១៤. Quantifiers កំណត់ចំនួន {n}, {n,}, {n,m}' },
        terms: ['{4}', '{2,}', '{3,8}'],
        explanation: {
          en: '{n} requires exact count n, {n,} requires at least n, and {n,m} requires between n and m repetitions inclusive (no spaces inside the braces!).',
          km: '{n} ត្រូវមានចំនួន n គត់, {n,} យ៉ាងតិច n, និង {n,m} ចន្លោះពី n ដល់ m ដង (កុំដាក់ដកឃ្លាក្នុង {...}!)។'
        },
        useCase: {
          en: 'Validating 4-digit years (/^\\d{4}$/), OTP codes (/^\\d{6}$/), and username lengths (/^[a-z0-9_]{3,16}$/i).',
          km: 'ផ្ទៀងផ្ទាត់ឆ្នាំ ៤ ខ្ទង់ (/^\\d{4}$/), កូដ OTP ៦ ខ្ទង់ និងប្រវែង Username ៣–១៦ តួ។'
        },
        syntax: `console.log(/^\\d{4}$/.test("2026"), /^[a-z]{3,5}$/.test("js"));`,
        output: `true false`,
        mistake: {
          bad: `/\\d{2, 4}/ // Space breaks the quantifier!`,
          good: `/\\d{2,4}/  // No space after comma`
        },
        exercise: {
          en: 'Validate a 6-digit OTP string with /^\\d{6}$/.',
          km: 'ផ្ទៀងផ្ទាត់កូដ OTP ៦ ខ្ទង់ដោយ /^\\d{6}$/។'
        }
      },
      {
        num: '15',
        title: { en: 'Greedy vs Lazy Quantifiers (*? / +?)', km: '១៥. Greedy ធៀបនឹង Lazy Quantifiers (*? / +?)' },
        terms: ['greedy +', 'lazy +?', '*?'],
        explanation: {
          en: 'By default, * and + are greedy — they grab as much text as possible. Adding ? after a quantifier (+?, *?) makes it lazy so it stops at the earliest possible closing delimiter.',
          km: 'តាមលំនាំដើម * និង + ជា Greedy (យកអក្សរវែងបំផុត)។ ការបន្ថែម ? ពីក្រោយ (+?, *?) ធ្វើឱ្យវាក្លាយជា Lazy ដើម្បីឈប់ត្រឹមសញ្ញាបិទដំបូង។'
        },
        useCase: {
          en: 'Extracting individual HTML tags (/<.+?>/g) or quoted strings without merging two tags into one.',
          km: 'ដកស្រង់ HTML Tag នីមួយៗ (/<.+?>/g) ដោយមិនបូកបញ្ចូល Tag ពីរចូលគ្នា។'
        },
        syntax: `const html = "<b>JS</b><i>3D</i>";
console.log("Greedy:", html.match(/<.+>/g));
console.log("Lazy:", html.match(/<.+?>/g));`,
        output: `Greedy: ["<b>JS</b><i>3D</i>"]
Lazy: ["<b>","</b>","<i>","</i>"]`,
        mistake: {
          bad: `"\\"a\\" \\"b\\"".match(/".+"/g); // Matches whole string!`,
          good: `"\\"a\\" \\"b\\"".match(/".+?"/g); // ["\\"a\\"", "\\"b\\""]`
        },
        exercise: {
          en: 'Compare /\\[.+\\]/g vs /\\[.+?\\]/g on "[one] and [two]".',
          km: 'ប្រៀបធៀប /\\[.+\\]/g និង /\\[.+?\\]/g លើ "[one] and [two]"។'
        }
      },
      {
        num: '16',
        title: { en: 'Capturing Groups (...) & Non-Capturing (?:...)', km: '១៦. ក្រុមចាប់យក (...) និង Non-Capturing (?:...)' },
        terms: ['(...)', '(?:...)', 'named (?<name>...)'],
        explanation: {
          en: 'Parentheses group tokens for quantifiers and capture matched parts. Use (?:...) when you only need grouping without capturing, or (?<year>\\d{4}) for readable named groups.',
          km: 'វង់ក្រចក (...) ចងក្រុម និងចាប់យកផ្នែកអក្សរ។ ប្រើ (?:...) ពេលគ្រាន់តែចង់ចងក្រុមមិនបាច់ចាប់យក ឬ (?<year>\\d{4}) សម្រាប់ដាក់ឈ្មោះក្រុម។'
        },
        useCase: {
          en: 'Parsing structured dates or version strings ("v2.4.1" -> major, minor, patch).',
          km: 'បំបែកកំណែកម្មវិធី ("v2.4.1" -> major, minor, patch)។'
        },
        syntax: `const m = "v2.4.1".match(/^v(?<major>\\d+)\\.(?<minor>\\d+)/);
console.log(m.groups.major, m.groups.minor);`,
        output: `2 4`,
        mistake: {
          bad: `/ab+/ // Repeats ONLY "b" ("abbb"), not "ab"!`,
          good: `/(?:ab)+/ // Repeats the whole group ("ababab")`
        },
        exercise: {
          en: 'Extract user and domain from "dev@js3d.io" using /^([^@]+)@(.+)$/.',
          km: 'ដកស្រង់ user និង domain ពី "dev@js3d.io" ដោយ /^([^@]+)@(.+)$/។'
        }
      },
      {
        num: '17',
        title: { en: 'Alternation (OR |)', km: '១៧. ជម្រើស Alternation (|)' },
        terms: ['|', '(a|b)'],
        explanation: {
          en: 'The pipe | acts as logical OR between branches. Always wrap alternation inside parentheses (...) when combining it with prefixes, suffixes, or anchors.',
          km: 'សញ្ញា | មានន័យថា «ឬ» រវាងជម្រើស។ ត្រូវដាក់វាក្នុងវង់ក្រចក (...) ជានិច្ចពេលភ្ជាប់ជាមួយអក្សរខាងដើម ខាងចុង ឬ Anchors។'
        },
        useCase: {
          en: 'Checking allowed file extensions (/\\.(png|jpg|webp)$/i) or multiple keywords.',
          km: 'ផ្ទៀងផ្ទាត់ប្រភេទឯកសាររូបភាព (/\\.(png|jpg|webp)$/i)។'
        },
        syntax: `const imgRe = /\\.(png|jpg|webp)$/i;
console.log(imgRe.test("hero.webp"), imgRe.test("doc.pdf"));`,
        output: `true false`,
        mistake: {
          bad: `/^cat|dog$/ // Means "(^cat) OR (dog$)" — matches "catfish"!`,
          good: `/^(cat|dog)$/ // Matches only exact "cat" or "dog"`
        },
        exercise: {
          en: 'Match files ending in .js or .ts using /\\.(js|ts)$/.',
          km: 'ផ្គូផ្គងឯកសារបញ្ចប់ដោយ .js ឬ .ts ដោយប្រើ /\\.(js|ts)$/។'
        }
      },
      {
        num: '18',
        title: { en: 'Anchors (^, $) & Word Boundaries (\\b)', km: '១៨. Anchors (^, $) និងព្រំដែនពាក្យ (\\b)' },
        terms: ['^', '$', '\\b', '\\B'],
        explanation: {
          en: '^ locks a match to the start, $ locks to the end, and \\b matches a boundary between a word char (\\w) and non-word char — preventing "cat" from matching inside "category".',
          km: '^ ចាក់សោដើមអត្ថបទ, $ ចាក់សោចុងអត្ថបទ ហើយ \\b ជាព្រំដែនពាក្យ ដើម្បីកុំឱ្យ "cat" ទៅត្រូវក្នុងពាក្យ "category"។'
        },
        useCase: {
          en: 'Whole-word search & replace and strict full-field input validation.',
          km: 'ស្វែងរកពាក្យពេញលេញ និងផ្ទៀងផ្ទាត់ទិន្នន័យពេញប្រអប់ Input។'
        },
        syntax: `console.log(/\\bcat\\b/.test("my cat"), /\\bcat\\b/.test("category"));`,
        output: `true false`,
        mistake: {
          bad: `"category".replace(/cat/g, "dog"); // "dogegory"!`,
          good: `"category".replace(/\\bcat\\b/g, "dog"); // "category"`
        },
        exercise: {
          en: 'Replace only the standalone word "js" (not "json") in "js and json".',
          km: 'ជំនួសតែពាក្យដាច់ "js" (មិនប៉ះ "json") ក្នុង "js and json"។'
        }
      },
      {
        num: '19',
        title: { en: 'Practical Input Validation Patterns', km: '១៩. ការផ្ទៀងផ្ទាត់ទិន្នន័យពិតប្រាកដ (Input Validation)' },
        terms: ['email', 'username', 'phone', 'slug'],
        explanation: {
          en: 'Real forms combine anchors, character classes, and quantifiers: e.g. usernames (/^[a-zA-Z0-9_]{3,16}$/), basic emails (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/), and slugs (/^[a-z0-9]+(?:-[a-z0-9]+)*$/).',
          km: 'Form ពិតផ្សំ Anchors, Character Classes និង Quantifiers៖ ដូចជា Username (/^[a-zA-Z0-9_]{3,16}$/), អ៊ីមែល (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/) និង Slug។'
        },
        useCase: {
          en: 'Client-side signup forms, profile settings, and checkout validation before API calls.',
          km: 'ផ្ទៀងផ្ទាត់ទម្រង់ចុះឈ្មោះ ការកំណត់គណនី និងទម្រង់បញ្ជាទិញមុនផ្ញើទៅ Server។'
        },
        syntax: `const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
console.log(emailRe.test("user@js3d.dev"), emailRe.test("bad@domain"));`,
        output: `true false`,
        mistake: {
          bad: `/@/.test(email) // Too loose — accepts "@@@"`,
          good: `/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email.trim())`
        },
        exercise: {
          en: 'Validate username "khmer_dev_01" with /^[a-zA-Z0-9_]{3,16}$/.',
          km: 'ផ្ទៀងផ្ទាត់ឈ្មោះ "khmer_dev_01" ដោយ /^[a-zA-Z0-9_]{3,16}$/។'
        }
      },
      {
        num: '20',
        title: { en: 'Escaping Special Characters & Safe Error Handling', km: '២០. ការ Escape សញ្ញាពិសេស និងការការពារកំហុស' },
        terms: ['escape', 'try/catch', 'SyntaxError'],
        explanation: {
          en: 'Metacharacters (. * + ? ^ $ { } ( ) | [ ] \\) have special meaning. Escape literal user text before passing it to new RegExp(), and wrap dynamic patterns in try/catch to catch SyntaxError gracefully.',
          km: 'សញ្ញាពិសេស (. * + ? ^ $ { } ( ) | [ ] \\) មានន័យពិសេសក្នុង RegExp។ ត្រូវ Escape អក្សរអ្នកប្រើមុនដាក់ក្នុង new RegExp() និងប្រើ try/catch ដើម្បីចាប់ SyntaxError។'
        },
        useCase: {
          en: 'Safe live search bars and regex tester tools that never crash on incomplete input like "[".',
          km: 'ប្រអប់ស្វែងរកផ្ទាល់ និងឧបករណ៍សាកល្បង RegExp ដែលមិនគាំងពេលអ្នកប្រើវាយ "[" មិនទាន់បិទ។'
        },
        syntax: `const escapeRegex = (s) => s.replace(/[.*+?^$()|[\\]\\\\{}]/g, "\\\\$&");
console.log(escapeRegex("price ($9.99)"));`,
        output: `price \\(\\$9\\.99\\)`,
        mistake: {
          bad: `new RegExp("[unclosed"); // Uncaught SyntaxError crashes app!`,
          good: `try { new RegExp(input); } catch (e) { console.log("Invalid pattern"); }`
        },
        exercise: {
          en: 'Wrap new RegExp("(abc") inside try/catch and log err.name cleanly.',
          km: 'ដាក់ new RegExp("(abc") ក្នុង try/catch ហើយ log err.name ដោយមិនឱ្យគាំង។'
        }
      }
    ]
  },
  'stage-12': {
    id: 'stage-12',
    stageNumber: '12',
    category: 'data',
    dataVisualizer: 'json',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: {
      en: 'Stage 12: JavaScript JSON (Data Exchange & Serialization)',
      km: 'ដំណាក់កាលទី ១២៖ ទិន្នន័យ JSON (JavaScript Object Notation)'
    },
    objectives: {
      en: [
        'Explain what JSON is, why web apps and APIs use it, and how JSON syntax differs from JavaScript object literals.',
        'Serialize JavaScript objects and arrays into compact or pretty-printed JSON text with JSON.stringify(value, replacer, space).',
        'Parse JSON text back into live JavaScript structures with JSON.parse(text, reviver) and guard against SyntaxError using try/catch.',
        'Work confidently with nested JSON objects/arrays, localStorage persistence, and fetch() API JSON responses.'
      ],
      km: [
        'ពន្យល់ថា JSON ជាអ្វី ហេតុអ្វីកម្មវិធីវេប និង API ប្រើវា និងភាពខុសគ្នារវាង JSON និង JavaScript Object។',
        'បម្លែង JavaScript Object និង Array ទៅជាអក្សរ JSON ដោយប្រើ JSON.stringify(value, replacer, space) ទាំងទម្រង់ខ្លី និងទម្រង់ស្អាត។',
        'អានអក្សរ JSON មកជាទិន្នន័យ JavaScript វិញដោយ JSON.parse(text, reviver) និងការពារ SyntaxError ដោយ try/catch។',
        'ប្រើប្រាស់ JSON ជាន់គ្នា (Nested Objects & Arrays), ការរក្សាទុកក្នុង localStorage និងការទទួលទិន្នន័យ JSON ពី fetch() API។'
      ]
    },
    concept: {
      en: 'JSON (JavaScript Object Notation) is the universal lightweight text format used to store and exchange structured data across browsers, servers, APIs, and localStorage. Because network requests and storage only carry plain text strings, JavaScript provides JSON.stringify() to turn objects and arrays into JSON text, and JSON.parse() to turn JSON text back into live JavaScript data.',
      km: 'JSON (JavaScript Object Notation) គឺជាទម្រង់អត្ថបទស្រាល និងជាស្តង់ដារសកលសម្រាប់រក្សាទុក និងផ្លាស់ប្តូរទិន្នន័យរវាង Browser, Server, API និង localStorage។ ដោយសារបណ្តាញ និង localStorage ផ្ទុកបានតែអក្សរ (String) JavaScript ផ្តល់ JSON.stringify() ដើម្បីបម្លែង Object/Array ជាអក្សរ JSON និង JSON.parse() ដើម្បីបម្លែងអក្សរ JSON មកជាទិន្នន័យ JavaScript វិញ។'
    },
    khmerExplanation:
      'សូមគិតថា JSON ដូចជា «ប្រអប់វេចខ្ចប់ទិន្នន័យជាអក្សរ»៖ មុនផ្ញើ Object ទៅ Server ឬរក្សាទុកក្នុង localStorage អ្នកត្រូវវេចខ្ចប់វាដោយ JSON.stringify() ហើយពេលទទួលបានមកវិញ អ្នកត្រូវបើកប្រអប់ដោយ JSON.parse()។ ច្បាប់សំខាន់ ៣ របស់ JSON ដែលត្រូវចាំ៖ (1) គ្រប់ Key និង String ត្រូវដាក់ក្នុងសញ្ញាដកស្រង់ភ្លោះ "..." ជានិច្ច, (2) ហាមដាក់ក្បៀសចុងក្រោយ (Trailing Comma) ឬ Comment, និង (3) JSON មិនផ្ទុក Function ឬ undefined ទេ។',
    terms: [
      {
        term: 'JSON (Serialization)',
        en: 'JavaScript Object Notation — a language-independent text format for structured data exchange.',
        km: 'JavaScript Object Notation — ទម្រង់អត្ថបទស្តង់ដារសម្រាប់រក្សាទុក និងផ្ញើទិន្នន័យរវាងប្រព័ន្ធផ្សេងៗ។'
      },
      {
        term: 'JSON.stringify()',
        en: 'Converts a JavaScript value (object, array, primitive) into a JSON string; accepts optional replacer and spacing arguments.',
        km: 'បម្លែងទិន្នន័យ JavaScript (Object, Array, តម្លៃដើម) ទៅជាអក្សរ JSON ហើយអាចកំណត់ចន្លោះ (space) ឱ្យស្អាត។'
      },
      {
        term: 'JSON.parse()',
        en: 'Parses a valid JSON string into a live JavaScript value; throws SyntaxError if the JSON text is malformed.',
        km: 'បម្លែងអក្សរ JSON ត្រឹមត្រូវមកជាទិន្នន័យ JavaScript វិញ ហើយបោះ SyntaxError បើទម្រង់ខុស។'
      },
      {
        term: 'Pretty-Print (space)',
        en: 'Passing 2 or 4 as the 3rd argument to JSON.stringify(obj, null, 2) adds line breaks and indentation for readability.',
        km: 'ការដាក់លេខ 2 ឬ 4 ជាប៉ារ៉ាម៉ែត្រទី ៣ ក្នុង JSON.stringify(obj, null, 2) ដើម្បីចុះបន្ទាត់ និងរៀបចំចន្លោះឱ្យងាយអាន។'
      },
      {
        term: 'Nested JSON Tree',
        en: 'Objects containing child objects and ordered arrays, accessed via chained properties like data.author.city or data.tags[0].',
        km: 'ទិន្នន័យ Object និង Array ជាន់គ្នាជាមែកធាង ដែលអាចចូលអានបានតាម data.author.city ឬ data.tags[0]។'
      },
      {
        term: 'localStorage + JSON',
        en: 'Because localStorage only stores strings, pair setItem(k, JSON.stringify(v)) with JSON.parse(getItem(k)) inside try/catch.',
        km: 'ដោយសារ localStorage រក្សាបានតែ String ត្រូវប្រើ setItem(k, JSON.stringify(v)) គូជាមួយ JSON.parse(getItem(k)) ក្នុង try/catch។'
      }
    ],
    syntax: `// 1. JavaScript Object -> JSON String (Serialize)
const user = { name: "Dara", skills: ["JS", "3D"], active: true };
const compact = JSON.stringify(user);
const pretty = JSON.stringify(user, null, 2);

// 2. JSON String -> JavaScript Object (Parse safely)
try {
  const parsed = JSON.parse(compact);
  console.log(parsed.name, parsed.skills[1]); // "Dara" "3D"
} catch (err) {
  console.error("Invalid JSON:", err.message);
}`,
    starterCode: `// Stage 12: JavaScript JSON + Live 3D JSON Explorer
const profile = {
  app: "JS3D Studio",
  stage: 12,
  active: true,
  author: {
    name: "Dara",
    city: "Phnom Penh"
  },
  tags: ["json", "api", "3d"]
};

// 1. Convert JS object to compact & pretty JSON text
const compactJson = JSON.stringify(profile);
const prettyJson = JSON.stringify(profile, null, 2);

// 2. Parse JSON text back into a fresh JS object
const restored = JSON.parse(compactJson);

console.log("Compact length:", compactJson.length);
console.log("Author city:", restored.author.city);
console.log("Tag count:", restored.tags.length);
console.log("First tag:", restored.tags[0]);
console.log("Different reference:", restored !== profile);

// 3. Sync structured JSON tree to the 3D JSON Explorer & Visualizer!
sceneAPI.syncJson(restored, { mode: "pretty", indent: 2, selectedPath: "$.author" });`,
    expectedOutput: `Compact length: 118
Author city: Phnom Penh
Tag count: 3
First tag: json
Different reference: true`,
    steps: {
      en: [
        'Lines 2–11 create a nested JavaScript object profile containing primitives, a child object (author), and an array (tags).',
        'Line 14 calls JSON.stringify(profile) to produce a compact 118-character JSON string with zero extra whitespace.',
        'Line 15 calls JSON.stringify(profile, null, 2) to produce a human-readable pretty-printed JSON string with 2-space indentation.',
        'Line 18 calls JSON.parse(compactJson) to reconstruct a brand-new JavaScript object in memory.',
        'Lines 20–24 log the compact string length (118), nested author.city ("Phnom Penh"), tags count (3), first tag ("json"), and confirm restored !== profile (true).',
        'Line 27 calls sceneAPI.syncJson(...) to render the connected 3D node hierarchy in the 3D JSON Explorer and JSON Visualizer.'
      ],
      km: [
        'ជួរទី ២–១១ បង្កើត JavaScript Object ជាន់គ្នាឈ្មោះ profile ដែលមានតម្លៃដើម, Object កូន (author) និង Array (tags)។',
        'ជួរទី ១៤ ហៅ JSON.stringify(profile) ដើម្បីបម្លែងជាអក្សរ JSON ខ្លីប្រវែង 118 តួអក្សរ។',
        'ជួរទី ១៥ ហៅ JSON.stringify(profile, null, 2) ដើម្បីបង្កើតអក្សរ JSON ស្អាតមានដកឃ្លា 2 spaces។',
        'ជួរទី ១៨ ហៅ JSON.parse(compactJson) ដើម្បីបម្លែងអក្សរ JSON មកជា Object ថ្មីក្នុងអង្គចងចាំ។',
        'ជួរទី ២០–២៤ log ប្រវែងអក្សរ (118), ទីក្រុង author.city ("Phnom Penh"), ចំនួន tags (3), ធាតុទី ១ ("json") និងផ្ទៀងផ្ទាត់ថា restored !== profile (true)។',
        'ជួរទី ២៧ ហៅ sceneAPI.syncJson(...) ដើម្បីបង្ហាញមែកធាង 3D ក្នុង 3D JSON Explorer និង JSON Visualizer។'
      ]
    },
    mistakes: [
      {
        bad: `JSON.parse("{ name: 'Dara', age: 21, }");
// SyntaxError! Unquoted keys, single quotes, trailing comma`,
        good: `JSON.parse('{"name": "Dara", "age": 21}');
// Double quotes on keys/strings & no trailing comma`,
        explanation: {
          en: 'JSON is stricter than JavaScript object literals: every key and string MUST use double quotes ("..."), and trailing commas or comments are forbidden.',
          km: 'JSON តឹងរ៉ឹងជាង JS Object៖ គ្រប់ Key និង String ត្រូវប្រើ "..." ជានិច្ច ហើយហាមដាក់ក្បៀសចុងក្រោយ ឬ Comment។'
        }
      },
      {
        bad: `localStorage.setItem("user", { name: "Dara" });
// Stores "[object Object]" instead of JSON!`,
        good: `localStorage.setItem("user", JSON.stringify({ name: "Dara" }));
const u = JSON.parse(localStorage.getItem("user") || "null");`,
        explanation: {
          en: 'localStorage converts values to strings via String(val), turning plain objects into "[object Object]". Always serialize with JSON.stringify() before saving.',
          km: 'localStorage បម្លែងតម្លៃជាអក្សរដោយស្វ័យប្រវត្តិ ធ្វើឱ្យ Object ក្លាយជា "[object Object]"។ ត្រូវប្រើ JSON.stringify() ជានិច្ចមុនរក្សាទុក។'
        }
      },
      {
        bad: `const data = JSON.parse(untrustedInput);
// Uncaught SyntaxError crashes your whole app!`,
        good: `let data = null;
try {
  data = JSON.parse(untrustedInput);
} catch {
  data = { fallback: true };
}`,
        explanation: {
          en: 'Always wrap JSON.parse() in try/catch when reading user input, localStorage, or external data so malformed text falls back gracefully.',
          km: 'ត្រូវដាក់ JSON.parse() ក្នុង try/catch ជានិច្ចពេលអានទិន្នន័យពីអ្នកប្រើ localStorage ឬ API ដើម្បីការពារកម្មវិធីកុំឱ្យគាំង។'
        }
      },
      {
        bad: `const obj = { count: NaN, fn: () => 1, empty: undefined };
console.log(JSON.stringify(obj)); // '{"count":null}' (fn & undefined dropped!)`,
        good: `// Keep only JSON-safe types: string, finite number, boolean, null, array, plain object
const clean = { count: 0, label: "ready", empty: null };`,
        explanation: {
          en: 'JSON.stringify() silently drops properties whose value is undefined or a function, and converts NaN/Infinity into null.',
          km: 'JSON.stringify() លុបចោល Property ដែលមានតម្លៃ undefined ឬ Function ដោយស្ងៀមស្ងាត់ ហើយបម្លែង NaN/Infinity ទៅជា null។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Parse the raw JSON string into an object inside try/catch, read order.customer.name and order.items.length, add status: "shipped", serialize it with 2-space indentation using JSON.stringify(order, null, 2), and call sceneAPI.syncJson(order, { mode: "pretty", indent: 2, selectedPath: "$.items" }).',
        km: 'ប្រើ JSON.parse() ក្នុង try/catch ដើម្បីអាន rawJson, ទាញយក order.customer.name និង order.items.length, បន្ថែម status: "shipped", បម្លែងជា JSON ស្អាតដោយ JSON.stringify(order, null, 2) រួចហៅ sceneAPI.syncJson(order, { mode: "pretty", indent: 2, selectedPath: "$.items" })។'
      },
      hint: {
        en: 'const order = JSON.parse(rawJson); order.status = "shipped"; const pretty = JSON.stringify(order, null, 2);',
        km: 'const order = JSON.parse(rawJson); order.status = "shipped"; const pretty = JSON.stringify(order, null, 2);'
      },
      starterCode: `const rawJson = '{"id": 402, "customer": {"name": "Sopheak"}, "items": ["Cube", "Light"]}';

// TODO 1: parse rawJson safely with try/catch
let order = null;

// TODO 2: add status = "shipped", log customer name & item count, and pretty-print JSON
console.log("Customer:", order);
console.log("Items:", 0);`,
      modelSolution: {
        code: `const rawJson = '{"id": 402, "customer": {"name": "Sopheak"}, "items": ["Cube", "Light"]}';

let order = null;
try {
  order = JSON.parse(rawJson);
} catch (err) {
  console.error("Invalid JSON:", err.message);
}

if (order) {
  order.status = "shipped";
  const pretty = JSON.stringify(order, null, 2);
  console.log("Customer:", order.customer.name);
  console.log("Items:", order.items.length);
  console.log("Pretty lines:", pretty.split("\\n").length);
  sceneAPI.syncJson(order, { mode: "pretty", indent: 2, selectedPath: "$.items" });
}`,
        explanation: {
          en: 'JSON.parse() safely converts rawJson into a live object, letting you read nested properties, attach status: "shipped", pretty-print with 2 spaces, and sync the updated tree to 3D.',
          km: 'JSON.parse() បម្លែង rawJson ជា Object ដោយសុវត្ថិភាព រួចអាចអានទិន្នន័យជាន់គ្នា បន្ថែម status: "shipped" រៀបចំ JSON ស្អាត និងបង្ហាញក្នុង 3D។'
        }
      }
    },
    visual3d: {
      mode: 'json-explorer',
      title: {
        en: '3D JSON Explorer (Live Hierarchy Tree)',
        km: '3D JSON Explorer (មែកធាងទិន្នន័យ 3D ផ្ទាល់)'
      },
      caption: {
        en: 'Objects appear as indigo hubs, arrays as ordered cyan sequences, and values as color-coded child nodes connected in 3D space. Click any node in the JSON Visualizer to highlight its branch.',
        km: 'Object បង្ហាញជាដុំមជ្ឈមណ្ឌលពណ៌ស្វាយ, Array ជាជួរដុំពណ៌ផ្ទៃមេឃតាមលំដាប់ និងតម្លៃជាដុំពណ៌ផ្សេងៗភ្ជាប់គ្នាក្នុងលំហ 3D។ ចុចលើ Node ណាមួយក្នុង Visualizer ដើម្បីបំភ្លឺមែកធាងវា។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'What is JSON & Why Use It?', km: '០១. តើ JSON ជាអ្វី និងហេតុអ្វីត្រូវប្រើវា?' },
        terms: ['JSON', 'data exchange', 'text format'],
        explanation: {
          en: 'JSON (JavaScript Object Notation) is a lightweight, human-readable text format supported by almost every programming language for APIs, config files, and browser storage.',
          km: 'JSON ជាទម្រង់អត្ថបទស្រាល ងាយអាន និងគាំទ្រដោយភាសាកម្មវិធីស្ទើរតែទាំងអស់ សម្រាប់ API, ឯកសារកំណត់រចនាសម្ព័ន្ធ និង Browser Storage។'
        },
        useCase: {
          en: 'Sending user profiles between a JavaScript frontend and a Python, Node.js, or Go backend.',
          km: 'ផ្ញើទិន្នន័យអ្នកប្រើរវាង Frontend JavaScript និង Backend (Node.js, Python, Go)។'
        },
        syntax: `const jsonText = '{"course":"JS3D","stage":12}';
console.log(typeof jsonText);`,
        output: `string`,
        mistake: {
          bad: `// Thinking JSON is a JavaScript object — JSON is always a text string!`,
          good: `// JSON is serialized text; JSON.parse() turns it into a JS object`
        },
        exercise: {
          en: 'Log typeof JSON.stringify({ ok: true }) to confirm JSON is a string.',
          km: 'log typeof JSON.stringify({ ok: true }) ដើម្បីផ្ទៀងផ្ទាត់ថា JSON ជា string។'
        }
      },
      {
        num: '02',
        title: { en: 'The 6 Valid JSON Data Types', km: '០២. ប្រភេទទិន្នន័យទាំង ៦ ដែល JSON គាំទ្រ' },
        terms: ['string', 'number', 'boolean', 'null', 'object', 'array'],
        explanation: {
          en: 'JSON supports exactly 6 value types: double-quoted strings, finite numbers, booleans (true/false), null, objects ({}), and arrays ([]). Nothing else!',
          km: 'JSON គាំទ្រទិន្នន័យតែ ៦ ប្រភេទគត់៖ string ("..."), លេខ, boolean (true/false), null, object ({}) និង array ([])។'
        },
        useCase: {
          en: 'Designing clean API schemas that work identically across web, mobile, and server.',
          km: 'រចនាទម្រង់ទិន្នន័យ API ឱ្យដំណើរការដូចគ្នាទាំង Web, Mobile និង Server។'
        },
        syntax: `const sample = { s: "hi", n: 3.14, b: true, z: null, a: [1, 2], o: { k: 1 } };
console.log(Object.keys(JSON.parse(JSON.stringify(sample))).length);`,
        output: `6`,
        mistake: {
          bad: `{"date": new Date(), "fn": function(){}} // Invalid JSON!`,
          good: `{"date": "2026-06-15T00:00:00.000Z"} // Store ISO date strings`
        },
        exercise: {
          en: 'Build a JSON object containing all 6 valid JSON data types.',
          km: 'បង្កើត JSON Object ដែលមានប្រភេទទិន្នន័យទាំង ៦ គ្រប់គ្រាន់។'
        }
      },
      {
        num: '03',
        title: { en: 'JSON Syntax Rules', km: '០៣. ច្បាប់វេយ្យាករណ៍សំខាន់ៗរបស់ JSON' },
        terms: ['double quotes', 'no trailing comma', 'no comments'],
        explanation: {
          en: 'Every property key and string value must use double quotes ("..."). Commas separate pairs, but trailing commas and comments (// or /* */) are syntax errors.',
          km: 'គ្រប់ Key និង String ត្រូវប្រើ "..."។ ក្បៀសប្រើសម្រាប់ខណ្ឌធាតុ ប៉ុន្តែហាមដាក់ក្បៀសចុងក្រោយ និងហាមដាក់ Comment។'
        },
        useCase: {
          en: 'Writing valid package.json, tsconfig, and API request bodies without parse errors.',
          km: 'សរសេរឯកសារ package.json និងទិន្នន័យ API ដោយគ្មានកំហុស SyntaxError។'
        },
        syntax: `const valid = '{"id": 1, "active": true}';
console.log(JSON.parse(valid).id);`,
        output: `1`,
        mistake: {
          bad: `JSON.parse("{'id': 1,}"); // SyntaxError!`,
          good: `JSON.parse('{"id": 1}'); // Valid!`
        },
        exercise: {
          en: 'Fix "{ name: \'Sok\', score: 99, }" into valid JSON and parse it.',
          km: 'កែ "{ name: \'Sok\', score: 99, }" ទៅជា JSON ត្រឹមត្រូវ រួច JSON.parse()។'
        }
      },
      {
        num: '04',
        title: { en: 'JSON Objects ({ "key": value })', km: '០៤. ទម្រង់ JSON Objects ({ "key": value })' },
        terms: ['key-value', 'object', 'property'],
        explanation: {
          en: 'A JSON object maps double-quoted string keys to any valid JSON value inside curly braces { }. Keys should be unique within the same object.',
          km: 'JSON Object ផ្គូផ្គង Key (ជាអក្សរក្នុង "...") ជាមួយតម្លៃ JSON ក្នុងវង់ក្រចក { }។'
        },
        useCase: {
          en: 'Representing a single entity such as a user profile, product card, or 3D mesh config.',
          km: 'តំណាងឱ្យទិន្នន័យវត្ថុមួយដូចជា ព័ត៌មានអ្នកប្រើ ផលិតផល ឬការកំណត់ 3D។'
        },
        syntax: `const mesh = JSON.parse('{"shape":"cube","color":"#6366f1","size":1.2}');
console.log(mesh.shape, mesh.size);`,
        output: `cube 1.2`,
        mistake: {
          bad: `JSON.parse('{shape: "cube"}'); // Missing quotes on key!`,
          good: `JSON.parse('{"shape": "cube"}');`
        },
        exercise: {
          en: 'Parse \'{"title":"JSON","pages":12}\' and log title.',
          km: 'ប្រើ JSON.parse() លើ \'{"title":"JSON","pages":12}\' រួច log title។'
        }
      },
      {
        num: '05',
        title: { en: 'JSON Arrays ([item0, item1])', km: '០៥. ទម្រង់ JSON Arrays ([item0, item1])' },
        terms: ['ordered list', 'array', 'index'],
        explanation: {
          en: 'A JSON array is an ordered list of values inside square brackets [ ]. Arrays can hold primitives, objects, or other arrays, and preserve exact element order.',
          km: 'JSON Array ជាបញ្ជីតម្លៃតាមលំដាប់ក្នុង [ ]។ វាអាចផ្ទុកលេខ អក្សរ Object ឬ Array ផ្សេងទៀត ដោយរក្សាលំដាប់ជានិច្ច។'
        },
        useCase: {
          en: 'Returning lists of products, search results, or coordinates from an API endpoint.',
          km: 'បញ្ជូនបញ្ជីផលិតផល លទ្ធផលស្វែងរក ឬកូអរដោនេពី API។'
        },
        syntax: `const tags = JSON.parse('["js","json","3d"]');
console.log(Array.isArray(tags), tags[1]);`,
        output: `true json`,
        mistake: {
          bad: `JSON.parse('[1, 2, 3,]'); // Trailing comma fails!`,
          good: `JSON.parse('[1, 2, 3]');`
        },
        exercise: {
          en: 'Parse \'[10, 20, 30]\' and log its length and last item.',
          km: 'ប្រើ JSON.parse() លើ \'[10, 20, 30]\' រួច log ប្រវែង និងធាតុចុងក្រោយ។'
        }
      },
      {
        num: '06',
        title: { en: 'Nested JSON Structures', km: '០៦. ទិន្នន័យ JSON ជាន់គ្នា (Nested JSON)' },
        terms: ['nested', 'optional chaining ?.', 'hierarchy'],
        explanation: {
          en: 'Real JSON payloads nest objects inside arrays and arrays inside objects. Use optional chaining (?.) when reading deep paths so missing keys never throw TypeError.',
          km: 'JSON ពិតប្រាកដមាន Object ក្នុង Array និង Array ក្នុង Object។ ប្រើ Optional Chaining (?.) ដើម្បីអានផ្លូវជ្រៅដោយមិនឱ្យគាំង TypeError។'
        },
        useCase: {
          en: 'Reading order.shipping.address.city or response.data.items[0].price safely.',
          km: 'អាន order.shipping.address.city ឬ response.data.items[0].price ដោយសុវត្ថិភាព។'
        },
        syntax: `const data = JSON.parse('{"user":{"city":"Phnom Penh"},"scores":[95,88]}');
console.log(data.user?.city, data.scores?.[0]);`,
        output: `Phnom Penh 95`,
        mistake: {
          bad: `data.profile.address.city; // Crashes if profile is missing!`,
          good: `data?.profile?.address?.city ?? "Unknown";`
        },
        exercise: {
          en: 'Safely read user.contact.email with fallback "N/A" using ?. and ??.',
          km: 'អាន user.contact.email ដោយប្រើ ?. និង ?? "N/A"។'
        }
      },
      {
        num: '07',
        title: { en: 'JSON.stringify() Basics', km: '០៧. មូលដ្ឋានគ្រឹះ JSON.stringify()' },
        terms: ['JSON.stringify()', 'compact JSON'],
        explanation: {
          en: 'JSON.stringify(value) converts a JavaScript value into a compact single-line JSON string with no extra spaces — ideal for network requests and storage.',
          km: 'JSON.stringify(value) បម្លែងទិន្នន័យ JavaScript ជាអក្សរ JSON មួយជួរខ្លីគ្មានដកឃ្លាលើស ល្អបំផុតសម្រាប់ផ្ញើតាម API និងរក្សាទុក។'
        },
        useCase: {
          en: 'Building the body of a POST fetch() request or saving app state to localStorage.',
          km: 'បង្កើត body សម្រាប់សំណើ POST fetch() ឬរក្សាទុកស្ថានភាពក្នុង localStorage។'
        },
        syntax: `const payload = { ok: true, count: 3 };
console.log(JSON.stringify(payload));`,
        output: `{"ok":true,"count":3}`,
        mistake: {
          bad: `String({ ok: true }); // "[object Object]" — NOT JSON!`,
          good: `JSON.stringify({ ok: true }); // '{"ok":true}'`
        },
        exercise: {
          en: 'Convert { lang: "km", stage: 12 } into a compact JSON string.',
          km: 'បម្លែង { lang: "km", stage: 12 } ទៅជាអក្សរ JSON ខ្លី។'
        }
      },
      {
        num: '08',
        title: { en: 'Pretty-Printing with the Space Argument', km: '០៨. ការរៀបចំ JSON ឱ្យស្អាត (space argument)' },
        terms: ['pretty-print', 'JSON.stringify(v, null, 2)'],
        explanation: {
          en: 'Pass 2 or 4 (or "\\t") as the 3rd argument to JSON.stringify(obj, null, 2) to format nested structures across multiple indented lines for debugging and config files.',
          km: 'ដាក់ 2 ឬ 4 ជាប៉ារ៉ាម៉ែត្រទី ៣ ក្នុង JSON.stringify(obj, null, 2) ដើម្បីចុះបន្ទាត់ និងរៀបចំចន្លោះងាយអានសម្រាប់ Debug។'
        },
        useCase: {
          en: 'Displaying readable JSON logs, exporting user backups, or building JSON inspector panels.',
          km: 'បង្ហាញ Log ងាយអាន នាំចេញឯកសារ Backup ឬបង្កើតផ្ទាំងពិនិត្យ JSON។'
        },
        syntax: `const pretty = JSON.stringify({ a: 1, b: [2, 3] }, null, 2);
console.log(pretty.split("\\n").length);`,
        output: `7`,
        mistake: {
          bad: `JSON.stringify(obj, 2); // Wrong! 2nd argument is replacer, not space`,
          good: `JSON.stringify(obj, null, 2); // 2nd is null, 3rd is indent spaces`
        },
        exercise: {
          en: 'Format { id: 1, tags: ["a", "b"] } with 4-space indentation.',
          km: 'រៀបចំ { id: 1, tags: ["a", "b"] } ដោយដកឃ្លា 4 spaces។'
        }
      },
      {
        num: '09',
        title: { en: 'JSON.stringify() Replacer (Filter & Mask)', km: '០៩. ការត្រងទិន្នន័យដោយ Replacer ក្នុង JSON.stringify()' },
        terms: ['replacer array', 'replacer function'],
        explanation: {
          en: 'The 2nd argument to JSON.stringify() can be an array of allowed keys (["name", "role"]) or a function (key, val) => ... to hide secrets like passwords.',
          km: 'ប៉ារ៉ាម៉ែត្រទី ២ របស់ JSON.stringify() អាចជា Array ឈ្មោះ Key ដែលអនុញ្ញាត ឬ Function (key, val) ដើម្បីលាក់ពាក្យសម្ងាត់។'
        },
        useCase: {
          en: 'Stripping password or token fields before logging or sending a user object.',
          km: 'ដកចេញ Field password ឬ token មុនពេល log ឬផ្ញើទិន្នន័យអ្នកប្រើ។'
        },
        syntax: `const account = { user: "dara", password: "secret", role: "student" };
console.log(JSON.stringify(account, ["user", "role"]));`,
        output: `{"user":"dara","role":"student"}`,
        mistake: {
          bad: `JSON.stringify(account); // Accidentally leaks password!`,
          good: `JSON.stringify(account, (k, v) => (k === "password" ? undefined : v));`
        },
        exercise: {
          en: 'Serialize { a: 1, secret: "x", b: 2 } while excluding "secret".',
          km: 'ប្រើ JSON.stringify() លើ { a: 1, secret: "x", b: 2 } ដោយដក "secret" ចេញ។'
        }
      },
      {
        num: '10',
        title: { en: 'JSON.parse() Basics', km: '១០. មូលដ្ឋានគ្រឹះ JSON.parse()' },
        terms: ['JSON.parse()', 'deserialization'],
        explanation: {
          en: 'JSON.parse(text) reads a valid JSON string and constructs the corresponding JavaScript object, array, string, number, boolean, or null.',
          km: 'JSON.parse(text) អានអក្សរ JSON ត្រឹមត្រូវ ហើយបង្កើតជា Object, Array, String, Number, Boolean ឬ null ក្នុង JavaScript។'
        },
        useCase: {
          en: 'Turning saved localStorage strings or server responses into usable objects.',
          km: 'បម្លែងអក្សរពី localStorage ឬ Server ទៅជា Object ដែលអាចប្រើប្រាស់បាន។'
        },
        syntax: `const obj = JSON.parse('{"stage":12,"ready":true}');
console.log(obj.stage, obj.ready);`,
        output: `12 true`,
        mistake: {
          bad: `JSON.parse({ stage: 12 }); // Converts object to "[object Object]" and throws!`,
          good: `// Only pass a JSON string to JSON.parse()`
        },
        exercise: {
          en: 'Parse \'{"name":"Cube","x":2.5}\' and multiply x by 2.',
          km: 'ប្រើ JSON.parse() លើ \'{"name":"Cube","x":2.5}\' រួចគុណ x នឹង 2។'
        }
      },
      {
        num: '11',
        title: { en: 'JSON.parse() Reviver Function', km: '១១. អនុគមន៍ Reviver ក្នុង JSON.parse()' },
        terms: ['reviver', 'Date revival', 'transform'],
        explanation: {
          en: 'Pass a reviver function (key, value) => ... as the 2nd argument to JSON.parse() to transform values while parsing — for example, converting ISO date strings back into Date objects.',
          km: 'អ្នកអាចផ្ញើ Function (key, value) ជាប៉ារ៉ាម៉ែត្រទី ២ ក្នុង JSON.parse() ដើម្បីបម្លែងតម្លៃភ្លាមៗ ឧ. បម្លែងអក្សរកាលបរិច្ឆេទទៅជា Date Object។'
        },
        useCase: {
          en: 'Restoring Date instances or normalizing numeric fields while parsing API JSON.',
          km: 'ស្ដារ Date Object ឬកែសម្រួលតម្លៃលេខភ្លាមៗពេល Parse ទិន្នន័យ API។'
        },
        syntax: `const raw = '{"title":"Launch","at":"2026-06-15T00:00:00.000Z"}';
const ev = JSON.parse(raw, (k, v) => (k === "at" ? new Date(v) : v));
console.log(ev.at instanceof Date, ev.at.getUTCFullYear());`,
        output: `true 2026`,
        mistake: {
          bad: `JSON.parse(raw, (k, v) => { if (k === "at") return new Date(v); }); // Forgot to return v!`,
          good: `JSON.parse(raw, (k, v) => (k === "at" ? new Date(v) : v));`
        },
        exercise: {
          en: 'Use a reviver to double the value of key "price" when parsing \'{"price":15}\'.',
          km: 'ប្រើ Reviver ដើម្បីគុណតម្លៃ "price" នឹង 2 ពេល Parse \'{"price":15}\'។'
        }
      },
      {
        num: '12',
        title: { en: 'Serialization Limitations (undefined, Functions, NaN)', km: '១២. ដែនកំណត់នៃការ Serialize (undefined, Function, NaN)' },
        terms: ['dropped keys', 'NaN -> null', 'circular TypeError'],
        explanation: {
          en: 'JSON.stringify() omits object keys with undefined, function, or Symbol values; turns array undefined/NaN/Infinity into null; converts Date to ISO string; and throws TypeError on circular references.',
          km: 'JSON.stringify() លុប Key ដែលមាន undefined/Function/Symbol, បម្លែង NaN/Infinity ជា null, បម្លែង Date ជាអក្សរ ISO និងបោះ TypeError បើមាន Circular Reference។'
        },
        useCase: {
          en: 'Avoiding silent data loss when serializing complex state objects or class instances.',
          km: 'ជៀសវាងការបាត់បង់ទិន្នន័យដោយមិនដឹងខ្លួនពេល Serialize Object ស្មុគស្មាញ។'
        },
        syntax: `const weird = { a: 1, b: undefined, c: () => {}, d: NaN, arr: [1, undefined] };
console.log(JSON.stringify(weird));`,
        output: `{"a":1,"d":null,"arr":[1,null]}`,
        mistake: {
          bad: `const a = {}; a.self = a; JSON.stringify(a); // TypeError: circular structure!`,
          good: `// Remove circular references or use a custom replacer before stringify`
        },
        exercise: {
          en: 'Predict the output of JSON.stringify({ x: Infinity, y: undefined, z: "ok" }).',
          km: 'ទស្សន៍ទាយលទ្ធផល JSON.stringify({ x: Infinity, y: undefined, z: "ok" })។'
        }
      },
      {
        num: '13',
        title: { en: 'Custom toJSON() Method', km: '១៣. វិធីសាស្ត្រផ្ទាល់ខ្លួន toJSON()' },
        terms: ['toJSON()', 'custom serialization'],
        explanation: {
          en: 'If an object defines a toJSON() method, JSON.stringify() automatically calls it and serializes its return value instead (this is how Date.prototype.toJSON() works!).',
          km: 'បើ Object មានវិធីសាស្ត្រ toJSON() នោះ JSON.stringify() នឹងហៅវាដោយស្វ័យប្រវត្តិ (ដូច Date.prototype.toJSON())។'
        },
        useCase: {
          en: 'Controlling how custom classes (like Vector3 or User) serialize into compact JSON.',
          km: 'គ្រប់គ្រងរបៀប Serialize Class ផ្ទាល់ខ្លួន (ដូច Vector3 ឬ User) ទៅជា JSON ស្អាត។'
        },
        syntax: `const vec = { x: 1, y: 2, z: 3, toJSON() { return [this.x, this.y, this.z]; } };
console.log(JSON.stringify({ pos: vec }));`,
        output: `{"pos":[1,2,3]}`,
        mistake: {
          bad: `toJSON() { return JSON.stringify(this.x); } // Double-encodes string!`,
          good: `toJSON() { return { x: this.x }; } // Return a plain value, not a JSON string`
        },
        exercise: {
          en: 'Add a toJSON() method that returns only { id, name } from an object with a token.',
          km: 'បន្ថែម toJSON() ដែលត្រឡប់តែ { id, name } ដោយមិនរាប់បញ្ចូល token។'
        }
      },
      {
        num: '14',
        title: { en: 'JSON vs JavaScript Object', km: '១៤. ភាពខុសគ្នារវាង JSON និង JavaScript Object' },
        terms: ['text vs memory', 'methods', 'strict quotes'],
        explanation: {
          en: 'A JS object lives in memory and can hold methods, comments, unquoted keys, single quotes, and undefined. JSON is a strict text string with double-quoted keys and data only.',
          km: 'JS Object រស់នៅក្នុងអង្គចងចាំ អាចមាន Function, Comment, Key គ្មានដកស្រង់ និង undefined។ JSON ជាអត្ថបទតឹងរ៉ឹងដែលមានតែទិន្នន័យ និង "..."។'
        },
        useCase: {
          en: 'Explaining clearly why you must parse JSON strings before accessing .property.',
          km: 'យល់ច្បាស់ថាហេតុអ្វីត្រូវ JSON.parse() មុនពេលចូលអាន .property។'
        },
        syntax: `const jsObj = { name: 'JS3D', greet() { return "hi"; } };
const jsonStr = JSON.stringify(jsObj);
console.log(typeof jsObj, typeof jsonStr, jsonStr);`,
        output: `object string {"name":"JS3D"}`,
        mistake: {
          bad: `const s = '{"a":1}'; console.log(s.a); // undefined! s is a string`,
          good: `const s = '{"a":1}'; console.log(JSON.parse(s).a); // 1`
        },
        exercise: {
          en: 'Compare typeof { a: 1 } and typeof JSON.stringify({ a: 1 }).',
          km: 'ប្រៀបធៀប typeof { a: 1 } និង typeof JSON.stringify({ a: 1 })។'
        }
      },
      {
        num: '15',
        title: { en: 'Deep Cloning Plain Data (JSON vs structuredClone)', km: '១៥. ការចម្លងទិន្នន័យជ្រៅ (Deep Clone)' },
        terms: ['deep clone', 'structuredClone()', 'immutability'],
        explanation: {
          en: 'JSON.parse(JSON.stringify(obj)) creates a deep copy of plain JSON-safe data so mutating the copy never mutates the original. For Dates/Maps/Sets, prefer modern structuredClone(obj).',
          km: 'JSON.parse(JSON.stringify(obj)) បង្កើតច្បាប់ចម្លងថ្មីទាំងស្រុងសម្រាប់ទិន្នន័យធម្មតា។ សម្រាប់ Date/Map/Set គួរប្រើ structuredClone(obj)។'
        },
        useCase: {
          en: 'Cloning configuration objects before modifying nested properties safely.',
          km: 'ចម្លង Object កំណត់រចនាសម្ព័ន្ធមុនកែប្រែ Property ខាងក្នុងដោយមិនប៉ះទិន្នន័យដើម។'
        },
        syntax: `const a = { nested: { x: 1 } };
const b = JSON.parse(JSON.stringify(a));
b.nested.x = 99;
console.log(a.nested.x, b.nested.x);`,
        output: `1 99`,
        mistake: {
          bad: `const b = { ...a }; b.nested.x = 99; // Shallow copy mutates a.nested.x!`,
          good: `const b = JSON.parse(JSON.stringify(a)); // Deep copy for plain JSON data`
        },
        exercise: {
          en: 'Deep-clone { user: { score: 10 } } and update the clone without changing the original.',
          km: 'ចម្លងជ្រៅ { user: { score: 10 } } ហើយកែតម្លៃច្បាប់ចម្លងដោយទុកដើមនៅ 10។'
        }
      },
      {
        num: '16',
        title: { en: 'JSON with localStorage', km: '១៦. ការប្រើប្រាស់ JSON ជាមួយ localStorage' },
        terms: ['setItem()', 'getItem()', 'persistence'],
        explanation: {
          en: 'localStorage stores string key-value pairs per origin. Serialize objects/arrays with JSON.stringify() when saving, and wrap JSON.parse() in try/catch with a fallback when loading.',
          km: 'localStorage រក្សាទុកតែ String។ ប្រើ JSON.stringify() ពេលរក្សាទុក និងដាក់ JSON.parse() ក្នុង try/catch ជាមួយតម្លៃជំនួស (Fallback) ពេលអានវិញ។'
        },
        useCase: {
          en: 'Saving theme, language, lesson progress, bookmarks, and shopping carts across page reloads.',
          km: 'រក្សាទុកផ្ទៃពណ៌ ភាសា វឌ្ឍនភាពមេរៀន និង Bookmark កុំឱ្យបាត់ពេល Refresh ទំព័រ។'
        },
        syntax: `const store = new Map(); // Mock localStorage API
store.set("prefs", JSON.stringify({ theme: "dark", lang: "km" }));
const loaded = JSON.parse(store.get("prefs") || "{}");
console.log(loaded.theme, loaded.lang);`,
        output: `dark km`,
        mistake: {
          bad: `const x = JSON.parse(localStorage.getItem("missing")); // null -> crash on x.theme!`,
          good: `const raw = localStorage.getItem("missing"); const x = raw ? JSON.parse(raw) : { theme: "dark" };`
        },
        exercise: {
          en: 'Serialize { completed: ["stage-12"] } into a mock storage object and parse it back.',
          km: 'រក្សាទុក { completed: ["stage-12"] } ជា JSON ក្នុង Mock Storage រួច Parse មកវិញ។'
        }
      },
      {
        num: '17',
        title: { en: 'JSON with API Responses & fetch()', km: '១៧. ទិន្នន័យ JSON ជាមួយ API និង fetch()' },
        terms: ['fetch()', 'response.json()', 'Content-Type'],
        explanation: {
          en: 'When fetching REST APIs, check response.ok and call await response.json() (which parses the JSON response body). When sending JSON, set headers: { "Content-Type": "application/json" } and body: JSON.stringify(payload).',
          km: 'ពេលហៅ API ដោយ fetch() ត្រូវពិនិត្យ response.ok រួចហៅ await response.json()។ ពេលផ្ញើ JSON ត្រូវដាក់ header "Content-Type": "application/json" និង body: JSON.stringify(payload)។'
        },
        useCase: {
          en: 'Loading weather, user profiles, or product catalogs from backend endpoints.',
          km: 'ទាញយកទិន្នន័យអាកាសធាតុ ព័ត៌មានអ្នកប្រើ ឬបញ្ជីផលិតផលពី Backend API។'
        },
        syntax: `// Standard async fetch() JSON pattern:
async function loadUser(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}
console.log(typeof loadUser);`,
        output: `function`,
        mistake: {
          bad: `const data = await fetch(url); console.log(data.name); // Forgot await res.json()!`,
          good: `const res = await fetch(url); const data = await res.json();`
        },
        exercise: {
          en: 'Write a POST fetch() options object with Content-Type: application/json and JSON.stringify body.',
          km: 'សរសេរ Object កំណត់សម្រាប់ POST fetch() ដែលមាន Content-Type និង body ជា JSON.stringify។'
        }
      },
      {
        num: '18',
        title: { en: 'Handling SyntaxError with try/catch', km: '១៨. ការចាប់កំហុស SyntaxError ដោយ try/catch' },
        terms: ['try/catch', 'SyntaxError', 'safeJsonParse'],
        explanation: {
          en: 'Write a reusable safeJsonParse(raw, fallback) helper that wraps JSON.parse() in try/catch so broken JSON strings never crash the UI.',
          km: 'បង្កើត Function safeJsonParse(raw, fallback) ដែលដាក់ JSON.parse() ក្នុង try/catch ដើម្បីកុំឱ្យអក្សរ JSON ខូចធ្វើឱ្យកម្មវិធីគាំង។'
        },
        useCase: {
          en: 'Parsing editable JSON textareas, query parameters, or corrupted browser storage.',
          km: 'អានប្រអប់ JSON ដែលអ្នកប្រើកែផ្ទាល់ ឬទិន្នន័យខូចក្នុង Browser Storage។'
        },
        syntax: `function safeJsonParse(text, fallback = null) {
  try { return JSON.parse(text); } catch { return fallback; }
}
console.log(safeJsonParse("{bad}", { ok: false }).ok);`,
        output: `false`,
        mistake: {
          bad: `if (text) return JSON.parse(text); // Still crashes on "{bad}"!`,
          good: `try { return JSON.parse(text); } catch { return fallback; }`
        },
        exercise: {
          en: 'Call safeJsonParse("[1, 2,]", []) and confirm it returns the [] fallback.',
          km: 'ហៅ safeJsonParse("[1, 2,]", []) ហើយផ្ទៀងផ្ទាត់ថាវាត្រឡប់ []។'
        }
      },
      {
        num: '19',
        title: { en: 'Validating Parsed JSON Shape', km: '១៩. ការផ្ទៀងផ្ទាត់រចនាសម្ព័ន្ធទិន្នន័យក្រោយ Parse' },
        terms: ['schema guard', 'Array.isArray', 'typeof'],
        explanation: {
          en: 'Valid JSON can be a primitive like "42" or null — not always an object! After JSON.parse(), verify the shape with typeof, val !== null, and Array.isArray() before using it.',
          km: 'JSON ត្រឹមត្រូវអាចជាលេខ ឬ null មិនមែនសុទ្ធតែជា Object ទេ! ក្រោយ JSON.parse() ត្រូវពិនិត្យ typeof, val !== null និង Array.isArray() មុនប្រើ។'
        },
        useCase: {
          en: 'Guarding against unexpected API responses or empty arrays before rendering UI.',
          km: 'ការពារកំហុសពេល API ត្រឡប់ null ឬប្រភេទទិន្នន័យខុសពីការរំពឹងទុក។'
        },
        syntax: `const parsed = JSON.parse("null");
const isPlainObj = parsed !== null && typeof parsed === "object" && !Array.isArray(parsed);
console.log(isPlainObj);`,
        output: `false`,
        mistake: {
          bad: `typeof JSON.parse("null") === "object"; // true! (JS null quirk)`,
          good: `val !== null && typeof val === "object" && !Array.isArray(val)`
        },
        exercise: {
          en: 'Write a check confirming parsed data is an array with at least 1 item.',
          km: 'សរសេរលក្ខខណ្ឌពិនិត្យថាទិន្នន័យក្រោយ Parse ជា Array និងមានយ៉ាងតិច ១ ធាតុ។'
        }
      },
      {
        num: '20',
        title: { en: 'Working with Real-World API Payloads', km: '២០. ការដោះស្រាយទិន្នន័យ API ជាក់ស្តែង' },
        terms: ['map/filter', 'nested items', 'data pipeline'],
        explanation: {
          en: 'Combine JSON.parse() with Array methods (.filter(), .map(), .reduce()) to transform real API responses into clean UI lists or 3D scene configurations.',
          km: 'ផ្សំ JSON.parse() ជាមួយ Array Methods (.filter(), .map(), .reduce()) ដើម្បីបម្លែងទិន្នន័យ API ទៅជាបញ្ជី UI ឬឈុត 3D។'
        },
        useCase: {
          en: 'Filtering active products from an API payload and computing totals for a dashboard.',
          km: 'ច្រោះផលិតផលសកម្មពី API និងគណនាផលបូកសម្រាប់ផ្ទាំងគ្រប់គ្រង។'
        },
        syntax: `const api = '{"items":[{"name":"Cube","ok":true},{"name":"Old","ok":false}]}';
const active = JSON.parse(api).items.filter((i) => i.ok).map((i) => i.name);
console.log(active);`,
        output: `["Cube"]`,
        mistake: {
          bad: `JSON.parse(api).filter(...); // api root is an Object, not an Array!`,
          good: `JSON.parse(api).items.filter(...); // Access the nested array first`
        },
        exercise: {
          en: 'Parse \'{"scores":[80,95,70]}\' and filter scores >= 80.',
          km: 'ប្រើ JSON.parse() លើ \'{"scores":[80,95,70]}\' រួចច្រោះពិន្ទុ >= 80។'
        }
      }
    ]
  }
};

export const VISUAL_STEPS = {
  'stage-11': [
    {
      line: 2,
      code: 'const text = "Order #A104 and #B209 ready";',
      vars: { text: '"Order #A104 and #B209 ready"', length: '27' },
      en: 'Define the target text containing two formatted order codes (#A104 and #B209).',
      km: 'កំណត់អត្ថបទគោលដៅដែលមានកូដបញ្ជាទិញពីរ (#A104 និង #B209)។'
    },
    {
      line: 3,
      code: 'const regex = new RegExp("#[A-Z]\\\\d{3}", "g");',
      vars: { pattern: '/#[A-Z]\\d{3}/g', flags: '"g"' },
      en: 'Compile a global RegExp matching "#" + 1 uppercase letter [A-Z] + exactly 3 digits \\d{3}.',
      km: 'បង្កើត RegExp ជាមួយ Flag g សម្រាប់រក "#" + អក្សរធំ ១ តួ [A-Z] + លេខ ៣ ខ្ទង់ \\d{3}។'
    },
    {
      line: 7,
      code: 'const matches = [...text.matchAll(regex)];',
      vars: { 'matches.length': '2', 'matches[0]': '"#A104" @ 6', 'matches[1]': '"#B209" @ 16' },
      en: 'matchAll() scans the entire string and returns both match objects with their exact starting indices (6 and 16).',
      km: 'matchAll() ស្កេនអត្ថបទទាំងមូល ហើយត្រឡប់លទ្ធផល Match ទាំងពីរជាមួយទីតាំង Index (6 និង 16)។'
    },
    {
      line: 8,
      code: 'const masked = text.replace(regex, "#XXXX");',
      vars: { masked: '"Order #XXXX and #XXXX ready"' },
      en: 'replace() with the /g flag substitutes every matched order code while keeping the original text untouched.',
      km: 'replace() ជាមួយ Flag /g ជំនួសកូដដែលត្រូវទាំងអស់ ដោយទុកអត្ថបទដើមនៅដដែល។'
    },
    {
      line: 12,
      code: 'console.log("First match:", matches[0][0], "at index", matches[0].index);',
      vars: { 'matches[0][0]': '"#A104"', 'matches[0].index': '6' },
      en: 'Each match object exposes the matched substring at [0] and its 0-based character position at .index.',
      km: 'Object លទ្ធផលនីមួយៗផ្តល់អក្សរដែលត្រូវនៅ [0] និងទីតាំងតួអក្សរនៅ .index។'
    },
    {
      line: 17,
      code: 'sceneAPI.syncRegex({ pattern, flags, text, replaceWith: "#XXXX" });',
      vars: { '3D Explorer': 'Synced', highlighted: '10 chars (2 matches)' },
      en: 'syncRegex() sends the pattern and matches to the 3D Match Explorer, lifting matched character blocks in emerald and cyan!',
      km: 'syncRegex() បញ្ជូន Pattern និង Match ទៅ 3D Match Explorer ដើម្បីលើកដុំតួអក្សរដែលត្រូវឡើងពណ៌បៃតង និងផ្ទៃមេឃ!'
    }
  ],
  'stage-12': [
    {
      line: 2,
      code: 'const profile = { app: "JS3D Studio", stage: 12, author: { name: "Dara", city: "Phnom Penh" }, tags: ["json", "api", "3d"] };',
      vars: { 'profile.app': '"JS3D Studio"', 'profile.author.city': '"Phnom Penh"', 'profile.tags': '["json","api","3d"]' },
      en: 'Define a nested JavaScript object containing primitives, a child object (author), and an array (tags).',
      km: 'បង្កើត JavaScript Object ជាន់គ្នាដែលមានតម្លៃដើម, Object កូន (author) និង Array (tags)។'
    },
    {
      line: 14,
      code: 'const compactJson = JSON.stringify(profile);',
      vars: { 'typeof compactJson': '"string"', 'compactJson.length': '118' },
      en: 'JSON.stringify() serializes the object into a compact 118-character JSON text string with double-quoted keys.',
      km: 'JSON.stringify() បម្លែង Object ជាអក្សរ JSON ខ្លីប្រវែង 118 តួអក្សរ ដោយដាក់ "..." លើគ្រប់ Key។'
    },
    {
      line: 15,
      code: 'const prettyJson = JSON.stringify(profile, null, 2);',
      vars: { space: '2', format: 'Pretty-printed JSON' },
      en: 'Passing 2 as the 3rd argument formats the same JSON with line breaks and 2-space indentation for easy reading.',
      km: 'ការដាក់លេខ 2 ជាប៉ារ៉ាម៉ែត្រទី ៣ រៀបចំអក្សរ JSON ឱ្យចុះបន្ទាត់ និងដកឃ្លា 2 spaces ងាយអាន។'
    },
    {
      line: 18,
      code: 'const restored = JSON.parse(compactJson);',
      vars: { 'restored.author.city': '"Phnom Penh"', 'restored !== profile': 'true' },
      en: 'JSON.parse() reads the JSON string and constructs a brand-new JavaScript object in memory.',
      km: 'JSON.parse() អានអក្សរ JSON ហើយបង្កើត Object ថ្មីមួយផ្សេងទៀតក្នុងអង្គចងចាំ។'
    },
    {
      line: 22,
      code: 'console.log("Tag count:", restored.tags.length);',
      vars: { 'restored.tags.length': '3', 'restored.tags[0]': '"json"' },
      en: 'Arrays keep their exact order after a stringify -> parse round trip, so restored.tags[0] is still "json".',
      km: 'Array រក្សាលំដាប់ធាតុដដែលក្រោយបម្លែងទៅវិញទៅមក ដូច្នេះ restored.tags[0] នៅតែជា "json"។'
    },
    {
      line: 27,
      code: 'sceneAPI.syncJson(restored, { mode: "pretty", indent: 2, selectedPath: "$.author" });',
      vars: { '3D Explorer': 'Synced', selectedPath: '"$.author"' },
      en: 'syncJson() builds the live 3D node hierarchy in the 3D JSON Explorer and highlights the $.author branch!',
      km: 'syncJson() បង្ហាញមែកធាង 3D ក្នុង 3D JSON Explorer និងបំភ្លឺមែកធាង $.author!'
    }
  ]
};

export const LESSONS_STAGE_11_15 = LESSONS;
export const VISUAL_STEPS_STAGE_11_15 = VISUAL_STEPS;
