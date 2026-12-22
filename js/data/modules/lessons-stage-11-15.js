/**
 * Lesson Content Module — Stages 11 to 15 (Phase 3C.4+)
 * Currently implements Stage 11 (RegExp), Stage 12 (JSON), and Stage 13 (Map & Set).
 * Stages 14–15 remain locked in curriculum.js until their respective milestones.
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
  },
  'stage-13': {
    id: 'stage-13',
    stageNumber: '13',
    category: 'data',
    dataVisualizer: 'map-set',
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: {
      en: 'Stage 13: JavaScript Map & Set',
      km: 'ដំណាក់កាលទី ១៣៖ រចនាសម្ព័ន្ធ Map និង Set ក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Store and manage ordered key-value pairs with Map (new Map(), set(), get(), has(), delete(), clear(), and .size).',
        'Iterate over Maps cleanly with for...of, .keys(), .values(), .entries(), and .forEach(), and choose between Map and plain Object.',
        'Store unique values with Set (new Set(), add(), has(), delete(), clear(), and .size) and deduplicate arrays in one line.',
        'Implement practical Set operations (union, intersection, difference) and synchronize live Map/Set data with Three.js 3D nodes.'
      ],
      km: [
        'រក្សាទុក និងគ្រប់គ្រងគូ Key-Value តាមលំដាប់ដោយ Map (new Map(), set(), get(), has(), delete(), clear() និង .size)។',
        'រត់ Loop លើ Map ដោយ for...of, .keys(), .values(), .entries() និង .forEach() ព្រមទាំងដឹងពេលណាគួរប្រើ Map ឬ Object។',
        'រក្សាទុកតម្លៃមិនស្ទួនដោយ Set (new Set(), add(), has(), delete(), clear() និង .size) និងលុបតម្លៃស្ទួនពី Array ក្នុងមួយជួរ។',
        'អនុវត្តប្រមាណវិធី Set (Union, Intersection, Difference) និងភ្ជាប់ទិន្នន័យ Map/Set ផ្ទាល់ទៅឈុត 3D Three.js។'
      ]
    },
    concept: {
      en: 'Map and Set are built-in ES6 collection classes designed for fast O(1) lookups and clean data modeling. A Map stores key-value pairs where keys can be ANY type (strings, numbers, objects) while preserving insertion order and exposing .size. A Set stores unique values only — automatically ignoring duplicates — making deduplication, membership checks, and mathematical set operations effortless.',
      km: 'Map និង Set គឺជា Collection ភ្ជាប់មកជាមួយ ES6 ដែលផ្តល់ការស្វែងរកលឿន (O(1)) និងស្អាត។ Map រក្សាទុកគូ Key-Value ដែល Key អាចជាប្រភេទអ្វីក៏បាន (String, Number, Object) ព្រមទាំងរក្សាលំដាប់បញ្ចូល និងមាន .size។ ចំណែក Set រក្សាទុកតែតម្លៃមិនស្ទួន (Unique Values) ដោយស្វ័យប្រវត្តិ ងាយស្រួលលុបតម្លៃស្ទួន និងពិនិត្យវត្តមានទិន្នន័យ។'
    },
    khmerExplanation:
      'សូមគិតថា Map ដូចជា «វចនានុក្រមឆ្លាតវៃ» ដែលភ្ជាប់ Key ទៅ Value ដោយប្រើ set(), get(), has(), delete() និងអានចំនួនធាតុតាម .size (មិនមែន .length ទេ!)។ ចំណែក Set ដូចជា «បញ្ជីភ្ញៀវ VIP មិនស្ទួនឈ្មោះ»៖ បើអ្នកបន្ថែមតម្លៃដដែលម្តងទៀតដោយ add() វានឹងមិនបង្កើតស្ទួនទេ ហើយអ្នកអាចលុបតម្លៃស្ទួនចេញពី Array ភ្លាមៗដោយ [...new Set(arr)]។',
    terms: [
      {
        term: 'Map (Key-Value)',
        en: 'Ordered collection of key-value pairs allowing any value type as a key, with fast set/get/has/delete and .size.',
        km: 'បណ្តុំគូ Key-Value តាមលំដាប់ដែលអនុញ្ញាតឱ្យ Key ជាប្រភេទអ្វីក៏បាន ជាមួយ set/get/has/delete និង .size។'
      },
      {
        term: 'Set (Unique Values)',
        en: 'Ordered collection of unique values — duplicate add() calls are automatically ignored.',
        km: 'បណ្តុំតម្លៃមិនស្ទួនតាមលំដាប់ — ការហៅ add() តម្លៃដដែលត្រូវបានរំលងដោយស្វ័យប្រវត្តិ។'
      },
      {
        term: '.size Property',
        en: 'Both Map and Set expose .size (not .length!) to return the exact count of stored entries or values.',
        km: 'ទាំង Map និង Set ប្រើ .size (មិនមែន .length ទេ!) ដើម្បីប្រាប់ចំនួនធាតុដែលកំពុងផ្ទុក។'
      },
      {
        term: 'Deduplication',
        en: 'Removing duplicate items from an array in one readable expression: [...new Set(items)].',
        km: 'ការលុបតម្លៃស្ទួនចេញពី Array ក្នុងមួយជួរខ្លី៖ [...new Set(items)]។'
      },
      {
        term: 'Set Operations',
        en: 'Combining two Sets to compute Union (all), Intersection (shared), and Difference (only in A).',
        km: 'ការផ្សំ Set ពីរដើម្បីរក Union (សរុប), Intersection (ដូចគ្នា) និង Difference (មានតែក្នុង A)។'
      },
      {
        term: 'SameValueZero',
        en: 'Equality rule used by Map keys and Set values: works like === except NaN is treated as equal to NaN.',
        km: 'ច្បាប់ប្រៀបធៀបភាពស្មើគ្នារបស់ Map និង Set៖ ដូច === លើកលែងតែ NaN ត្រូវចាត់ទុកថាស្មើ NaN។'
      }
    ],
    syntax: `// 1. Map: Key-Value Collection
const stock = new Map([["cube", 12], ["sphere", 8]]);
stock.set("light", 5);
console.log(stock.get("cube"), stock.has("light"), stock.size); // 12 true 3

// 2. Set: Unique Values & Deduplication
const tags = new Set(["js", "3d", "js", "map"]);
tags.add("set");
console.log([...tags], tags.has("3d"), tags.size); // ["js","3d","map","set"] true 4`,
    starterCode: `// Stage 13: JavaScript Map & Set + Live 3D Node Sync
const inventory = new Map([
  ["cube", 12],
  ["sphere", 8],
  ["light", 5]
]);

// Update existing key & add a new key
inventory.set("cube", 15);
inventory.set("camera", 3);

// Remove duplicates from a tag list using Set
const rawTags = ["js", "3d", "js", "map", "3d", "set"];
const uniqueTags = new Set(rawTags);

console.log("Map size:", inventory.size);
console.log("Cube stock:", inventory.get("cube"));
console.log("Has camera:", inventory.has("camera"));
console.log("Unique tags:", [...uniqueTags]);
console.log("Set size:", uniqueTags.size);

// Sync live Map entries & Set values to the 3D Scene and Visualizer!
sceneAPI.syncMapSet({
  mode: "map",
  mapEntries: [...inventory.entries()],
  setValues: [...uniqueTags],
  highlightKey: "camera"
});`,
    expectedOutput: `Map size: 4
Cube stock: 15
Has camera: true
Unique tags: ["js","3d","map","set"]
Set size: 4`,
    steps: {
      en: [
        'Lines 2–6 create a Map named inventory initialized with 3 key-value pairs (cube, sphere, light).',
        'Line 9 calls inventory.set("cube", 15) to overwrite the existing "cube" value without increasing .size.',
        'Line 10 calls inventory.set("camera", 3) to add a 4th key-value pair, increasing inventory.size to 4.',
        'Lines 13–14 pass rawTags (with duplicate "js" and "3d") into new Set(rawTags), automatically keeping only 4 unique tags.',
        'Lines 16–20 log Map size (4), cube stock (15), camera presence (true), deduplicated tags array, and Set size (4).',
        'Lines 23–28 call sceneAPI.syncMapSet(...) to display connected 3D key-value nodes with "camera" highlighted in gold.'
      ],
      km: [
        'ជួរទី ២–៦ បង្កើត Map ឈ្មោះ inventory ដែលមានគូ Key-Value ៣ គូ (cube, sphere, light)។',
        'ជួរទី ៩ ហៅ inventory.set("cube", 15) ដើម្បីកែតម្លៃ "cube" ដោយមិនបង្កើន .size។',
        'ជួរទី ១០ ហៅ inventory.set("camera", 3) ដើម្បីបន្ថែមធាតុទី ៤ ធ្វើឱ្យ inventory.size ក្លាយជា 4។',
        'ជួរទី ១៣–១៤ បញ្ជូន rawTags (ដែលមាន "js" និង "3d" ស្ទួន) ទៅ new Set(rawTags) ដើម្បីរក្សាតែតម្លៃមិនស្ទួន ៤ ធាតុ។',
        'ជួរទី ១៦–២០ log ទំហំ Map (4), ចំនួន cube (15), វត្តមាន camera (true), បញ្ជី Tag មិនស្ទួន និងទំហំ Set (4)។',
        'ជួរទី ២៣–២៨ ហៅ sceneAPI.syncMapSet(...) ដើម្បីបង្ហាញ Node 3D ភ្ជាប់គ្នា និងបំភ្លឺ "camera" ពណ៌មាស។'
      ]
    },
    mistakes: [
      {
        bad: `const m = new Map();
m["score"] = 100; // WRONG! Sets a plain object property, not a Map entry!
console.log(m.size); // 0!`,
        good: `const m = new Map();
m.set("score", 100);
console.log(m.get("score"), m.size); // 100 1`,
        explanation: {
          en: 'Never use bracket notation (m["key"] = val) on a Map — it bypasses Map internals so .size stays 0 and .get() returns undefined. Always use .set() and .get().',
          km: 'កុំប្រើវង់ក្រចកជ្រុង (m["key"] = val) លើ Map ព្រោះវាមិនបន្ថែមចូល Map ទេ (.size នៅតែ 0)។ ត្រូវប្រើ .set() និង .get() ជានិច្ច។'
        }
      },
      {
        bad: `const s = new Set([1, 2, 3]);
console.log(s.length); // undefined!`,
        good: `const s = new Set([1, 2, 3]);
console.log(s.size); // 3`,
        explanation: {
          en: 'Arrays use .length, while both Map and Set use .size. Reading .length on a Map or Set always returns undefined.',
          km: 'Array ប្រើ .length ប៉ុន្តែ Map និង Set ប្រើ .size។ ការអាន .length លើ Map ឬ Set នឹងត្រឡប់ undefined។'
        }
      },
      {
        bad: `const s = new Set();
s.add({ id: 1 });
s.add({ id: 1 }); // Two DIFFERENT object references!
console.log(s.size); // 2 (not 1!)`,
        good: `// Track unique entities by a primitive ID (string/number)
const ids = new Set();
ids.add(1); ids.add(1);
console.log(ids.size); // 1`,
        explanation: {
          en: 'Set compares objects by memory reference, so two separate { id: 1 } literals are treated as distinct items. Deduplicate objects by a primitive key or ID.',
          km: 'Set ប្រៀបធៀប Object តាមអាសយដ្ឋានអង្គចងចាំ ដូច្នេះ { id: 1 } ពីរដាច់ដោយឡែកត្រូវចាត់ទុកថាខុសគ្នា។ គួរប្រើ ID ជាលេខ ឬ String។'
        }
      },
      {
        bad: `const s = new Set(["a", "b"]);
console.log(s[0]); // undefined! Sets are not index-accessible`,
        good: `const s = new Set(["a", "b"]);
console.log([...s][0]); // "a"`,
        explanation: {
          en: 'Set does not support numeric indexing (s[0]). Convert to an array with [...s] or iterate with for (const item of s).',
          km: 'Set មិនអាចចូលអានតាមលេខរៀង s[0] បានទេ។ ត្រូវបម្លែងជា Array ដោយ [...s] ឬប្រើ for (const item of s)។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create a Map from [["apple", 4], ["banana", 2]], add "mango" => 6, delete "banana", create a Set deduplicating ["ui", "3d", "ui", "map"], log map.size and [...uniqueSet], and call sceneAPI.syncMapSet({ mode: "set", mapEntries: [...m.entries()], setValues: [...uniqueSet], highlightValue: "3d" }).',
        km: 'បង្កើត Map ពី [["apple", 4], ["banana", 2]], បន្ថែម "mango" => 6, លុប "banana", បង្កើត Set លុបស្ទួន ["ui", "3d", "ui", "map"], log map.size និង [...uniqueSet] រួចហៅ sceneAPI.syncMapSet({ mode: "set", mapEntries: [...m.entries()], setValues: [...uniqueSet], highlightValue: "3d" })។'
      },
      hint: {
        en: 'm.set("mango", 6); m.delete("banana"); const uniqueSet = new Set(["ui", "3d", "ui", "map"]);',
        km: 'm.set("mango", 6); m.delete("banana"); const uniqueSet = new Set(["ui", "3d", "ui", "map"]);'
      },
      starterCode: `const m = new Map([["apple", 4], ["banana", 2]]);
const raw = ["ui", "3d", "ui", "map"];

// TODO 1: add "mango" => 6 and delete "banana" from Map m

// TODO 2: create a Set from raw to remove duplicates
const uniqueSet = new Set();

console.log("Map size:", m.size);
console.log("Unique Set:", [...uniqueSet]);`,
      modelSolution: {
        code: `const m = new Map([["apple", 4], ["banana", 2]]);
const raw = ["ui", "3d", "ui", "map"];

m.set("mango", 6);
m.delete("banana");

const uniqueSet = new Set(raw);

console.log("Map size:", m.size);
console.log("Unique Set:", [...uniqueSet]);

sceneAPI.syncMapSet({
  mode: "set",
  mapEntries: [...m.entries()],
  setValues: [...uniqueSet],
  highlightValue: "3d"
});`,
        explanation: {
          en: 'Map.set() adds "mango", Map.delete() removes "banana" (leaving size 2), new Set(raw) deduplicates to ["ui", "3d", "map"], and syncMapSet() switches the 3D scene to Set blocks with "3d" highlighted.',
          km: 'Map.set() បន្ថែម "mango", Map.delete() លុប "banana" (សល់ size 2), new Set(raw) លុបស្ទួនសល់ ["ui", "3d", "map"] ហើយ syncMapSet() បង្ហាញដុំ Set 3D ដោយបំភ្លឺ "3d"។'
        }
      }
    },
    visual3d: {
      mode: 'map-set-explorer',
      title: {
        en: '3D Map & Set Explorer (Live Nodes & Blocks)',
        km: '3D Map & Set Explorer (Node និងដុំ 3D ផ្ទាល់)'
      },
      caption: {
        en: 'In Map mode, indigo key cubes connect to emerald value spheres. In Set mode, unique values appear as ordered cyan 3D blocks. Selected items lift and glow in gold.',
        km: 'ក្នុងទម្រង់ Map គូ Key (ដុំពណ៌ស្វាយ) ភ្ជាប់ទៅ Value (ស្វ៊ែរពណ៌បៃតង)។ ក្នុងទម្រង់ Set តម្លៃមិនស្ទួនបង្ហាញជាដុំ 3D ពណ៌ផ្ទៃមេឃ។ ធាតុដែលជ្រើសរើសនឹងលើកឡើងពណ៌មាស។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'Creating a Map with new Map()', km: '០១. ការបង្កើត Map ដោយ new Map()' },
        terms: ['new Map()', 'entries array'],
        explanation: {
          en: 'Create an empty Map with new Map(), or initialize it immediately with an array of [key, value] pairs.',
          km: 'បង្កើត Map ទទេដោយ new Map() ឬដាក់ទិន្នន័យដំបូងភ្លាមៗជា Array នៃគូ [key, value]។'
        },
        useCase: {
          en: 'Initializing lookup tables, caches, or inventory catalogs cleanly.',
          km: 'បង្កើតតារាងស្វែងរក (Lookup Table), Cache ឬបញ្ជីស្តុកទំនិញ។'
        },
        syntax: `const m = new Map([["a", 1], ["b", 2]]);
console.log(m instanceof Map, m.size);`,
        output: `true 2`,
        mistake: {
          bad: `new Map({ a: 1 }); // TypeError! Plain object is not iterable`,
          good: `new Map(Object.entries({ a: 1 })); // Convert object to [k, v] pairs`
        },
        exercise: {
          en: 'Create a Map with two country codes ("KH" => "Cambodia", "JP" => "Japan").',
          km: 'បង្កើត Map មានលេខកូដប្រទេសពីរ ("KH" => "Cambodia", "JP" => "Japan")។'
        }
      },
      {
        num: '02',
        title: { en: 'Adding & Updating with map.set()', km: '០២. បន្ថែម និងកែប្រែដោយ map.set()' },
        terms: ['set(key, value)', 'chaining'],
        explanation: {
          en: 'map.set(key, value) inserts a new entry or updates an existing key in place. Because set() returns the Map itself, calls can be chained.',
          km: 'map.set(key, value) បន្ថែមធាតុថ្មី ឬកែតម្លៃ Key ដែលមានស្រាប់ ហើយអាចភ្ជាប់គ្នា (Chain) បានព្រោះវាត្រឡប់ Map ខ្លួនឯង។'
        },
        useCase: {
          en: 'Updating live stock counts or chaining configuration entries.',
          km: 'កែសម្រួលចំនួនស្តុកទំនិញផ្ទាល់ ឬកំណត់តម្លៃការកំណត់ជាបន្តបន្ទាប់។'
        },
        syntax: `const scores = new Map();
scores.set("Dara", 90).set("Sok", 95).set("Dara", 98);
console.log(scores.get("Dara"), scores.size);`,
        output: `98 2`,
        mistake: {
          bad: `scores["Dara"] = 98; // Does NOT add to Map!`,
          good: `scores.set("Dara", 98);`
        },
        exercise: {
          en: 'Chain two .set() calls to store "x" => 10 and "y" => 20.',
          km: 'ភ្ជាប់ .set() ពីរដងដើម្បីរក្សាទុក "x" => 10 និង "y" => 20។'
        }
      },
      {
        num: '03',
        title: { en: 'Reading Values with map.get()', km: '០៣. អានតម្លៃដោយ map.get()' },
        terms: ['get(key)', 'undefined fallback'],
        explanation: {
          en: 'map.get(key) returns the stored value in O(1) time, or undefined if the key does not exist. Combine with ?? for clean defaults.',
          km: 'map.get(key) ត្រឡប់តម្លៃយ៉ាងលឿន (O(1)) ឬ undefined បើគ្មាន Key។ ប្រើជាមួយ ?? ដើម្បីកំណត់តម្លៃលំនាំដើម។'
        },
        useCase: {
          en: 'Fetching a product price or user role by ID with a safe fallback.',
          km: 'ទាញយកតម្លៃទំនិញ ឬតួនាទីអ្នកប្រើតាម ID ដោយមានតម្លៃជំនួស។'
        },
        syntax: `const prices = new Map([["coffee", 2.5]]);
console.log(prices.get("coffee"), prices.get("tea") ?? 0);`,
        output: `2.5 0`,
        mistake: {
          bad: `prices.get("tea") + 1; // NaN because undefined + 1 is NaN!`,
          good: `(prices.get("tea") ?? 0) + 1; // 1`
        },
        exercise: {
          en: 'Read key "missing" from a Map with fallback "N/A".',
          km: 'អាន Key "missing" ពី Map ដោយប្រើតម្លៃជំនួស "N/A"។'
        }
      },
      {
        num: '04',
        title: { en: 'Checking Keys with map.has()', km: '០៤. ពិនិត្យវត្តមាន Key ដោយ map.has()' },
        terms: ['has(key)', 'boolean'],
        explanation: {
          en: 'map.has(key) returns true if the key exists — even when its stored value is 0, "", false, or undefined!',
          km: 'map.has(key) ត្រឡប់ true បើមាន Key នោះ ទោះបីតម្លៃវាជា 0, "", false ឬ undefined ក៏ដោយ!'
        },
        useCase: {
          en: 'Distinguishing between a missing cache entry and a cached value of 0 or false.',
          km: 'បែងចែករវាង Cache ដែលគ្មានទិន្នន័យ និង Cache ដែលផ្ទុកតម្លៃ 0 ឬ false។'
        },
        syntax: `const cache = new Map([["count", 0]]);
console.log(cache.has("count"), cache.has("other"));`,
        output: `true false`,
        mistake: {
          bad: `if (cache.get("count")) { /* skipped because 0 is falsy! */ }`,
          good: `if (cache.has("count")) { /* runs cleanly even for 0 */ }`
        },
        exercise: {
          en: 'Check whether a Map contains key "active" whose value is false.',
          km: 'ពិនិត្យថា Map មាន Key "active" ដែលមានតម្លៃ false ឬទេ។'
        }
      },
      {
        num: '05',
        title: { en: 'Removing Entries with map.delete() & map.clear()', km: '០៥. លុបធាតុដោយ map.delete() និង map.clear()' },
        terms: ['delete(key)', 'clear()'],
        explanation: {
          en: 'map.delete(key) removes a single entry and returns true if it existed (false otherwise). map.clear() removes all entries at once.',
          km: 'map.delete(key) លុបធាតុមួយហើយត្រឡប់ true បើមាន Key នោះ។ map.clear() លុបធាតុទាំងអស់ចេញពី Map។'
        },
        useCase: {
          en: 'Removing out-of-stock items from a cart or resetting a session cache on logout.',
          km: 'លុបទំនិញអស់ពីស្តុកក្នុងកន្ត្រក ឬសម្អាត Cache ពេលអ្នកប្រើ Logout។'
        },
        syntax: `const m = new Map([["a", 1], ["b", 2]]);
