/**
 * Phase 4.2 — DOM & Browser Track Complete Lesson Module (12 Stages)
 * Lazy-loaded via js/data/lessons-registry.js ('dom-01-12').
 * Stages: dom-stage-01 through dom-stage-12.
 */

export const LESSONS_DOM_01_12 = {
  'dom-stage-01': {
    id: 'dom-stage-01',
    stageNumber: '01',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '25 min', km: '២៥ នាទី' },
    title: { en: 'DOM 01: DOM Fundamentals', km: 'DOM 01៖ មូលដ្ឋានគ្រឹះនៃ DOM' },
    objectives: {
      en: [
        'Explain what the Document Object Model (DOM) is and how browsers turn HTML text into a live tree of JavaScript objects.',
        'Distinguish between Document, Element, and Text nodes inside the DOM hierarchy.',
        'Inspect parent-child relationships in both the 2D DOM Tree Explorer and the shared 3D DOM Tree view.'
      ],
      km: [
        'ពន្យល់ពី Document Object Model (DOM) និងរបៀបដែល Browser បំប្លែង HTML ទៅជាដើមឈើ Object ក្នុង JavaScript។',
        'បែងចែករវាង Document node, Element node និង Text node ក្នុងរចនាសម្ព័ន្ធ DOM។',
        'ពិនិត្យទំនាក់ទំនង Parent-Child ក្នុង DOM Tree Explorer 2D និងឈុត 3D រួម។'
      ]
    },
    concept: {
      en: 'When a browser loads an HTML page, it parses every tag into a live tree of objects called the **DOM (Document Object Model)**. The root is `document`, followed by `<html>`, `<body>`, and every nested element. Because the DOM is made of live JavaScript objects, changing a node immediately updates what the user sees on screen.',
      km: 'ពេល Browser ផ្ទុកទំព័រ HTML វាបំប្លែង Tag នីមួយៗទៅជាដើមឈើ Object រស់ហៅថា **DOM (Document Object Model)**។ ឬសគល់គឺ `document` បន្ទាប់មក `<html>`, `<body>` និងធាតុខាងក្នុងទាំងអស់។ ការកែប្រែ Node ក្នុង JavaScript នឹងអាប់ដេតអេក្រង់ភ្លាមៗ។'
    },
    khmerExplanation:
      'សូមគិតថា HTML ជាប្លង់ផ្ទះលើក្រដាស ចំណែក **DOM** ជាផ្ទះពិតដែលសង់រួចក្នុង Browser។ JavaScript មិនអាចកែក្រដាសដើមបានទេ ប៉ុន្តែអាចកែ **DOM** (បន្ថែម លុប ឬប្តូរពណ៌បន្ទប់) ឱ្យអ្នកប្រើឃើញភ្លាមៗ!',
    terms: [
      { term: 'DOM Tree', en: 'The live hierarchical tree of nodes created by the browser from HTML.', km: 'ដើមឈើ Node ដែល Browser បង្កើតពីកូដ HTML។' },
      { term: 'document', en: 'The global root entry point representing the entire web page.', km: 'ចំណុចចាប់ផ្តើមមេតំណាងឱ្យទំព័រវេបទាំងមូល។' },
      { term: 'Element Node', en: 'A node representing an HTML tag such as `<div>`, `<p>`, or `<button>`.', km: 'Node ដែលតំណាងឱ្យ Tag HTML ដូចជា `<div>`, `<p>` ឬ `<button>`។' },
      { term: 'Text Node', en: 'A leaf node holding the plain text inside an element.', km: 'Node ផ្ទុកអត្ថបទធម្មតានៅខាងក្នុងធាតុ HTML។' }
    ],
    syntax: `// Every HTML tag becomes a live JS object node in the DOM tree
const domTree = {
  tag: "div",
  id: "app",
  children: [
    { tag: "h1", text: "Hello DOM" },
    { tag: "p", text: "Live tree" }
  ]
};
console.log(domTree.children.length);`,
    steps: {
      en: [
        'Browser downloads and parses HTML markup into a live DOM tree.',
        'Each tag becomes an Element node; its inner words become Text nodes.',
        'JavaScript reads and updates nodes through the global `document` object.'
      ],
      km: [
        'Browser ទាញយក និងបំប្លែង HTML ទៅជាដើមឈើ DOM។',
        'Tag នីមួយៗក្លាយជា Element node ហើយអក្សរខាងក្នុងជា Text node។',
        'JavaScript អាន និងកែ Node តាមរយៈ `document`។'
      ]
    },
    visual3d: {
      mode: 'dom-tree',
      title: { en: '3D DOM Tree Explorer', km: 'ឈុត 3D រុករកដើមឈើ DOM' },
      caption: { en: 'Parent container (#app) connected to child Element nodes in 3D space.', km: 'ធាតុមេ (#app) ភ្ជាប់ទៅកាន់ធាតុកូន Element nodes ក្នុងលំហ 3D។' }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'HTML vs Live DOM Tree', km: 'HTML ទល់នឹង DOM Tree រស់' },
        terms: ['DOM', 'Node', 'Live Tree'],
        explanation: {
          en: 'HTML is static source text; the DOM is the live in-memory object tree that JavaScript inspects and mutates.',
          km: 'HTML ជាអត្ថបទស្ទាទិក ចំណែក DOM ជាដើមឈើ Object រស់ក្នុង RAM ដែល JavaScript អាចកែប្រែបាន។'
        },
        useCase: { en: 'Updating UI badges, modals, and live counters without reloading the page.', km: 'អាប់ដេត UI, Modal និង Counter ដោយមិនផ្ទុកទំព័រឡើងវិញ។' },
        syntax: `const appNode = { tag: "div", id: "app", children: [{ tag: "h2", text: "Studio" }, { tag: "button", text: "Run" }] };
console.log("Root:", appNode.tag + "#" + appNode.id);
console.log("Child count:", appNode.children.length);`,
        output: `Root: div#app
Child count: 2`,
        mistake: {
          bad: '// Thinking View Source shows JavaScript DOM changes',
          good: '// Use Browser DevTools Elements panel to inspect the live DOM'
        },
        exercise: { en: 'What is the difference between an Element node and a Text node?', km: 'តើ Element node និង Text node ខុសគ្នាដូចម្តេច?' }
      }
    ],
    starterCode: `// DOM 01: Inspecting a DOM Tree structure & syncing to 3D
const nodes = [
  { id: "n1", tag: "h2", className: "title", text: "JS3D Studio", highlight: true },
  { id: "n2", tag: "p", className: "desc", text: "Live DOM Tree", highlight: false },
  { id: "n3", tag: "button", className: "btn", text: "Start", highlight: false }
];

console.log("Root: #app");
console.log("Children:", nodes.map((n) => "<" + n.tag + ">").join(", "));

sceneAPI.syncDom({ mode: "tree", nodes, log: ["Rendered 3 DOM child nodes"] });`,
    expectedOutput: `Root: #app
Children: <h2>, <p>, <button>`,
    mistakes: [
      {
        title: { en: 'Running DOM scripts before HTML is parsed', km: 'ដំណើរការស្គ្រីប DOM មុនពេល HTML ផ្ទុកចប់' },
        wrong: `<script src="app.js"></script> <!-- inside <head> without defer -->`,
        right: `<script type="module" src="app.js"></script> <!-- deferred automatically -->`,
        explanation: {
          en: 'Module scripts (`type="module"`) and `defer` scripts wait until the HTML DOM is parsed so elements exist when your code runs.',
          km: 'ស្គ្រីប `type="module"` ឬ `defer` រង់ចាំ HTML បំប្លែងចប់សិន ទើបមិនជួប Error ពេលរកធាតុ។'
        }
      }
    ],
    exercise: {
      prompt: {
        en: 'Create a `nodes` array with 4 child elements (`header`, `nav`, `main`, `footer`), log `"Nodes: 4"`, and sync them to 3D with `sceneAPI.syncDom({ mode: "tree", nodes })`.',
        km: 'បង្កើត Array `nodes` មាន ៤ ធាតុ (`header`, `nav`, `main`, `footer`), បង្ហាញ `"Nodes: 4"` រួចបញ្ជូនទៅ 3D ដោយ `sceneAPI.syncDom({ mode: "tree", nodes })`។'
      },
      hint: { en: 'Each object needs `{ id, tag, className, text }`.', km: 'Object នីមួយៗត្រូវមាន `{ id, tag, className, text }`។' },
      starterCode: `const nodes = [];
console.log("Nodes:", nodes.length);`,
      modelSolution: {
        code: `const nodes = [
  { id: "h", tag: "header", className: "top", text: "Header", highlight: true },
  { id: "n", tag: "nav", className: "menu", text: "Nav", highlight: false },
  { id: "m", tag: "main", className: "body", text: "Main", highlight: false },
  { id: "f", tag: "footer", className: "foot", text: "Footer", highlight: false }
];
console.log("Nodes:", nodes.length);
sceneAPI.syncDom({ mode: "tree", nodes, log: ["Synced 4 semantic DOM nodes"] });`,
        output: `Nodes: 4`,
        explanation: { en: 'Builds a 4-node semantic layout tree and visualizes it in the shared 3D DOM Explorer.', km: 'បង្កើតដើមឈើ ៤ ធាតុ និងបង្ហាញក្នុងឈុត 3D DOM Explorer។' }
      }
    }
  },

  'dom-stage-02': {
    id: 'dom-stage-02',
    stageNumber: '02',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'DOM 02: Selecting HTML Elements', km: 'DOM 02៖ ការជ្រើសរើសធាតុ HTML' },
    objectives: {
      en: [
        'Select single elements with `document.getElementById()` and `document.querySelector()`.',
        'Select multiple elements with `document.querySelectorAll()` and convert NodeLists to Arrays.',
        'Handle `null` safely when a selector matches no element.'
      ],
      km: [
        'ជ្រើសធាតុតែមួយដោយ `document.getElementById()` និង `document.querySelector()`។',
        'ជ្រើសធាតុច្រើនដោយ `document.querySelectorAll()` និងបម្លែង NodeList ទៅ Array។',
        'ការពារកំហុស `null` ពេល Selector រកមិនឃើញធាតុ។'
      ]
    },
    concept: {
      en: '`document.querySelector(cssSelector)` returns the **first** matching element (or `null`), while `document.querySelectorAll(cssSelector)` returns a static **NodeList** of all matches. Always guard against `null` before reading properties.',
      km: '`document.querySelector(cssSelector)` ត្រឡប់ធាតុដំបូងដែលត្រូវគ្នា (ឬ `null`) ចំណែក `document.querySelectorAll()` ត្រឡប់ **NodeList** នៃធាតុទាំងអស់។ ត្រូវពិនិត្យ `null` មុនប្រើជានិច្ច។'
    },
    khmerExplanation:
      'ប្រើ `querySelector(".btn")` ពេលចង់បានប៊ូតុងដំបូងតែមួយ និង `querySelectorAll(".btn")` ពេលចង់បានប៊ូតុងទាំងអស់។ បើរកមិនឃើញ `querySelector` ត្រឡប់ `null` ដូច្នេះត្រូវពិនិត្យ `if (el)` សិន!',
    terms: [
      { term: 'querySelector()', en: 'Returns the first Element matching a CSS selector, or `null`.', km: 'ត្រឡប់ធាតុដំបូងដែលត្រូវនឹង CSS selector ឬ `null`។' },
      { term: 'querySelectorAll()', en: 'Returns a static `NodeList` of all matching elements.', km: 'ត្រឡប់ `NodeList` នៃធាតុទាំងអស់ដែលត្រូវគ្នា។' },
      { term: 'getElementById()', en: 'Fast lookup by exact `id` string (no `#` prefix).', km: 'ស្វែងរកលឿនតាម `id` ដោយមិនបាច់ដាក់សញ្ញា `#`។' },
      { term: 'NodeList', en: 'Array-like collection supporting `.forEach()` and `[...list]`.', km: 'បណ្តុំស្រដៀង Array ដែលគាំទ្រ `.forEach()` និង `[...list]`។' }
    ],
    syntax: `// CSS selector matching
const el = document.querySelector("#app .btn-primary");
const allBtns = document.querySelectorAll("button");
if (el) console.log(el.textContent);`,
    steps: {
      en: [
        'Use `#id` for unique IDs, `.class` for classes, and `tag` for element types.',
        'Check `if (!el) return;` to prevent `TypeError: Cannot read properties of null`.',
        'Use `querySelectorAll()` + `.forEach()` or `[...nodeList].map()` for collections.'
      ],
      km: [
        'ប្រើ `#id` សម្រាប់ ID, `.class` សម្រាប់ Class និងឈ្មោះ Tag សម្រាប់ធាតុ។',
        'ពិនិត្យ `if (!el) return;` ដើម្បីការពារ Error ពេលគ្មានធាតុ។',
        'ប្រើ `querySelectorAll()` ជាមួយ `.forEach()` ឬ `[...nodeList]`។'
      ]
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'querySelector vs querySelectorAll', km: 'querySelector ទល់នឹង querySelectorAll' },
        terms: ['Selector', 'Null Check', 'NodeList'],
        explanation: {
          en: '`querySelector` stops at the first match; `querySelectorAll` returns every match in document order.',
          km: '`querySelector` ឈប់ត្រឹមធាតុដំបូង ចំណែក `querySelectorAll` ប្រមូលធាតុទាំងអស់តាមលំដាប់។'
        },
        useCase: { en: 'Selecting all `.card` items to bind click handlers or filter visibility.', km: 'ជ្រើស `.card` ទាំងអស់ដើម្បីច្រោះ ឬភ្ជាប់ព្រឹត្តិការណ៍។' },
        syntax: `const items = [
  { tag: "button", className: "btn-primary", text: "Save" },
  { tag: "button", className: "btn-secondary", text: "Cancel" },
  { tag: "button", className: "btn-primary", text: "Publish" }
];
const first = items.find((el) => el.className === "btn-primary");
const allPrimary = items.filter((el) => el.className === "btn-primary");
console.log("First:", first.text, "| Total:", allPrimary.length);`,
        output: `First: Save | Total: 2`,
        mistake: {
          bad: 'document.getElementById("#header"); // returns null because of extra #!',
          good: 'document.getElementById("header"); // or document.querySelector("#header")'
        },
        exercise: { en: 'Why does `getElementById("#menu")` return `null`?', km: 'ហេតុអ្វី `getElementById("#menu")` ត្រឡប់ `null`?' }
      }
    ],
    starterCode: `const elements = [
  { id: "title", tag: "h1", className: "hero" },
  { id: "cta", tag: "button", className: "btn-primary" },
  { id: "help", tag: "button", className: "btn-primary" }
];
const matched = elements.filter((e) => e.className === "btn-primary");
console.log("Matched .btn-primary:", matched.map((e) => "#" + e.id).join(", "));`,
    expectedOutput: `Matched .btn-primary: #cta, #help`,
    mistakes: [
      {
        title: { en: 'Forgetting null checks after querySelector()', km: 'ភ្លេចពិនិត្យ null ក្រោយហៅ querySelector()' },
        wrong: `document.querySelector(".missing").textContent = "Hi";`,
        right: `const el = document.querySelector(".missing");\nif (el) el.textContent = "Hi";`,
        explanation: { en: 'Always verify the element exists before reading or setting properties.', km: 'ត្រូវពិនិត្យថាធាតុមានពិតសិនមុនកែប្រែ។' }
      }
    ],
    exercise: {
      prompt: {
        en: 'Filter `elements` for all `tag === "li"` items and log `"Found 2 list items"`.',
        km: 'ច្រោះ `elements` យកតែ `tag === "li"` ហើយបង្ហាញ `"Found 2 list items"`។'
      },
      hint: { en: 'Use `elements.filter((el) => el.tag === "li").length`.', km: 'ប្រើ `elements.filter((el) => el.tag === "li").length`។' },
      starterCode: `const elements = [{ tag: "ul" }, { tag: "li" }, { tag: "li" }];
console.log("Found 0 list items");`,
      modelSolution: {
        code: `const elements = [{ tag: "ul" }, { tag: "li" }, { tag: "li" }];
const count = elements.filter((el) => el.tag === "li").length;
console.log("Found " + count + " list items");`,
        output: `Found 2 list items`,
        explanation: { en: 'Mirrors `document.querySelectorAll("li").length`.', km: 'ដូចគ្នានឹង `document.querySelectorAll("li").length`។' }
      }
    }
  },

  'dom-stage-03': {
    id: 'dom-stage-03',
    stageNumber: '03',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'DOM 03: DOM Traversal', km: 'DOM 03៖ ការដើរក្នុងដើមឈើ DOM' },
    objectives: {
      en: [
        'Move up, down, and sideways in the DOM with `parentElement`, `children`, `nextElementSibling`, and `closest()`.',
        'Understand why element-only properties (`children`) beat whitespace-sensitive `childNodes`.'
      ],
      km: [
        'ដើរឡើង ចុះ និងឆ្វេងស្តាំក្នុង DOM ដោយ `parentElement`, `children`, `nextElementSibling` និង `closest()`។',
        'យល់ពីមូលហេតុដែល `children` ងាយស្រួលជាង `childNodes`។'
      ]
    },
    concept: {
      en: 'Instead of re-querying the whole document, **DOM Traversal** walks relative to an existing element: `el.parentElement` goes up, `el.children` goes down, `el.nextElementSibling` moves sideways, and `el.closest(".card")` finds the nearest matching ancestor.',
      km: 'ជំនួសឱ្យការស្វែងរកពីដើម **DOM Traversal** ដើរផ្ទាល់ពីធាតុបច្ចុប្បន្ន៖ `parentElement` ឡើងលើ, `children` ចុះក្រោម, `nextElementSibling` ទៅធាតុបន្ទាប់ និង `closest(".card")` រកធាតុមេដែលត្រូវគ្នា។'
    },
    khmerExplanation:
      'ប្រើ `children` និង `nextElementSibling` ជំនួស `childNodes` និង `nextSibling` ព្រោះវាជួយរំលងចន្លោះដកឃ្លា (whitespace text nodes) ដោយស្វ័យប្រវត្តិ!',
    terms: [
      { term: 'parentElement', en: 'Direct parent Element node above the current node.', km: 'ធាតុមេផ្ទាល់នៅពីលើ Node បច្ចុប្បន្ន។' },
      { term: 'children', en: 'Only child Element nodes (ignoring whitespace text nodes).', km: 'ធាតុកូន Element សុទ្ធ (មិនរាប់ចន្លោះដកឃ្លា)។' },
      { term: 'closest(selector)', en: 'Walks up ancestors (including self) to find the first match.', km: 'ដើរឡើងលើរកធាតុមេដំបូងដែលត្រូវនឹង selector។' },
      { term: 'nextElementSibling', en: 'The next sibling Element under the same parent.', km: 'ធាតុបន្ទាប់ដែលនៅក្រោមធាតុមេដូចគ្នា។' }
    ],
    syntax: `const card = button.closest(".card");
const title = card ? card.firstElementChild : null;`,
    steps: {
      en: ['Start from an event target or selected element.', 'Use `.closest()` to reach the enclosing component.', 'Use `.children` or `.nextElementSibling` to inspect peers.'],
      km: ['ចាប់ផ្តើមពីធាតុដែលចុច ឬជ្រើស។', 'ប្រើ `.closest()` ដើម្បីរក Component មេ។', 'ប្រើ `.children` ឬ `.nextElementSibling` ដើម្បីពិនិត្យធាតុជិតខាង។']
    },
    visual3d: {
      mode: 'dom-tree',
      title: { en: '3D Parent-Child Traversal', km: 'ការដើរ Parent-Child ក្នុង 3D' },
      caption: { en: 'Follow parent-to-child links across the 3D DOM hierarchy.', km: 'តាមដានតំណភ្ជាប់ Parent-Child ក្នុងដើមឈើ DOM 3D។' }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Walking Up with closest()', km: 'ដើរឡើងលើដោយ closest()' },
        terms: ['closest()', 'parentElement', 'Sibling'],
        explanation: {
          en: '`el.closest(".card")` stays resilient even if you add an extra `<span>` wrapper inside a button.',
          km: '`el.closest(".card")` នៅតែដំណើរការត្រឹមត្រូវ ទោះបីអ្នកបន្ថែម `<span>` ក្នុងប៊ូតុងក៏ដោយ។'
        },
        useCase: { en: 'Finding which product card owns a clicked "Delete" icon.', km: 'រកកាតផលិតផលដែលជាម្ចាស់ប៊ូតុងលុប។' },
        syntax: `const tree = { tag: "section", className: "card", children: [{ tag: "h3", text: "Item 1" }, { tag: "button", text: "Delete" }] };
console.log("Parent:", tree.tag + "." + tree.className);
console.log("First child:", tree.children[0].text, "| Next:", tree.children[1].text);`,
        output: `Parent: section.card
First child: Item 1 | Next: Delete`,
        mistake: { bad: 'btn.parentElement.parentElement // fragile if HTML nesting changes!', good: 'btn.closest(".card") // resilient semantic lookup' },
        exercise: { en: 'Why is `closest(".card")` safer than `parentElement.parentElement`?', km: 'ហេតុអ្វី `closest(".card")` សុវត្ថិភាពជាង `parentElement.parentElement`?' }
      }
    ],
    starterCode: `const siblings = [
  { id: "n1", tag: "h3", className: "heading", text: "Card Title", highlight: false },
  { id: "n2", tag: "p", className: "copy", text: "Card Body", highlight: true },
  { id: "n3", tag: "button", className: "action", text: "Open", highlight: false }
];
const idx = 1;
console.log("Prev:", siblings[idx - 1].tag, "| Current:", siblings[idx].tag, "| Next:", siblings[idx + 1].tag);
sceneAPI.syncDom({ mode: "tree", nodes: siblings, log: ["Traversed prev -> current -> next sibling"] });`,
    expectedOutput: `Prev: h3 | Current: p | Next: button`,
    mistakes: [
      {
        title: { en: 'Using childNodes when you only want HTML elements', km: 'ប្រើ childNodes ពេលចង់បានតែធាតុ HTML' },
        wrong: `list.childNodes.length // includes newline/space text nodes!`,
        right: `list.children.length // counts only Element nodes`,
        explanation: { en: '`childNodes` includes formatting whitespace and comments; `children` only returns HTML elements.', km: '`childNodes` រាប់ទាំងចន្លោះដកឃ្លា និង comment ចំណែក `children` រាប់តែធាតុ HTML។' }
      }
    ],
    exercise: {
      prompt: { en: 'Log the first and last child tags of `nodes` and sync to 3D via `sceneAPI.syncDom`.', km: 'បង្ហាញ Tag កូនដំបូង និងចុងក្រោយនៃ `nodes` រួចបញ្ជូនទៅ 3D។' },
      hint: { en: 'Access `nodes[0].tag` and `nodes[nodes.length - 1].tag`.', km: 'ប្រើ `nodes[0].tag` និង `nodes[nodes.length - 1].tag`។' },
      starterCode: `const nodes = [{ id: "a", tag: "h2", className: "t", text: "Top" }, { id: "b", tag: "footer", className: "f", text: "End" }];
console.log("First / Last:");`,
      modelSolution: {
        code: `const nodes = [{ id: "a", tag: "h2", className: "t", text: "Top", highlight: true }, { id: "b", tag: "footer", className: "f", text: "End", highlight: true }];
console.log("First / Last:", nodes[0].tag, "/", nodes[nodes.length - 1].tag);
sceneAPI.syncDom({ mode: "tree", nodes, log: ["Highlighted first & last children"] });`,
        output: `First / Last: h2 / footer`,
        explanation: { en: 'Demonstrates `firstElementChild` and `lastElementChild` traversal.', km: 'បង្ហាញការដើរទៅ `firstElementChild` និង `lastElementChild`។' }
      }
    }
  },

  'dom-stage-04': {
    id: 'dom-stage-04',
    stageNumber: '04',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'DOM 04: Changing HTML & Text', km: 'DOM 04៖ ការផ្លាស់ប្តូរ HTML និងអត្ថបទ' },
    objectives: {
      en: ['Choose safely between `textContent`, `innerText`, and `innerHTML`.', 'Prevent Cross-Site Scripting (XSS) by escaping or using `textContent` for user input.'],
      km: ['ជ្រើសរើសប្រើ `textContent`, `innerText` និង `innerHTML` ឱ្យត្រឹមត្រូវ។', 'ការពារ Cross-Site Scripting (XSS) ដោយប្រើ `textContent` សម្រាប់ទិន្នន័យអ្នកប្រើ។']
    },
    concept: {
      en: '`textContent` sets plain text fast and safely (HTML tags are shown literally, never executed). `innerHTML` parses HTML markup — powerful for trusted templates, but **dangerous** with untrusted user input because it enables XSS.',
      km: '`textContent` កំណត់អត្ថបទធម្មតាលឿន និងសុវត្ថិភាព (មិនដំណើរការ Tag HTML)។ `innerHTML` បំប្លែងកូដ HTML — ដូច្នេះ**ហាម**ដាក់ទិន្នន័យអ្នកប្រើផ្ទាល់ចូល `innerHTML` ដើម្បីការពារ XSS។'
    },
    khmerExplanation:
      'ច្បាប់មាស៖ បើបង្ហាញឈ្មោះ ឬសាររបស់អ្នកប្រើ ត្រូវប្រើ **`textContent`** ជានិច្ច! កុំដាក់ទិន្នន័យអ្នកប្រើផ្ទាល់ចូល `innerHTML` ឡើយ។',
    terms: [
      { term: 'textContent', en: 'Fast, XSS-safe property for reading/writing raw text.', km: 'លក្ខណៈសុវត្ថិភាព និងលឿនសម្រាប់អាន/សរសេរអត្ថបទធម្មតា។' },
      { term: 'innerHTML', en: 'Parses and replaces HTML markup inside an element.', km: 'បំប្លែង និងជំនួសកូដ HTML ខាងក្នុងធាតុ។' },
      { term: 'XSS', en: 'Cross-Site Scripting attack caused by injecting unsanitized HTML/JS.', km: 'ការវាយប្រហារ XSS កើតឡើងពេលដាក់ HTML/JS មិនបានសម្អាតចូលទំព័រ។' }
    ],
    syntax: `// Safe:
titleEl.textContent = userInput;
// Unsafe if userInput is untrusted:
// titleEl.innerHTML = userInput;`,
    steps: {
      en: ['Default to `textContent` for dynamic strings.', 'Escape `<`, `>`, `&`, `"` before inserting into HTML templates.', 'Use `setAttribute()` / `dataset` for attributes.'],
      km: ['ប្រើ `textContent` ជាជម្រើសដំបូង។', 'បំប្លែង `<`, `>`, `&`, `"` មុនដាក់ក្នុង HTML template។', 'ប្រើ `setAttribute()` / `dataset` សម្រាប់ Attribute។']
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Escaping Untrusted Text Safely', km: 'ការការពារអត្ថបទពី XSS' },
        terms: ['escapeHtml', 'textContent', 'XSS'],
        explanation: { en: 'Escaping `<` and `>` turns script tags into harmless display text.', km: 'ការបំប្លែង `<` និង `>` ធ្វើឱ្យ `<script>` ក្លាយជាអត្ថបទធម្មតាគ្មានគ្រោះថ្នាក់។' },
        useCase: { en: 'Rendering chat messages, comments, or search queries safely.', km: 'បង្ហាញសារជជែក ឬពាក្យស្វែងរកដោយសុវត្ថិភាព។' },
        syntax: `function escapeHtml(str) {
  return str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
console.log(escapeHtml("<script>alert(1)</script>"));`,
        output: `&lt;script&gt;alert(1)&lt;/script&gt;`,
        mistake: { bad: 'box.innerHTML = commentInput.value;', good: 'box.textContent = commentInput.value;' },
        exercise: { en: 'Why is `textContent` both faster and safer than `innerHTML` for plain text?', km: 'ហេតុអ្វី `textContent` លឿន និងសុវត្ថិភាពជាង `innerHTML`?' }
      }
    ],
    starterCode: `const rawInput = "<b>Hello</b>";
const safe = rawInput.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
console.log("Escaped:", safe);`,
    expectedOutput: `Escaped: &lt;b&gt;Hello&lt;/b&gt;`,
    mistakes: [
      {
        title: { en: 'Using innerHTML with user-provided strings', km: 'ប្រើ innerHTML ជាមួយទិន្នន័យអ្នកប្រើ' },
        wrong: `greeting.innerHTML = "Hi " + name;`,
        right: `greeting.textContent = "Hi " + name;`,
        explanation: { en: 'Avoids executing malicious `<img onerror=...>` or `<script>` payloads.', km: 'ការពារមិនឱ្យកូដអាក្រក់ដំណើរការក្នុង Browser។' }
      }
    ],
    exercise: {
      prompt: { en: 'Write `formatSafeBadge(label)` that trims `label` and escapes `<` and `>` characters.', km: 'សរសេរ `formatSafeBadge(label)` កាត់ចន្លោះ និងបំប្លែង `<` និង `>`។' },
      hint: { en: 'Chain `.trim().replaceAll("<", "&lt;").replaceAll(">", "&gt;")`.', km: 'ប្រើ `.trim().replaceAll("<", "&lt;").replaceAll(">", "&gt;")`។' },
      starterCode: `function formatSafeBadge(label) { return label; }
console.log(formatSafeBadge(" <em>Pro</em> "));`,
      modelSolution: {
        code: `function formatSafeBadge(label) {
  return String(label).trim().replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
console.log(formatSafeBadge(" <em>Pro</em> "));`,
        output: `&lt;em&gt;Pro&lt;/em&gt;`,
        explanation: { en: 'Sanitizes user strings before rendering inside HTML templates.', km: 'សម្អាតអត្ថបទមុនបង្ហាញក្នុង HTML។' }
      }
    }
  },

  'dom-stage-05': {
    id: 'dom-stage-05',
    stageNumber: '05',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'DOM 05: CSS Manipulation', km: 'DOM 05៖ ការគ្រប់គ្រងរចនាប័ទ្ម CSS' },
    objectives: {
      en: ['Toggle UI states cleanly with `element.classList.add/remove/toggle/contains`.', 'Update dynamic CSS custom properties (`--var`) and read resolved styles with `getComputedStyle()`.'],
      km: ['ប្តូរស្ថានភាព UI ដោយ `element.classList.add/remove/toggle/contains`។', 'អាប់ដេត CSS variables (`--var`) និងអានរចនាប័ទ្មពិតដោយ `getComputedStyle()`។']
    },
    concept: {
      en: 'Keep styling rules in CSS and toggle semantic classes via `el.classList` from JavaScript. Reserve `el.style.setProperty("--accent", value)` for truly dynamic values like slider coordinates or theme tokens.',
      km: 'រក្សាច្បាប់រចនាប័ទ្មក្នុង CSS ហើយប្រើ `el.classList` ក្នុង JavaScript ដើម្បីបើក/បិទ Class។ ប្រើ `style.setProperty("--var", value)` សម្រាប់តម្លៃថាមវន្ត។'
    },
    khmerExplanation:
      'ប្រើ `classList.toggle("active")` ស្អាត និងងាយថែទាំជាងការសរសេរ `el.style.color`, `el.style.background` ច្រើនបន្ទាត់!',
    terms: [
      { term: 'classList', en: 'DOMTokenList providing `add`, `remove`, `toggle`, and `contains`.', km: 'ឧបករណ៍គ្រប់គ្រង Class ដោយ `add`, `remove`, `toggle`, `contains`។' },
      { term: 'CSS Custom Property', en: 'Dynamic `--variable` updated via `style.setProperty()`.', km: 'អថេរ CSS `--variable` ដែលកែបានពី JavaScript។' },
      { term: 'getComputedStyle()', en: 'Reads the final browser-computed CSS values of an element.', km: 'អានតម្លៃ CSS ចុងក្រោយដែល Browser បានគណនា។' }
    ],
    syntax: `card.classList.toggle("is-active");
document.documentElement.style.setProperty("--accent", "#6366f1");`,
    steps: {
      en: ['Define visual states in CSS classes.', 'Toggle classes with `classList.toggle(name, force)`.', 'Use CSS variables for continuous numeric values.'],
      km: ['កំណត់រចនាប័ទ្មក្នុង CSS classes។', 'ប្រើ `classList.toggle(name, force)`។', 'ប្រើ CSS variables សម្រាប់តម្លៃលេខថាមវន្ត។']
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Managing Classes with classList', km: 'គ្រប់គ្រង Class ដោយ classList' },
        terms: ['classList.add', 'classList.toggle', 'classList.contains'],
        explanation: { en: '`classList` avoids overwriting unrelated classes on an element.', km: '`classList` មិនលុប Class ផ្សេងទៀតដែលមានស្រាប់លើធាតុទេ។' },
        useCase: { en: 'Dark/Light theme switches, active tabs, and modal open states.', km: 'ប្តូរ Dark/Light theme, Tab សកម្ម និង Modal។' },
        syntax: `const classes = new Set(["card"]);
classes.add("is-active");
classes.delete("hidden");
console.log("Classes:", [...classes].join(" "));
console.log("Has active:", classes.has("is-active"));`,
        output: `Classes: card is-active
Has active: true`,
        mistake: { bad: 'el.className = "active"; // wipes out existing classes like "card btn"!', good: 'el.classList.add("active"); // preserves all other classes' },
        exercise: { en: 'Why is `el.classList.add("open")` safer than `el.className = "open"`?', km: 'ហេតុអ្វី `el.classList.add("open")` ល្អជាង `el.className = "open"`?' }
      }
    ],
    starterCode: `const classSet = new Set(["btn", "btn-sm"]);
classSet.add("active");
console.log("Active:", classSet.has("active"), "| List:", [...classSet].join(" "));`,
    expectedOutput: `Active: true | List: btn btn-sm active`,
    mistakes: [
      {
        title: { en: 'Overwriting className instead of using classList', km: 'ជំនួស className ទាំងមូលជំនួស classList' },
        wrong: `btn.className = "selected";`,
        right: `btn.classList.add("selected");`,
        explanation: { en: 'Preserves layout and component classes.', km: 'រក្សា Class រចនាប័ទ្មដើមទាំងអស់។' }
      }
    ],
    exercise: {
      prompt: { en: 'Toggle `"dark"` into `classes = new Set(["app"])` and log `"Theme classes: app dark"`.', km: 'បន្ថែម `"dark"` ចូល `classes = new Set(["app"])` ហើយបង្ហាញ `"Theme classes: app dark"`។' },
      hint: { en: 'Add `"dark"` if absent, delete if present.', km: 'បន្ថែម `"dark"` បើគ្មាន ឬលុបបើមាន។' },
      starterCode: `const classes = new Set(["app"]);
console.log("Theme classes:", [...classes].join(" "));`,
      modelSolution: {
        code: `const classes = new Set(["app"]);
if (classes.has("dark")) classes.delete("dark"); else classes.add("dark");
console.log("Theme classes:", [...classes].join(" "));`,
        output: `Theme classes: app dark`,
        explanation: { en: 'Models `document.documentElement.classList.toggle("dark")`.', km: 'ដូចគ្នានឹង `document.documentElement.classList.toggle("dark")`។' }
      }
    }
  },

  'dom-stage-06': {
    id: 'dom-stage-06',
    stageNumber: '06',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'DOM 06: DOM Events', km: 'DOM 06៖ DOM Events' },
    objectives: {
      en: ['Attach multiple handlers cleanly with `addEventListener(type, fn)` and remove them with `removeEventListener()`.', 'Read `event.type`, `event.target`, `event.key`, and call `event.preventDefault()`.'],
      km: ['ភ្ជាប់ Handler ច្រើនដោយ `addEventListener()` និងដកចេញដោយ `removeEventListener()`។', 'អាន `event.type`, `event.target`, `event.key` និងប្រើ `event.preventDefault()`។']
    },
    concept: {
      en: 'DOM Events let JavaScript react to user actions (`click`, `input`, `keydown`, `submit`). `addEventListener()` supports multiple listeners on the same element and passes an **Event object** describing what happened.',
      km: 'DOM Events ឱ្យ JavaScript ឆ្លើយតបនឹងសកម្មភាពអ្នកប្រើ (`click`, `input`, `keydown`, `submit`)។ `addEventListener()` គាំទ្រ Listener ច្រើន និងបញ្ជូន **Event object**។'
    },
    khmerExplanation:
      'ប្រើ `addEventListener("click", fn)` ជំនួស `onclick = fn` ព្រោះវាអាចភ្ជាប់អនុគមន៍ច្រើនព្រមគ្នា និងងាយដកចេញពេលបិទ Component!',
    terms: [
      { term: 'addEventListener()', en: 'Registers a callback for a named event type.', km: 'ចុះឈ្មោះ Callback សម្រាប់ប្រភេទ Event មួយ។' },
      { term: 'Event Object', en: 'Contains `type`, `target`, `currentTarget`, `key`, and `preventDefault()`.', km: 'Object ផ្ទុកព័ត៌មាន `type`, `target`, `currentTarget`, `key`។' },
      { term: 'preventDefault()', en: 'Cancels the browser default behavior (like form reload).', km: 'ទប់ស្កាត់ឥរិយាបថលំនាំដើមរបស់ Browser (ដូចជា reload ទំព័រ)។' }
    ],
    syntax: `btn.addEventListener("click", (event) => {
  console.log(event.type, event.target.tagName);
});`,
    steps: {
      en: ['Select the interactive element.', 'Pass a function reference (NOT `fn()`) to `addEventListener`.', 'Clean up listeners with `removeEventListener` or `{ once: true }` when appropriate.'],
      km: ['ជ្រើសធាតុអន្តរកម្ម។', 'បញ្ជូនឈ្មោះ Function (កុំដាក់ `()`) ទៅ `addEventListener`។', 'ដក Listener ពេលលែងប្រើដើម្បីការពារ Memory Leak។']
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Passing Handler References Properly', km: 'ការបញ្ជូន Handler ឱ្យត្រឹមត្រូវ' },
        terms: ['Callback Reference', 'Event Object'],
        explanation: { en: 'Pass `handleClick`, never `handleClick()` (which invokes immediately instead of on click).', km: 'បញ្ជូន `handleClick` កុំសរសេរ `handleClick()` ព្រោះវានឹងដំណើរការភ្លាមៗ។' },
        useCase: { en: 'Handling keyboard shortcuts (`Enter`, `Escape`) and button clicks.', km: 'គ្រប់គ្រងផ្លូវកាត់ក្ដារចុច (`Enter`, `Escape`) និងការចុចប៊ូតុង។' },
        syntax: `function onKey(event) {
  return event.key === "Escape" ? "close-modal" : "ignore";
}
console.log(onKey({ type: "keydown", key: "Escape" }));
console.log(onKey({ type: "keydown", key: "a" }));`,
        output: `close-modal
ignore`,
        mistake: { bad: 'btn.addEventListener("click", handleClick()); // invokes immediately!', good: 'btn.addEventListener("click", handleClick); // invokes on click' },
        exercise: { en: 'What happens if you accidentally add `()` after the callback in `addEventListener`?', km: 'តើមានអ្វីកើតឡើងបើអ្នកដាក់ `()` ក្រោយឈ្មោះ Callback ក្នុង `addEventListener`?' }
      }
    ],
    starterCode: `const listeners = [];
function addListener(type, fn) { listeners.push({ type, fn }); }
function dispatch(event) { listeners.filter((l) => l.type === event.type).forEach((l) => l.fn(event)); }

addListener("click", (e) => console.log("Clicked:", e.target));
dispatch({ type: "click", target: "button#save" });`,
    expectedOutput: `Clicked: button#save`,
    mistakes: [
      {
        title: { en: 'Invoking the listener immediately during registration', km: 'ហៅ Listener ដំណើរការភ្លាមពេលចុះឈ្មោះ' },
        wrong: `btn.addEventListener("click", saveData());`,
        right: `btn.addEventListener("click", saveData);`,
        explanation: { en: 'Pass the function reference so the browser invokes it when the event fires.', km: 'បញ្ជូនឈ្មោះ Function ដើម្បីឱ្យ Browser ហៅវាពេលអ្នកប្រើចុច។' }
      }
    ],
    exercise: {
      prompt: { en: 'Register a `"keydown"` handler that logs `"Submit"` when `e.key === "Enter"`.', km: 'ចុះឈ្មោះ `"keydown"` handler ដែលបង្ហាញ `"Submit"` ពេល `e.key === "Enter"`។' },
      hint: { en: 'Check `if (e.key === "Enter") console.log("Submit");`.', km: 'ពិនិត្យ `if (e.key === "Enter") console.log("Submit");`។' },
      starterCode: `function handleKey(e) {}
handleKey({ key: "Enter" });`,
      modelSolution: {
        code: `function handleKey(e) {
  if (e.key === "Enter") console.log("Submit");
}
handleKey({ key: "Enter" });`,
        output: `Submit`,
        explanation: { en: 'Reacts selectively to the Enter key on keyboard events.', km: 'ឆ្លើយតបចំពោះតែគ្រាប់ចុច Enter។' }
      }
    }
  },

  'dom-stage-07': {
    id: 'dom-stage-07',
    stageNumber: '07',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'DOM 07: Event Bubbling & Event Delegation', km: 'DOM 07៖ Event Bubbling និង Event Delegation' },
    objectives: {
      en: ['Trace the 3 event phases: Capturing -> Target -> Bubbling.', 'Attach ONE delegated listener on a parent container instead of 100 child listeners.'],
      km: ['តាមដានដំណាក់កាល ៣ នៃ Event៖ Capturing -> Target -> Bubbling។', 'ប្រើ Event Delegation ដោយភ្ជាប់ Listener តែមួយលើធាតុមេជំនួសឱ្យ ១០០ លើធាតុកូន។']
    },
    concept: {
      en: 'When you click a nested `<button>`, the event travels down (**Capturing**), fires on the button (**Target**), and bubbles up through its ancestors (**Bubbling**). **Event Delegation** attaches a single listener to a parent list and checks `event.target.closest("button")` — saving memory and automatically supporting dynamically added items!',
      km: 'ពេលចុច `<button>` ព្រឹត្តិការណ៍ចុះពីលើ (**Capturing**), ដល់ប៊ូតុង (**Target**) រួចឡើងលើវិញ (**Bubbling**)។ **Event Delegation** ភ្ជាប់ Listener តែមួយលើធាតុមេ ហើយពិនិត្យ `event.target.closest("button")` ជួយសន្សំ RAM និងដំណើរការសម្រាប់ធាតុបន្ថែមថ្មីដោយស្វ័យប្រវត្តិ!'
    },
    khmerExplanation:
      'ជំនួសឱ្យការដាក់ `addEventListener` លើកាត ១០០ ដាច់ដោយឡែក ដាក់ **Listener តែមួយ** លើធាតុមេ `#list` ហើយប្រើ `e.target.closest(".delete-btn")` ដើម្បីដឹងថាអ្នកប្រើចុចប៊ូតុងណា!',
    terms: [
      { term: 'Event Bubbling', en: 'Event propagates upward from target to `document`.', km: 'ព្រឹត្តិការណ៍ហូរឡើងលើពី Target ទៅកាន់ `document`។' },
      { term: 'Event Capturing', en: 'Downward phase from `document` to target before bubbling.', km: 'ដំណាក់កាលចុះពី `document` ទៅ Target មុន Bubbling។' },
      { term: 'Event Delegation', en: 'Single parent listener handling events for many child elements.', km: 'Listener តែមួយលើធាតុមេសម្រាប់គ្រប់គ្រងធាតុកូនទាំងអស់។' },
      { term: 'stopPropagation()', en: 'Stops the event from bubbling to parent listeners.', km: 'បញ្ឈប់មិនឱ្យព្រឹត្តិការណ៍ហូរឡើងទៅធាតុមេ។' }
    ],
    syntax: `list.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-id]");
  if (!btn) return;
  console.log("Clicked item:", btn.dataset.id);
});`,
    steps: {
      en: ['Event captures down to target.', 'Target handler fires.', 'Event bubbles up unless `stopPropagation()` is called.', 'Delegated parent checks `target.closest(selector)`.'],
      km: ['Event ចុះតាម Capturing។', 'Target ដំណើរការ។', 'Event ឡើងលើតាម Bubbling លុះត្រាហៅ `stopPropagation()`។', 'ធាតុមេពិនិត្យ `target.closest(selector)`។']
    },
    visual3d: {
      mode: 'dom-events',
      title: { en: '3D Event Propagation Flow', km: 'លំហូរ Event Propagation ក្នុង 3D' },
      caption: { en: 'Observe target and bubbling flow across parent-child 3D nodes.', km: 'មើលលំហូរ Target និង Bubbling រវាង Node មេ និងកូនក្នុង 3D។' }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Bubbling & Delegation Pattern', km: 'គំរូ Bubbling និង Event Delegation' },
        terms: ['target', 'currentTarget', 'closest()'],
        explanation: { en: '`event.target` is what was clicked; `event.currentTarget` is the parent element holding the listener.', km: '`event.target` ជាធាតុដែលចុចផ្ទាល់ ចំណែក `event.currentTarget` ជាធាតុមេដែលកាន់ Listener។' },
        useCase: { en: 'Todo lists, tables, and dynamic sidebar menus.', km: 'បញ្ជីការងារ Todo, តារាង និងម៉ឺនុយ Sidebar។' },
        syntax: `const phases = ["1. Capture (document -> #app)", "2. Target (<button>)", "3. Bubble (<button> -> #app)"];
console.log(phases.join(" | "));`,
        output: `1. Capture (document -> #app) | 2. Target (<button>) | 3. Bubble (<button> -> #app)`,
        mistake: { bad: '// Attaching 500 individual click listeners inside a loop', good: '// Attach 1 delegated listener on the parent container' },
        exercise: { en: 'What is the difference between `event.target` and `event.currentTarget`?', km: 'តើ `event.target` និង `event.currentTarget` ខុសគ្នាដូចម្តេច?' }
      }
    ],
    starterCode: `const phases = ["capture", "target", "bubble"];
console.log("Flow:", phases.join(" -> "));
sceneAPI.syncDom({ mode: "events", eventPhase: "bubble", log: ["Event bubbled to #app-parent"] });`,
    expectedOutput: `Flow: capture -> target -> bubble`,
    mistakes: [
      {
        title: { en: 'Checking event.target.tagName directly when a button contains an icon', km: 'ពិនិត្យ event.target.tagName ផ្ទាល់ពេលក្នុងប៊ូតុងមាន Icon' },
        wrong: `if (e.target.tagName === "BUTTON") ... // misses clicks on inner <span>!`,
        right: `const btn = e.target.closest("button"); if (btn) ...`,
        explanation: { en: '`closest("button")` matches whether the user clicked the button text or an inner icon.', km: '`closest("button")` ចាប់បានទាំងការចុចលើអក្សរ និង Icon ខាងក្នុងប៊ូតុង។' }
      }
    ],
    exercise: {
      prompt: { en: 'Write `routeDelegatedClick(target)` that returns `"action:" + target.action` if `target.action` exists, else `"ignored"`.', km: 'សរសេរ `routeDelegatedClick(target)` ត្រឡប់ `"action:" + target.action` បើមាន ឬ `"ignored"`។' },
      hint: { en: 'Guard `if (!target || !target.action) return "ignored";`.', km: 'ពិនិត្យ `if (!target || !target.action) return "ignored";`។' },
      starterCode: `function routeDelegatedClick(target) { return "ignored"; }
console.log(routeDelegatedClick({ action: "delete" }), "|", routeDelegatedClick({}));`,
      modelSolution: {
        code: `function routeDelegatedClick(target) {
  if (!target || !target.action) return "ignored";
  return "action:" + target.action;
}
console.log(routeDelegatedClick({ action: "delete" }), "|", routeDelegatedClick({}));`,
        output: `action:delete | ignored`,
        explanation: { en: 'Filters delegated clicks cleanly to only actionable controls.', km: 'ច្រោះការចុចក្នុង Event Delegation យកតែប៊ូតុងដែលមានសកម្មភាព។' }
      }
    }
  },

  'dom-stage-08': {
    id: 'dom-stage-08',
    stageNumber: '08',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'DOM 08: Forms & Validation', km: 'DOM 08៖ ទម្រង់ HTML និងការផ្ទៀងផ្ទាត់' },
    objectives: {
      en: ['Handle `submit` events with `event.preventDefault()` to avoid full page reloads.', 'Read fields cleanly with `new FormData(form)` and validate inputs before submission.'],
      km: ['គ្រប់គ្រង `submit` ដោយ `event.preventDefault()` ដើម្បីកុំឱ្យទំព័រ Reload។', 'អានទិន្នន័យដោយ `new FormData(form)` និងផ្ទៀងផ្ទាត់មុនបញ្ជូន។']
    },
    concept: {
      en: 'HTML forms naturally submit and reload the page. Calling `event.preventDefault()` inside the `submit` listener lets JavaScript read inputs via `FormData`, trim whitespace, validate rules, and display clear inline feedback.',
      km: 'ទម្រង់ HTML ធម្មតានឹង Reload ទំព័រពេលចុច Submit។ ការហៅ `event.preventDefault()` ឱ្យ JavaScript អានទិន្នន័យតាម `FormData`, ផ្ទៀងផ្ទាត់ និងបង្ហាញសារជូនដំណឹងលើអេក្រង់។'
    },
    khmerExplanation:
      'កុំភ្លេច `event.preventDefault()` ក្នុង `form.addEventListener("submit", ...)` ហើយត្រូវប្រើ `.trim()` លើអត្ថបទជានិច្ចដើម្បីកុំឱ្យអ្នកប្រើបញ្ចូលតែចន្លោះដកឃ្លា!',
    terms: [
      { term: 'submit Event', en: 'Fires when the user clicks Submit or presses Enter inside a form.', km: 'ដំណើរការពេលចុចប៊ូតុង Submit ឬចុច Enter ក្នុងទម្រង់។' },
      { term: 'FormData', en: 'Built-in API that reads all named form inputs as key-value pairs.', km: 'API សម្រាប់អានទិន្នន័យពីគ្រប់ Input ក្នុងទម្រង់។' },
      { term: 'Validation', en: 'Checking required fields, formats, and lengths before saving.', km: 'ការផ្ទៀងផ្ទាត់ទិន្នន័យមុនពេលរក្សាទុក ឬផ្ញើទៅ Server។' }
    ],
    syntax: `form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
});`,
    steps: {
      en: ['Listen to `submit` on the `<form>` (not just `click` on the button).', 'Call `e.preventDefault()`.', 'Trim & validate every field and show clear error messages.'],
      km: ['ស្តាប់ `submit` លើ `<form>`។', 'ហៅ `e.preventDefault()`។', 'កាត់ចន្លោះ `.trim()` និងផ្ទៀងផ្ទាត់គ្រប់ប្រអប់។']
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Trimming & Validating Form Fields', km: 'ការកាត់ចន្លោះ និងផ្ទៀងផ្ទាត់ទម្រង់' },
        terms: ['trim()', 'email check', 'errors array'],
        explanation: { en: 'Collecting all validation errors into an array lets users fix every issue at once.', km: 'ការប្រមូលកំហុសទាំងអស់ជា Array ជួយឱ្យអ្នកប្រើកែបានម្តងទាំងអស់។' },
        useCase: { en: 'Login, signup, and profile forms.', km: 'ទម្រង់ចូលគណនី ចុះឈ្មោះ និងកែប្រវត្តិរូប។' },
        syntax: `function validateForm({ name, email }) {
  const errors = [];
  if (!String(name || "").trim()) errors.push("Name required");
  if (!String(email || "").includes("@")) errors.push("Valid email required");
  return { valid: errors.length === 0, errors };
}
console.log(JSON.stringify(validateForm({ name: "Dara", email: "dara@js3d.dev" })));
console.log(JSON.stringify(validateForm({ name: "  ", email: "bad" })));`,
        output: `{"valid":true,"errors":[]}
{"valid":false,"errors":["Name required","Valid email required"]}`,
        mistake: { bad: 'submitBtn.addEventListener("click", ...) // misses Enter key submissions!', good: 'form.addEventListener("submit", (e) => { e.preventDefault(); ... })' },
        exercise: { en: 'Why should you listen to `submit` on `<form>` rather than `click` on the Submit button?', km: 'ហេតុអ្វីគួរស្តាប់ `submit` លើ `<form>` ជំនួស `click` លើប៊ូតុង?' }
      }
    ],
    starterCode: `const input = { name: "  Sophea  ", age: 21 };
const cleanName = input.name.trim();
console.log("Clean:", cleanName, "| Valid age:", input.age >= 13);`,
    expectedOutput: `Clean: Sophea | Valid age: true`,
    mistakes: [
      {
        title: { en: 'Forgetting e.preventDefault() on form submit', km: 'ភ្លេចហៅ e.preventDefault() ពេល submit ទម្រង់' },
        wrong: `form.addEventListener("submit", () => save());`,
        right: `form.addEventListener("submit", (e) => { e.preventDefault(); save(); });`,
        explanation: { en: 'Without `preventDefault()`, the browser reloads the page and wipes your JS state.', km: 'បើគ្មាន `preventDefault()` Browser នឹងផ្ទុកទំព័រឡើងវិញ។' }
      }
    ],
    exercise: {
      prompt: { en: 'Validate `password` length >= 8 and log `"Strong"` or `"Too short"`.', km: 'ផ្ទៀងផ្ទាត់ `password` ប្រវែង >= 8 ហើយបង្ហាញ `"Strong"` ឬ `"Too short"`។' },
      hint: { en: 'Check `password.trim().length >= 8`.', km: 'ពិនិត្យ `password.trim().length >= 8`។' },
      starterCode: `const password = "js3d2026";
console.log("Too short");`,
      modelSolution: {
        code: `const password = "js3d2026";
console.log(password.trim().length >= 8 ? "Strong" : "Too short");`,
        output: `Strong`,
        explanation: { en: 'Enforces minimum password length after trimming whitespace.', km: 'ផ្ទៀងផ្ទាត់ប្រវែងពាក្យសម្ងាត់អប្បបរមា ៨ តួអក្សរ។' }
      }
    }
  },

  'dom-stage-09': {
    id: 'dom-stage-09',
    stageNumber: '09',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'DOM 09: Creating & Removing Elements', km: 'DOM 09៖ ការបង្កើត និងលុបធាតុ HTML' },
    objectives: {
      en: ['Create elements with `document.createElement()`, set safe `textContent`, and insert via `append()` or `prepend()`.', 'Batch multiple insertions with `DocumentFragment` and remove nodes cleanly with `el.remove()`.'],
      km: ['បង្កើតធាតុដោយ `document.createElement()`, កំណត់ `textContent` និងបញ្ចូលដោយ `append()`។', 'បញ្ចូលធាតុច្រើនព្រមគ្នាដោយ `DocumentFragment` និងលុបដោយ `el.remove()`។']
    },
    concept: {
      en: 'Dynamic UIs build elements in memory using `document.createElement(tag)`, configure attributes and `textContent`, batch them into a `DocumentFragment` to avoid repeated layout reflows, and insert them once with `parent.append(fragment)`. Removing a node is a single `node.remove()` call.',
      km: 'UI ថាមវន្តបង្កើតធាតុក្នុង RAM ដោយ `document.createElement(tag)`, ប្រមូលចូល `DocumentFragment` ដើម្បីកាត់បន្ថយ reflow ហើយបញ្ចូលម្តងដោយ `parent.append(fragment)`។ ការលុបប្រើ `node.remove()`។'
    },
    khmerExplanation:
      'ពេលបង្កើតធាតុ ១០០ ក្នុងរង្វិលជុំ ដាក់វាចូល **`DocumentFragment`** សិន រួច `append()` ម្តងគត់ ដើម្បីឱ្យ Browser គូរអេក្រង់តែ ១ ដង លឿន និងរលូន!',
    terms: [
      { term: 'createElement()', en: 'Creates a new detached Element node in memory.', km: 'បង្កើត Element node ថ្មីក្នុងអង្គចងចាំ។' },
      { term: 'DocumentFragment', en: 'Lightweight off-DOM container for batching insertions with 1 reflow.', km: 'កុងតឺន័រស្រាលសម្រាប់ប្រមូលធាតុច្រើនបញ្ចូលក្នុង DOM ម្តងគត់។' },
      { term: 'el.remove()', en: 'Removes an element cleanly from its parent.', km: 'លុបធាតុចេញពី DOM ដោយផ្ទាល់។' }
    ],
    syntax: `const frag = document.createDocumentFragment();
for (const item of items) {
  const li = document.createElement("li");
  li.textContent = item;
  frag.append(li);
}
list.append(frag);`,
    steps: {
      en: ['Create element via `createElement`.', 'Set `className` and `textContent`.', 'Batch into `DocumentFragment` and `append()` once.', 'Remove obsolete nodes with `el.remove()`.'],
      km: ['បង្កើតធាតុដោយ `createElement`។', 'កំណត់ `className` និង `textContent`។', 'ដាក់ចូល `DocumentFragment` ហើយ `append()` ម្តងគត់។', 'លុបដោយ `el.remove()`។']
    },
    visual3d: {
      mode: 'dom-tree',
      title: { en: '3D Dynamic Node Creation & Removal', km: 'ការបង្កើត និងលុប Node ក្នុង 3D' },
      caption: { en: 'Watch child nodes dynamically attach to and detach from #app in 3D.', km: 'មើលធាតុកូនភ្ជាប់ និងដកចេញពី #app ក្នុងឈុត 3D។' }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Batching Inserts with DocumentFragment', km: 'ការបញ្ចូលធាតុច្រើនជាមួយ DocumentFragment' },
        terms: ['createElement', 'DocumentFragment', 'Reflow'],
        explanation: { en: 'Appending inside a loop triggers layout recalculations; `DocumentFragment` commits all nodes in one pass.', km: 'ការប្រើ `DocumentFragment` កាត់បន្ថយការគណនា Layout របស់ Browser។' },
        useCase: { en: 'Rendering search results, product grids, or chat histories.', km: 'បង្ហាញលទ្ធផលស្វែងរក ឬតារាងផលិតផល។' },
        syntax: `const fragment = [];
["Cube", "Sphere", "Torus"].forEach((name, i) => fragment.push({ id: "m" + i, tag: "li", text: name }));
console.log("Committed in 1 batch:", fragment.length, "items");`,
        output: `Committed in 1 batch: 3 items`,
        mistake: { bad: 'for (const x of arr) list.innerHTML += "<li>" + x + "</li>"; // re-parses entire list every iteration!', good: '// Build nodes in a DocumentFragment and append once' },
        exercise: { en: 'Why is `list.innerHTML += ...` inside a loop a major performance bug?', km: 'ហេតុអ្វី `list.innerHTML += ...` ក្នុងរង្វិលជុំធ្វើឱ្យកម្មវិធីយឺត?' }
      }
    ],
    starterCode: `const nodes = [
  { id: "n1", tag: "li", className: "item", text: "HTML", highlight: false },
  { id: "n2", tag: "li", className: "item", text: "CSS", highlight: false }
];
nodes.push({ id: "n3", tag: "li", className: "item", text: "DOM", highlight: true });
console.log("Total items:", nodes.length, "| Added:", nodes[2].text);
sceneAPI.syncDom({ mode: "tree", nodes, log: ["Appended <li>DOM</li>"] });`,
    expectedOutput: `Total items: 3 | Added: DOM`,
    mistakes: [
      {
        title: { en: 'Using innerHTML += inside a loop', km: 'ប្រើ innerHTML += នៅក្នុងរង្វិលជុំ' },
        wrong: `items.forEach(t => ul.innerHTML += "<li>" + t + "</li>");`,
        right: `const f = document.createDocumentFragment(); ... ul.append(f);`,
        explanation: { en: 'Appending via `innerHTML +=` destroys and recreates existing DOM nodes and event listeners on every step.', km: '`innerHTML +=` បំផ្លាញ និងបង្កើត DOM + Listener ឡើងវិញរាល់ជុំ។' }
      }
    ],
    exercise: {
      prompt: { en: 'Remove the node with `id === "old"` from `nodes` and log `"Remaining: 2"`.', km: 'លុប Node ដែលមាន `id === "old"` ពី `nodes` រួចបង្ហាញ `"Remaining: 2"`។' },
      hint: { en: 'Filter with `nodes.filter((n) => n.id !== "old")`.', km: 'ប្រើ `nodes.filter((n) => n.id !== "old")`។' },
      starterCode: `const nodes = [{ id: "a", tag: "li", className: "i", text: "Keep 1" }, { id: "old", tag: "li", className: "i", text: "Drop" }, { id: "b", tag: "li", className: "i", text: "Keep 2" }];
console.log("Remaining:", nodes.length);`,
      modelSolution: {
        code: `const nodes = [
  { id: "a", tag: "li", className: "i", text: "Keep 1", highlight: false },
  { id: "old", tag: "li", className: "i", text: "Drop", highlight: false },
  { id: "b", tag: "li", className: "i", text: "Keep 2", highlight: true }
].filter((n) => n.id !== "old");
console.log("Remaining:", nodes.length);
sceneAPI.syncDom({ mode: "tree", nodes, log: ["Removed node #old"] });`,
        output: `Remaining: 2`,
        explanation: { en: 'Removes obsolete nodes cleanly and syncs the updated tree to 3D.', km: 'លុប Node ចាស់ និងធ្វើសមកាលកម្មទៅ 3D។' }
      }
    }
  },

  'dom-stage-10': {
    id: 'dom-stage-10',
    stageNumber: '10',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'DOM 10: Browser Storage', km: 'DOM 10៖ ការផ្ទុកទិន្នន័យក្នុង Browser Storage' },
    objectives: {
      en: ['Compare `localStorage` (persists across restarts) and `sessionStorage` (tab lifetime).', 'Serialize objects safely with `JSON.stringify()` / `JSON.parse()` inside `try...catch`.'],
      km: ['ប្រៀបធៀប `localStorage` (រក្សាទុកអចិន្ត្រៃយ៍) និង `sessionStorage` (តាមផ្ទាំង Browser)។', 'រក្សាទុក Object ដោយ `JSON.stringify()` / `JSON.parse()` ក្នុង `try...catch`។']
    },
    concept: {
      en: 'Web Storage stores **string** key-value pairs per origin (`~5 MB`). Because only strings are stored, convert objects/arrays with `JSON.stringify()` when saving and `JSON.parse()` when loading — always wrapped in `try...catch` for private-browsing or quota errors.',
      km: 'Web Storage ផ្ទុកទិន្នន័យជា **String** (`~5 MB`)។ ដូច្នេះត្រូវបម្លែង Object ដោយ `JSON.stringify()` ពេលរក្សាទុក និង `JSON.parse()` ពេលអាន ដោយរុំក្នុង `try...catch` ជានិច្ច។'
    },
    khmerExplanation:
      '`localStorage` រក្សាទុកបានតែ String ប៉ុណ្ណោះ — បើអ្នករក្សាទុក Object ផ្ទាល់ វានឹងក្លាយជា `"[object Object]"`! ត្រូវប្រើ `JSON.stringify` និង `JSON.parse` ជានិច្ច។',
    terms: [
      { term: 'localStorage', en: 'Persistent per-origin key-value string store.', km: 'កន្លែងផ្ទុកទិន្នន័យ String ដែលនៅគង់វង្សក្រោយបិទ Browser។' },
      { term: 'sessionStorage', en: 'Per-tab string store cleared when the tab closes.', km: 'កន្លែងផ្ទុកទិន្នន័យដែលលុបពេលបិទផ្ទាំង Browser។' },
      { term: 'QuotaExceededError', en: 'Thrown if storage is full or blocked in restricted contexts.', km: 'Error ពេលអស់ទំហំផ្ទុក ឬ Browser បិទសិទ្ធិ។' }
    ],
    syntax: `try {
  localStorage.setItem("prefs", JSON.stringify({ theme: "dark" }));
  const prefs = JSON.parse(localStorage.getItem("prefs") || "{}");
} catch (err) {
  console.warn("Storage unavailable");
}`,
    steps: {
      en: ['Serialize with `JSON.stringify(data)`.', 'Save with `setItem(key, json)`.', 'Read with `getItem(key)` and parse safely with fallback.', 'Never store passwords or sensitive tokens in `localStorage`.'],
      km: ['បម្លែងដោយ `JSON.stringify(data)`។', 'រក្សាទុកដោយ `setItem(key, json)`។', 'អានដោយ `getItem(key)` និង `JSON.parse` ដោយមាន Fallback។', 'ហាមផ្ទុកពាក្យសម្ងាត់ក្នុង `localStorage`។']
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Safe JSON Read/Write Wrapper', km: 'អនុគមន៍រក្សាទុក និងអាន JSON សុវត្ថិភាព' },
        terms: ['JSON.stringify', 'JSON.parse', 'try/catch'],
        explanation: { en: 'A helper returning a fallback value guarantees corrupt JSON never crashes your app.', km: 'អនុគមន៍ជំនួយដែលមាន Fallback ការពារមិនឱ្យ JSON ខូចធ្វើឱ្យកម្មវិធីគាំង។' },
        useCase: { en: 'Saving theme, language, bookmarks, and lesson progress (just like JS3D Studio!).', km: 'រក្សាទុក Theme, ភាសា, Bookmarks និងវឌ្ឍនភាពមេរៀន។' },
        syntax: `function safeParse(raw, fallback) {
  try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
console.log(JSON.stringify(safeParse('{"lang":"km"}', { lang: "en" })));
console.log(JSON.stringify(safeParse("{broken", { lang: "en" })));`,
        output: `{"lang":"km"}
{"lang":"en"}`,
        mistake: { bad: 'localStorage.setItem("user", { name: "Dara" }); // saves "[object Object]"!', good: 'localStorage.setItem("user", JSON.stringify({ name: "Dara" }));' },
        exercise: { en: 'What happens if you pass an Object directly to `localStorage.setItem()` without `JSON.stringify()`?', km: 'តើមានអ្វីកើតឡើងបើបញ្ជូន Object ផ្ទាល់ទៅ `localStorage.setItem()`?' }
      }
    ],
    starterCode: `const store = new Map();
const prefs = { theme: "dark", lang: "km" };
store.set("prefs", JSON.stringify(prefs));
const restored = JSON.parse(store.get("prefs"));
console.log("Restored:", restored.theme, "/", restored.lang);`,
    expectedOutput: `Restored: dark / km`,
    mistakes: [
      {
        title: { en: 'Storing raw objects without JSON.stringify()', km: 'រក្សាទុក Object ដោយមិនប្រើ JSON.stringify()' },
        wrong: `localStorage.setItem("cfg", { a: 1 });`,
        right: `localStorage.setItem("cfg", JSON.stringify({ a: 1 }));`,
        explanation: { en: 'Storage values are coerced to strings automatically, turning objects into `"[object Object]"`.', km: 'តម្លៃត្រូវបម្លែងជា String ដោយស្វ័យប្រវត្តិ បើមិនប្រើ `JSON.stringify()`។' }
      }
    ],
    exercise: {
      prompt: { en: 'Write `readJson(raw, fallback)` that parses valid JSON or returns `fallback` on error.', km: 'សរសេរ `readJson(raw, fallback)` បំបែក JSON ត្រឹមត្រូវ ឬត្រឡប់ `fallback` ពេលមាន Error។' },
      hint: { en: 'Wrap `JSON.parse(raw)` inside `try { ... } catch { return fallback; }`.', km: 'ដាក់ `JSON.parse(raw)` ក្នុង `try/catch`។' },
      starterCode: `function readJson(raw, fallback) { return fallback; }
console.log(readJson('{"score":99}', { score: 0 }).score);`,
      modelSolution: {
        code: `function readJson(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
console.log(readJson('{"score":99}', { score: 0 }).score);`,
        output: `99`,
        explanation: { en: 'Defensive JSON parsing keeps UI boot resilient against malformed storage entries.', km: 'ការការពារពេលអាន JSON ជួយឱ្យកម្មវិធីមិនគាំង។' }
      }
    }
  },

  'dom-stage-11': {
    id: 'dom-stage-11',
    stageNumber: '11',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '35 min', km: '៣៥ នាទី' },
    title: { en: 'DOM 11: Fetch API & HTTP', km: 'DOM 11៖ Fetch API និង HTTP' },
    objectives: {
      en: ['Send async HTTP requests with `fetch()` and parse JSON with `await response.json()`.', 'Always check `response.ok` because `fetch()` does NOT reject on HTTP 404 or 500.', 'Cancel stale requests cleanly with `AbortController`.'],
      km: ['ផ្ញើសំណើ HTTP ដោយ `fetch()` និងអាន JSON ដោយ `await response.json()`។', 'ពិនិត្យ `response.ok` ជានិច្ច ព្រោះ `fetch()` មិន reject លើ HTTP 404 ឬ 500 ទេ។', 'បោះបង់សំណើចាស់ដោយ `AbortController`។']
    },
    concept: {
      en: '`fetch(url, options)` returns a Promise resolving to a `Response` object. Crucially, `fetch()` only rejects on network failures — an HTTP `404` or `500` still resolves! Always check `if (!response.ok) throw new Error(...)`, and use `AbortController` to cancel outdated searches.',
      km: '`fetch(url, options)` ត្រឡប់ Promise នៃ `Response`។ ចំណុចសំខាន់៖ `fetch()` មិន reject ពេលជួប HTTP `404` ឬ `500` ទេ! ត្រូវពិនិត្យ `if (!response.ok)` ជានិច្ច និងប្រើ `AbortController` ដើម្បីបោះបង់សំណើ។'
    },
    khmerExplanation:
      'កំហុសលេខ ១ របស់អ្នកថ្មីជាមួយ `fetch()` គឺភ្លេចពិនិត្យ `if (!res.ok)` — ព្រោះទោះ Server ឆ្លើយ 404 ក៏ `fetch()` នៅតែចូល `.then()` ដែរ!',
    terms: [
      { term: 'fetch()', en: 'Modern Promise-based browser API for HTTP requests.', km: 'API ទំនើបប្រើ Promise សម្រាប់ផ្ញើសំណើ HTTP។' },
      { term: 'response.ok', en: 'Boolean `true` when HTTP status is 200–299.', km: 'តម្លៃ `true` ពេល HTTP status នៅចន្លោះ 200–299។' },
      { term: 'AbortController', en: 'Provides a `signal` to cancel in-flight `fetch()` requests.', km: 'ឧបករណ៍ផ្តល់ `signal` ដើម្បីបោះបង់ `fetch()` កំពុងដំណើរការ។' }
    ],
    syntax: `const controller = new AbortController();
const res = await fetch("/api/items", { signal: controller.signal });
if (!res.ok) throw new Error("HTTP " + res.status);
const data = await res.json();`,
    steps: {
      en: ['Call `await fetch(url, { method, headers, body, signal })`.', 'Check `if (!res.ok)` before parsing.', 'Call `await res.json()` inside `try...catch`.'],
      km: ['ហៅ `await fetch(url, options)`។', 'ពិនិត្យ `if (!res.ok)` មុនបំបែក JSON។', 'ហៅ `await res.json()` ក្នុង `try...catch`។']
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'Checking response.ok & Handling HTTP Errors', km: 'ការពិនិត្យ response.ok និងចាប់កំហុស HTTP' },
        terms: ['response.ok', 'HTTP 404', 'async/await'],
        explanation: { en: 'Explicitly throwing when `!res.ok` routes both HTTP and network failures into one `catch` block.', km: 'ការបោះ Error ពេល `!res.ok` ជួយគ្រប់គ្រងកំហុស HTTP និង Network នៅកន្លែងតែមួយ។' },
        useCase: { en: 'Loading remote JSON data with loading spinners and retry buttons.', km: 'ផ្ទុកទិន្នន័យ JSON ពី API ដោយមាន Loading និងប៊ូតុង Retry។' },
        syntax: `async function handleResponse(res) {
  if (!res.ok) return "HTTP Error " + res.status;
  const data = await res.json();
  return "Loaded: " + data.title;
}
return (async () => {
  console.log(await handleResponse({ ok: true, status: 200, json: async () => ({ title: "DOM Track" }) }));
  console.log(await handleResponse({ ok: false, status: 404, json: async () => ({}) }));
})();`,
        output: `Loaded: DOM Track
HTTP Error 404`,
        mistake: { bad: 'const data = await fetch(url).then(r => r.json()); // crashes on 404 HTML error page!', good: 'if (!res.ok) throw new Error("HTTP " + res.status); const data = await res.json();' },
        exercise: { en: 'Does `fetch()` automatically reject when the server returns HTTP 404?', km: 'តើ `fetch()` ធ្វើ reject ដោយស្វ័យប្រវត្តិពេល Server ឆ្លើយ HTTP 404 ឬទេ?' }
      }
    ],
    starterCode: `async function checkFetch(res) {
  if (!res.ok) return "Failed: " + res.status;
  const body = await res.json();
  return "OK: " + body.count;
}
return checkFetch({ ok: true, status: 200, json: async () => ({ count: 12 }) }).then(console.log);`,
    expectedOutput: `OK: 12`,
    mistakes: [
      {
        title: { en: 'Assuming fetch() rejects on 404/500 responses', km: 'ស្មានថា fetch() reject លើ 404 ឬ 500' },
        wrong: `fetch("/missing").catch(() => console.log("404")); // never runs for 404!`,
        right: `const res = await fetch("/missing"); if (!res.ok) console.log("HTTP", res.status);`,
        explanation: { en: '`fetch()` only rejects on network disconnection or abort, never on HTTP status codes.', km: '`fetch()` reject តែពេលដាច់អ៊ីនធឺណិត ឬ Abort ប៉ុណ្ណោះ។' }
      }
    ],
    exercise: {
      prompt: { en: 'Return `"AbortError"` if `signal.aborted` is true, else `"Fetched"`.', km: 'ត្រឡប់ `"AbortError"` បើ `signal.aborted` ជា `true` បើមិនដូច្នោះត្រឡប់ `"Fetched"`។' },
      hint: { en: 'Check `signal.aborted ? "AbortError" : "Fetched"`.', km: 'ពិនិត្យ `signal.aborted ? "AbortError" : "Fetched"`។' },
      starterCode: `const controller = new AbortController();
controller.abort();
console.log("Fetched");`,
      modelSolution: {
        code: `const controller = new AbortController();
controller.abort();
console.log(controller.signal.aborted ? "AbortError" : "Fetched");`,
        output: `AbortError`,
        explanation: { en: 'Demonstrates real `AbortController` cancellation state.', km: 'បង្ហាញការប្រើ `AbortController` ពិតប្រាកដ។' }
      }
    }
  },

  'dom-stage-12': {
    id: 'dom-stage-12',
    stageNumber: '12',
    category: 'dom',
    dataVisualizer: 'dom',
    duration: { en: '40 min', km: '៤០ នាទី' },
    title: { en: 'DOM 12: DOM Mini Projects', km: 'DOM 12៖ គម្រោងតូចៗជាមួយ DOM' },
    objectives: {
      en: ['Combine state management, safe DOM rendering, event delegation, form validation, and `localStorage` into a complete mini app.', 'Synchronize dynamic task state with the shared 3D DOM Explorer.'],
      km: ['ផ្សំ State, ការបង្ហាញ DOM សុវត្ថិភាព, Event Delegation, Form Validation និង `localStorage` ជាគម្រោងពេញលេញ។', 'ធ្វើសមកាលកម្មទិន្នន័យទៅឈុត 3D DOM Explorer។']
    },
    concept: {
      en: 'Real frontend apps follow a clean unidirectional loop: **User Event → Validate & Update State → Persist to Storage → Re-render DOM safely**. Keeping a single source of truth prevents the UI from ever drifting out of sync.',
      km: 'កម្មវិធីវេបពិតប្រាកដដើរតាមរង្វិលជុំស្អាត៖ **ព្រឹត្តិការណ៍អ្នកប្រើ → ផ្ទៀងផ្ទាត់ និងកែ State → រក្សាទុកក្នុង Storage → គូរ DOM ឡើងវិញ**។'
    },
    khmerExplanation:
      'គោលការណ៍សំខាន់បំផុតក្នុងគម្រោង DOM៖ រក្សាទិន្នន័យជា **State (Array/Object)** មួយជាប្រភពពិត រួចសរសេរ Function `render()` តែមួយដើម្បីបង្ហាញ DOM តាម State នោះ!',
    terms: [
      { term: 'Single Source of Truth', en: 'Keep UI state in JS data structures and render DOM from it.', km: 'រក្សាទិន្នន័យ UI ក្នុង JS State ហើយបង្ហាញ DOM តាមវា។' },
      { term: 'Unidirectional Flow', en: 'Event -> State Update -> Storage -> Render.', km: 'លំហូរមួយទិស៖ Event -> State -> Storage -> Render។' }
    ],
    syntax: `const tasks = [];
function addTask(title) {
  const clean = title.trim();
  if (!clean) return false;
  tasks.push({ id: tasks.length + 1, title: clean, done: false });
  return true;
}`,
    steps: {
      en: ['Validate form input.', 'Update the JS `tasks` array.', 'Save JSON to storage.', 'Render `<li>` nodes via `DocumentFragment` + Event Delegation.'],
      km: ['ផ្ទៀងផ្ទាត់ Input ពីទម្រង់។', 'អាប់ដេត `tasks` array។', 'រក្សាទុក JSON ក្នុង Storage។', 'បង្ហាញ `<li>` តាម `DocumentFragment` + Event Delegation។']
    },
    visual3d: {
      mode: 'dom-tree',
      title: { en: '3D Mini-App DOM Tree', km: 'ដើមឈើ DOM គម្រោងតូច 3D' },
      caption: { en: 'Live task nodes synced from your mini-app state to the shared 3D Explorer.', km: 'ធាតុ Task ពីគម្រោងតូចធ្វើសមកាលកម្មផ្ទាល់ទៅឈុត 3D។' }
    },
    topicGuide: [
      {
        num: 1,
        title: { en: 'State -> Storage -> DOM Render Pipeline', km: 'លំហូរ State -> Storage -> DOM' },
        terms: ['State', 'Render', 'Delegation', 'Persistence'],
        explanation: { en: 'Separating state updates from DOM rendering makes your mini-app testable and bug-free.', km: 'ការបំបែក State ចេញពី DOM rendering ធ្វើឱ្យគម្រោងងាយតេស្ត និងគ្មាន Bug។' },
        useCase: { en: 'Task managers, bookmark bars, shopping carts, and learning dashboards.', km: 'កម្មវិធីគ្រប់គ្រងការងារ កន្ត្រកទំនិញ និង Dashboard។' },
        syntax: `const tasks = [];
function add(text) { if (text.trim()) tasks.push({ text: text.trim(), done: false }); }
add("Learn DOM");
add("Build Mini App");
tasks[0].done = true;
console.log("Total:", tasks.length, "| Done:", tasks.filter((t) => t.done).length);`,
        output: `Total: 2 | Done: 1`,
        mistake: { bad: '// Reading truth back from DOM textContent instead of keeping a JS state array', good: '// Keep JS state as source of truth and re-render DOM from state' },
        exercise: { en: 'List the 4 steps in a unidirectional DOM mini-app cycle.', km: 'រៀបរាប់ ៤ ជំហានក្នុងលំហូរកម្មវិធី DOM។' }
      }
    ],
    starterCode: `const tasks = [
  { id: "t1", tag: "li", className: "done", text: "Master DOM Selection", highlight: false },
  { id: "t2", tag: "li", className: "active", text: "Build DOM Mini App", highlight: true }
];
const json = JSON.stringify(tasks);
console.log("Tasks:", tasks.length, "| Saved bytes:", json.length);
sceneAPI.syncDom({ mode: "tree", nodes: tasks, log: ["Mini-app synced 2 tasks"] });`,
    expectedOutput: `Tasks: 2 | Saved bytes: 180`,
    mistakes: [
      {
        title: { en: 'Mixing state and DOM queries without a render function', km: 'លាយឡំ State និង DOM ដោយគ្មានអនុគមន៍ render()' },
        wrong: `// Manually patching 5 different DOM spots on every click`,
        right: `// Update state -> call render() -> persist JSON`,
        explanation: { en: 'Centralizing rendering keeps counts, badges, and lists always synchronized.', km: 'ការប្រើ `render()` តែមួយធានាថាចំនួន និងបញ្ជីតែងត្រូវគ្នាជានិច្ច។' }
      }
    ],
    exercise: {
      prompt: { en: 'Add a 3rd task `"Deploy to GitHub Pages"` to `tasks`, log `"Total tasks: 3"`, and sync to 3D with `sceneAPI.syncDom`.', km: 'បន្ថែម Task ទី ៣ `"Deploy to GitHub Pages"` ចូល `tasks`, បង្ហាញ `"Total tasks: 3"` រួចបញ្ជូនទៅ 3D។' },
      hint: { en: 'Push the 3rd object into `tasks` before logging and calling `sceneAPI.syncDom`.', km: 'ប្រើ `tasks.push(...)` មុនពេលបង្ហាញ និងហៅ `sceneAPI.syncDom`។' },
      starterCode: `const tasks = [
  { id: "t1", tag: "li", className: "done", text: "DOM Tree", highlight: false },
  { id: "t2", tag: "li", className: "done", text: "Events", highlight: false }
];
console.log("Total tasks:", tasks.length);`,
      modelSolution: {
        code: `const tasks = [
  { id: "t1", tag: "li", className: "done", text: "DOM Tree", highlight: false },
  { id: "t2", tag: "li", className: "done", text: "Events", highlight: false }
];
tasks.push({ id: "t3", tag: "li", className: "active", text: "Deploy to GitHub Pages", highlight: true });
console.log("Total tasks:", tasks.length);
sceneAPI.syncDom({ mode: "tree", nodes: tasks, log: ["Mini-app completed with 3 tasks"] });`,
        output: `Total tasks: 3`,
        explanation: { en: 'Completes the DOM Mini-App state -> render -> 3D sync loop.', km: 'បញ្ចប់លំហូរ State -> Render -> 3D Sync នៃគម្រោង DOM។' }
      }
    }
  }
};