console.log(m.delete("a"), m.delete("z"), m.size);
m.clear();
console.log(m.size);`,
        output: `true false 1
0`,
        mistake: {
          bad: `delete m["a"]; // Does NOT delete from Map!`,
          good: `m.delete("a");`
        },
        exercise: {
          en: 'Delete key "temp" from a Map and log the boolean return value.',
          km: 'លុប Key "temp" ពី Map រួច log តម្លៃ Boolean ដែលត្រឡប់មក។'
        }
      },
      {
        num: '06',
        title: { en: 'Counting Entries with map.size', km: '០៦. រាប់ចំនួនធាតុដោយ map.size' },
        terms: ['.size', 'O(1) count'],
        explanation: {
          en: 'Unlike plain objects (which require Object.keys(obj).length), Map maintains its count directly in map.size in O(1) constant time.',
          km: 'ខុសពី Object ធម្មតាដែលត្រូវហៅ Object.keys(obj).length, Map ផ្តល់ចំនួនធាតុភ្លាមៗតាម map.size។'
        },
        useCase: {
          en: 'Displaying live cart item counts or checking if a Map is empty (map.size === 0).',
          km: 'បង្ហាញចំនួនទំនិញក្នុងកន្ត្រកផ្ទាល់ ឬពិនិត្យថា Map ទទេឬអត់ (map.size === 0)។'
        },
        syntax: `const m = new Map([["x", 1], ["y", 2]]);
console.log(m.size, m.size === 0);`,
        output: `2 false`,
        mistake: {
          bad: `m.size(); // TypeError: size is a property, not a method!`,
          good: `m.size; // Property without parentheses`
        },
        exercise: {
          en: 'Log map.size before and after calling map.clear().',
          km: 'log map.size មុន និងក្រោយហៅ map.clear()។'
        }
      },
      {
        num: '07',
        title: { en: 'Iterating Maps (for...of, keys, values, entries)', km: '០៧. ការរត់ Loop លើ Map (for...of, keys, values, entries)' },
        terms: ['for...of', '.keys()', '.values()', '.entries()'],
        explanation: {
          en: 'Maps are directly iterable in insertion order! Destructure [key, val] in for (const [k, v] of map), or iterate .keys(), .values(), or .forEach((val, key) => ...).',
          km: 'Map អាចរត់ Loop ផ្ទាល់តាមលំដាប់បញ្ចូល! ប្រើ for (const [k, v] of map) ឬ .keys(), .values() និង .forEach((val, key) => ...)។'
        },
        useCase: {
          en: 'Rendering all inventory rows or summing every item quantity in a Map.',
          km: 'បង្ហាញជួរស្តុកទំនិញទាំងអស់ ឬបូកសរុបចំនួនទំនិញក្នុង Map។'
        },
        syntax: `const m = new Map([["a", 10], ["b", 20]]);
let total = 0;
for (const [k, v] of m) total += v;
console.log([...m.keys()], total);`,
        output: `["a","b"] 30`,
        mistake: {
          bad: `m.forEach((key, val) => ...); // Swapped! Value comes FIRST in forEach!`,
          good: `m.forEach((val, key) => ...); // (value, key, map)`
        },
        exercise: {
          en: 'Use for (const [k, v] of m) to collect keys whose value is > 5.',
          km: 'ប្រើ for (const [k, v] of m) ដើម្បីប្រមូល Key ដែលមានតម្លៃ > 5។'
        }
      },
      {
        num: '08',
        title: { en: 'Any Data Type as a Map Key', km: '០៨. ប្រើប្រភេទទិន្នន័យណាក៏បានជា Key ក្នុង Map' },
        terms: ['number key', 'object key', 'no coercion'],
        explanation: {
          en: 'Plain objects force every key into a string (1 becomes "1"). Map keeps exact types — so 1 and "1" are distinct keys, and even DOM elements or objects can be keys!',
          km: 'Object ធម្មតាបម្លែងគ្រប់ Key ជា String (1 ក្លាយជា "1")។ Map រក្សាប្រភេទដើម ដូច្នេះ 1 និង "1" ខុសគ្នា ហើយ Object ក៏អាចធ្វើជា Key បានដែរ!'
        },
        useCase: {
          en: 'Attaching metadata to Three.js mesh objects or DOM nodes without mutating them.',
          km: 'ភ្ជាប់ទិន្នន័យបន្ថែមទៅ Three.js Mesh ឬ DOM Element ដោយមិនកែប្រែវាផ្ទាល់។'
        },
        syntax: `const meta = new Map();
const cube = { name: "HeroCube" };
meta.set(cube, "selected").set(1, "num").set("1", "str");
console.log(meta.get(cube), meta.get(1), meta.get("1"));`,
        output: `selected num str`,
        mistake: {
          bad: `meta.set({ a: 1 }, "v"); meta.get({ a: 1 }); // undefined (new ref!)`,
          good: `const keyObj = { a: 1 }; meta.set(keyObj, "v"); meta.get(keyObj); // "v"`
        },
        exercise: {
          en: 'Store both 42 and "42" in the same Map and verify map.size === 2.',
          km: 'រក្សាទុកទាំង 42 និង "42" ក្នុង Map តែមួយ ហើយផ្ទៀងផ្ទាត់ថា map.size === 2។'
        }
      },
      {
        num: '09',
        title: { en: 'Converting Between Map, Array, and Object', km: '០៩. ការបម្លែងរវាង Map, Array និង Object' },
        terms: ['Object.entries()', 'Object.fromEntries()', '[...map]'],
        explanation: {
          en: 'Convert an object to a Map with new Map(Object.entries(obj)), a Map to an array with [...map.entries()], and a Map back to a plain object (e.g. for JSON.stringify) with Object.fromEntries(map).',
          km: 'បម្លែង Object ទៅ Map ដោយ new Map(Object.entries(obj)), Map ទៅ Array ដោយ [...map.entries()] និង Map ទៅ Object វិញដោយ Object.fromEntries(map)។'
        },
        useCase: {
          en: 'Serializing a Map to JSON by converting it with Object.fromEntries(map) first.',
          km: 'រក្សាទុក Map ជា JSON ដោយបម្លែងតាម Object.fromEntries(map) ជាមុនសិន។'
        },
        syntax: `const m = new Map([["a", 1], ["b", 2]]);
const plain = Object.fromEntries(m);
console.log(JSON.stringify(plain));`,
        output: `{"a":1,"b":2}`,
        mistake: {
          bad: `JSON.stringify(new Map([["a", 1]])); // "{}"! Map serializes to empty object!`,
          good: `JSON.stringify(Object.fromEntries(m)); // '{"a":1}'`
        },
        exercise: {
          en: 'Convert a Map into a JSON string using Object.fromEntries().',
          km: 'បម្លែង Map ទៅជាអក្សរ JSON ដោយប្រើ Object.fromEntries()។'
        }
      },
      {
        num: '10',
        title: { en: 'When to Use Map vs Plain Object', km: '១០. ពេលណាគួរប្រើ Map ធៀបនឹង Object ធម្មតា' },
        terms: ['Map vs Object', 'frequency counter'],
        explanation: {
          en: 'Use Map for dynamic key-value collections with frequent additions/deletions, non-string keys, or unknown user keys (no prototype key collisions!). Use plain Objects for fixed-schema records and JSON payloads.',
          km: 'ប្រើ Map សម្រាប់ទិន្នន័យដែលបន្ថែម/លុបញឹកញាប់ មាន Key មិនមែន String ឬ Key ពីអ្នកប្រើ។ ប្រើ Object ធម្មតាសម្រាប់ទិន្នន័យមានរចនាសម្ព័ន្ធថេរ និង JSON។'
        },
        useCase: {
          en: 'Counting word frequencies or tracking user scores without colliding with "toString" or "constructor".',
          km: 'រាប់ប្រេកង់ពាក្យ ឬពិន្ទុអ្នកប្រើដោយមិនជាន់ឈ្មោះជាមួយ Prototype របស់ Object។'
        },
        syntax: `const counts = new Map();
for (const w of ["js", "3d", "js"]) counts.set(w, (counts.get(w) || 0) + 1);
console.log(counts.get("js"), counts.get("3d"));`,
        output: `2 1`,
        mistake: {
          bad: `// Using plain {} with arbitrary user keys like "constructor" can cause subtle bugs`,
          good: `// Map has no inherited keys — safe for any dynamic key`
        },
        exercise: {
          en: 'Count how many times each letter appears in "banana" using a Map.',
          km: 'រាប់ចំនួនតួអក្សរនីមួយៗក្នុង "banana" ដោយប្រើ Map។'
        }
      },
      {
        num: '11',
        title: { en: 'Creating a Set with new Set()', km: '១១. ការបង្កើត Set ដោយ new Set()' },
        terms: ['new Set()', 'unique collection'],
        explanation: {
          en: 'Create an empty Set with new Set() or pass any iterable (Array or String) to store only its unique values in first-seen order.',
          km: 'បង្កើត Set ទទេដោយ new Set() ឬផ្ញើ Array/String ចូលដើម្បីរក្សាទុកតែតម្លៃមិនស្ទួនតាមលំដាប់ឃើញដំបូង។'
        },
        useCase: {
          en: 'Collecting unique characters, tags, permissions, or visited node IDs.',
          km: 'ប្រមូលតួអក្សរមិនស្ទួន, Tags, សិទ្ធិប្រើប្រាស់ ឬ ID ដែលបានចូលមើល។'
        },
        syntax: `const s = new Set([10, 20, 10, 30]);
console.log([...s], s.size);`,
        output: `[10,20,30] 3`,
        mistake: {
          bad: `new Set("abc"); // Stores "a", "b", "c" (3 chars!), NOT ["abc"]!`,
          good: `new Set(["abc"]); // Wrap single string in an array`
        },
        exercise: {
          en: 'Create a Set from ["red", "blue", "red"] and log its .size.',
          km: 'បង្កើត Set ពី ["red", "blue", "red"] រួច log .size។'
        }
      },
      {
        num: '12',
        title: { en: 'Adding Values with set.add()', km: '១២. បន្ថែមតម្លៃដោយ set.add()' },
        terms: ['add(value)', 'chaining', 'dedupe'],
        explanation: {
          en: 'set.add(value) inserts value only if it is not already in the Set, and returns the Set for chaining. Duplicates are silently ignored.',
          km: 'set.add(value) បន្ថែមតម្លៃលុះត្រាតែវាមិនទាន់មានក្នុង Set ហើយត្រឡប់ Set វិញសម្រាប់ភ្ជាប់គ្នា។ តម្លៃស្ទួនត្រូវបានរំលង។'
        },
        useCase: {
          en: 'Tracking unique active user IDs or selected checkboxes.',
          km: 'តាមដាន ID អ្នកប្រើសកម្មមិនស្ទួន ឬប្រអប់ Checkbox ដែលបានធីក។'
        },
        syntax: `const roles = new Set();
roles.add("admin").add("editor").add("admin");
console.log([...roles], roles.size);`,
        output: `["admin","editor"] 2`,
        mistake: {
          bad: `roles.push("viewer"); // TypeError: Set uses .add(), not .push()!`,
          good: `roles.add("viewer");`
        },
        exercise: {
          en: 'Add "js", "json", and "js" to a new Set and verify size is 2.',
          km: 'បន្ថែម "js", "json" និង "js" ទៅ Set ថ្មី រួចផ្ទៀងផ្ទាត់ថា size ជា 2។'
        }
      },
      {
        num: '13',
        title: { en: 'Fast Membership Checks with set.has()', km: '១៣. ពិនិត្យវត្តមានលឿនដោយ set.has()' },
        terms: ['has(value)', 'O(1) lookup'],
        explanation: {
          en: 'set.has(value) checks whether value exists in O(1) constant time — dramatically faster than Array.prototype.includes() on large lists!',
          km: 'set.has(value) ពិនិត្យវត្តមានក្នុងល្បឿន O(1) — លឿនជាង Array.includes() ឆ្ងាយណាស់សម្រាប់បញ្ជីធំៗ!'
        },
        useCase: {
          en: 'Checking allowed file types, banned words, or solved challenge IDs.',
          km: 'ពិនិត្យប្រភេទឯកសារអនុញ្ញាត, ពាក្យហាមឃាត់ ឬលំហាត់ដែលបានដោះស្រាយ។'
        },
        syntax: `const allowed = new Set(["png", "jpg", "webp"]);
console.log(allowed.has("webp"), allowed.has("exe"));`,
        output: `true false`,
        mistake: {
          bad: `allowed.includes("png"); // TypeError: Set uses .has(), not .includes()!`,
          good: `allowed.has("png");`
        },
        exercise: {
          en: 'Check if a Set of vowels contains "e" and "z".',
          km: 'ពិនិត្យថា Set នៃស្រៈមាន "e" និង "z" ឬទេ។'
        }
      },
      {
        num: '14',
        title: { en: 'Deleting & Clearing with set.delete() and set.clear()', km: '១៤. លុបតម្លៃដោយ set.delete() និង set.clear()' },
        terms: ['delete(value)', 'clear()', 'boolean return'],
        explanation: {
          en: 'set.delete(value) removes value and returns true if it was present (false if not found). set.clear() empties the entire Set.',
          km: 'set.delete(value) លុបតម្លៃហើយត្រឡប់ true បើមាន។ set.clear() សម្អាតតម្លៃទាំងអស់ក្នុង Set។'
        },
        useCase: {
          en: 'Toggling a bookmark/favorite on and off or clearing all active filters.',
          km: 'បិទ/បើក Bookmark ឬសម្អាតតម្រង Filter ទាំងអស់។'
        },
        syntax: `const favs = new Set(["s1", "s2"]);
console.log(favs.delete("s1"), favs.size);
favs.clear();
console.log(favs.size);`,
        output: `true 1
0`,
        mistake: {
          bad: `favs.splice(0, 1); // TypeError: Sets do not have splice()`,
          good: `favs.delete("s1");`
        },
        exercise: {
          en: 'Write a toggle(set, item) helper using has(), delete(), and add().',
          km: 'សរសេរ Function toggle(set, item) ដោយប្រើ has(), delete() និង add()។'
        }
      },
      {
        num: '15',
        title: { en: 'Removing Duplicates from Arrays with Set', km: '១៥. លុបតម្លៃស្ទួនពី Array ដោយ Set' },
        terms: ['[...new Set(arr)]', 'Array.from()'],
        explanation: {
          en: 'Spread a Set back into an array with [...new Set(arr)] (or Array.from(new Set(arr))) to deduplicate primitives cleanly while keeping first-seen order.',
          km: 'ប្រើ [...new Set(arr)] ឬ Array.from(new Set(arr)) ដើម្បីលុបតម្លៃស្ទួនចេញពី Array ដោយរក្សាលំដាប់ដើម។'
        },
        useCase: {
          en: 'Cleaning duplicate search tags, email recipients, or category lists.',
          km: 'សម្អាត Tag ស្ទួន, អ៊ីមែលអ្នកទទួលស្ទួន ឬបញ្ជីប្រភេទទំនិញ។'
        },
        syntax: `const nums = [3, 1, 2, 3, 2, 4];
const unique = [...new Set(nums)];
console.log(unique);`,
        output: `[3,1,2,4]`,
        mistake: {
          bad: `const unique = new Set(nums); unique.map(...); // Set has no .map()!`,
          good: `const unique = [...new Set(nums)]; unique.map(...);`
        },
        exercise: {
          en: 'Deduplicate ["a", "b", "a", "c", "b"] into a clean array.',
          km: 'លុបតម្លៃស្ទួនពី ["a", "b", "a", "c", "b"] ទៅជា Array ស្អាត។'
        }
      },
      {
        num: '16',
        title: { en: 'Iterating Over a Set', km: '១៦. ការរត់ Loop លើ Set' },
        terms: ['for...of', 'forEach()', 'insertion order'],
        explanation: {
          en: 'Sets preserve insertion order and support for (const val of set) and set.forEach((val) => ...).',
          km: 'Set រក្សាលំដាប់បញ្ចូល ហើយគាំទ្រ for (const val of set) និង set.forEach((val) => ...)។'
        },
        useCase: {
          en: 'Rendering unique filter badges in the exact order the user added them.',
          km: 'បង្ហាញ Badge តម្រងមិនស្ទួនតាមលំដាប់ដែលអ្នកប្រើបានបន្ថែម។'
        },
        syntax: `const s = new Set(["A", "B", "C"]);
const out = [];
for (const item of s) out.push(item.toLowerCase());
console.log(out);`,
        output: `["a","b","c"]`,
        mistake: {
          bad: `for (let i = 0; i < s.size; i++) console.log(s[i]); // undefined!`,
          good: `for (const v of s) console.log(v);`
        },
        exercise: {
          en: 'Loop over new Set([2, 4, 6]) and sum all values.',
          km: 'រត់ Loop លើ new Set([2, 4, 6]) ហើយបូកសរុបតម្លៃទាំងអស់។'
        }
      },
      {
        num: '17',
        title: { en: 'Set Operation: Union (A ∪ B)', km: '១៧. ប្រមាណវិធី Set៖ Union (A ∪ B)' },
        terms: ['union', 'combine sets'],
        explanation: {
          en: 'The Union of Set A and Set B contains every unique element present in either A or B: new Set([...a, ...b]).',
          km: 'Union នៃ Set A និង Set B ផ្ទុកគ្រប់ធាតុមិនស្ទួនដែលមានក្នុង A ឬ B៖ new Set([...a, ...b])។'
        },
        useCase: {
          en: 'Merging user permissions from two roles without duplicating any permission.',
          km: 'បញ្ចូលសិទ្ធិអ្នកប្រើពីតួនាទីពីរចូលគ្នាដោយមិនឱ្យមានសិទ្ធិស្ទួន។'
        },
        syntax: `const a = new Set(["js", "css"]);
const b = new Set(["css", "3d"]);
const union = new Set([...a, ...b]);
console.log([...union]);`,
        output: `["js","css","3d"]`,
        mistake: {
          bad: `[...a, ...b]; // Keeps duplicate "css"!`,
          good: `new Set([...a, ...b]);`
        },
        exercise: {
          en: 'Compute the union of new Set([1, 2]) and new Set([2, 3]).',
          km: 'រក Union នៃ new Set([1, 2]) និង new Set([2, 3])។'
        }
      },
      {
        num: '18',
        title: { en: 'Set Operation: Intersection (A ∩ B)', km: '១៨. ប្រមាណវិធី Set៖ Intersection (A ∩ B)' },
        terms: ['intersection', 'shared items'],
        explanation: {
          en: 'The Intersection contains only elements present in BOTH A and B: new Set([...a].filter((x) => b.has(x))).',
          km: 'Intersection ផ្ទុកតែធាតុដែលមាននៅក្នុងទាំង A និង B៖ new Set([...a].filter((x) => b.has(x)))។'
        },
        useCase: {
          en: 'Finding mutual friends, shared skills, or common tags between two lessons.',
          km: 'រកមិត្តភក្តិរួមគ្នា ជំនាញដូចគ្នា ឬ Tag រួមគ្នារវាងមេរៀនពីរ។'
        },
        syntax: `const a = new Set(["js", "css", "3d"]);
const b = new Set(["3d", "python", "js"]);
const shared = new Set([...a].filter((x) => b.has(x)));
console.log([...shared]);`,
        output: `["js","3d"]`,
        mistake: {
          bad: `// Checking b.includes(x) instead of b.has(x) throws TypeError`,
          good: `[...a].filter((x) => b.has(x))`
        },
        exercise: {
          en: 'Find the common numbers between new Set([1, 2, 3]) and new Set([2, 3, 4]).',
          km: 'រកលេខដូចគ្នារវាង new Set([1, 2, 3]) និង new Set([2, 3, 4])។'
        }
      },
      {
        num: '19',
        title: { en: 'Set Operation: Difference (A − B)', km: '១៩. ប្រមាណវិធី Set៖ Difference (A − B)' },
        terms: ['difference', 'remaining items'],
        explanation: {
          en: 'The Difference A − B keeps elements in A that are NOT in B: new Set([...a].filter((x) => !b.has(x))).',
          km: 'Difference A − B រក្សាតែធាតុក្នុង A ដែលមិនមានក្នុង B៖ new Set([...a].filter((x) => !b.has(x)))។'
        },
        useCase: {
          en: 'Finding remaining uncompleted lessons by subtracting completedIds from allLessonIds.',
          km: 'រកមេរៀនដែលនៅសល់មិនទាន់រៀន ដោយដក completedIds ចេញពី allLessonIds។'
        },
        syntax: `const all = new Set(["s1", "s2", "s3"]);
const done = new Set(["s1"]);
const todo = new Set([...all].filter((id) => !done.has(id)));
console.log([...todo]);`,
        output: `["s2","s3"]`,
        mistake: {
          bad: `// A - B is NOT the same as B - A (order matters!)`,
          good: `// Always filter the base set A by !b.has(x)`
        },
        exercise: {
          en: 'Find items in new Set(["a", "b", "c"]) that are not in new Set(["b"]).',
          km: 'រកធាតុក្នុង new Set(["a", "b", "c"]) ដែលគ្មានក្នុង new Set(["b"])។'
        }
      },
      {
        num: '20',
        title: { en: 'NaN Equality & Converting Set to JSON', km: '២០. ភាពស្មើគ្នានៃ NaN និងការរក្សាទុក Set ជា JSON' },
        terms: ['SameValueZero', 'JSON serialization'],
        explanation: {
          en: 'Set treats NaN as equal to NaN (only one NaN is stored). Because JSON.stringify(set) outputs "{}", always convert a Set to an array ([...set]) before saving to JSON or localStorage.',
          km: 'Set ចាត់ទុក NaN ស្មើ NaN (ផ្ទុកតែមួយ)។ ដោយសារ JSON.stringify(set) ចេញ "{}" ត្រូវបម្លែងជា Array ([...set]) មុនរក្សាទុកជា JSON ឬ localStorage។'
        },
        useCase: {
          en: 'Persisting a Set of bookmarked stage IDs cleanly in localStorage.',
          km: 'រក្សាទុក Set នៃមេរៀន Bookmark ក្នុង localStorage ដោយមិនឱ្យបាត់ទិន្នន័យ។'
        },
        syntax: `const s = new Set([NaN, NaN, "ok"]);
const saved = JSON.stringify([...s]);
console.log(s.size, saved);`,
        output: `2 [null,"ok"]`,
        mistake: {
          bad: `JSON.stringify(new Set(["a", "b"])); // "{}"! Lost all data!`,
          good: `JSON.stringify([...new Set(["a", "b"])]); // '["a","b"]'`
        },
        exercise: {
          en: 'Serialize new Set(["s12", "s13"]) to JSON and restore it back into a Set.',
          km: 'បម្លែង new Set(["s12", "s13"]) ជា JSON រួច Parse មកជា Set វិញ។'
        }
      }
    ]
  },
  'stage-14': {
    id: 'stage-14',
    stageNumber: '14',
    category: 'data',
    dataVisualizer: 'weak-collection',
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: {
      en: 'Stage 14: JavaScript WeakMap & WeakSet',
      km: 'ដំណាក់កាលទី ១៤៖ រចនាសម្ព័ន្ធ WeakMap និង WeakSet ក្នុង JavaScript'
    },
    objectives: {
      en: [
        'Use WeakMap (new WeakMap(), set(), get(), has(), delete()) to attach private metadata to live JavaScript objects without mutating them.',
        'Use WeakSet (new WeakSet(), add(), has(), delete()) to track object membership (e.g. visited or initialized objects) without preventing Garbage Collection.',
        'Understand object-only constraints (primitive keys/values throw TypeError), weak references, and why Garbage Collection timing is nondeterministic.',
        'Compare WeakMap vs Map and WeakSet vs Set (why .size, .clear(), and iteration are intentionally absent) and explore 3D object reference nodes.'
      ],
      km: [
        'ប្រើ WeakMap (new WeakMap(), set(), get(), has(), delete()) ដើម្បីភ្ជាប់ Metadata ឯកជនទៅ Object ដោយមិនកែប្រែ Object ដើម។',
        'ប្រើ WeakSet (new WeakSet(), add(), has(), delete()) ដើម្បីតាមដាន Object ដែលបានដំណើរការ ឬទស្សនា ដោយមិនរារាំង Garbage Collection។',
        'យល់ពីលក្ខខណ្ឌ Object-only (ការប្រើ Primitive នឹងបង្ក TypeError), ឯកសារយោងខ្សោយ (Weak References) និងមូលហេតុដែល Garbage Collection មិនអាចកំណត់ពេលជាក់លាក់បាន។',
        'ប្រៀបធៀប WeakMap vs Map និង WeakSet vs Set (មូលហេតុដែលគ្មាន .size, .clear() ឬ Loop) ព្រមទាំងស្វែងយល់ Node 3D នៃ Object References។'
      ]
    },
    concept: {
      en: 'WeakMap and WeakSet are specialized ES6 collections that hold weak references to objects. A WeakMap maps object keys to arbitrary values (set/get/has/delete), while a WeakSet tracks unique object membership (add/has/delete). Unlike Map and Set, their keys/values MUST be objects (primitives throw TypeError), and they are non-iterable with no .size property. When no strong references remain to an object elsewhere in your program, it becomes eligible for Garbage Collection automatically—preventing memory leaks. Note: Garbage Collection is nondeterministic; JavaScript engines decide when to reclaim unreachable memory, and your code cannot reliably trigger or observe exact GC timing.',
      km: 'WeakMap និង WeakSet គឺជា Collection ពិសេសក្នុង ES6 ដែលរក្សាឯកសារយោងខ្សោយ (Weak References) ទៅកាន់ Object។ WeakMap ភ្ជាប់ Object Key ទៅតម្លៃណាមួយ (set/get/has/delete) ចំណែក WeakSet តាមដាន Object មិនស្ទួន (add/has/delete)។ ខុសពី Map និង Set គឺ Key/Value ត្រូវតែជា Object (ប្រើ Primitive នឹងបង្ក TypeError) ហើយមិនអាចរត់ Loop ឬអាន .size បានទេ។ ពេលគ្មាន Strong Reference ណាចង្អុលទៅ Object នោះទៀត វានឹងក្លាយជា Eligible សម្រាប់ Garbage Collection ដោយស្វ័យប្រវត្តិ ជួយការពារ Memory Leak។ ចំណាំ៖ ពេលវេលា Garbage Collection មិនអាចកំណត់ជាក់លាក់ (Nondeterministic) ឬបញ្ជាឱ្យដំណើរការដោយផ្ទាល់បានទេ។'
    },
    khmerExplanation:
      'សូមគិតថា Map ដូចជា «ការចងខ្សែដែក» (Strong Reference) ទៅលើ Object ធ្វើឱ្យ Object នោះមិនអាចលុបចេញពីអង្គចងចាំបានទេ បើអ្នកភ្លេចលុបចេញពី Map។ ចំណែក WeakMap និង WeakSet ដូចជា «ស្លាកស្ទីកឃ័រ» (Weak Reference) ដែលបិទជាប់លើ Object៖ ពេល Object នោះលែងត្រូវបានប្រើនៅកន្លែងណាផ្សេងទៀត (ឧ. obj = null) នោះ JavaScript Engine អាចសម្អាតវាដោយស្វ័យប្រវត្តិ (Garbage Collection) នៅពេលសមស្រប ដើម្បីកុំឱ្យលេចធ្លាយអង្គចងចាំ (Memory Leak)។ ដោយសារ GC កើតឡើងដោយមិនអាចទាយទុកជាមុន ទើប WeakMap និង WeakSet មិនមាន .size ឬ for...of ឡើយ។',
    terms: [
      {
        term: 'WeakMap',
        en: 'Key-value collection where keys MUST be objects (or non-registered symbols) held weakly; exposes only set(), get(), has(), and delete().',
        km: 'Collection គូ Key-Value ដែល Key ត្រូវតែជា Object និងរក្សាដោយ Weak Reference; មានតែ set(), get(), has() និង delete()។'
      },
      {
        term: 'WeakSet',
        en: 'Collection of unique objects held weakly; exposes only add(), has(), and delete() — ideal for tagging processed objects.',
        km: 'Collection នៃ Object មិនស្ទួនដែលរក្សាដោយ Weak Reference; មានតែ add(), has() និង delete() សម្រាប់សម្គាល់ Object។'
      },
      {
        term: 'Weak Reference',
        en: 'A reference that does NOT prevent the JavaScript engine from reclaiming an object once all strong references are gone.',
        km: 'ឯកសារយោងដែលមិនរារាំង JavaScript Engine ពីការសម្អាត Object ពេលគ្មាន Strong Reference សល់ទៀត។'
      },
      {
        term: 'Garbage Collection (GC)',
        en: 'Automatic, nondeterministic memory reclamation run by the JS engine when objects become unreachable. Cannot be deterministically triggered from standard JS.',
        km: 'ការសម្អាតអង្គចងចាំដោយស្វ័យប្រវត្តិរបស់ JS Engine ពេល Object លែងអាចចូលប្រើបាន។ ពេលវេលា GC មិនអាចកំណត់ជាក់លាក់បានទេ។'
      },
      {
        term: 'Non-Iterable / No .size',
        en: 'WeakMap and WeakSet intentionally omit .size, .clear(), and iteration so program output never depends on nondeterministic GC timing.',
        km: 'WeakMap និង WeakSet មិនមាន .size, .clear() ឬ Loop ដោយចេតនា ដើម្បីកុំឱ្យលទ្ធផលកូដពឹងផ្អែកលើពេលវេលា GC។'
      },
      {
        term: 'Object-Only Constraint',
        en: 'Passing a primitive (string, number, boolean, null, undefined) as a WeakMap key or WeakSet value immediately throws a TypeError.',
        km: 'ការបញ្ជូន Primitive (string, number, boolean, null, undefined) ជា Key របស់ WeakMap ឬតម្លៃ WeakSet នឹងបង្ក TypeError ភ្លាមៗ។'
      }
    ],
    syntax: `// 1. WeakMap: Attach private metadata to an object key
const meta = new WeakMap();
let cubeObj = { id: "cube" };
meta.set(cubeObj, { owner: "Dara", clicks: 3 });
console.log(meta.has(cubeObj), meta.get(cubeObj).owner); // true "Dara"

// 2. WeakSet: Track unique object membership
const visited = new WeakSet();
visited.add(cubeObj);
console.log(visited.has(cubeObj)); // true
cubeObj = null; // Object is now unreachable -> eligible for GC (nondeterministic timing)`,
    starterCode: `// Stage 14: WeakMap & WeakSet + Live 3D Reference Sync
let cubeObj = { id: "cubeObj" };
let sphereObj = { id: "sphereObj" };
let lightObj = { id: "lightObj" };

// WeakMap attaches private metadata without mutating the objects
const metadata = new WeakMap();
metadata.set(cubeObj, "owner: Dara");
metadata.set(sphereObj, "clicks: 5");
metadata.set(lightObj, "intensity: 1.2");

// WeakSet tracks which scene objects have been initialized
const initialized = new WeakSet();
initialized.add(cubeObj);
initialized.add(sphereObj);

console.log("Has cubeObj meta:", metadata.has(cubeObj));
console.log("cubeObj meta:", metadata.get(cubeObj));
console.log("sphereObj initialized:", initialized.has(sphereObj));
console.log("lightObj initialized:", initialized.has(lightObj));

// Release strong reference to lightObj -> eligible for GC (engine decides when)
lightObj = null;
console.log("lightObj strong ref released (GC-eligible)");

// Sync live object reference states to the 3D Reference Explorer!
sceneAPI.syncWeakCollection({
  mode: "weakmap",
  items: [
    { name: "cubeObj", reachable: true, hasMapEntry: metadata.has(cubeObj), mapValue: metadata.get(cubeObj), inWeakSet: initialized.has(cubeObj) },
    { name: "sphereObj", reachable: true, hasMapEntry: metadata.has(sphereObj), mapValue: metadata.get(sphereObj), inWeakSet: initialized.has(sphereObj) },
    { name: "lightObj", reachable: false, hasMapEntry: false, mapValue: null, inWeakSet: false }
  ],
  highlightName: "cubeObj"
});`,
    expectedOutput: `Has cubeObj meta: true
cubeObj meta: owner: Dara
sphereObj initialized: true
lightObj initialized: false
lightObj strong ref released (GC-eligible)`,
    steps: {
      en: [
        'Lines 2–4 create three distinct JavaScript objects (cubeObj, sphereObj, lightObj) held by strong local variables.',
        'Lines 7–10 create a WeakMap and attach private metadata strings to each object key without adding properties to the objects themselves.',
        'Lines 13–15 create a WeakSet and mark cubeObj and sphereObj as initialized (leaving lightObj untracked).',
        'Lines 17–20 verify WeakMap lookup (has/get) and WeakSet membership (has) using the live object references.',
        'Lines 23–24 set lightObj = null, removing the last strong reference so the object becomes eligible for nondeterministic Garbage Collection.',
        'Lines 27–35 call sceneAPI.syncWeakCollection(...) to render live 3D object nodes, WeakMap metadata links, and the fading GC-eligible lightObj node.'
      ],
      km: [
        'ជួរទី ២–៤ បង្កើត Object ចំនួន ៣ (cubeObj, sphereObj, lightObj) ដែលត្រូវបានកាន់ដោយអថេរ Strong Reference។',
        'ជួរទី ៧–១០ បង្កើត WeakMap និងភ្ជាប់ Metadata ឯកជនទៅ Object នីមួយៗដោយមិនបន្ថែម Property លើ Object ដើម។',
        'ជួរទី ១៣–១៥ បង្កើត WeakSet និងសម្គាល់ cubeObj ជាមួយ sphereObj ថាបានចាប់ផ្តើម (lightObj មិនទាន់សម្គាល់)។',
        'ជួរទី ១៧–២០ ផ្ទៀងផ្ទាត់ការអាន WeakMap (has/get) និងពិនិត្យសមាជិកភាព WeakSet (has)។',
        'ជួរទី ២៣–២៤ កំណត់ lightObj = null ដើម្បីដក Strong Reference ចុងក្រោយ ធ្វើឱ្យវាក្លាយជា GC-eligible (ពេលវេលា GC មិនអាចកំណត់ជាក់លាក់)។',
        'ជួរទី ២៧–៣៥ ហៅ sceneAPI.syncWeakCollection(...) ដើម្បីបង្ហាញ Node 3D នៃ Object References និង Node lightObj ដែលកំពុងរសាយ។'
      ]
    },
    mistakes: [
      {
        bad: `const wm = new WeakMap();
wm.set("user-1", { score: 10 }); // TypeError: Invalid value used as weak map key!`,
        good: `const wm = new WeakMap();
const userObj = { id: "user-1" };
wm.set(userObj, { score: 10 });`,
        explanation: {
          en: 'WeakMap keys (and WeakSet values) cannot be primitives like strings or numbers. Use a real object reference, or switch to a regular Map if you need string keys.',
          km: 'Key របស់ WeakMap (និងតម្លៃ WeakSet) មិនអាចជា Primitive ដូច String ឬ Number ទេ។ ត្រូវប្រើ Object ពិត ឬប្តូរទៅប្រើ Map ធម្មតា។'
        }
      },
      {
        bad: `const wm = new WeakMap();
console.log(wm.size); // undefined!
for (const entry of wm) {} // TypeError: wm is not iterable!`,
        good: `const wm = new WeakMap();
const node = { id: 1 };
wm.set(node, "active");
console.log(wm.has(node), wm.get(node)); // true "active"`,
        explanation: {
          en: 'WeakMap and WeakSet intentionally have no .size and are not iterable because GC timing is nondeterministic. Use Map/Set when you need counts or loops.',
          km: 'WeakMap និង WeakSet មិនមាន .size និងមិនអាចរត់ Loop បានទេ ព្រោះពេលវេលា GC មិនអាចកំណត់ជាក់លាក់។ ប្រើ Map/Set បើត្រូវការរាប់ ឬ Loop។'
        }
      },
      {
        bad: `const ws = new WeakSet();
ws.add({ id: 1 });
console.log(ws.has({ id: 1 })); // false! Different object reference!`,
        good: `const ws = new WeakSet();
const item = { id: 1 };
ws.add(item);
console.log(ws.has(item)); // true`,
        explanation: {
          en: 'Two separate { id: 1 } literals are different objects in memory. Always store and pass the exact same object reference.',
          km: 'Object literal { id: 1 } ពីរដាច់ដោយឡែកគឺជា Object ពីរផ្សេងគ្នាក្នុងអង្គចងចាំ។ ត្រូវប្រើ Reference របស់ Object ដដែលជានិច្ច។'
        }
      },
      {
        bad: `// Myth: "Setting obj = null immediately runs Garbage Collection!"
let obj = { data: 123 };
obj = null; // GC has NOT necessarily run yet!`,
        good: `// Accurate: obj = null only makes the object ELIGIBLE for GC.
// The JS engine reclaims unreachable memory nondeterministically.`,
        explanation: {
          en: 'Setting a variable to null removes a strong reference and makes the object eligible for GC if no other references exist, but GC timing is managed nondeterministically by the JS engine.',
          km: 'ការកំណត់អថេរជា null គ្រាន់តែដក Strong Reference និងធ្វើឱ្យ Object ក្លាយជា Eligible សម្រាប់ GC ប៉ុណ្ណោះ — JS Engine ជាអ្នកសម្រេចពេលសម្អាតដោយស្វ័យប្រវត្តិ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create two objects (meshA and meshB), store private labels in a WeakMap, add meshA to a WeakSet, log wm.get(meshA) and ws.has(meshB), release meshB = null, and call sceneAPI.syncWeakCollection(...) with mode: "weakset" and meshB marked reachable: false.',
        km: 'បង្កើត Object ពីរ (meshA និង meshB), រក្សាស្លាកឯកជនក្នុង WeakMap, បន្ថែម meshA ចូល WeakSet, log wm.get(meshA) និង ws.has(meshB), កំណត់ meshB = null រួចហៅ sceneAPI.syncWeakCollection(...) ជាមួយ mode: "weakset" និង meshB មាន reachable: false។'
      },
      hint: {
        en: 'const wm = new WeakMap(); wm.set(meshA, "Hero"); const ws = new WeakSet(); ws.add(meshA); meshB = null;',
        km: 'const wm = new WeakMap(); wm.set(meshA, "Hero"); const ws = new WeakSet(); ws.add(meshA); meshB = null;'
      },
      starterCode: `let meshA = { id: "meshA" };
let meshB = { id: "meshB" };

// TODO 1: Create a WeakMap and attach "Hero" to meshA, "Temp" to meshB
const wm = new WeakMap();

// TODO 2: Create a WeakSet and add meshA
const ws = new WeakSet();

console.log("meshA label:", wm.get(meshA));
console.log("meshB in WeakSet:", ws.has(meshB));`,
      modelSolution: {
        code: `let meshA = { id: "meshA" };
let meshB = { id: "meshB" };

const wm = new WeakMap();
wm.set(meshA, "Hero");
wm.set(meshB, "Temp");

const ws = new WeakSet();
ws.add(meshA);

console.log("meshA label:", wm.get(meshA));
console.log("meshB in WeakSet:", ws.has(meshB));

meshB = null;

sceneAPI.syncWeakCollection({
  mode: "weakset",
  items: [
    { name: "meshA", reachable: true, hasMapEntry: wm.has(meshA), mapValue: wm.get(meshA), inWeakSet: ws.has(meshA) },
    { name: "meshB", reachable: false, hasMapEntry: false, mapValue: null, inWeakSet: false }
  ],
  highlightName: "meshA"
});`,
        explanation: {
          en: 'WeakMap attaches metadata to meshA and meshB, WeakSet tracks meshA, setting meshB = null makes meshB eligible for GC, and syncWeakCollection() visualizes meshA as tracked and meshB as fading GC-eligible.',
          km: 'WeakMap ភ្ជាប់ Metadata ទៅ meshA និង meshB, WeakSet តាមដាន meshA, ការកំណត់ meshB = null ធ្វើឱ្យ meshB ក្លាយជា GC-eligible ហើយ syncWeakCollection() បង្ហាញក្នុងឈុត 3D។'
        }
      }
    },
    visual3d: {
      mode: 'weak-collection-explorer',
      title: {
        en: '3D Weak Reference Explorer (Live Nodes & GC Eligibility)',
        km: '3D Weak Reference Explorer (Node ឯកសារយោង និង GC Eligibility)'
      },
      caption: {
        en: 'Live objects appear as solid 3D cubes; WeakMap links connect to emerald metadata spheres, WeakSet membership shows cyan tracking rings, and objects with released strong references fade and shrink as GC-eligible.',
        km: 'Object សកម្មបង្ហាញជាគូប 3D រឹង; តំណ WeakMap ភ្ជាប់ទៅស្វ៊ែរ Metadata ពណ៌បៃតង; សមាជិក WeakSet មានរង្វង់ពណ៌ផ្ទៃមេឃ ហើយ Object ដែលដក Strong Reference នឹងរួមតូច និងរសាយពណ៌ (GC-eligible)។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'Creating a WeakMap with new WeakMap()', km: '០១. ការបង្កើត WeakMap ដោយ new WeakMap()' },
        terms: ['new WeakMap()', 'object keys'],
        explanation: {
          en: 'Create a WeakMap with new WeakMap(). You can also pass an array of [objectKey, value] pairs to initialize it immediately.',
          km: 'បង្កើត WeakMap ដោយ new WeakMap() ឬបញ្ជូន Array នៃគូ [objectKey, value] ដើម្បីកំណត់ទិន្នន័យដំបូង។'
        },
        useCase: {
          en: 'Storing private helper state for objects without exposing public properties.',
          km: 'រក្សាទុកទិន្នន័យឯកជនសម្រាប់ Object ដោយមិនបង្ហាញ Property សាធារណៈ។'
        },
        syntax: `const user = { name: "Dara" };
const wm = new WeakMap([[user, "admin"]]);
console.log(wm instanceof WeakMap, wm.get(user));`,
        output: `true admin`,
        mistake: {
          bad: `WeakMap(); // TypeError: Constructor WeakMap requires 'new'`,
          good: `new WeakMap(); // Always use the 'new' keyword`
        },
        exercise: {
          en: 'Initialize a WeakMap with one object key { id: 1 } mapped to "ready".',
          km: 'បង្កើត WeakMap ដំបូងដែលភ្ជាប់ Object { id: 1 } ទៅ "ready"។'
        }
      },
      {
        num: '02',
        title: { en: 'WeakMap.prototype.set()', km: '០២. ការប្រើ WeakMap.set()' },
        terms: ['set(obj, val)', 'chaining'],
        explanation: {
          en: 'set(keyObj, value) associates value with keyObj (updating it if already present) and returns the WeakMap itself so calls can be chained.',
          km: 'set(keyObj, value) ភ្ជាប់ value ទៅ keyObj (ឬកែតម្លៃបើមានស្រាប់) ហើយត្រឡប់ WeakMap វិញដើម្បីអាចតភ្ជាប់ (Chain) បាន។'
        },
        useCase: {
          en: 'Attaching or updating metadata on multiple scene objects in one chained expression.',
          km: 'ភ្ជាប់ ឬកែ Metadata លើ Object ច្រើនក្នុងកន្សោមតភ្ជាប់តែមួយ។'
        },
        syntax: `const a = { id: "a" };
const b = { id: "b" };
const wm = new WeakMap().set(a, 10).set(b, 20);
console.log(wm.get(a), wm.get(b));`,
        output: `10 20`,
        mistake: {
          bad: `wm.set("a", 10); // TypeError: string primitive is not allowed`,
          good: `wm.set(a, 10); // Key must be an object reference`
        },
        exercise: {
          en: 'Use chained set() calls to attach scores 50 and 80 to two objects.',
          km: 'ប្រើ set() តភ្ជាប់គ្នាដើម្បីភ្ជាប់ពិន្ទុ 50 និង 80 ទៅ Object ពីរ។'
        }
      },
      {
        num: '03',
        title: { en: 'WeakMap.prototype.get()', km: '០៣. ការប្រើ WeakMap.get()' },
        terms: ['get(obj)', 'undefined'],
        explanation: {
          en: 'get(keyObj) returns the value associated with keyObj, or undefined if the key is not stored (or if a primitive is passed).',
          km: 'get(keyObj) ត្រឡប់តម្លៃដែលភ្ជាប់ជាមួយ keyObj ឬត្រឡប់ undefined បើមិនមាន Key នោះ។'
        },
        useCase: {
          en: 'Reading cached computation results or private object settings on demand.',
          km: 'អានលទ្ធផល Cache ឬការកំណត់ឯកជនរបស់ Object ពេលត្រូវការ។'
        },
        syntax: `const cfg = { theme: "dark" };
const wm = new WeakMap([[cfg, 42]]);
console.log(wm.get(cfg), wm.get({}));`,
        output: `42 undefined`,
        mistake: {
          bad: `wm.get({ theme: "dark" }); // undefined! New object != cfg`,
          good: `wm.get(cfg); // Pass the exact same reference`
        },
        exercise: {
          en: 'Read a missing key from a WeakMap and provide a default value with ?? "none".',
          km: 'អាន Key ដែលមិនមានពី WeakMap និងដាក់តម្លៃលំនាំដើមដោយ ?? "none"។'
        }
      },
      {
        num: '04',
        title: { en: 'WeakMap.prototype.has()', km: '០៤. ការប្រើ WeakMap.has()' },
        terms: ['has(obj)', 'boolean'],
        explanation: {
          en: 'has(keyObj) returns true if keyObj exists in the WeakMap and false otherwise — essential when stored values might be undefined or false.',
          km: 'has(keyObj) ត្រឡប់ true បើមាន keyObj ក្នុង WeakMap និង false បើគ្មាន — សំខាន់ពេលតម្លៃដែលរក្សាអាចជា undefined ឬ false។'
        },
        useCase: {
          en: 'Checking whether an expensive computation is already cached for an object.',
          km: 'ពិនិត្យថាតើលទ្ធផលគណនាត្រូវបាន Cache សម្រាប់ Object នោះរួចហើយឬនៅ។'
        },
        syntax: `const item = {};
const wm = new WeakMap([[item, undefined]]);
console.log(wm.has(item), wm.get(item));`,
        output: `true undefined`,
        mistake: {
          bad: `if (wm.get(item)) { /* misses falsy values like 0 or false */ }`,
          good: `if (wm.has(item)) { /* accurate presence check */ }`
        },
        exercise: {
          en: 'Store 0 for an object key and confirm wm.has(obj) is true.',
          km: 'រក្សាទុកលេខ 0 សម្រាប់ Object Key និងបញ្ជាក់ថា wm.has(obj) ជា true។'
        }
      },
      {
        num: '05',
        title: { en: 'WeakMap.prototype.delete()', km: '០៥. ការប្រើ WeakMap.delete()' },
        terms: ['delete(obj)', 'explicit removal'],
        explanation: {
          en: 'delete(keyObj) removes the entry for keyObj immediately and returns true if it existed, or false if it was not found.',
          km: 'delete(keyObj) លុបធាតុសម្រាប់ keyObj ភ្លាមៗ ហើយត្រឡប់ true បើមាន និង false បើរកមិនឃើញ។'
        },
        useCase: {
          en: 'Invalidating cached metadata for an object that is still alive.',
          km: 'លុប Metadata Cache របស់ Object ដែលនៅតែសកម្ម។'
        },
        syntax: `const box = { id: 1 };
const wm = new WeakMap([[box, "cached"]]);
console.log(wm.delete(box), wm.has(box));`,
        output: `true false`,
        mistake: {
          bad: `wm.clear(); // TypeError: wm.clear is not a function!`,
          good: `wm.delete(box); // Delete individual keys, or create a new WeakMap()`
        },
        exercise: {
          en: 'Delete a key twice from a WeakMap and verify the second call returns false.',
          km: 'ហៅ delete() ពីរដងលើ Key ដដែល ហើយផ្ទៀងផ្ទាត់ថាដងទី ២ ត្រឡប់ false។'
        }
      },
      {
        num: '06',
        title: { en: 'Object-Only Keys & TypeError Enforcement', km: '០៦. លក្ខខណ្ឌ Object-Only និង TypeError' },
        terms: ['object-only', 'TypeError'],
        explanation: {
          en: 'WeakMap keys must be garbage-collectable references (objects, arrays, functions, or non-registered symbols). Primitives like strings, numbers, booleans, null, or undefined throw a TypeError on set().',
          km: 'Key របស់ WeakMap ត្រូវតែជា Reference ដែលអាច GC បាន (Object, Array, Function)។ Primitive ដូច String, Number, Boolean, null ឬ undefined នឹងបង្ក TypeError។'
        },
        useCase: {
          en: 'Writing defensive helper wrappers that validate typeof key === "object" && key !== null before calling weakMap.set().',
          km: 'សរសេរលក្ខខណ្ឌការពារ typeof key === "object" && key !== null មុនហៅ weakMap.set()។'
        },
        syntax: `const wm = new WeakMap();
try {
  wm.set("stringKey", 1);
} catch (err) {
  console.log(err.name);
}`,
        output: `TypeError`,
        mistake: {
          bad: `if (typeof key === "object") wm.set(key, 1); // typeof null === "object"!`,
          good: `if (key !== null && (typeof key === "object" || typeof key === "function")) wm.set(key, 1);`
        },
        exercise: {
          en: 'Wrap wm.set(123, "test") in try/catch and log err.name.',
          km: 'ដាក់ wm.set(123, "test") ក្នុង try/catch រួច log err.name។'
        }
      },
      {
        num: '07',
        title: { en: 'Strong vs Weak References', km: '០៧. ឯកសារយោងខ្លាំង (Strong) ធៀបនឹងខ្សោយ (Weak)' },
        terms: ['strong reference', 'weak reference', 'reachability'],
        explanation: {
          en: 'A strong reference (variable, array element, or regular Map key) keeps an object alive in memory. A weak reference (WeakMap key or WeakSet value) does NOT keep the object alive on its own.',
          km: 'Strong Reference (អថេរ, ធាតុ Array ឬ Key ក្នុង Map ធម្មតា) រក្សា Object ឱ្យនៅរស់ក្នុងអង្គចងចាំ។ ចំណែក Weak Reference មិនរក្សា Object ឱ្យនៅរស់ដោយខ្លួនឯងទេ។'
        },
        useCase: {
          en: 'Preventing long-lived caches or registries from retaining deleted UI components forever.',
          km: 'ការពារ Cache ឬ Registry រយៈពេលវែងកុំឱ្យចងជាប់ UI Component ដែលបានលុបរួច។'
        },
        syntax: `let obj = { label: "Temp" };
const wm = new WeakMap([[obj, "meta"]]);
console.log("Before null:", wm.has(obj));
obj = null;
console.log("After null: obj is unreachable (GC-eligible)");`,
        output: `Before null: true
After null: obj is unreachable (GC-eligible)`,
        mistake: {
          bad: `const strongCache = new Map(); strongCache.set(tempObj, data); // Leaks if never deleted!`,
          good: `const weakCache = new WeakMap(); weakCache.set(tempObj, data); // Auto GC-eligible when tempObj dies`
        },
        exercise: {
          en: 'Explain why a regular Map keeps a key alive even after setting let k = null.',
          km: 'ពន្យល់មូលហេតុដែល Map ធម្មតានៅតែរក្សា Key ទោះបីកំណត់ let k = null ក៏ដោយ។'
        }
      },
      {
        num: '08',
        title: { en: 'Nondeterministic Garbage Collection Concepts', km: '០៨. គោលគំនិត Garbage Collection (Nondeterministic)' },
        terms: ['GC eligibility', 'nondeterministic', 'memory safety'],
        explanation: {
          en: 'Garbage Collection (GC) is automatic and nondeterministic: the JS engine decides when to scan and free unreachable objects based on memory pressure. Standard JavaScript cannot force GC or guarantee the exact millisecond an object is collected.',
          km: 'Garbage Collection (GC) ដំណើរការដោយស្វ័យប្រវត្តិ និងមិនអាចកំណត់ពេលជាក់លាក់ (Nondeterministic)៖ JS Engine ជាអ្នកសម្រេចពេលសម្អាតអង្គចងចាំ។ JavaScript ធម្មតាមិនអាចបង្ខំឱ្យ GC ដំណើរការភ្លាមៗបានទេ។'
        },
        useCase: {
          en: 'Designing clean memory-safe architectures without relying on synchronous cleanup hooks.',
          km: 'រចនាកម្មវិធីសុវត្ថិភាពអង្គចងចាំដោយមិនពឹងផ្អែកលើពេលវេលា GC ជាក់លាក់។'
        },
        syntax: `// Correct mental model:
let temp = { bytes: [1, 2, 3] };
const meta = new WeakMap([[temp, "transient"]]);
temp = null; // Eligible for GC — engine reclaims memory when appropriate
console.log("Eligible for GC:", temp === null);`,
        output: `Eligible for GC: true`,
        mistake: {
          bad: `// Never write tests assuming GC ran synchronously on the very next line!`,
          good: `// Treat obj = null as "no longer reachable / GC-eligible", not instant collection.`
        },
        exercise: {
          en: 'State in one sentence why WeakMap does not expose a .size property.',
          km: 'ពន្យល់ក្នុងមួយប្រយោគថាហេតុអ្វី WeakMap មិនមាន Property .size។'
        }
      },
      {
        num: '09',
        title: { en: 'WeakMap vs Map Comparison', km: '០៩. ការប្រៀបធៀប WeakMap ធៀបនឹង Map' },
        terms: ['WeakMap vs Map', 'iteration', '.size'],
        explanation: {
          en: 'Map accepts any key type, exposes .size, .clear(), and iteration (for...of, keys, values, entries), and holds strong references. WeakMap accepts only object keys, omits .size/.clear()/iteration, and holds weak references.',
          km: 'Map ទទួល Key គ្រប់ប្រភេទ មាន .size, .clear(), Loop និងរក្សា Strong Reference។ WeakMap ទទួលតែ Object Key គ្មាន .size/.clear()/Loop និងរក្សា Weak Reference។'
        },
        useCase: {
          en: 'Choosing Map for general dictionaries/inventories vs WeakMap for per-object private metadata.',
          km: 'ជ្រើស Map សម្រាប់តារាងទិន្នន័យទូទៅ និង WeakMap សម្រាប់ Metadata ឯកជនលើ Object។'
        },
        syntax: `const m = new Map([["k", 1]]);
const wm = new WeakMap();
console.log("Map size:", m.size, "WeakMap size:", wm.size);`,
        output: `Map size: 1 WeakMap size: undefined`,
        mistake: {
          bad: `// Using WeakMap when you need to display a list of all stored entries in the UI`,
          good: `// Use Map when you need iteration or counts; use WeakMap for hidden per-object data`
        },
        exercise: {
          en: 'Check typeof new Map().clear vs typeof new WeakMap().clear.',
          km: 'ពិនិត្យ typeof new Map().clear ធៀបនឹង typeof new WeakMap().clear។'
        }
      },
      {
        num: '10',
        title: { en: 'Use Case: Private Instance Data with WeakMap', km: '១០. ការប្រើប្រាស់៖ ទិន្នន័យឯកជនសម្រាប់ Class/Object' },
        terms: ['encapsulation', 'private state'],
        explanation: {
          en: 'A module-scoped WeakMap lets a class or factory store truly private state keyed by `this` (the instance). External code cannot see the data with Object.keys() or JSON.stringify().',
          km: 'WeakMap ក្នុង Module អនុញ្ញាតឱ្យ Class ឬ Factory រក្សាទិន្នន័យឯកជនពិតប្រាកដដោយប្រើ `this` ជា Key ដែល Object.keys() ឬ JSON.stringify() មិនអាចមើលឃើញ។'
        },
        useCase: {
          en: 'Hiding API tokens, internal counters, or secret credentials attached to user objects.',
          km: 'លាក់ API Token, លេខរាប់ខាងក្នុង ឬព័ត៌មានសម្ងាត់ដែលភ្ជាប់នឹង Object អ្នកប្រើ។'
        },
        syntax: `const secrets = new WeakMap();
function createAccount(name, pin) {
  const acc = { name };
  secrets.set(acc, pin);
  return acc;
}
const a = createAccount("Sokha", "9090");
console.log(Object.keys(a), secrets.get(a));`,
        output: `["name"] 9090`,
        mistake: {
          bad: `const acc = { name, _pin: "9090" }; // Still visible in Object.keys() and JSON.stringify()`,
          good: `secrets.set(acc, "9090"); // Hidden from enumeration and serialization`
        },
        exercise: {
          en: 'Verify JSON.stringify(a) only outputs {"name":"Sokha"} without the private pin.',
          km: 'ផ្ទៀងផ្ទាត់ថា JSON.stringify(a) បង្ហាញតែ {"name":"Sokha"} ដោយគ្មាន PIN។'
        }
      },
      {
        num: '11',
        title: { en: 'Use Case: Object Computation Caching (Memoization)', km: '១១. ការប្រើប្រាស់៖ ការរក្សាទុក Cache លើ Object' },
        terms: ['memoization', 'cache'],
        explanation: {
          en: 'Cache expensive derived results for an object inside a WeakMap. If the same object is queried again, return the cached value in O(1); if the object is discarded, its cache entry becomes GC-eligible.',
          km: 'រក្សាទុកលទ្ធផលគណនាធ្ងន់សម្រាប់ Object ក្នុង WeakMap។ បើសួរ Object ដដែលម្តងទៀត វាត្រឡប់លទ្ធផល Cache ភ្លាមៗ ហើយពេល Object ឈប់ប្រើ Cache ក៏ក្លាយជា GC-eligible។'
        },
        useCase: {
          en: 'Caching bounding-box calculations or summary totals for large immutable data objects.',
          km: 'រក្សា Cache ការគណនាទំហំ Bounding Box ឬផលបូកលើ Object ទិន្នន័យធំៗ។'
        },
        syntax: `const sumCache = new WeakMap();
function sumScores(record) {
  if (sumCache.has(record)) return sumCache.get(record);
  const total = record.scores.reduce((a, b) => a + b, 0);
  sumCache.set(record, total);
  return total;
}
const rec = { scores: [10, 20, 30] };
console.log(sumScores(rec), sumScores(rec));`,
        output: `60 60`,
        mistake: {
          bad: `// Mutating rec.scores.push(40) after caching without invalidating sumCache.delete(rec)`,
          good: `// Cache derived values on immutable objects, or delete(rec) on mutation`
        },
        exercise: {
          en: 'Add a counter to verify the reduce() loop runs only once when sumScores(rec) is called twice.',
          km: 'បន្ថែមអថេររាប់ ដើម្បីផ្ទៀងផ្ទាត់ថា reduce() រត់តែម្តងគត់ពេលហៅ sumScores(rec) ពីរដង។'
        }
      },
      {
        num: '12',
        title: { en: 'Use Case: DOM / 3D Node Metadata Without Mutation', km: '១២. ការប្រើប្រាស់៖ Metadata សម្រាប់ DOM ឬ 3D Node' },
        terms: ['DOM metadata', 'non-intrusive'],
        explanation: {
          en: 'Attach custom metadata (click counts, animation state, tooltips) to DOM elements or Three.js meshes using a WeakMap so you never pollute third-party objects with extra properties.',
          km: 'ភ្ជាប់ Metadata ផ្ទាល់ខ្លួន (ចំនួនចុច, ស្ថានភាព Animation) ទៅ DOM Element ឬ Three.js Mesh ដោយប្រើ WeakMap ដើម្បីកុំឱ្យកែប្រែ Object របស់បណ្ណាល័យផ្សេង។'
        },
        useCase: {
          en: 'Tracking click counts on UI cards or Three.js meshes without adding custom properties.',
          km: 'រាប់ចំនួនចុចលើកាត UI ឬ Three.js Mesh ដោយមិនបន្ថែម Property លើវាផ្ទាល់។'
        },
        syntax: `const clicks = new WeakMap();
const btn = { tag: "BUTTON" };
clicks.set(btn, (clicks.get(btn) || 0) + 1);
clicks.set(btn, (clicks.get(btn) || 0) + 1);
console.log("Clicks:", clicks.get(btn));`,
        output: `Clicks: 2`,
        mistake: {
          bad: `btn.myCustomClicks = 2; // Mutates DOM/library object & risks name collisions`,
          good: `clicks.set(btn, 2); // Clean external association`
        },
        exercise: {
          en: 'Write an incrementClicks(node) helper using a WeakMap.',
          km: 'សរសេរអនុគមន៍ incrementClicks(node) ដោយប្រើ WeakMap។'
        }
      },
      {
        num: '13',
        title: { en: 'Creating a WeakSet with new WeakSet()', km: '១៣. ការបង្កើត WeakSet ដោយ new WeakSet()' },
        terms: ['new WeakSet()', 'object values'],
        explanation: {
          en: 'Create a WeakSet with new WeakSet(), optionally passing an iterable of objects (such as an array of object references).',
          km: 'បង្កើត WeakSet ដោយ new WeakSet() ឬបញ្ជូន Array នៃ Object ដើម្បីបន្ថែមចូលភ្លាមៗ។'
        },
        useCase: {
          en: 'Initializing a set of already-validated or active session objects.',
          km: 'បង្កើតបណ្តុំ Object ដែលបានផ្ទៀងផ្ទាត់រួច ឬ Session សកម្ម។'
        },
        syntax: `const a = { id: 1 };
const b = { id: 2 };
const ws = new WeakSet([a, b]);
console.log(ws instanceof WeakSet, ws.has(a));`,
        output: `true true`,
        mistake: {
          bad: `new WeakSet(["a", "b"]); // TypeError: strings are primitives!`,
          good: `new WeakSet([a, b]); // Every element must be an object`
        },
        exercise: {
          en: 'Create a WeakSet initialized with two objects and check ws.has() on both.',
          km: 'បង្កើត WeakSet ដែលមាន Object ពីរ និងពិនិត្យ ws.has() លើទាំងពីរ។'
        }
      },
      {
        num: '14',
        title: { en: 'WeakSet.prototype.add()', km: '១៤. ការប្រើ WeakSet.add()' },
        terms: ['add(obj)', 'unique objects'],
        explanation: {
          en: 'add(obj) inserts an object reference into the WeakSet (ignoring duplicates) and returns the WeakSet for chaining. Primitives throw TypeError.',
          km: 'add(obj) បន្ថែម Object Reference ចូល WeakSet (រំលងបើមានស្រាប់) ហើយត្រឡប់ WeakSet វិញ។ ការបញ្ជូន Primitive នឹងបង្ក TypeError។'
        },
        useCase: {
          en: 'Marking objects as processed or visited during a workflow.',
          km: 'សម្គាល់ Object ថាបានដំណើរការរួចក្នុងលំហូរការងារ។'
        },
        syntax: `const node1 = { name: "N1" };
const node2 = { name: "N2" };
const ws = new WeakSet().add(node1).add(node2);
console.log(ws.has(node1), ws.has(node2));`,
        output: `true true`,
        mistake: {
          bad: `ws.add(42); // TypeError: Invalid value used in weak set`,
          good: `ws.add(node1); // Only objects allowed`
        },
        exercise: {
          en: 'Chain two add() calls on a WeakSet and verify both objects are tracked.',
          km: 'តភ្ជាប់ add() ពីរដងលើ WeakSet ហើយផ្ទៀងផ្ទាត់ថា Object ទាំងពីរត្រូវបានតាមដាន។'
        }
      },
      {
        num: '15',
        title: { en: 'WeakSet.prototype.has()', km: '១៥. ការប្រើ WeakSet.has()' },
        terms: ['has(obj)', 'membership'],
        explanation: {
          en: 'has(obj) returns true if that exact object reference is currently in the WeakSet, and false otherwise (including for primitives or different object copies).',
          km: 'has(obj) ត្រឡប់ true បើ Object Reference នោះមានក្នុង WeakSet និង false បើមិនមាន (រួមទាំង Primitive ឬ Object ផ្សេង)។'
        },
        useCase: {
          en: 'Guarding against duplicate event listener registration on the same element object.',
          km: 'ការពារកុំឱ្យចុះឈ្មោះ Event Listener ស្ទួនលើ Element Object ដដែល។'
        },
        syntax: `const el = { id: "card" };
const bound = new WeakSet([el]);
console.log(bound.has(el), bound.has({ id: "card" }));`,
        output: `true false`,
        mistake: {
          bad: `bound.has({ id: "card" }); // false! Must be the exact same object`,
          good: `bound.has(el); // true`
        },
        exercise: {
          en: 'Check bound.has(null) and confirm it safely returns false instead of throwing.',
          km: 'ពិនិត្យ bound.has(null) ហើយបញ្ជាក់ថាវាត្រឡប់ false ដោយមិនបង្ក Error។'
        }
      },
      {
        num: '16',
        title: { en: 'WeakSet.prototype.delete()', km: '១៦. ការប្រើ WeakSet.delete()' },
        terms: ['delete(obj)', 'untrack'],
        explanation: {
          en: 'delete(obj) removes obj from the WeakSet and returns true if it was present, or false if it was not in the WeakSet.',
          km: 'delete(obj) លុប obj ចេញពី WeakSet ហើយត្រឡប់ true បើមាន និង false បើគ្មាន។'
        },
        useCase: {
          en: 'Unmarking an object when its temporary lock or active status ends.',
          km: 'ដកសញ្ញាសម្គាល់ចេញពី Object ពេលស្ថានភាពសកម្មត្រូវបានបញ្ចប់។'
        },
        syntax: `const task = { id: 7 };
const active = new WeakSet([task]);
console.log(active.delete(task), active.has(task));`,
        output: `true false`,
        mistake: {
          bad: `active.clear(); // TypeError: active.clear is not a function`,
          good: `active.delete(task); // Remove specific object reference`
        },
        exercise: {
          en: 'Add an object to a WeakSet, delete it, and log both return values.',
          km: 'បន្ថែម Object ចូល WeakSet លុបវាចេញ រួច log លទ្ធផល។'
        }
      },
      {
        num: '17',
        title: { en: 'WeakSet vs Set Comparison', km: '១៧. ការប្រៀបធៀប WeakSet ធៀបនឹង Set' },
        terms: ['WeakSet vs Set', 'deduplication'],
        explanation: {
          en: 'Set stores any value type (primitives + objects), supports .size, .clear(), and iteration (great for array deduplication). WeakSet stores only objects, omits .size/.clear()/iteration, and holds weak references.',
          km: 'Set រក្សាតម្លៃគ្រប់ប្រភេទ មាន .size, .clear() និង Loop (ល្អសម្រាប់លុបស្ទួន Array)។ WeakSet រក្សាតែ Object គ្មាន .size/.clear()/Loop និងរក្សា Weak Reference។'
        },
        useCase: {
          en: 'Using Set for unique string tags vs WeakSet for tracking visited object nodes.',
          km: 'ប្រើ Set សម្រាប់ Tag ជា String មិនស្ទួន និង WeakSet សម្រាប់តាមដាន Object ដែលបានឆ្លងកាត់។'
        },
        syntax: `const s = new Set(["a", "b"]);
const ws = new WeakSet();
console.log("Set size:", s.size, "WeakSet size:", ws.size);`,
        output: `Set size: 2 WeakSet size: undefined`,
        mistake: {
          bad: `[...ws]; // TypeError: ws is not iterable!`,
          good: `[...s]; // Use Set if you need to convert to an array`
        },
        exercise: {
          en: 'Decide: would you use Set or WeakSet to deduplicate an array of email strings?',
          km: 'សម្រេចចិត្ត៖ តើអ្នកគួរប្រើ Set ឬ WeakSet ដើម្បីលុបស្ទួន Array នៃអ៊ីមែល (String)?'
        }
      },
      {
        num: '18',
        title: { en: 'Use Case: Tracking Visited Objects & Circular References', km: '១៨. ការប្រើប្រាស់៖ ការពារ Circular Reference ដោយ WeakSet' },
        terms: ['visited set', 'circular reference'],
        explanation: {
          en: 'When recursively traversing nested objects, a WeakSet of visited objects lets you detect circular references (an object pointing back to itself) and avoid infinite recursion.',
          km: 'ពេលដើរពិនិត្យ Object ជាន់គ្នាដោយ Recursion, WeakSet នៃ Object ដែលបានឆ្លងកាត់ជួយចាប់ Circular Reference ដើម្បីកុំឱ្យកើត Infinite Loop។'
        },
        useCase: {
          en: 'Safe deep-cloning, object inspectors, or graph traversal algorithms.',
          km: 'ការចម្លង Object ជ្រៅ (Deep Clone), ឧបករណ៍ពិនិត្យ Object ឬ Graph Traversal។'
        },
        syntax: `function hasCycle(obj, seen = new WeakSet()) {
  if (!obj || typeof obj !== "object") return false;
  if (seen.has(obj)) return true;
  seen.add(obj);
  return Object.values(obj).some((v) => hasCycle(v, seen));
}
const loop = {}; loop.self = loop;
console.log(hasCycle(loop), hasCycle({ a: 1 }));`,
        output: `true false`,
        mistake: {
          bad: `// Recursing on nested objects without a seen WeakSet -> RangeError: Maximum call stack size exceeded`,
          good: `// Always track visited objects in a WeakSet during arbitrary object traversal`
        },
        exercise: {
          en: 'Test hasCycle() on a two-object cycle where a.next = b and b.next = a.',
          km: 'សាកល្បង hasCycle() លើវដ្ត Object ពីរដែល a.next = b និង b.next = a។'
        }
      },
      {
        num: '19',
        title: { en: 'Use Case: Brand Checking Valid Instances', km: '១៩. ការប្រើប្រាស់៖ ផ្ទៀងផ្ទាត់ Instance ពិតប្រាកដ' },
        terms: ['brand check', 'security'],
        explanation: {
          en: 'Add every legitimately constructed object to a private WeakSet inside your factory or class. Later, methods can verify `validInstances.has(obj)` so forged plain objects are rejected.',
          km: 'បន្ថែម Object ដែលបង្កើតត្រឹមត្រូវចូល WeakSet ឯកជនក្នុង Factory ឬ Class។ ក្រោយមក Method អាចផ្ទៀងផ្ទាត់ `validInstances.has(obj)` ដើម្បីបដិសេធ Object ក្លែងក្លាយ។'
        },
        useCase: {
          en: 'Ensuring sensitive methods only execute on genuine session or token objects.',
          km: 'ធានាថា Method សំខាន់ៗដំណើរការតែលើ Session ឬ Token Object ពិតប្រាកដ។'
        },
        syntax: `const validSessions = new WeakSet();
function createSession(user) {
  const s = { user };
  validSessions.add(s);
  return s;
}
const real = createSession("Dara");
console.log(validSessions.has(real), validSessions.has({ user: "Dara" }));`,
        output: `true false`,
        mistake: {
          bad: `if (s && s.user) // Easy to spoof with any plain { user: "Dara" }`,
          good: `if (validSessions.has(s)) // Only genuine references created by createSession pass`
        },
        exercise: {
          en: 'Write revokeSession(s) that deletes s from validSessions and returns boolean.',
          km: 'សរសេរ revokeSession(s) ដែលលុប s ចេញពី validSessions និងត្រឡប់ Boolean។'
        }
      },
      {
        num: '20',
        title: { en: 'Decision Guide: Map vs WeakMap vs Set vs WeakSet', km: '២០. មគ្គុទ្ទេសក៍ជ្រើសរើស Map / WeakMap / Set / WeakSet' },
        terms: ['architecture', 'data structure choice'],
        explanation: {
          en: 'Use Map for general key-value data needing .size or iteration. Use WeakMap for per-object private metadata/caches that should not block GC. Use Set for unique values and deduplication. Use WeakSet for tagging live objects without memory leaks.',
          km: 'ប្រើ Map សម្រាប់ Key-Value ទូទៅដែលត្រូវការ .size ឬ Loop។ ប្រើ WeakMap សម្រាប់ Metadata/Cache ឯកជនលើ Object។ ប្រើ Set សម្រាប់តម្លៃមិនស្ទួន និងប្រើ WeakSet សម្រាប់សម្គាល់ Object ដោយគ្មាន Memory Leak។'
        },
        useCase: {
          en: 'Selecting the right ES6 collection during code reviews and system design.',
          km: 'ជ្រើសរើស Collection ES6 ត្រឹមត្រូវក្នុងពេលរចនាប្រព័ន្ធ និង Code Review។'
        },
        syntax: `const obj = { id: "scene-1" };
const wm = new WeakMap([[obj, "meta"]]);
const ws = new WeakSet([obj]);
console.log(wm.get(obj), ws.has(obj));`,
        output: `meta true`,
        mistake: {
          bad: `// Reaching for WeakMap/WeakSet when keys are strings or you need .size`,
          good: `// Match collection to lifecycle: strong+iterable -> Map/Set; object-tied+GC-safe -> WeakMap/WeakSet`
        },
        exercise: {
          en: 'Pick the right collection for: (1) unique tags, (2) private DOM node data, (3) product price catalog.',
          km: 'ជ្រើស Collection ត្រឹមត្រូវសម្រាប់៖ (១) Tag មិនស្ទួន, (២) ទិន្នន័យឯកជន DOM Node, (៣) តារាងតម្លៃទំនិញ។'
        }
      }
    ]
  },
  'stage-15': {
    id: 'stage-15',
    stageNumber: '15',
    category: 'data',
    dataVisualizer: 'class',
    duration: { en: '38 min', km: '៣៨ នាទី' },
    title: {
      en: 'Stage 15: JavaScript Classes',
      km: 'ដំណាក់កាលទី ១៥៖ ថ្នាក់ក្នុង JavaScript (Classes)'
    },
    objectives: {
      en: [
        'Understand Classes as reusable object blueprints, declare classes (declaration & expression), and create instances with `new` and `constructor()`.',
        'Work with instance properties, methods, the `this` keyword, getters/setters, public fields, private fields (`#`), private methods, and static members.',
        'Build class hierarchies using `extends`, `super()`, method overriding, and check object types with `instanceof`.',
        'Decide when to use Composition vs Inheritance and visualize Class-to-Instance 3D relationships live in Three.js.'
      ],
      km: [
        'យល់ពី Class ជាគំរូប្លង់ (Blueprint) សម្រាប់បង្កើត Object ដោយ `new` និង `constructor()` ទាំងទម្រង់ Class Declaration និង Class Expression។',
        'ប្រើ Instance Properties, Methods, ពាក្យគន្លឹះ `this`, Getters/Setters, Public Fields, Private Fields (`#`), Private Methods និង Static Members។',
        'បង្កើតការបន្តពូជ (Inheritance) ដោយ `extends`, `super()`, Method Overriding និងពិនិត្យប្រភេទដោយ `instanceof`។',
        'ដឹងពេលណាគួរប្រើ Composition ធៀបនឹង Inheritance និងមើលទំនាក់ទំនង Class និង Instance ក្នុងឈុត 3D Three.js។'
      ]
    },
    concept: {
      en: 'A JavaScript Class is a clean, readable blueprint for creating multiple objects that share the same structure and behavior. Think of a Class like an architectural house plan: the plan itself is not a house, but you can build many independent houses (instances) from it using the `new` keyword. Inside a class, `constructor()` initializes each new instance, methods define shared actions using `this`, getters/setters control property access, `#` private fields hide internal state, `static` members belong to the class itself, and `extends` + `super()` let a child class inherit and customize a parent class.',
      km: 'Class ក្នុង JavaScript គឺជាប្លង់គំរូ (Blueprint) ស្អាត និងងាយអានសម្រាប់បង្កើត Object ជាច្រើនដែលមានរចនាសម្ព័ន្ធ និងមុខងារដូចគ្នា។ សូមគិតថា Class ដូចជាប្លង់ផ្ទះ៖ ប្លង់មិនមែនជាផ្ទះពិតទេ ប៉ុន្តែអ្នកអាចសង់ផ្ទះឯករាជ្យជាច្រើន (Instances) ចេញពីប្លង់តែមួយដោយពាក្យ `new`។ ក្នុង Class មាន `constructor()` សម្រាប់កំណត់តម្លៃដំបូង, Methods ប្រើ `this`, Getters/Setters, Private Fields (`#`), Static Members និង `extends` + `super()` សម្រាប់ទទួលមរតកលក្ខណៈពី Class មេ។'
    },
    khmerExplanation:
      'បើអ្នកទើបរៀន OOP លើកដំបូង សូមគិតតាម ៣ ជំហានងាយៗ៖ (១) `class ShapeNode` គឺជា «ប្លង់មេ» មិនទាន់ជា Object ពិតទេ។ (២) ពេលអ្នកសរសេរ `new ShapeNode("cubeA", 1.2)` នោះ `constructor()` នឹងរត់ភ្លាម ដើម្បីបង្កើត Object ថ្មីមួយ ហើយ `this` ចង្អុលទៅ Object ថ្មីនោះ។ (៣) បើអ្នកចង់បង្កើត Class កូនដែលមានមុខងារបន្ថែម ត្រូវប្រើ `class AnimatedNode extends ShapeNode` និងហៅ `super(...)` មុនពេលប្រើ `this`។ ចំណែក `#secretKey` ជាទិន្នន័យសម្ងាត់ដែលក្រៅ Class មិនអាចចូលអានផ្ទាល់បានឡើយ។',
    terms: [
      {
        term: 'Class & Instance',
        en: 'A Class is the reusable blueprint; an Instance is an individual object created from that class using `new`.',
        km: 'Class គឺជាប្លង់គំរូ; Instance គឺជា Object នីមួយៗដែលបង្កើតចេញពី Class ដោយប្រើ `new`។'
      },
      {
        term: 'constructor() & this',
        en: '`constructor()` runs automatically on `new` to initialize properties; `this` refers to the newly created or calling instance.',
        km: '`constructor()` រត់ស្វ័យប្រវត្តិពេលហៅ `new` ដើម្បីកំណត់តម្លៃដំបូង; `this` ចង្អុលទៅ Instance ដែលកំពុងបង្កើត ឬហៅ Method។'
      },
      {
        term: 'Getter & Setter',
        en: 'Special `get` and `set` methods that look like normal properties while computing values or validating updates.',
        km: 'Method ពិសេស `get` និង `set` ដែលប្រើដូច Property ធម្មតា ប៉ុន្តែអាចគណនាតម្លៃ ឬផ្ទៀងផ្ទាត់មុនកែប្រែ។'
      },
      {
        term: 'Private Field (#)',
        en: 'A `#`-prefixed field or method truly encapsulated inside the class — accessing it from outside throws a SyntaxError.',
        km: 'Field ឬ Method ដែលផ្តើមដោយ `#` ត្រូវបានការពារក្នុង Class — ការចូលអានផ្ទាល់ពីក្រៅនឹងបង្ក SyntaxError។'
      },
      {
        term: 'Static Member',
        en: 'A property or method marked `static` that lives on the Class itself (e.g. `ShapeNode.totalCreated`), not on instances.',
        km: 'Property ឬ Method ដែលមាន `static` ស្ថិតនៅលើ Class ផ្ទាល់ (ឧ. `ShapeNode.totalCreated`) មិនមែនលើ Instance ទេ។'
      },
      {
        term: 'extends & super()',
        en: '`extends` creates a child class inheriting from a parent; `super()` calls the parent constructor before `this` is used.',
        km: '`extends` បង្កើត Class កូនទទួលមរតកពី Class មេ; `super()` ហៅ Constructor របស់ Class មេមុនពេលប្រើ `this`។'
      }
    ],
    syntax: `class ShapeNode {
  static totalCreated = 0;
  #secretKey;
  constructor(name, scale = 1) {
    this.name = name;
    this.scale = scale;
    this.#secretKey = "KEY-" + (++ShapeNode.totalCreated);
  }
  get label() { return this.name + " (x" + this.scale + ")"; }
  describe() { return this.name + " [" + this.#secretKey + "]"; }
}

class AnimatedNode extends ShapeNode {
  constructor(name, scale, speed) {
    super(name, scale);
    this.speed = speed;
  }
  describe() { return super.describe() + " @ " + this.speed + "x"; }
}`,
    starterCode: `// Stage 15: JavaScript Classes + Live 3D Blueprint Sync
class ShapeNode {
  static totalCreated = 0;
  #secretKey;

  constructor(name, scale = 1) {
    this.name = name;
    this.scale = scale;
    this.#secretKey = "KEY-" + String(++ShapeNode.totalCreated).padStart(3, "0");
  }

  get label() {
    return this.name + " (x" + this.scale + ")";
  }

  describe() {
    return "ShapeNode [" + this.#secretKey + "] " + this.name;
  }
}

class AnimatedNode extends ShapeNode {
  constructor(name, scale, speed) {
    super(name, scale);
    this.speed = speed;
  }

  describe() {
    return super.describe() + " | spin " + this.speed + "x";
  }
}

const cubeA = new ShapeNode("cubeA", 1.2);
const orbB = new AnimatedNode("orbB", 1.0, 3);

console.log(cubeA.label);
console.log(cubeA.describe());
console.log(orbB.describe());
console.log("Total created:", ShapeNode.totalCreated);
console.log("orbB instanceof ShapeNode:", orbB instanceof ShapeNode);

// Sync class hierarchy & instances to the 3D Class Explorer!
sceneAPI.syncClass({
  baseClass: "ShapeNode",
  childClass: "AnimatedNode",
  staticTotalCreated: ShapeNode.totalCreated,
  activeClassName: "AnimatedNode",
  selectedName: "orbB",
  lastAction: "create-child",
  instances: [
    { name: cubeA.name, className: "ShapeNode", isChild: false, scale: cubeA.scale, label: cubeA.label },
    { name: orbB.name, className: "AnimatedNode", isChild: true, scale: orbB.scale, speed: orbB.speed, label: orbB.label }
  ]
});`,
    expectedOutput: `cubeA (x1.2)
ShapeNode [KEY-001] cubeA
ShapeNode [KEY-002] orbB | spin 3x
Total created: 2
orbB instanceof ShapeNode: true`,
    steps: {
      en: [
        'Lines 2–19 define the base class ShapeNode with static property totalCreated, private field #secretKey, constructor, getter label, and method describe().',
        'Lines 21–30 define child class AnimatedNode extends ShapeNode, calling super(name, scale) in its constructor and overriding describe().',
        'Line 32 runs new ShapeNode("cubeA", 1.2) — increments ShapeNode.totalCreated to 1 and stores private KEY-001.',
        'Line 33 runs new AnimatedNode("orbB", 1.0, 3) — super() initializes ShapeNode state (KEY-002), then sets this.speed = 3.',
        'Lines 35–39 log the getter, parent vs overridden describe() outputs, static counter (2), and instanceof check (true).',
        'Lines 42–53 call sceneAPI.syncClass(...) to render the base/child blueprints, inheritance link, and 3D instances in the shared Three.js scene.'
      ],
      km: [
        'ជួរទី ២–១៩ បង្កើត Class មេ ShapeNode ដែលមាន static totalCreated, private field #secretKey, constructor, getter label និង method describe()។',
        'ជួរទី ២១–៣០ បង្កើត Class កូន AnimatedNode extends ShapeNode ដោយហៅ super(name, scale) និង Override method describe()។',
        'ជួរទី ៣២ ហៅ new ShapeNode("cubeA", 1.2) — បង្កើន ShapeNode.totalCreated ជា 1 និងរក្សា KEY-001។',
        'ជួរទី ៣៣ ហៅ new AnimatedNode("orbB", 1.0, 3) — super() កំណត់ទិន្នន័យ Class មេ (KEY-002) រួចកំណត់ this.speed = 3។',
        'ជួរទី ៣៥–៣៩ log getter, លទ្ធផល describe() មេ និងកូន, តម្លៃ static (2) និង instanceof (true)។',
        'ជួរទី ៤២–៥៣ ហៅ sceneAPI.syncClass(...) ដើម្បីបង្ហាញប្លង់ Class មេ/កូន តំណមរតក និង Instance 3D ក្នុងឈុត Three.js។'
      ]
    },
    mistakes: [
      {
        bad: `class Dog { constructor(name) { this.name = name; } }
const d = Dog("Lucky"); // TypeError: Class constructor Dog cannot be invoked without 'new'`,
        good: `const d = new Dog("Lucky"); // Always instantiate classes with 'new'`,
        explanation: {
          en: 'Unlike regular functions, ES6 classes cannot be called without the `new` keyword — forgetting `new` immediately throws a TypeError.',
          km: 'ខុសពី Function ធម្មតា Class មិនអាចហៅដោយគ្មានពាក្យ `new` បានទេ — ការភ្លេច `new` នឹងបង្ក TypeError ភ្លាមៗ។'
        }
      },
      {
        bad: `class Child extends Parent {
  constructor(name, role) {
    this.role = role; // ReferenceError! Must call super() BEFORE using 'this'!
    super(name);
  }
}`,
        good: `class Child extends Parent {
  constructor(name, role) {
    super(name);
    this.role = role;
  }
}`,
        explanation: {
          en: 'In a derived class constructor, you MUST call `super(...)` before reading or assigning `this`, otherwise JavaScript throws a ReferenceError.',
          km: 'ក្នុង Constructor របស់ Class កូន អ្នកត្រូវតែហៅ `super(...)` មុនពេលប្រើ `this` បើមិនដូច្នោះទេនឹងកើត ReferenceError។'
        }
      },
      {
        bad: `class User {
  static count() { return 5; }
}
const u = new User();
u.count(); // TypeError: u.count is not a function!`,
        good: `User.count(); // 5 — Call static methods on the Class, not an instance`,
        explanation: {
          en: 'Static properties and methods belong to the Class itself (`User.count()`), not to individual instances (`u.count()`).',
          km: 'Static Property និង Method ស្ថិតនៅលើ Class ផ្ទាល់ (`User.count()`) មិនមែននៅលើ Instance (`u.count()`) ទេ។'
        }
      },
      {
        bad: `class Vault {
  #pin = 1234;
}
const v = new Vault();
// console.log(v.#pin); // SyntaxError: Private field '#pin' must be declared in an enclosing class`,
        good: `class Vault {
  #pin = 1234;
  verify(guess) { return guess === this.#pin; }
}`,
        explanation: {
          en: 'Private fields (`#pin`) can only be accessed inside the class body where they are declared. Expose safe public methods instead.',
          km: 'Private Field (`#pin`) អាចប្រើបានតែក្នុង Class ដែលប្រកាសវាប៉ុណ្ណោះ។ សូមបង្កើត Method សាធារណៈសុវត្ថិភាពជំនួសវិញ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create a class ShapeNode with constructor(name, scale) and describe(), then a child class AnimatedNode extends ShapeNode with super(name, scale), this.speed = speed, and an overridden describe(). Create two instances, log both descriptions, and call sceneAPI.syncClass(...).',
        km: 'បង្កើត Class ShapeNode ដែលមាន constructor(name, scale) និង describe(), រួចបង្កើត Class កូន AnimatedNode extends ShapeNode ដោយប្រើ super(name, scale), this.speed = speed និង Override describe()។ បង្កើត Instance ពីរ log លទ្ធផល រួចហៅ sceneAPI.syncClass(...)។'
      },
      hint: {
        en: 'In AnimatedNode constructor, call super(name, scale) first, then set this.speed = speed. In describe(), return super.describe() + " @ " + this.speed + "x".',
        km: 'ក្នុង Constructor របស់ AnimatedNode ហៅ super(name, scale) មុន រួចកំណត់ this.speed = speed។ ក្នុង describe() ត្រឡប់ super.describe() + " @ " + this.speed + "x"។'
      },
      starterCode: `class ShapeNode {
  constructor(name, scale = 1) {
    this.name = name;
    this.scale = scale;
  }
  describe() {
    return this.name + " (x" + this.scale + ")";
  }
}

// TODO: create class AnimatedNode extends ShapeNode with speed and overridden describe()

const base = new ShapeNode("box1", 1.5);
console.log(base.describe());`,
      modelSolution: {
        code: `class ShapeNode {
  constructor(name, scale = 1) {
    this.name = name;
    this.scale = scale;
  }
  describe() {
    return this.name + " (x" + this.scale + ")";
  }
}

class AnimatedNode extends ShapeNode {
  constructor(name, scale, speed) {
    super(name, scale);
    this.speed = speed;
  }
  describe() {
    return super.describe() + " @ " + this.speed + "x";
  }
}

const base = new ShapeNode("box1", 1.5);
const mover = new AnimatedNode("orb2", 1.0, 4);
console.log(base.describe());
console.log(mover.describe());

sceneAPI.syncClass({
  baseClass: "ShapeNode",
  childClass: "AnimatedNode",
  staticTotalCreated: 2,
  activeClassName: "AnimatedNode",
  selectedName: "orb2",
  lastAction: "create-child",
  instances: [
    { name: base.name, className: "ShapeNode", isChild: false, scale: base.scale, label: base.describe() },
    { name: mover.name, className: "AnimatedNode", isChild: true, scale: mover.scale, speed: mover.speed, label: mover.describe() }
  ]
});`,
        explanation: {
          en: 'AnimatedNode inherits name and scale via super(name, scale), overrides describe() while reusing super.describe(), and syncs both instances to the 3D Class Explorer.',
          km: 'AnimatedNode ទទួល name និង scale តាម super(name, scale), Override describe() ដោយប្រើ super.describe() និងបញ្ជូន Instance ទាំងពីរទៅ 3D Class Explorer។'
        }
      }
    },
    visual3d: {
      mode: 'class-explorer',
      title: {
        en: '3D Class Blueprint & Instance Explorer',
        km: '3D Class Blueprint & Instance Explorer (ប្លង់ Class និង Instance 3D)'
      },
      caption: {
        en: 'Base and child classes appear as connected blueprint blocks with a static crystal above. Instances spawn below with private # shields, property labels, and emerald override halos on subclass objects.',
        km: 'Class មេ និង Class កូនបង្ហាញជាប្លង់ភ្ជាប់គ្នាដោយមានគ្រីស្តាល់ Static ខាងលើ។ Instance នីមួយៗលេចឡើងខាងក្រោមជាមួយស្លាកទិន្នន័យ ប្រឡោះការពារ # និងរង្វង់ Override។'
      }
    },
    topicGuide: [
      {
        num: '01',
        title: { en: 'What is a Class?', km: '០១. តើ Class ជាអ្វី?' },
        terms: ['blueprint', 'OOP', 'instance'],
        explanation: {
          en: 'A Class is a reusable template (blueprint) for creating objects with consistent properties and methods. Under the hood in JavaScript, classes are clean syntax over prototypes.',
          km: 'Class គឺជាប្លង់គំរូប្រើឡើងវិញបានសម្រាប់បង្កើត Object ដែលមាន Property និង Method ដូចគ្នា។ នៅពីក្រោយឆាក JavaScript Class ប្រើ Prototype។'
        },
        useCase: {
          en: 'Modeling users, products, game characters, or 3D scene nodes cleanly.',
          km: 'បង្កើតគំរូអ្នកប្រើប្រាស់ ផលិតផល តួអង្គហ្គេម ឬ Node ក្នុងឈុត 3D។'
        },
        syntax: `class Car {
  constructor(brand) { this.brand = brand; }
}
const c = new Car("Toyota");
console.log(typeof Car, c.brand);`,
        output: `function Toyota`,
        mistake: {
          bad: `// Thinking a class IS an object instance itself`,
          good: `// A class is the blueprint; call new Car(...) to create actual object instances`
        },
        exercise: {
          en: 'Create a Book class with a title property and instantiate one book.',
          km: 'បង្កើត Class Book ដែលមាន Property title រួចបង្កើត Instance មួយ។'
        }
      },
      {
        num: '02',
        title: { en: 'Class Declaration', km: '០២. ការប្រកាស Class (Class Declaration)' },
        terms: ['class Name {}', 'not hoisted'],
        explanation: {
          en: 'A Class Declaration defines a named class using `class Name { ... }`. Unlike function declarations, classes are NOT hoisted for use before their definition (Temporal Dead Zone).',
          km: 'Class Declaration ប្រកាសឈ្មោះ Class ដោយ `class Name { ... }`។ ខុសពី Function ធម្មតា អ្នកមិនអាចហៅ Class មុនជួរដែលបានប្រកាសវាបានទេ។'
        },
        useCase: {
          en: 'The standard, most readable way to declare reusable classes in ES modules.',
          km: 'វិធីស្តង់ដារ និងងាយអានបំផុតសម្រាប់ប្រកាស Class ក្នុង ES Modules។'
        },
        syntax: `class Player {
  constructor(name) { this.name = name; }
}
console.log(new Player("Dara").name);`,
        output: `Dara`,
        mistake: {
          bad: `const p = new Player("Dara"); // ReferenceError before declaration!
class Player {}`,
          good: `class Player {}
const p = new Player("Dara");`
        },
        exercise: {
          en: 'Declare a class Sensor with a constructor accepting id.',
          km: 'ប្រកាស Class Sensor ដែលមាន Constructor ទទួល id។'
        }
      },
      {
        num: '03',
        title: { en: 'Class Expression', km: '០៣. កន្សោម Class (Class Expression)' },
        terms: ['const C = class {}', 'anonymous class'],
        explanation: {
          en: 'A Class Expression assigns a class to a variable (`const Box = class { ... }`). It can be unnamed or named and passed into functions dynamically.',
          km: 'Class Expression ផ្តល់ Class ទៅឱ្យអថេរ (`const Box = class { ... }`) ហើយអាចបញ្ជូនចូល Function តាមតម្រូវការ។'
        },
        useCase: {
          en: 'Creating dynamic factory helpers or mixins that return a customized class.',
          km: 'បង្កើត Factory Function ឬ Mixin ដែលត្រឡប់ Class ថ្មីតាមលក្ខខណ្ឌ។'
        },
        syntax: `const Tag = class {
  constructor(text) { this.text = text; }
};
console.log(new Tag("ES6").text);`,
        output: `ES6`,
        mistake: {
          bad: `const T = class Inner {}; console.log(Inner); // ReferenceError: Inner is only visible inside the class`,
          good: `const T = class Inner {}; console.log(T.name); // "Inner"`
        },
        exercise: {
          en: 'Assign an unnamed class expression to const Greeter and instantiate it.',
          km: 'បង្កើត Class Expression ដាក់ក្នុង const Greeter រួចបង្កើត Instance មួយ។'
        }
      },
      {
        num: '04',
        title: { en: 'Creating Objects with new', km: '០៤. ការបង្កើត Object ដោយពាក្យ new' },
        terms: ['new operator', 'independent instances'],
        explanation: {
          en: 'Each `new ClassName(...)` call creates a brand-new, independent object in memory, links its prototype to `ClassName.prototype`, runs `constructor()`, and returns the new object.',
          km: 'ការហៅ `new ClassName(...)` នីមួយៗបង្កើត Object ថ្មីដាច់ដោយឡែកក្នុងអង្គចងចាំ ភ្ជាប់ Prototype រត់ `constructor()` និងត្រឡប់ Object នោះ។'
        },
        useCase: {
          en: 'Spawning multiple independent enemies, UI cards, or 3D cubes from one class.',
          km: 'បង្កើតតួអង្គហ្គេម កាត UI ឬគូប 3D ច្រើនដាច់ដោយឡែកពី Class តែមួយ។'
        },
        syntax: `class Point {
  constructor(x, y) { this.x = x; this.y = y; }
}
const p1 = new Point(1, 2);
const p2 = new Point(5, 8);
console.log(p1 !== p2, p1.x, p2.x);`,
        output: `true 1 5`,
        mistake: {
          bad: `const p1 = Point(1, 2); // TypeError: requires 'new'`,
          good: `const p1 = new Point(1, 2);`
        },
        exercise: {
          en: 'Create two Point instances and prove modifying p1.x does not change p2.x.',
          km: 'បង្កើត Point ពីរ ហើយបង្ហាញថាការកែ p1.x មិនប៉ះពាល់ p2.x ទេ។'
        }
      },
      {
        num: '05',
        title: { en: 'The constructor() Method', km: '០៥. វិធីសាស្ត្រ constructor()' },
        terms: ['constructor()', 'initialization', 'default params'],
        explanation: {
          en: '`constructor()` is a special method that runs automatically when `new` creates an object. Use it to accept setup arguments and assign initial properties. A class can have at most one `constructor()`.',
          km: '`constructor()` គឺជា Method ពិសេសដែលរត់ស្វ័យប្រវត្តិពេលប្រើ `new` ដើម្បីទទួលប៉ារ៉ាម៉ែត្រ និងកំណត់តម្លៃដំបូង។ Class មួយមាន `constructor()` តែមួយគត់។'
        },
        useCase: {
          en: 'Validating required arguments and applying default values during object creation.',
          km: 'ផ្ទៀងផ្ទាត់ប៉ារ៉ាម៉ែត្រចាំបាច់ និងដាក់តម្លៃលំនាំដើមពេលបង្កើត Object។'
        },
        syntax: `class Mesh {
  constructor(name, size = 1) {
    this.name = name;
    this.size = size;
  }
}
const m = new Mesh("Cube");
console.log(m.name, m.size);`,
        output: `Cube 1`,
        mistake: {
          bad: `class A { constructor() {} constructor(x) {} } // SyntaxError: only one constructor allowed`,
          good: `class A { constructor(x = 0) { this.x = x; } }`
        },
        exercise: {
          en: 'Add a default parameter color = "indigo" to a Mesh constructor.',
          km: 'បន្ថែមប៉ារ៉ាម៉ែត្រលំនាំដើម color = "indigo" ក្នុង Constructor របស់ Mesh។'
        }
      },
      {
        num: '06',
        title: { en: 'Instance Properties', km: '០៦. លក្ខណៈសម្បត្តិ Instance (Instance Properties)' },
        terms: ['this.prop', 'own properties'],
        explanation: {
          en: 'Instance properties are data stored directly on each object (via `this.prop = value` or public fields). Each instance gets its own separate copy of these values.',
          km: 'Instance Properties គឺជាទិន្នន័យដែលរក្សាផ្ទាល់លើ Object នីមួយៗ (`this.prop = value`)។ Instance នីមួយៗមានតម្លៃផ្ទាល់ខ្លួនដាច់ដោយឡែក។'
        },
        useCase: {
          en: 'Giving each student their own name and score, or each 3D box its own position.',
          km: 'ផ្តល់ឈ្មោះ និងពិន្ទុផ្ទាល់ខ្លួនឱ្យសិស្សម្នាក់ៗ ឬទីតាំងផ្ទាល់ខ្លួនឱ្យគូប 3D នីមួយៗ។'
        },
        syntax: `class Student {
  constructor(name, score) {
    this.name = name;
    this.score = score;
  }
}
const s = new Student("Sophea", 92);
console.log(Object.keys(s), s.score);`,
        output: `["name","score"] 92`,
        mistake: {
          bad: `constructor(name) { name = name; } // Forgot 'this.' so property is never saved!`,
          good: `constructor(name) { this.name = name; }`
        },
        exercise: {
          en: 'Create two Student instances with different scores and log both.',
          km: 'បង្កើត Student ពីរដែលមានពិន្ទុខុសគ្នា រួច log ទាំងពីរ។'
        }
      },
      {
        num: '07',
        title: { en: 'Instance Methods', km: '០៧. វិធីសាស្ត្រ Instance (Instance Methods)' },
        terms: ['methods', 'prototype sharing'],
        explanation: {
          en: 'Instance methods are functions defined inside the class body (without the `function` keyword). They are shared on the class prototype so 1,000 instances reuse one copy of the method in memory.',
          km: 'Instance Methods គឺជា Function ដែលសរសេរក្នុង Class (ដោយមិនបាច់សរសេរពាក្យ `function`) ហើយត្រូវបានចែករំលែកលើ Prototype ដើម្បីសន្សំអង្គចងចាំ។'
        },
        useCase: {
          en: 'Adding reusable behaviors like `greet()`, `move()`, or `calculateTotal()`.',
          km: 'បន្ថែមមុខងារប្រើឡើងវិញដូចជា `greet()`, `move()` ឬ `calculateTotal()`។'
        },
        syntax: `class Counter {
  constructor(start = 0) { this.value = start; }
  inc(step = 1) { this.value += step; return this.value; }
}
const c = new Counter(10);
console.log(c.inc(), c.inc(5));`,
        output: `11 16`,
        mistake: {
          bad: `class Counter { function inc() {} } // SyntaxError: do not write 'function' keyword`,
          good: `class Counter { inc() {} }`
        },
        exercise: {
          en: 'Add a dec() method to Counter that subtracts 1 from this.value.',
          km: 'បន្ថែម Method dec() ទៅ Counter ដើម្បីដក 1 ចេញពី this.value។'
        }
      },
      {
        num: '08',
        title: { en: 'The this Keyword in Classes', km: '០៨. ពាក្យគន្លឹះ this ក្នុង Class' },
        terms: ['this', 'strict mode', 'binding'],
        explanation: {
          en: 'Inside a class method, `this` points to the object on the left side of the dot (`hero.speak()` -> `this` is `hero`). Class bodies always run in strict mode, so detaching a method leaves `this` as `undefined`.',
          km: 'ក្នុង Class Method ពាក្យ `this` ចង្អុលទៅ Object ខាងឆ្វេងសញ្ញាចុច (`hero.speak()`)។ កូដក្នុង Class រត់ក្នុង Strict Mode ជានិច្ច ដូច្នេះបើដក Method ចេញដាច់ នោះ `this` នឹងក្លាយជា `undefined`។'
        },
        useCase: {
          en: 'Understanding why callbacks need `.bind(this)` or arrow wrappers to keep `this` intact.',
          km: 'យល់មូលហេតុដែល Callback ត្រូវការ `.bind(this)` ឬ Arrow Function ដើម្បីរក្សា `this`។'
        },
        syntax: `class Greeter {
  constructor(who) { this.who = who; }
  hi() { return "Hello " + this.who; }
}
const g = new Greeter("JS3D");
const bound = g.hi.bind(g);
console.log(g.hi(), "|", bound());`,
        output: `Hello JS3D | Hello JS3D`,
        mistake: {
          bad: `const detached = g.hi; detached(); // TypeError: cannot read properties of undefined`,
          good: `const bound = g.hi.bind(g); bound(); // Works cleanly`
        },
        exercise: {
          en: 'Call g.hi() directly vs using an arrow wrapper () => g.hi().',
          km: 'សាកល្បងហៅ g.hi() ផ្ទាល់ ធៀបនឹងការប្រើ () => g.hi()។'
        }
      },
      {
        num: '09',
        title: { en: 'Getters (get)', km: '០៩. ការប្រើ Getters (get)' },
        terms: ['get prop()', 'computed property'],
        explanation: {
          en: 'A getter (`get fullName()`) lets you read a computed value like a regular property (`user.fullName`, no parentheses!). It stays automatically up to date whenever underlying properties change.',
          km: 'Getter (`get fullName()`) អនុញ្ញាតឱ្យអានតម្លៃគណនាដូច Property ធម្មតា (`user.fullName` ដោយគ្មានវង់ក្រចក) ហើយវាធ្វើបច្ចុប្បន្នភាពស្វ័យប្រវត្តិ។'
        },
        useCase: {
          en: 'Computing `fullName`, `area`, `formattedPrice`, or derived summaries on read.',
          km: 'គណនា `fullName`, ផ្ទៃក្រឡា `area` ឬតម្លៃសរុបពេលអាន។'
        },
        syntax: `class Rect {
  constructor(w, h) { this.w = w; this.h = h; }
  get area() { return this.w * this.h; }
}
const r = new Rect(4, 5);
console.log(r.area);`,
        output: `20`,
        mistake: {
          bad: `console.log(r.area()); // TypeError: r.area is not a function!`,
          good: `console.log(r.area); // Access getters without ()`
        },
        exercise: {
          en: 'Add a `get perimeter()` getter to Rect returning 2 * (this.w + this.h).',
          km: 'បន្ថែម `get perimeter()` ក្នុង Rect ដែលត្រឡប់ 2 * (this.w + this.h)។'
        }
      },
      {
        num: '10',
        title: { en: 'Setters (set)', km: '១០. ការប្រើ Setters (set)' },
        terms: ['set prop(val)', 'validation'],
        explanation: {
          en: 'A setter (`set price(val)`) intercepts property assignments (`item.price = 25`), allowing you to validate, clamp, or normalize values before storing them in a backing field (like `this._price` or `#price`).',
          km: 'Setter (`set price(val)`) ចាប់យកការកំណត់តម្លៃ (`item.price = 25`) ដើម្បីផ្ទៀងផ្ទាត់ ឬកែសម្រួលមុនរក្សាទុកក្នុង Field ខាងក្នុង។'
        },
        useCase: {
          en: 'Preventing negative prices, empty usernames, or out-of-range 3D scale values.',
          km: 'ការពារកុំឱ្យតម្លៃទំនិញអវិជ្ជមាន ឈ្មោះទទេ ឬទំហំ 3D ខុសដែនកំណត់។'
        },
        syntax: `class Product {
  constructor(price) { this._price = price; }
  get price() { return this._price; }
  set price(v) { if (v >= 0) this._price = v; }
}
const p = new Product(10);
p.price = -5; // ignored
p.price = 25;
console.log(p.price);`,
        output: `25`,
        mistake: {
          bad: `set price(v) { this.price = v; } // Infinite recursion (RangeError)!`,
          good: `set price(v) { this._price = v; } // Store in a backing field or #price`
        },
        exercise: {
          en: 'Write a setter `set age(v)` that only updates `this._age` when v >= 0 and v <= 150.',
          km: 'សរសេរ Setter `set age(v)` ដែលកែ `this._age` តែពេល v >= 0 និង v <= 150។'
        }
      },
      {
        num: '11',
        title: { en: 'Static Methods', km: '១១. វិធីសាស្ត្រ Static (Static Methods)' },
        terms: ['static method()', 'utility helper'],
        explanation: {
          en: 'Static methods are attached to the Class itself (`MathUtils.clamp()`), not to instances. They are ideal for utility helpers or factory constructors like `User.fromJSON(str)`.',
          km: 'Static Methods ភ្ជាប់ទៅ Class ផ្ទាល់ (`MathUtils.clamp()`) មិនមែន Instance ទេ — ល្អសម្រាប់អនុគមន៍ជំនួយ ឬ Factory ដូច `User.fromJSON(str)`។'
        },
        useCase: {
          en: 'Parsing JSON into class instances or comparing two instances of the same class.',
          km: 'បម្លែង JSON ទៅជា Class Instance ឬប្រៀបធៀប Instance ពីរនៃ Class ដដែល។'
        },
        syntax: `class Temp {
  constructor(c) { this.c = c; }
  static fromFahrenheit(f) { return new Temp((f - 32) * 5 / 9); }
}
console.log(Temp.fromFahrenheit(68).c);`,
        output: `20`,
        mistake: {
          bad: `new Temp(0).fromFahrenheit(68); // TypeError: not on instance!`,
          good: `Temp.fromFahrenheit(68); // Call on the Class`
        },
        exercise: {
          en: 'Add a static method `isHot(temp)` returning temp.c >= 30.',
          km: 'បន្ថែម Static Method `isHot(temp)` ដែលត្រឡប់ temp.c >= 30។'
        }
      },
      {
        num: '12',
        title: { en: 'Static Properties', km: '១២. លក្ខណៈសម្បត្តិ Static (Static Properties)' },
        terms: ['static prop = val', 'class-level state'],
        explanation: {
          en: 'Static properties (`static totalCreated = 0;`) store shared class-level constants or counters directly on the Class constructor rather than duplicating them on every instance.',
          km: 'Static Properties (`static totalCreated = 0;`) រក្សាទុកតម្លៃថេរ ឬលេខរាប់រួមនៅលើ Class ផ្ទាល់ ជំនួសឱ្យការចម្លងលើគ្រប់ Instance។'
        },
        useCase: {
          en: 'Counting total created instances, storing default config, or tracking version strings.',
          km: 'រាប់ចំនួន Instance សរុបដែលបានបង្កើត ឬរក្សាការកំណត់លំនាំដើមរបស់ Class។'
        },
        syntax: `class Ticket {
  static count = 0;
  constructor() { this.id = ++Ticket.count; }
}
const t1 = new Ticket();
const t2 = new Ticket();
console.log(t1.id, t2.id, Ticket.count);`,
        output: `1 2 2`,
        mistake: {
          bad: `console.log(t1.count); // undefined — static properties are on Ticket, not t1`,
          good: `console.log(Ticket.count); // 2`
        },
        exercise: {
          en: 'Add `static maxTickets = 100;` to Ticket and log Ticket.maxTickets.',
          km: 'បន្ថែម `static maxTickets = 100;` ទៅ Ticket ហើយ log Ticket.maxTickets។'
        }
      },
      {
        num: '13',
        title: { en: 'Public Class Fields', km: '១៣. Public Class Fields' },
        terms: ['public field', 'declarative default'],
        explanation: {
          en: 'Public fields let you declare default instance properties directly at the top of the class body (`status = "active";`), making a class structure clear at a glance before `constructor()` runs.',
          km: 'Public Fields អនុញ្ញាតឱ្យប្រកាស Property លំនាំដើមផ្ទាល់នៅផ្នែកខាងលើនៃ Class (`status = "active";`) ធ្វើឱ្យងាយមើលរចនាសម្ព័ន្ធ Class។'
        },
        useCase: {
          en: 'Declaring default flags, empty arrays, or initial counters cleanly on every new instance.',
          km: 'ប្រកាសតម្លៃលំនាំដើម Array ទទេ ឬលេខរាប់ដំបូងឱ្យស្អាតលើគ្រប់ Instance ថ្មី។'
        },
        syntax: `class Task {
  done = false;
  constructor(title) { this.title = title; }
}
const t = new Task("Learn Classes");
console.log(t.title, t.done);`,
        output: `Learn Classes false`,
        mistake: {
          bad: `// Putting let/const in front of a class field: let done = false; -> SyntaxError!`,
          good: `done = false; // No let/const/var inside class body`
        },
        exercise: {
          en: 'Add a public field `priority = "normal";` to class Task.',
          km: 'បន្ថែម Public Field `priority = "normal";` ទៅ Class Task។'
        }
      },
      {
        num: '14',
        title: { en: 'Private Fields (#)', km: '១៤. Private Fields (#)' },
        terms: ['#field', 'true encapsulation'],
        explanation: {
          en: 'Prefixing a field with `#` (e.g. `#balance = 0;`) makes it truly private to the class body. External code cannot read, overwrite, or enumerate it via `Object.keys()` or `JSON.stringify()`.',
          km: 'ការដាក់សញ្ញា `#` ពីមុខ Field (ឧ. `#balance = 0;`) ធ្វើឱ្យវាក្លាយជាឯកជនពិតប្រាកដក្នុង Class។ កូដខាងក្រៅមិនអាចអាន កែ ឬមើលឃើញតាម `Object.keys()` ឡើយ។'
        },
        useCase: {
          en: 'Protecting bank account balances, secret API keys, or internal invariant state.',
          km: 'ការពារសមតុល្យគណនីធនាគារ API Key សម្ងាត់ ឬទិន្នន័យស្នូលខាងក្នុង។'
        },
        syntax: `class Wallet {
  #balance = 0;
  deposit(n) { if (n > 0) this.#balance += n; }
  getBalance() { return this.#balance; }
}
const w = new Wallet();
w.deposit(50);
console.log(w.getBalance(), Object.keys(w));`,
        output: `50 []`,
        mistake: {
          bad: `class Wallet { constructor() { this.#balance = 0; } } // SyntaxError: must declare #balance at top of class!`,
          good: `class Wallet { #balance = 0; constructor(init = 0) { this.#balance = init; } }`
        },
        exercise: {
          en: 'Add a `withdraw(n)` method to Wallet that rejects amounts larger than #balance.',
          km: 'បន្ថែម `withdraw(n)` ក្នុង Wallet ដែលបដិសេធចំនួនធំជាង #balance។'
        }
      },
      {
        num: '15',
        title: { en: 'Private Methods (#method)', km: '១៥. Private Methods (#method)' },
        terms: ['#helper()', 'internal logic'],
        explanation: {
          en: 'Just like private fields, methods starting with `#` (`#validate(amount)`) can only be called from inside the class. They keep internal helper logic hidden from your public API.',
          km: 'ដូច Private Field ដែរ Method ដែលផ្តើមដោយ `#` (`#validate(amount)`) អាចហៅបានតែពីក្នុង Class ប៉ុណ្ណោះ ដើម្បីលាក់ Logic ជំនួយខាងក្នុង។'
        },
        useCase: {
          en: 'Hiding internal validation, formatting, or checksum routines from outside callers.',
          km: 'លាក់អនុគមន៍ផ្ទៀងផ្ទាត់ទិន្នន័យ ឬរៀបចំទម្រង់ខាងក្នុងពីអ្នកប្រើខាងក្រៅ។'
        },
        syntax: `class Badge {
  #format(s) { return "[" + s.toUpperCase() + "]"; }
  render(label) { return this.#format(label); }
}
console.log(new Badge().render("vip"));`,
        output: `[VIP]`,
        mistake: {
          bad: `new Badge().#format("vip"); // SyntaxError: cannot call private method externally`,
          good: `new Badge().render("vip"); // Call the public method instead`
        },
        exercise: {
          en: 'Write a private `#isValidAmount(n)` helper inside a class and call it from a public method.',
          km: 'សរសេរ Private Method `#isValidAmount(n)` ក្នុង Class រួចហៅវាពី Public Method។'
        }
      },
      {
        num: '16',
        title: { en: 'Class Inheritance (extends)', km: '១៦. ការបន្តពូជ Class (extends)' },
        terms: ['extends', 'parent & child class'],
        explanation: {
          en: 'The `extends` keyword lets a child class inherit all public properties, getters, setters, methods, and static members from a parent class — avoiding copy-pasted code.',
          km: 'ពាក្យគន្លឹះ `extends` អនុញ្ញាតឱ្យ Class កូនទទួលមរតក Property, Getter, Setter, Method និង Static Member ពី Class មេ ដោយមិនបាច់សរសេរកូដដដែលៗ។'
        },
        useCase: {
          en: 'Building specialized subclasses like `AdminUser extends User` or `ElectricCar extends Car`.',
          km: 'បង្កើត Class កូនឯកទេសដូចជា `AdminUser extends User` ឬ `ElectricCar extends Car`។'
        },
        syntax: `class Animal {
  constructor(name) { this.name = name; }
  eat() { return this.name + " eats"; }
}
class Bird extends Animal {
  fly() { return this.name + " flies"; }
}
const b = new Bird("Kite");
console.log(b.eat(), "|", b.fly());`,
        output: `Kite eats | Kite flies`,
        mistake: {
          bad: `// Trying to extend two classes at once: class C extends A, B {} -> SyntaxError!`,
          good: `// JS supports single inheritance; use Composition for combining multiple behaviors`
        },
        exercise: {
          en: 'Create class Fish extends Animal with a swim() method.',
          km: 'បង្កើត Class Fish extends Animal ដែលមាន Method swim()។'
        }
      },
      {
        num: '17',
        title: { en: 'Calling super() in Child Classes', km: '១៧. ការហៅ super() ក្នុង Class កូន' },
        terms: ['super()', 'parent constructor'],
        explanation: {
          en: 'When a child class defines its own `constructor()`, it MUST call `super(...)` before touching `this`. `super(...)` runs the parent constructor to initialize inherited properties.',
          km: 'ពេល Class កូនមាន `constructor()` ផ្ទាល់ខ្លួន វាត្រូវតែហៅ `super(...)` មុនពេលប្រើ `this` ដើម្បីរត់ Constructor របស់ Class មេ។'
        },
        useCase: {
          en: 'Passing shared fields (name, id) up to the parent while adding subclass-specific fields.',
          km: 'បញ្ជូន Field រួម (name, id) ទៅ Class មេ រួចបន្ថែម Field ពិសេសរបស់ Class កូន។'
        },
        syntax: `class User {
  constructor(name) { this.name = name; }
}
class Admin extends User {
  constructor(name, level) {
    super(name);
    this.level = level;
  }
}
const a = new Admin("Bopha", 3);
console.log(a.name, a.level);`,
        output: `Bopha 3`,
        mistake: {
          bad: `constructor(name, level) { this.level = level; super(name); } // ReferenceError!`,
          good: `constructor(name, level) { super(name); this.level = level; }`
        },
        exercise: {
          en: 'Create class Guest extends User that passes "Guest" to super() by default.',
          km: 'បង្កើត Class Guest extends User ដែលបញ្ជូន "Guest" ទៅ super() ជាលំនាំដើម។'
        }
      },
      {
        num: '18',
        title: { en: 'Method Overriding & super.method()', km: '១៨. Method Overriding និង super.method()' },
        terms: ['override', 'polymorphism', 'super.method()'],
        explanation: {
          en: 'A child class can redefine (override) a parent method with the same name to customize behavior. Inside the override, call `super.methodName()` to reuse and extend the parent logic.',
          km: 'Class កូនអាចសរសេរជាន់ (Override) Method ឈ្មោះដូច Class មេដើម្បីប្តូរឥរិយាបថ ហើយអាចហៅ `super.methodName()` ដើម្បីប្រើលទ្ធផល Class មេបន្ថែម។'
        },
        useCase: {
          en: 'Customizing `describe()`, `speak()`, or `render()` per subclass while sharing common logic.',
          km: 'កែសម្រួល `describe()`, `speak()` ឬ `render()` តាម Class កូននីមួយៗ។'
        },
        syntax: `class Shape {
  info() { return "Shape"; }
}
class Circle extends Shape {
  info() { return super.info() + " -> Circle"; }
}
console.log(new Shape().info(), "|", new Circle().info());`,
        output: `Shape | Shape -> Circle`,
        mistake: {
          bad: `info() { return this.info() + " -> Circle"; } // Infinite recursion!`,
          good: `info() { return super.info() + " -> Circle"; }`
        },
        exercise: {
          en: 'Override speak() in class Cat extends Animal to return this.name + " meows".',
          km: 'Override speak() ក្នុង Class Cat extends Animal ដើម្បីត្រឡប់ this.name + " meows"។'
        }
      },
      {
        num: '19',
        title: { en: 'Checking Types with instanceof', km: '១៩. ការពិនិត្យប្រភេទដោយ instanceof' },
        terms: ['instanceof', 'prototype chain'],
        explanation: {
          en: '`obj instanceof ClassName` checks whether `ClassName.prototype` appears anywhere in `obj`\'s prototype chain. A child instance returns `true` for BOTH its child class and its parent class.',
          km: '`obj instanceof ClassName` ពិនិត្យថា Object នោះជា Instance របស់ Class ឬ Class កូនរបស់វា។ Instance របស់ Class កូនត្រឡប់ `true` សម្រាប់ទាំង Class កូន និង Class មេ។'
        },
        useCase: {
          en: 'Type-checking custom error subclasses or validating expected class instances at runtime.',
          km: 'ពិនិត្យប្រភេទ Error Subclass ឬផ្ទៀងផ្ទាត់ថា Object ជា Instance ត្រឹមត្រូវ។'
        },
        syntax: `class Vehicle {}
class Bike extends Vehicle {}
const b = new Bike();
console.log(b instanceof Bike, b instanceof Vehicle, new Vehicle() instanceof Bike);`,
        output: `true true false`,
        mistake: {
          bad: `typeof b === "Bike" // Always false! typeof an instance is "object"`,
          good: `b instanceof Bike // true`
        },
        exercise: {
          en: 'Check whether `b instanceof Object` is true and explain why.',
          km: 'ពិនិត្យថា `b instanceof Object` ជា true ឬទេ រួចពន្យល់មូលហេតុ។'
        }
      },
      {
        num: '20',
        title: { en: 'Composition vs Inheritance', km: '២០. ការជ្រើសរើស Composition ធៀបនឹង Inheritance' },
        terms: ['is-a vs has-a', 'composition', 'clean architecture'],
        explanation: {
          en: 'Use Inheritance (`extends`) for true "is-a" hierarchies (a Dog is an Animal, max 1–2 levels deep). Prefer Composition ("has-a") when combining flexible capabilities (a Robot HAS a Logger and HAS a Mover).',
          km: 'ប្រើ Inheritance (`extends`) សម្រាប់ទំនាក់ទំនង "ជា" (is-a) ដែលសាមញ្ញ ១–២ ជាន់។ គួរប្រើ Composition ("មាន" / has-a) ពេលចង់ផ្សំមុខងារច្រើនបត់បែនដូចជា Robot មាន Mover និង Logger។'
        },
        useCase: {
          en: 'Avoiding fragile deep inheritance trees in real-world apps and 3D entity systems.',
          km: 'ជៀសវាងការបន្តពូជច្រើនជាន់ស្មុគស្មាញក្នុងកម្មវិធីពិត និងប្រព័ន្ធ 3D។'
        },
        syntax: `class Mover { move(name) { return name + " moves"; } }
class Robot {
  constructor(name, mover) { this.name = name; this.mover = mover; }
  go() { return this.mover.move(this.name); }
}
const bot = new Robot("R2", new Mover());
console.log(bot.go());`,
        output: `R2 moves`,
        mistake: {
          bad: `// Creating 5-level deep chains: A -> B -> C -> D -> E where one parent change breaks everything`,
          good: `// Keep inheritance shallow and inject small helper objects (Composition)`
        },
        exercise: {
          en: 'Decide: is "Car has an Engine" better modeled with Composition or Inheritance?',
          km: 'សម្រេចចិត្ត៖ តើ "រថយន្តមានម៉ាស៊ីន (Car has an Engine)" គួរប្រើ Composition ឬ Inheritance?'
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
  ],
  'stage-13': [
    {
      line: 2,
      code: 'const inventory = new Map([["cube", 12], ["sphere", 8], ["light", 5]]);',
      vars: { 'inventory.size': '3', 'inventory.get("cube")': '12' },
      en: 'Initialize a Map with 3 ordered key-value pairs representing 3D scene items and their stock counts.',
      km: 'បង្កើត Map ដំបូងដែលមានគូ Key-Value ៣ គូតំណាងឱ្យធាតុ 3D និងចំនួនស្តុក។'
    },
    {
      line: 9,
      code: 'inventory.set("cube", 15);',
      vars: { 'inventory.get("cube")': '15', 'inventory.size': '3' },
      en: 'Calling set() on an existing key updates its value in place (12 -> 15) without adding a duplicate entry.',
      km: 'ការហៅ set() លើ Key ដែលមានស្រាប់នឹងកែតម្លៃ (12 -> 15) ដោយមិនបង្កើតធាតុស្ទួនទេ។'
    },
    {
      line: 10,
      code: 'inventory.set("camera", 3);',
      vars: { 'inventory.has("camera")': 'true', 'inventory.size': '4' },
      en: 'Calling set() with a new key appends "camera" => 3 and increments inventory.size to 4.',
      km: 'ការហៅ set() ជាមួយ Key ថ្មីបន្ថែម "camera" => 3 ហើយបង្កើន inventory.size ដល់ 4។'
    },
    {
      line: 14,
      code: 'const uniqueTags = new Set(["js", "3d", "js", "map", "3d", "set"]);',
      vars: { '[...uniqueTags]': '["js","3d","map","set"]', 'uniqueTags.size': '4' },
      en: 'Passing an array with duplicates into new Set() keeps only unique values in first-seen order.',
      km: 'ការបញ្ជូន Array មានតម្លៃស្ទួនចូល new Set() រក្សាទុកតែតម្លៃមិនស្ទួនតាមលំដាប់ឃើញដំបូង។'
    },
    {
      line: 16,
      code: 'console.log("Map size:", inventory.size);',
      vars: { 'inventory.size': '4', 'uniqueTags.size': '4' },
      en: 'Both Map and Set expose .size (not .length) for instant O(1) entry counts.',
      km: 'ទាំង Map និង Set ប្រើ .size (មិនមែន .length) សម្រាប់អានចំនួនធាតុភ្លាមៗ។'
    },
    {
      line: 23,
      code: 'sceneAPI.syncMapSet({ mode: "map", mapEntries: [...inventory.entries()], setValues: [...uniqueTags], highlightKey: "camera" });',
      vars: { '3D Explorer': 'Synced', highlightKey: '"camera"' },
      en: 'syncMapSet() renders connected 3D key-value nodes in the shared Three.js scene and highlights "camera" in gold!',
      km: 'syncMapSet() បង្ហាញ Node 3D ភ្ជាប់គ្នាក្នុងឈុត Three.js រួម ហើយបំភ្លឺ "camera" ពណ៌មាស!'
    }
  ],
  'stage-14': [
    {
      line: 2,
      code: 'let cubeObj = { id: "cubeObj" }; let sphereObj = { id: "sphereObj" }; let lightObj = { id: "lightObj" };',
      vars: { cubeObj: '{ id: "cubeObj" }', sphereObj: '{ id: "sphereObj" }', lightObj: '{ id: "lightObj" }' },
      en: 'Create three live JavaScript objects held by strong local variable references.',
      km: 'បង្កើត Object សកម្មចំនួន ៣ ដែលកាន់ដោយ Strong Reference ក្នុងអថេរ។'
    },
    {
      line: 7,
      code: 'const metadata = new WeakMap(); metadata.set(cubeObj, "owner: Dara");',
      vars: { 'metadata.has(cubeObj)': 'true', 'metadata.get(cubeObj)': '"owner: Dara"' },
      en: 'WeakMap attaches private metadata to each object key without adding any properties to the objects themselves.',
      km: 'WeakMap ភ្ជាប់ Metadata ឯកជនទៅ Object Key នីមួយៗដោយមិនបន្ថែម Property លើ Object ដើម។'
    },
    {
      line: 13,
      code: 'const initialized = new WeakSet(); initialized.add(cubeObj); initialized.add(sphereObj);',
      vars: { 'initialized.has(cubeObj)': 'true', 'initialized.has(lightObj)': 'false' },
      en: 'WeakSet tracks unique object membership (cubeObj and sphereObj) using weak references.',
      km: 'WeakSet តាមដានសមាជិកភាព Object (cubeObj និង sphereObj) ដោយប្រើ Weak Reference។'
    },
    {
      line: 17,
      code: 'console.log("Has cubeObj meta:", metadata.has(cubeObj));',
      vars: { 'metadata.has(cubeObj)': 'true', 'initialized.has(sphereObj)': 'true' },
      en: 'Look up WeakMap entries and WeakSet membership directly using the exact object references (note: no .size or loop).',
      km: 'ពិនិត្យទិន្នន័យ WeakMap និង WeakSet ផ្ទាល់តាម Object Reference (គ្មាន .size ឬ Loop ទេ)។'
    },
    {
      line: 23,
      code: 'lightObj = null;',
      vars: { lightObj: 'null (GC-eligible)', GC: 'nondeterministic' },
      en: 'Releasing the last strong reference makes the former lightObj eligible for Garbage Collection; the JS engine decides when to reclaim it.',
      km: 'ការដក Strong Reference ចុងក្រោយធ្វើឱ្យ lightObj ក្លាយជា Eligible សម្រាប់ Garbage Collection ដែល JS Engine សម្រេចពេលសម្អាតដោយស្វ័យប្រវត្តិ។'
    },
    {
      line: 27,
      code: 'sceneAPI.syncWeakCollection({ mode: "weakmap", items: [...], highlightName: "cubeObj" });',
      vars: { '3D Explorer': 'Synced', highlightName: '"cubeObj"' },
      en: 'syncWeakCollection() renders live 3D object nodes, WeakMap links, and fades the GC-eligible lightObj node in the shared Three.js scene!',
      km: 'syncWeakCollection() បង្ហាញ Node 3D នៃ Object References, តំណ WeakMap និងធ្វើឱ្យ Node lightObj រសាយពណ៌ក្នុងឈុត Three.js!'
    }
  ],
  'stage-15': [
    {
      line: 2,
      code: 'class ShapeNode { static totalCreated = 0; #secretKey; ... }',
      vars: { 'ShapeNode.totalCreated': '0', '#secretKey': 'private field' },
      en: 'Define the base class blueprint ShapeNode with a static counter, private #secretKey, constructor, getter, and describe() method.',
      km: 'បង្កើតប្លង់ Class មេ ShapeNode ដែលមាន static counter, private #secretKey, constructor, getter និង describe()។'
    },
    {
      line: 21,
      code: 'class AnimatedNode extends ShapeNode { constructor(name, scale, speed) { super(name, scale); this.speed = speed; } }',
      vars: { inheritance: 'AnimatedNode -> ShapeNode', override: 'describe()' },
      en: 'Define child class AnimatedNode extending ShapeNode, delegating shared setup to super(name, scale) and overriding describe().',
      km: 'បង្កើត Class កូន AnimatedNode extends ShapeNode ដោយហៅ super(name, scale) និង Override describe()។'
    },
    {
      line: 32,
      code: 'const cubeA = new ShapeNode("cubeA", 1.2);',
      vars: { 'cubeA.label': '"cubeA (x1.2)"', 'ShapeNode.totalCreated': '1' },
      en: 'Instantiate cubeA with `new`: constructor binds `this`, assigns #secretKey = "KEY-001", and increments ShapeNode.totalCreated to 1.',
      km: 'បង្កើត cubeA ដោយ `new`៖ constructor កំណត់ `this`, រក្សា #secretKey = "KEY-001" និងបង្កើន ShapeNode.totalCreated ជា 1។'
    },
    {
      line: 33,
      code: 'const orbB = new AnimatedNode("orbB", 1.0, 3);',
      vars: { 'orbB.speed': '3', 'ShapeNode.totalCreated': '2' },
      en: 'Instantiate orbB: super("orbB", 1.0) runs ShapeNode constructor first (KEY-002), then child sets this.speed = 3.',
      km: 'បង្កើត orbB៖ super("orbB", 1.0) រត់ Constructor មេមុន (KEY-002) រួច Class កូនកំណត់ this.speed = 3។'
    },
    {
      line: 37,
      code: 'console.log(orbB.describe()); console.log("orbB instanceof ShapeNode:", orbB instanceof ShapeNode);',
      vars: { 'orbB.describe()': '"ShapeNode [KEY-002] orbB | spin 3x"', instanceof: 'true' },
      en: 'orbB.describe() executes the overridden method (calling super.describe()), and instanceof confirms orbB inherits from ShapeNode.',
      km: 'orbB.describe() រត់ Method ដែលបាន Override (ហៅ super.describe()) ហើយ instanceof បញ្ជាក់ថា orbB ទទួលមរតកពី ShapeNode។'
    },
    {
      line: 42,
      code: 'sceneAPI.syncClass({ baseClass: "ShapeNode", childClass: "AnimatedNode", instances: [...] });',
      vars: { '3D Explorer': 'Synced', instances: '2 (cubeA, orbB)' },
      en: 'syncClass() renders the parent/child class blueprints, static crystal, inheritance link, and 3D instance nodes in the shared Three.js scene!',
      km: 'syncClass() បង្ហាញប្លង់ Class មេ/កូន គ្រីស្តាល់ Static តំណមរតក និង Instance 3D ក្នុងឈុត Three.js!'
    }
  ]
};

export const LESSONS_STAGE_11_15 = LESSONS;
export const VISUAL_STEPS_STAGE_11_15 = VISUAL_STEPS;