export const VISUAL_STEPS_DOM_01_12 = {
  'dom-stage-01': [
    { line: 2, code: 'const nodes = [h2, p, button];', vars: { root: '#app', children: '3' }, en: 'HTML tags parse into live child Element nodes under `#app`.', km: 'Tag HTML បំប្លែងជា Element nodes ក្រោម `#app`។' },
    { line: 10, code: 'sceneAPI.syncDom({ mode: "tree", nodes });', vars: { '3D': 'DOM Tree synced' }, en: 'Sync the live parent-child tree into the shared 3D DOM Explorer.', km: 'បញ្ជូនដើមឈើ Parent-Child ទៅឈុត 3D។' }
  ],
  'dom-stage-02': [
    { line: 6, code: 'elements.filter((e) => e.className === "btn-primary")', vars: { matches: '2' }, en: '`querySelectorAll(".btn-primary")` collects every matching element.', km: '`querySelectorAll(".btn-primary")` ប្រមូលធាតុទាំងអស់ដែលត្រូវគ្នា។' }
  ],
  'dom-stage-03': [
    { line: 7, code: 'siblings[idx - 1] / siblings[idx] / siblings[idx + 1]', vars: { prev: 'h3', next: 'button' }, en: 'Traverse sibling elements directly without re-querying the document.', km: 'ដើរទៅធាតុមុន និងបន្ទាប់ដោយផ្ទាល់។' }
  ],
  'dom-stage-04': [
    { line: 2, code: 'rawInput.replaceAll("<", "&lt;")', vars: { xssSafe: 'true' }, en: 'Escaping HTML prevents untrusted text from executing as markup.', km: 'ការបំប្លែង HTML ការពារ XSS។' }
  ],
  'dom-stage-05': [
    { line: 2, code: 'classSet.add("active")', vars: { classes: 'btn btn-sm active' }, en: '`classList.add()` preserves existing classes while toggling state.', km: '`classList.add()` រក្សា Class ដើមទាំងអស់។' }
  ],
  'dom-stage-06': [
    { line: 5, code: 'addListener("click", fn); dispatch(event);', vars: { target: 'button#save' }, en: 'Events invoke registered listeners with the Event object.', km: 'Event ហៅ Listener ដែលបានចុះឈ្មោះ។' }
  ],
  'dom-stage-07': [
    { line: 1, code: 'capture -> target -> bubble', vars: { delegation: '#app-parent' }, en: 'Events bubble up to `#app-parent`, enabling single-listener delegation.', km: 'Event ឡើងលើទៅ `#app-parent` សម្រាប់ Event Delegation។' }
  ],
  'dom-stage-08': [
    { line: 2, code: 'input.name.trim()', vars: { cleanName: '"Sophea"', valid: 'true' }, en: 'Trim whitespace and validate before saving form data.', km: 'កាត់ចន្លោះ និងផ្ទៀងផ្ទាត់មុនរក្សាទុក។' }
  ],
  'dom-stage-09': [
    { line: 5, code: 'nodes.push({ tag: "li", text: "DOM" })', vars: { count: '3' }, en: 'Create and append new nodes cleanly, syncing to 3D.', km: 'បង្កើត និងបញ្ចូល Node ថ្មីទៅ 3D។' }
  ],
  'dom-stage-10': [
    { line: 3, code: 'store.set("prefs", JSON.stringify(prefs))', vars: { restored: 'dark / km' }, en: 'Serialize objects to JSON strings before saving to Web Storage.', km: 'បម្លែង Object ជា JSON មុនរក្សាទុកក្នុង Storage។' }
  ],
  'dom-stage-11': [
    { line: 2, code: 'if (!res.ok) return "Failed"', vars: { status: '200 OK' }, en: 'Always verify `response.ok` before parsing `await res.json()`.', km: 'ពិនិត្យ `response.ok` មុនហៅ `await res.json()`។' }
  ],
  'dom-stage-12': [
    { line: 5, code: 'JSON.stringify(tasks) + syncDom()', vars: { pipeline: 'State -> Storage -> DOM' }, en: 'Unidirectional mini-app pipeline keeps DOM, storage, and 3D in sync.', km: 'លំហូរ State -> Storage -> DOM រក្សាទិន្នន័យឱ្យត្រូវគ្នាជានិច្ច។' }
  ]
};

export const LESSONS = LESSONS_DOM_01_12;
export const VISUAL_STEPS = VISUAL_STEPS_DOM_01_12;
