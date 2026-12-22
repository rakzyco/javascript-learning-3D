/**
 * Phase 4.3 — CSS & Animation Track Complete Lesson Data (css-stage-01 through css-stage-12)
 * Bilingual English + Khmer (zero Thai characters), runnable starterCode & topicGuide snippets,
 * complete model solutions, and synchronized 3D visual steps.
 */

function makeCssLesson(cfg) {
  const normalizedTerms = (cfg.terms || []).map((item) => ({
    term: item.term,
    en: item.en ?? item.def?.en ?? '',
    km: item.km ?? item.def?.km ?? ''
  }));
  const normalizedSteps = Array.isArray(cfg.steps)
    ? { en: cfg.steps.map((s) => s.en), km: cfg.steps.map((s) => s.km) }
    : cfg.steps;
  const normalizedSyntax = typeof cfg.syntax === 'string' ? cfg.syntax : (cfg.syntax?.code || '');
  const normalizedVisual3d = cfg.visual3d && cfg.visual3d.title
    ? cfg.visual3d
    : {
        title: { en: `3D CSS Preview — ${cfg.badgeEn}`, km: `មើល CSS 3D — ${cfg.badgeKm}` },
        caption: {
          en: cfg.visual3d?.en || 'Interact with the CSS visualizer to synchronize the shared 3D viewport.',
          km: cfg.visual3d?.km || 'សាកល្បងឧបករណ៍បង្ហាញ CSS ដើម្បីធ្វើសមកាលកម្មជាមួយផ្ទាំង 3D។'
        }
      };
  const normalizedMistakes = (cfg.mistakes || []).map((m, idx) => ({
    title: m.title || { en: `Common Pitfall ${idx + 1}`, km: `កំហុសញឹកញាប់ទី ${idx + 1}` },
    bad: m.bad || '// Unoptimized CSS/JS pattern',
    good: m.good || '// Clean GPU-friendly CSS/JS pattern',
    explanation: m.explanation || { en: m.en || '', km: m.km || '' }
  }));
  const normalizedTopicGuide = (cfg.topicGuide || []).map((tg) => ({
    title: tg.title,
    explanation: tg.explanation,
    syntax: tg.syntax || '',
    code: tg.code || '',
    useCase: tg.useCase || { en: 'Interactive web UI styling and motion.', km: 'ការរចនា និងចលនា UI លើគេហទំព័រ។' },
    mistake: tg.mistake || {
      bad: '// Hardcoded layout-thrashing styles',
      good: tg.syntax || '// Declarative CSS variable / GPU transform'
    },
    exercise: tg.exercise
  }));
  const normalizedExercise = {
    prompt: cfg.exercise?.prompt || { en: 'Complete the CSS exercise.', km: 'បំពេញលំហាត់ CSS។' },
    hint: cfg.exercise?.hint || {
      en: 'Follow the starter code structure and verify console output.',
      km: 'ធ្វើតាមរចនាសម្ព័ន្ធកូដដើម និងពិនិត្យលទ្ធផលក្នុង Console។'
    },
    starterCode: cfg.exercise?.starterCode || cfg.starterCode,
    modelSolution: cfg.exercise?.modelSolution
  };

  return {
    id: cfg.id,
    stageNumber: String(cfg.number),
    number: cfg.number,
    track: 'css',
    dataVisualizer: 'css',
    title: cfg.title,
    badge: { en: `CSS ${cfg.number} · ${cfg.badgeEn}`, km: `CSS ${cfg.number} · ${cfg.badgeKm}` },
    duration: cfg.duration,
    objectives: cfg.objectives,
    concept: cfg.concept,
    khmerExplanation: cfg.khmerExplanation,
    terms: normalizedTerms,
    syntax: normalizedSyntax,
    steps: normalizedSteps,
    visual3d: normalizedVisual3d,
    topicGuide: normalizedTopicGuide,
    starterCode: cfg.starterCode,
    expectedOutput: cfg.expectedOutput,
    mistakes: normalizedMistakes,
    exercise: normalizedExercise
  };
}

export const LESSONS_CSS_01_12 = {
  'css-stage-01': makeCssLesson({
    id: 'css-stage-01',
    number: '01',
    badgeEn: 'CSSOM & Architecture',
    badgeKm: 'CSSOM និងស្ថាបត្យកម្ម',
    duration: { en: '25 min', km: '២៥ នាទី' },
    title: { en: 'CSSOM & CSS Architecture', km: 'CSSOM និងស្ថាបត្យកម្ម CSS' },
    objectives: {
      en: [
        'Understand how browsers parse stylesheets into the CSS Object Model (CSSOM).',
        'See how DOM + CSSOM merge into the Render Tree before Layout and Paint.',
        'Organize CSS with semantic layers (base, components, utilities) and classList state toggles.'
      ],
      km: [
        'យល់ពីរបៀប Browser បម្លែង CSS ទៅជា CSS Object Model (CSSOM)។',
        'ដឹងពីរបៀប DOM + CSSOM ផ្សំគ្នាជា Render Tree មុនពេល Layout និង Paint។',
        'រៀបចំ CSS ជាស្រទាប់ច្បាស់លាស់ និងគ្រប់គ្រងស្ថានភាពដោយ classList។'
      ]
    },
    concept: {
      en: 'Before a single pixel appears on screen, the browser parses HTML into the DOM tree and parses CSS into the CSSOM (CSS Object Model) tree. It combines both into a Render Tree containing only visible nodes, computes geometry (Layout), paints pixels (Paint), and composites GPU layers (Composite). Good CSS architecture keeps selectors shallow and toggles state via classes instead of scattering inline styles.',
      km: 'មុននឹងបង្ហាញលើអេក្រង់ Browser បម្លែង HTML ជា DOM និង CSS ជា CSSOM រួចផ្សំជា Render Tree។ បន្ទាប់មកវាគណនា Layout, គូរពណ៌ Paint និងផ្សំស្រទាប់ Composite។ ការរៀបចំ CSS ល្អគួរប្រើ class សម្រាប់ស្ថានភាពជំនួសការសរសេរ inline style រាយប៉ាយ។'
    },
    khmerExplanation: 'CSSOM គឺជាដើមរចនាប័ទ្មដែល Browser បង្កើតឡើងពីឯកសារ CSS។ ការបែងចែក CSS ជា Base, Layout, Component និង Utility ជួយឱ្យកូដងាយថែទាំ និងលឿន។',
    terms: [
      { term: 'CSSOM', def: { en: 'Tree representation of all CSS rules parsed by the browser.', km: 'រចនាសម្ព័ន្ធដើមនៃក្បួន CSS ទាំងអស់ដែល Browser បានអាន។' } },
      { term: 'Render Tree', def: { en: 'Merged DOM + CSSOM tree containing only visible elements.', km: 'ដើមផ្សំរវាង DOM និង CSSOM សម្រាប់ធាតុដែលមើលឃើញ។' } },
      { term: 'Critical Rendering Path', def: { en: 'Pipeline: DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite.', km: 'ដំណាក់កាលបង្ហាញទំព័រ: DOM + CSSOM -> Render Tree -> Layout -> Paint -> Composite។' } }
    ],
    syntax: {
      title: { en: 'Layered CSS & classList Toggle', km: 'ស្រទាប់ CSS និងការប្រើ classList' },
      code: `@layer base, components, utilities;\n\n/* Toggle state cleanly from JS */\ncard.classList.toggle('is-active', isOpen);`
    },
    steps: [
      { en: 'Browser downloads and parses CSS into the CSSOM tree.', km: 'Browser ទាញយក និងបម្លែង CSS ជា CSSOM។' },
      { en: 'DOM + CSSOM merge into the Render Tree (skipping display: none).', km: 'DOM និង CSSOM ផ្សំជា Render Tree (រំលង display: none)។' },
      { en: 'Toggle semantic state classes with classList instead of rewriting cssText.', km: 'ប្តូរស្ថានភាពដោយប្រើ classList ជំនួសការកែ cssText ផ្ទាល់។' }
    ],
    visual3d: {
      en: 'Use the CSSOM tab in the interactive visualizer to adjust custom properties and inspect live computed styles.',
      km: 'ប្រើផ្ទាំង CSSOM ក្នុងឧបករណ៍បង្ហាញ ដើម្បីកែប្រែ CSS variables និងមើលរចនាប័ទ្មផ្ទាល់។'
    },
    topicGuide: [
      {
        title: { en: '1. Building a Render Tree Pipeline', km: '១. ដំណាក់កាល Render Tree' },
        explanation: { en: 'Elements with display: none are excluded from the Render Tree, whereas visibility: hidden still reserves layout space.', km: 'ធាតុដែលមាន display: none មិនចូល Render Tree ទេ ប៉ុន្តែ visibility: hidden នៅតែរក្សាទំហំ។' },
        syntax: 'visibleNodes = domNodes.filter(n => n.display !== "none")',
        code: `const nodes = [
  { tag: "header", display: "flex" },
  { tag: "modal", display: "none" },
  { tag: "main", display: "block" }
];
const renderTree = nodes.filter((n) => n.display !== "none");
console.log("Render Tree:", renderTree.map((n) => n.tag).join(" -> "));`,
        useCase: { en: 'Understanding why toggling display: none triggers Layout while opacity/transform stay on the compositor.', km: 'យល់ថាហេតុអ្វី display: none បង្ក Layout ខណៈ opacity/transform ដំណើរការលើ GPU។' },
        exercise: { en: 'Filter out any node with display === "none" from a 4-node array.', km: 'ច្រោះធាតុដែលមាន display === "none" ចេញពី Array។' }
      },
      {
        title: { en: '2. State Classes vs Inline Styles', km: '២. ការប្រើ State Classes ជំនួស Inline Styles' },
        explanation: { en: 'Keeping visual rules in CSS classes and toggling .is-open from JS separates design from behavior.', km: 'ការដាក់រចនាប័ទ្មក្នុង CSS class ហើយបិទ/បើកតាម JS ជួយបំបែកការរចនាពីឡូជីក។' },
        syntax: 'classList.toggle("is-active")',
        code: `const classes = new Set(["card"]);
classes.add("is-active");
console.log("Classes:", [...classes].join(" "));`,
        useCase: { en: 'Theme switches, open/closed drawers, and active navigation tabs.', km: 'ការប្តូរ Theme, ម៉ឺនុយបើក/បិទ និងផ្ទាំងសកម្ម។' },
        exercise: { en: 'Toggle "is-expanded" on a Set of class names.', km: 'បន្ថែម ឬលុប "is-expanded" ក្នុង Set នៃ class។' }
      }
    ],
    starterCode: `// CSS 01: Simulating DOM + CSSOM -> Render Tree
const domNodes = [
  { id: "nav", display: "flex" },
  { id: "hero", display: "grid" },
  { id: "hidden-tip", display: "none" },
  { id: "footer", display: "block" }
];

const renderTree = domNodes.filter((node) => node.display !== "none");
console.log("Render nodes:", renderTree.length);
console.log("Pipeline:", renderTree.map((n) => n.id).join(" -> "));`,
    expectedOutput: `Render nodes: 3\nPipeline: nav -> hero -> footer`,
    mistakes: [
      { en: 'Using !important everywhere instead of organizing cascade layers.', km: 'ប្រើ !important គ្រប់កន្លែងជំនួសការរៀបចំលំដាប់ Cascade ឱ្យល្អ។' },
      { en: 'Mutating many inline styles one by one inside a loop, triggering repeated recalculations.', km: 'កែប្រែ inline style ម្តងមួយៗក្នុងរង្វិលជុំ ធ្វើឱ្យ Browser គណនាឡើងវិញច្រើនដង។' }
    ],
    exercise: {
      prompt: { en: 'Create a function `buildRenderList(nodes)` that returns only IDs where `display !== "none"`.', km: 'សរសេរ `buildRenderList(nodes)` ដែលត្រឡប់តែ ID របស់ធាតុដែល `display !== "none"`។' },
      modelSolution: {
        code: `function buildRenderList(nodes) {
  return nodes.filter((n) => n.display !== "none").map((n) => n.id);
}
console.log(buildRenderList([{ id: "a", display: "block" }, { id: "b", display: "none" }]).join(","));`,
        explanation: { en: 'Filtering out display: "none" mirrors how the browser builds the Render Tree.', km: 'ការច្រោះ display: "none" ដូចនឹងរបៀប Browser បង្កើត Render Tree។' }
      }
    }
  }),

  'css-stage-02': makeCssLesson({
    id: 'css-stage-02',
    number: '02',
    badgeEn: 'Selectors & Specificity',
    badgeKm: 'Selectors និង Specificity',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'CSS Selectors & Computed Styles', km: 'CSS Selectors និង Computed Styles' },
    objectives: {
      en: [
        'Calculate CSS specificity tuples (ID, Class/Attr/Pseudo-class, Element).',
        'Understand why element.style only reads inline styles while getComputedStyle() reads final resolved values.',
        'Keep selector specificity low and predictable.'
      ],
      km: [
        'គណនាពិន្ទុ Specificity (ID, Class, Element)។',
        'យល់ថា element.style អានតែ inline style ចំណែក getComputedStyle() អានតម្លៃចុងក្រោយពិត។',
        'រក្សា Specificity ឱ្យទាប និងងាយគ្រប់គ្រង។'
      ]
    },
    concept: {
      en: 'When multiple CSS rules target the same element, the browser resolves conflicts using the Cascade: origin & layers, then Specificity (IDs beat classes, classes beat elements), then source order. In JavaScript, `getComputedStyle(el)` returns the final resolved CSS values (e.g., `"16px"`, `"rgb(59, 130, 246)"`) even when set in external stylesheets.',
      km: 'ពេលក្បួន CSS ច្រើនប៉ះលើធាតុតែមួយ Browser សម្រេចតាម Cascade៖ ស្រទាប់, Specificity (ID ឈ្នះ Class, Class ឈ្នះ Element) និងលំដាប់សរសេរ។ ក្នុង JS ប្រើ `getComputedStyle(el)` ដើម្បីអានតម្លៃចុងក្រោយពិត។'
    },
    khmerExplanation: 'Specificity គិតជា ៣ ខ្ទង់គឺ (ID, Class, Element)។ ចំណែក `getComputedStyle(el)` ប្រើសម្រាប់អានតម្លៃ CSS ដែល Browser បានគណនារួច។',
    terms: [
      { term: 'Specificity', def: { en: 'Weight score (a, b, c) deciding which matching CSS rule wins.', km: 'ពិន្ទុអាទិភាព (a, b, c) កំណត់ថាក្បួន CSS ណាឈ្នះ។' } },
      { term: 'getComputedStyle()', def: { en: 'Read-only API returning the final resolved CSS property values of an element.', km: 'API សម្រាប់អានតម្លៃ CSS ចុងក្រោយពិតរបស់ធាតុ។' } }
    ],
    syntax: {
      title: { en: 'Reading Computed Styles', km: 'ការអាន Computed Styles' },
      code: `const styles = window.getComputedStyle(card);\nconst bg = styles.getPropertyValue('background-color');\nconst fontSize = parseFloat(styles.fontSize);`
    },
    steps: [
      { en: 'Count IDs (#id), classes/attributes (.cls), and tags (div) to compare specificity.', km: 'រាប់ចំនួន ID, Class និង Tag ដើម្បីប្រៀបធៀប Specificity។' },
      { en: 'Use getComputedStyle(el) when JS needs the actual rendered font size, color, or transform.', km: 'ប្រើ getComputedStyle(el) ពេល JS ត្រូវការតម្លៃពិតដែលកំពុងបង្ហាញ។' }
    ],
    visual3d: {
      en: 'Adjust font-size and theme in the CSSOM tab to observe how resolved computed values update immediately.',
      km: 'កែប្រែ font-size និង theme ក្នុងផ្ទាំង CSSOM ដើម្បីមើលតម្លៃ Computed ផ្លាស់ប្តូរភ្លាមៗ។'
    },
    topicGuide: [
      {
        title: { en: '1. Comparing Specificity Scores', km: '១. ការប្រៀបធៀប Specificity' },
        explanation: { en: 'A single ID selector (1,0,0) overrides any number of class selectors (0,10,0).', km: 'ID selector តែមួយ (1,0,0) មានអាទិភាពខ្ពស់ជាង class selector ច្រើន (0,10,0)។' },
        syntax: '[ids, classes, tags]',
        code: `const rules = [
  { sel: "button", spec: [0, 0, 1], color: "gray" },
  { sel: ".btn.primary", spec: [0, 2, 0], color: "blue" },
  { sel: "#cta", spec: [1, 0, 0], color: "emerald" }
];
rules.sort((a, b) => (b.spec[0] - a.spec[0]) || (b.spec[1] - a.spec[1]) || (b.spec[2] - a.spec[2]));
console.log("Winner:", rules[0].sel, "->", rules[0].color);`,
        useCase: { en: 'Debugging why a CSS rule is being overridden in DevTools.', km: 'ស្វែងរកមូលហេតុដែលក្បួន CSS មួយត្រូវបានជាន់ដោយក្បួនផ្សេង។' },
        exercise: { en: 'Rank `.nav a` vs `#header a` by specificity.', km: 'ប្រៀបធៀប Specificity រវាង `.nav a` និង `#header a`។' }
      }
    ],
    starterCode: `// CSS 02: Specificity resolver
function compareSpec(a, b) {
  for (let i = 0; i < 3; i++) {
    if (a.spec[i] !== b.spec[i]) return b.spec[i] - a.spec[i];
  }
  return b.order - a.order;
}

const candidates = [
  { selector: ".card p", spec: [0, 1, 1], order: 1, color: "#64748b" },
  { selector: ".card .title", spec: [0, 2, 0], order: 2, color: "#3b82f6" }
];
candidates.sort(compareSpec);
console.log("Winning selector:", candidates[0].selector);
console.log("Resolved color:", candidates[0].color);`,
    expectedOutput: `Winning selector: .card .title\nResolved color: #3b82f6`,
    mistakes: [
      { en: 'Reading el.style.color expecting a stylesheet value (el.style only sees inline styles).', km: 'អាន el.style.color ដោយគិតថាវាបង្ហាញតម្លៃពី CSS file (តាមពិតវាអានតែ inline style)។' }
    ],
    exercise: {
      prompt: { en: 'Write `parsePx(str)` to convert `"24px"` into the number `24`.', km: 'សរសេរ `parsePx(str)` ដើម្បីបម្លែង `"24px"` ទៅជាលេខ `24`។' },
      modelSolution: {
        code: `function parsePx(str) {
  return Number.parseFloat(str) || 0;
}
console.log(parsePx("24px") + parsePx("8px"));`,
        explanation: { en: 'parseFloat safely extracts numeric values from computed CSS pixel strings.', km: 'parseFloat ដកស្រង់តម្លៃលេខចេញពី String px បានយ៉ាងងាយ។' }
      }
    }
  }),

  'css-stage-03': makeCssLesson({
    id: 'css-stage-03',
    number: '03',
    badgeEn: 'CSS Variables',
    badgeKm: 'CSS Variables',
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'CSS Variables & Dynamic Styling', km: 'CSS Variables និងការរចនាថាមវន្ត' },
    objectives: {
      en: [
        'Define CSS Custom Properties (`--accent`, `--radius`) on `:root` and scoped components.',
        'Read and update CSS variables dynamically from JavaScript with `setProperty()` and `getPropertyValue()`.',
        'Provide fallback values with `var(--token, fallback)`.'
      ],
      km: [
        'កំណត់ CSS Custom Properties (`--accent`, `--radius`) លើ `:root` និង component។',
        'អាន និងកែប្រែ CSS variables ពី JavaScript ដោយ `setProperty()` និង `getPropertyValue()`។',
        'ប្រើតម្លៃបម្រុង `var(--token, fallback)`។'
      ]
    },
    concept: {
      en: 'CSS Custom Properties (`--name`) are live, inherited variables inside the CSSOM. Unlike Sass variables that disappear at compile time, CSS variables can be updated at runtime from JavaScript using `element.style.setProperty("--hue", 210)` to theme an entire app or drive smooth pointer-tracking effects.',
      km: 'CSS Custom Properties (`--name`) គឺជាអថេរផ្ទាល់ក្នុង CSSOM ដែលអាចកែប្រែបានភ្លាមៗពី JavaScript តាម `setProperty()` សម្រាប់ប្តូរ Theme ឬគ្រប់គ្រងចលនា។'
    },
    khmerExplanation: 'CSS Variables ផ្តើមដោយ `--` ហើយហៅប្រើដោយ `var(--name, fallback)`។ វាជាស្ពានលឿនបំផុតរវាង JavaScript និង CSS។',
    terms: [
      { term: 'Custom Property', def: { en: 'A CSS variable prefixed with --, inherited down the DOM tree.', km: 'អថេរ CSS ផ្តើមដោយ -- ដែលបន្តពូជចុះតាម DOM tree។' } },
      { term: 'setProperty()', def: { en: 'Method on CSSStyleDeclaration to set a custom property value from JS.', km: 'Method សម្រាប់កំណត់តម្លៃ CSS variable ពី JavaScript។' } }
    ],
    syntax: {
      title: { en: 'Updating CSS Variables from JS', km: 'ការកែប្រែ CSS Variables ពី JS' },
      code: `document.documentElement.style.setProperty('--accent', '#10b981');\nconst val = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();`
    },
    steps: [
      { en: 'Declare theme tokens on :root in CSS.', km: 'ប្រកាស theme tokens លើ :root ក្នុង CSS។' },
      { en: 'Update one token via setProperty() and every element using var(--token) updates automatically.', km: 'កែប្រែ token តែមួយដោយ setProperty() នោះធាតុទាំងអស់ដែលប្រើ var(--token) នឹងប្តូរភ្លាមៗ។' }
    ],
    visual3d: {
      en: 'Drag the --accent-hue and --radius sliders in the CSSOM tab to watch live variable propagation.',
      km: 'ទាញ slider --accent-hue និង --radius ក្នុងផ្ទាំង CSSOM ដើម្បីមើលការផ្លាស់ប្តូរភ្លាមៗ។'
    },
    topicGuide: [
      {
        title: { en: '1. Theme Token Map', km: '១. ការគ្រប់គ្រង Theme Tokens' },
        explanation: { en: 'Applying a preset object of CSS variables switches dark, light, and high-contrast themes in milliseconds.', km: 'ការកំណត់ Object នៃ CSS variables អាចប្តូរ Theme បានក្នុងមួយប៉ប្រិចភ្នែក។' },
        syntax: 'Object.entries(theme).forEach(([k, v]) => root.setProperty(k, v))',
        code: `const rootVars = new Map([["--bg", "#0f172a"], ["--accent", "#3b82f6"]]);
rootVars.set("--accent", "#10b981");
console.log("Theme:", rootVars.get("--bg"), rootVars.get("--accent"));`,
        useCase: { en: 'Dark/Light mode toggles and brand customization panels.', km: 'ប៊ូតុងប្តូរ Dark/Light mode និងការកំណត់ពណ៌ Brand។' },
        exercise: { en: 'Add a `--radius` token set to `"12px"` and log it.', km: 'បន្ថែម `--radius` ជា `"12px"` រួចបង្ហាញលទ្ធផល។' }
      }
    ],
    starterCode: `// CSS 03: Dynamic CSS Variable Theme Controller
const tokens = { "--bg": "#0f172a", "--text": "#f8fafc", "--accent": "#3b82f6" };
function applyToken(name, value) {
  if (!name.startsWith("--")) throw new Error("CSS variables must start with --");
  tokens[name] = value;
}

applyToken("--accent", "#f59e0b");
console.log("Accent:", tokens["--accent"]);
console.log("Total tokens:", Object.keys(tokens).length);`,
    expectedOutput: `Accent: #f59e0b\nTotal tokens: 3`,
    mistakes: [
      { en: 'Forgetting the `--` prefix in `setProperty("--accent", ...)` or forgetting `.trim()` when reading `getPropertyValue()`.', km: 'ភ្លេចសញ្ញា `--` ក្នុង `setProperty()` ឬភ្លេច `.trim()` ពេលអាន `getPropertyValue()`។' }
    ],
    exercise: {
      prompt: { en: 'Write `resolveVar(map, name, fallback)` that returns `map[name]` or `fallback` if missing.', km: 'សរសេរ `resolveVar(map, name, fallback)` ដើម្បីត្រឡប់តម្លៃ ឬ `fallback` បើគ្មាន។' },
      modelSolution: {
        code: `function resolveVar(map, name, fallback) {
  return Object.prototype.hasOwnProperty.call(map, name) ? map[name] : fallback;
}
console.log(resolveVar({ "--gap": "16px" }, "--gap", "8px"), resolveVar({}, "--pad", "12px"));`,
        explanation: { en: 'Mirrors CSS `var(--token, fallback)` behavior safely.', km: 'ដំណើរការដូច `var(--token, fallback)` ក្នុង CSS។' }
      }
    }
  }),

  'css-stage-04': makeCssLesson({
    id: 'css-stage-04',
    number: '04',
    badgeEn: 'Box Model & Geometry',
    badgeKm: 'Box Model និងធរណីមាត្រ',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'Box Model & Layout Geometry', km: 'Box Model និងធរណីមាត្រប្លង់' },
    objectives: {
      en: [
        'Distinguish content, padding, border, and margin layers.',
        'Compare `box-sizing: content-box` vs `box-sizing: border-box` numerically.',
        'Measure live viewport coordinates using `getBoundingClientRect()`.'
      ],
      km: [
        'បែងចែកស្រទាប់ content, padding, border និង margin។',
        'ប្រៀបធៀប `content-box` និង `border-box` តាមការគណនា។',
        'វាស់ទីតាំង និងទំហំធាតុដោយ `getBoundingClientRect()`។'
      ]
    },
    concept: {
      en: 'Every HTML element is a rectangular box composed of four concentric layers: Content, Padding, Border, and Margin. With default `content-box`, padding and border are added *outside* your declared `width`. With `border-box`, your declared `width` includes content + padding + border, making responsive grids predictable.',
      km: 'ធាតុ HTML នីមួយៗជាប្រអប់មាន ៤ ស្រទាប់៖ Content, Padding, Border និង Margin។ ជាមួយ `border-box` ទំហំ `width` រួមបញ្ចូលទាំង padding និង border ដែលងាយរៀបចំប្លង់ responsive។'
    },
    khmerExplanation: 'ការប្រើ `box-sizing: border-box` ធ្វើឱ្យទំហំប្រអប់មិនហួស `width` ដែលកំណត់ ទោះបីអ្នកបន្ថែម padding ឬ border ក៏ដោយ។',
    terms: [
      { term: 'border-box', def: { en: 'Declared width/height includes content, padding, and border.', km: 'ទំហំ width/height រួមបញ្ចូល content, padding និង border។' } },
      { term: 'getBoundingClientRect()', def: { en: 'Returns { top, left, width, height, right, bottom } relative to the viewport.', km: 'ត្រឡប់ទីតាំង និងទំហំធាតុធៀបនឹង viewport។' } }
    ],
    syntax: {
      title: { en: 'Border-Box Reset & Rect Measurement', km: 'Border-Box និងការវាស់ Rect' },
      code: `*, *::before, *::after { box-sizing: border-box; }\nconst rect = el.getBoundingClientRect();`
    },
    steps: [
      { en: 'Start from declared width, padding, border, and margin.', km: 'ចាប់ផ្តើមពី width, padding, border និង margin។' },
      { en: 'Compute contentWidth and borderBoxWidth based on box-sizing.', km: 'គណនា contentWidth និង borderBoxWidth តាម box-sizing។' },
      { en: 'Sync the Box Model layers to the 3D viewport.', km: 'បញ្ជូនទិន្នន័យ Box Model ទៅផ្ទាំង 3D។' }
    ],
    visual3d: {
      en: 'The 3D stage renders nested semi-transparent layers for Margin, Border, Padding, and Content.',
      km: 'ផ្ទាំង 3D បង្ហាញស្រទាប់ Margin, Border, Padding និង Content ត្រួតលើគ្នា។'
    },
    topicGuide: [
      {
        title: { en: '1. content-box vs border-box Math', km: '១. ការគណនា content-box ទល់នឹង border-box' },
        explanation: { en: 'A 200px box with 20px padding and 5px border is 250px wide in content-box, but stays 200px in border-box.', km: 'ប្រអប់ 200px មាន padding 20px និង border 5px នឹងមានទំហំ 250px ក្នុង content-box ប៉ុន្តែនៅ 200px ក្នុង border-box។' },
        syntax: 'borderBox = width (border-box) | width + 2*(padding + border) (content-box)',
        code: `function measure(width, pad, border, mode) {
  return mode === "border-box" ? width : width + 2 * (pad + border);
}
console.log("content-box:", measure(200, 20, 5, "content-box"));
console.log("border-box:", measure(200, 20, 5, "border-box"));`,
        useCase: { en: 'Preventing two 50%-width cards with padding from wrapping onto a second line.', km: 'ការពារកុំឱ្យកាតទំហំ 50% ពីរធ្លាក់ជួរពេលបន្ថែម padding។' },
        exercise: { en: 'Compute total outer width including 12px margin on both sides.', km: 'គណនាទំហំសរុបខាងក្រៅរួមទាំង margin 12px សងខាង។' }
      }
    ],
    starterCode: `// CSS 04: Box Model Geometry & 3D Layer Sync
const box = { width: 200, padding: 16, border: 4, margin: 12, boxSizing: "border-box" };
const contentWidth = box.boxSizing === "border-box"
  ? box.width - 2 * (box.padding + box.border)
  : box.width;
const totalWidth = box.width + 2 * box.margin;

console.log("Content width:", contentWidth + "px");
console.log("Total outer width:", totalWidth + "px");

sceneAPI.syncCss({
  mode: "boxmodel",
  boxSizing: box.boxSizing,
  boxWidth: box.width,
  padding: box.padding,
  border: box.border,
  margin: box.margin
});`,
    expectedOutput: `Content width: 160px\nTotal outer width: 224px`,
    mistakes: [
      { en: 'Calling getBoundingClientRect() right after writing styles inside a loop (causes layout thrashing).', km: 'ហៅ getBoundingClientRect() ភ្លាមៗក្រោយកែ style ក្នុងរង្វិលជុំ ធ្វើឱ្យយឺត (layout thrashing)។' }
    ],
    exercise: {
      prompt: { en: 'Write `calcBox(w, p, b, m, sizing)` returning `{ contentWidth, borderBoxWidth, totalWidth }`.', km: 'សរសេរ `calcBox(w, p, b, m, sizing)` ត្រឡប់ `{ contentWidth, borderBoxWidth, totalWidth }`។' },
      modelSolution: {
        code: `function calcBox(w, p, b, m, sizing = "border-box") {
  const borderBoxWidth = sizing === "border-box" ? w : w + 2 * (p + b);
  const contentWidth = borderBoxWidth - 2 * (p + b);
  return { contentWidth, borderBoxWidth, totalWidth: borderBoxWidth + 2 * m };
}
console.log(JSON.stringify(calcBox(200, 16, 4, 10, "border-box")));`,
        explanation: { en: 'Handles both content-box and border-box cleanly.', km: 'គណនាបានត្រឹមត្រូវទាំង content-box និង border-box។' }
      }
    }
  }),

  'css-stage-05': makeCssLesson({
    id: 'css-stage-05',
    number: '05',
    badgeEn: '2D Transforms',
    badgeKm: '2D Transforms',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: '2D Transforms', km: '2D Transforms' },
    objectives: {
      en: [
        'Use translate(), rotate(), scale(), and skew() without triggering layout reflow.',
        'Understand why transform function order matters (`translate` then `rotate` != `rotate` then `translate`).',
        'Control pivot points with `transform-origin`.'
      ],
      km: [
        'ប្រើ translate(), rotate(), scale() និង skew() ដោយមិនបង្ក layout reflow។',
        'យល់ថាហេតុអ្វីលំដាប់នៃ transform សំខាន់។',
        'គ្រប់គ្រងចំណុចបង្វិលដោយ `transform-origin`។'
      ]
    },
    concept: {
      en: 'CSS `transform` moves, rotates, and scales an element in GPU compositor space without shifting neighboring elements in the document flow. Because transforms are multiplied as matrices from right to left, `translateX(50px) rotate(45deg)` produces a different position than `rotate(45deg) translateX(50px)`.',
      km: 'CSS `transform` ផ្លាស់ទី បង្វិល និងពង្រីកធាតុលើ GPU ដោយមិនរំខានធាតុជិតខាង។ លំដាប់សរសេរ transform មានឥទ្ធិពលលើទីតាំងចុងក្រោយ។'
    },
    khmerExplanation: 'ការប្រើ `transform: translate()` លឿនជាងការកែ `top`/`left` ព្រោះវាដំណើរការលើ GPU ដោយមិនគណនា Layout ឡើងវិញ។',
    terms: [
      { term: 'transform-origin', def: { en: 'Pivot point around which rotation and scaling occur (default: 50% 50%).', km: 'ចំណុចស្នូលសម្រាប់បង្វិល ឬពង្រីកធាតុ។' } },
      { term: 'Compositor Layer', def: { en: 'GPU-accelerated layer that updates transform and opacity without layout reflow.', km: 'ស្រទាប់លើ GPU ដែលអាចប្តូរ transform និង opacity បានលឿន។' } }
    ],
    syntax: {
      title: { en: 'Composing 2D Transforms', km: 'ការផ្សំ 2D Transforms' },
      code: `.badge {\n  transform-origin: center;\n  transform: translate(24px, -10px) rotate(15deg) scale(1.1);\n}`
    },
    steps: [
      { en: 'Translate along X and Y in pixels or percentages.', km: 'ផ្លាស់ទីតាមអ័ក្ស X និង Y។' },
      { en: 'Rotate around the Z axis (2D plane) in degrees.', km: 'បង្វិលលើផ្ទៃ 2D ជាដឺក្រេ។' },
      { en: 'Scale uniformly or non-uniformly without shifting sibling layout.', km: 'ពង្រីក ឬបង្រួមដោយមិនរំខានធាតុជិតខាង។' }
    ],
    visual3d: {
      en: 'Move translateX, rotateZ, and scale sliders to watch both the CSS preview and 3D stage transform in sync.',
      km: 'ទាញ slider translateX, rotateZ និង scale ដើម្បីមើល CSS និង 3D ផ្លាស់ប្តូរព្រមគ្នា។'
    },
    topicGuide: [
      {
        title: { en: '1. Building a Transform String Safely', km: '១. ការបង្កើត Transform String' },
        explanation: { en: 'Compose transform functions from a clean state object so every update stays deterministic.', km: 'បង្កើត transform string ពី state object ដើម្បីកុំឱ្យបាត់តម្លៃចាស់។' },
        syntax: '`translate(${x}px, ${y}px) rotate(${deg}deg) scale(${s})`',
        code: `const t = { x: 40, y: -12, deg: 15, scale: 1.1 };
const css = "translate(" + t.x + "px, " + t.y + "px) rotate(" + t.deg + "deg) scale(" + t.scale + ")";
console.log(css);`,
        useCase: { en: 'Hover cards, draggable chips, and zoomable image viewers.', km: 'កាត Hover, ប៊ូតុងអាចអូស និងកម្មវិធីពង្រីករូបភាព។' },
        exercise: { en: 'Compose a transform with translateX(30px) and scale(1.2).', km: 'បង្កើត transform ដែលមាន translateX(30px) និង scale(1.2)។' }
      }
    ],
    starterCode: `// CSS 05: 2D Transform State -> CSS & 3D Sync
const state = { translateX: 40, translateY: -10, rotateZ: 18, scale: 1.15 };
const css = "translate(" + state.translateX + "px, " + state.translateY + "px) rotate(" + state.rotateZ + "deg) scale(" + state.scale + ")";
console.log("2D Transform:", css);

sceneAPI.syncCss({
  mode: "transform",
  translateX: state.translateX,
  translateY: state.translateY,
  rotateX: 0,
  rotateY: 0,
  rotateZ: state.rotateZ,
  scale: state.scale,
  perspective: 800
});`,
    expectedOutput: `2D Transform: translate(40px, -10px) rotate(18deg) scale(1.15)`,
    mistakes: [
      { en: 'Animating `left`/`top` instead of `transform: translate()` causing janky 30fps frames on mobile.', km: 'ប្រើ Animation លើ `left`/`top` ជំនួស `transform: translate()` ធ្វើឱ្យរអាក់រអួលលើទូរស័ព្ទ។' }
    ],
    exercise: {
      prompt: { en: 'Write `format2DTransform({ x, y, deg, scale })` returning a valid CSS transform string.', km: 'សរសេរ `format2DTransform({ x, y, deg, scale })` ត្រឡប់ CSS transform string។' },
      modelSolution: {
        code: `function format2DTransform({ x = 0, y = 0, deg = 0, scale = 1 }) {
  return "translate(" + x + "px, " + y + "px) rotate(" + deg + "deg) scale(" + scale + ")";
}
console.log(format2DTransform({ x: 20, y: 10, deg: -15, scale: 1.2 }));`,
        explanation: { en: 'Combines translate, rotate, and scale in a single GPU-friendly property.', km: 'ផ្សំ translate, rotate និង scale ក្នុង property តែមួយ។' }
      }
    }
  }),

  'css-stage-06': makeCssLesson({
    id: 'css-stage-06',
    number: '06',
    badgeEn: '3D Transforms',
    badgeKm: '3D Transforms',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: '3D Transforms & Perspective', km: '3D Transforms និង Perspective' },
    objectives: {
      en: [
        'Use `perspective` on a parent container to create depth foreshortening.',
        'Rotate elements in 3D space with `rotateX()`, `rotateY()`, and `translateZ()`.',
        'Build 3D flip cards using `transform-style: preserve-3d` and `backface-visibility: hidden`.'
      ],
      km: [
        'ប្រើ `perspective` លើធាតុមេដើម្បីបង្កើតជម្រៅ 3D។',
        'បង្វិលធាតុក្នុងលំហ 3D ដោយ `rotateX()`, `rotateY()` និង `translateZ()`។',
        'បង្កើតកាតបត់ 3D ដោយ `preserve-3d` និង `backface-visibility: hidden`។'
      ]
    },
    concept: {
      en: 'CSS 3D transforms add a Z-axis pointing toward the viewer. Setting `perspective: 600px` defines how close the virtual camera sits: smaller values create dramatic depth, while larger values look flatter. Adding `transform-style: preserve-3d` lets child faces live in the same 3D space.',
      km: 'CSS 3D បន្ថែមអ័ក្ស Z ដែលចង្អុលមករកអ្នកមើល។ តម្លៃ `perspective` តូចបង្កើតជម្រៅខ្លាំង ហើយ `preserve-3d` អនុញ្ញាតឱ្យធាតុកូនស្ថិតក្នុងលំហ 3D រួមគ្នា។'
    },
    khmerExplanation: 'ដើម្បីមើលឃើញជម្រៅ 3D ក្នុង CSS ត្រូវកំណត់ `perspective`។ ការបង្វិល `rotateY(180deg)` ជាមួយ `backface-visibility: hidden` បង្កើតកាតបត់ 3D។',
    terms: [
      { term: 'perspective', def: { en: 'Distance from the viewer to the z=0 plane in pixels.', km: 'ចម្ងាយពីភ្នែកអ្នកមើលទៅផ្ទៃ z=0។' } },
      { term: 'preserve-3d', def: { en: 'Keeps child elements in 3D space rather than flattening them onto the parent.', km: 'រក្សាធាតុកូនក្នុងលំហ 3D មិនឱ្យរាបស្មើ។' } }
    ],
    syntax: {
      title: { en: '3D Perspective Card', km: 'កាត 3D Perspective' },
      code: `.stage { perspective: 600px; }\n.card { transform-style: preserve-3d; transform: rotateX(18deg) rotateY(-24deg); }\n.face { backface-visibility: hidden; }`
    },
    steps: [
      { en: 'Set perspective on the stage container.', km: 'កំណត់ perspective លើធាតុមេ។' },
      { en: 'Apply rotateX and rotateY in degrees for 3D tilt.', km: 'ប្រើ rotateX និង rotateY សម្រាប់ការផ្អៀង 3D។' },
      { en: 'Watch the shared Three.js 3D card match the exact Euler angles.', km: 'មើលកាត 3D ក្នុង Three.js បង្វិលតាមមុំដូចគ្នា។' }
    ],
    visual3d: {
      en: 'Adjust rotateX, rotateY, and perspective sliders to see live CSS 3D and Three.js WebGL stay synchronized.',
      km: 'កែប្រែ rotateX, rotateY និង perspective ដើម្បីមើល CSS 3D និង Three.js បង្វិលស្របគ្នា។'
    },
    topicGuide: [
      {
        title: { en: '1. Pointer Position to 3D Tilt Angles', km: '១. បម្លែងទីតាំង Mouse ទៅមុំ 3D' },
        explanation: { en: 'Normalize pointer offset to [-1, 1] and multiply by maxTilt degrees for smooth card tilt.', km: 'បម្លែងទីតាំង Mouse ទៅ [-1, 1] រួចគុណនឹងមុំអតិបរមាដើម្បីផ្អៀងកាត 3D។' },
        syntax: 'rotateY = normX * maxDeg; rotateX = -normY * maxDeg;',
        code: `function pointerToTilt(nx, ny, maxDeg = 20) {
  return { rotateX: Number((-ny * maxDeg).toFixed(1)), rotateY: Number((nx * maxDeg).toFixed(1)) };
}
console.log(JSON.stringify(pointerToTilt(0.5, -0.5, 24)));`,
        useCase: { en: 'Interactive 3D product cards and dashboard tilt widgets.', km: 'កាតផលិតផល 3D និងផ្ទាំងអន្តរកម្ម។' },
        exercise: { en: 'Compute tilt angles at nx=-1, ny=1 with maxDeg=15.', km: 'គណនាមុំផ្អៀងពេល nx=-1, ny=1 និង maxDeg=15។' }
      }
    ],
    starterCode: `// CSS 06: 3D Perspective & Tilt Controller
const tilt = { rotateX: 22, rotateY: -28, rotateZ: 0, perspective: 520, scale: 1.05 };
console.log("Perspective:", tilt.perspective + "px");
console.log("Tilt:", "rotateX(" + tilt.rotateX + "deg) rotateY(" + tilt.rotateY + "deg)");

sceneAPI.syncCss({
  mode: "transform",
  translateX: 0,
  translateY: 0,
  rotateX: tilt.rotateX,
  rotateY: tilt.rotateY,
  rotateZ: tilt.rotateZ,
  scale: tilt.scale,
  perspective: tilt.perspective
});`,
    expectedOutput: `Perspective: 520px\nTilt: rotateX(22deg) rotateY(-28deg)`,
    mistakes: [
      { en: 'Applying rotateX/rotateY without any perspective — the result looks flat and squashed.', km: 'ប្រើ rotateX/rotateY ដោយគ្មាន perspective ធ្វើឱ្យរូបភាពមើលទៅសំប៉ែតគ្មានជម្រៅ។' }
    ],
    exercise: {
      prompt: { en: 'Write `clampTilt(deg, limit)` that clamps any angle to `[-limit, limit]`.', km: 'សរសេរ `clampTilt(deg, limit)` ដើម្បីកំណត់ដែនមុំក្នុង `[-limit, limit]`។' },
      modelSolution: {
        code: `function clampTilt(deg, limit = 30) {
  return Math.max(-limit, Math.min(limit, deg));
}
console.log(clampTilt(55, 30), clampTilt(-45, 30), clampTilt(12, 30));`,
        explanation: { en: 'Prevents extreme pointer angles from flipping a 3D tilt card unintentionally.', km: 'ការពារកុំឱ្យកាត 3D បង្វិលជ្រុលហួសដែនកំណត់។' }
      }
    }
  }),

  'css-stage-07': makeCssLesson({
    id: 'css-stage-07',
    number: '07',
    badgeEn: 'CSS Transitions',
    badgeKm: 'CSS Transitions',
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'CSS Transitions', km: 'CSS Transitions' },
    objectives: {
      en: [
        'Animate between two states with `transition-property`, `duration`, `timing-function`, and `delay`.',
        'Choose GPU-composited properties (`transform`, `opacity`) over `transition: all`.',
        'React to completion cleanly via the `transitionend` event.'
      ],
      km: [
        'បង្កើតចលនារវាងស្ថានភាពពីរដោយ transition-property, duration, timing-function និង delay។',
        'ជ្រើសរើស `transform` និង `opacity` ជំនួស `transition: all`។',
        'ចាប់ពេលបញ្ចប់ចលនាដោយ `transitionend`។'
      ]
    },
    concept: {
      en: 'CSS Transitions smoothly interpolate a property from state A to state B whenever a class, hover state, or CSS variable changes. Using explicit properties (`transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1)`) avoids unintended animations and keeps frame rates locked at 60fps.',
      km: 'CSS Transitions បង្កើតចលនារលូនពីស្ថានភាព A ទៅ B ពេល class ឬ hover ផ្លាស់ប្តូរ។ ការបញ្ជាក់ property ច្បាស់លាស់ដូច `transform` និង `opacity` ជួយឱ្យរលូន 60fps។'
    },
    khmerExplanation: 'ជៀសវាង `transition: all` ហើយប្រើ `transition: transform 0.3s ease-out, opacity 0.3s ease-out` ដើម្បីប្រសិទ្ធភាពខ្ពស់។',
    terms: [
      { term: 'cubic-bezier()', def: { en: 'Custom acceleration curve controlling how fast an animation starts and settles.', km: 'ខ្សែកោងល្បឿនសម្រាប់កំណត់ចង្វាក់ចាប់ផ្តើម និងបញ្ចប់នៃចលនា។' } },
      { term: 'transitionend', def: { en: 'DOM event fired when a CSS transition finishes for a property.', km: 'Event ដែលដំណើរការពេល CSS transition បញ្ចប់។' } }
    ],
    syntax: {
      title: { en: 'GPU-Safe Transition', km: 'Transition ដែលមានប្រសិទ្ធភាពខ្ពស់' },
      code: `.drawer {\n  transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease;\n}`
    },
    steps: [
      { en: 'Define resting and active CSS states using transform and opacity.', km: 'កំណត់ស្ថានភាពដើម និងសកម្មដោយ transform និង opacity។' },
      { en: 'Attach transition timing on the base class so both enter and exit animate smoothly.', km: 'ដាក់ transition លើ base class ដើម្បីឱ្យទាំងចូល និងចេញមានចលនារលូន។' }
    ],
    visual3d: {
      en: 'Adjust duration in the Transition & Keyframes tab to observe smooth interpolated motion in 3D.',
      km: 'កែប្រែ duration ក្នុងផ្ទាំង Transition & Keyframes ដើម្បីមើលចលនារលូនក្នុង 3D។'
    },
    topicGuide: [
      {
        title: { en: '1. Evaluating Ease-Out Curves', km: '១. ការគណនា Ease-Out Curve' },
        explanation: { en: 'An ease-out cubic curve `1 - (1 - t)^3` starts snappy and decelerates gently to rest.', km: 'ខ្សែកោង ease-out ចាប់ផ្តើមលឿន រួចបន្ថយល្បឿនបន្តិចម្តងៗយ៉ាងរលូន។' },
        syntax: 'easeOutCubic(t) = 1 - Math.pow(1 - t, 3)',
        code: `const easeOut = (t) => Number((1 - Math.pow(1 - t, 3)).toFixed(3));
console.log("t=0.25 ->", easeOut(0.25), "| t=0.5 ->", easeOut(0.5), "| t=1 ->", easeOut(1));`,
        useCase: { en: 'Drawers, dropdown menus, and toast notifications entering the screen.', km: 'ម៉ឺនុយរអិល, dropdown និងការជូនដំណឹង toast។' },
        exercise: { en: 'Calculate easeOut(0.75).', km: 'គណនា easeOut(0.75)។' }
      }
    ],
    starterCode: `// CSS 07: Transition Spec & GPU Property Audit
const props = ["transform", "opacity"];
const gpuSafe = props.every((p) => p === "transform" || p === "opacity");
const durationMs = 350;

console.log("GPU-safe transition:", gpuSafe);
console.log("Rule:", props.map((p) => p + " " + durationMs + "ms ease-out").join(", "));

sceneAPI.syncCss({ mode: "motion", durationMs, keyframePreset: "float", motionPlaying: true });`,
    expectedOutput: `GPU-safe transition: true\nRule: transform 350ms ease-out, opacity 350ms ease-out`,
    mistakes: [
      { en: 'Using `transition: all 0.3s` which accidentally animates color, font-size, or layout width during resizes.', km: 'ប្រើ `transition: all` ដែលធ្វើឱ្យ property មិនចង់បានមានចលនាដោយចៃដន្យ។' }
    ],
    exercise: {
      prompt: { en: 'Write `auditTransition(properties)` returning only non-GPU properties (not transform/opacity).', km: 'សរសេរ `auditTransition(properties)` ត្រឡប់តែ property ដែលមិនមែន transform/opacity។' },
      modelSolution: {
        code: `function auditTransition(properties) {
  return properties.filter((p) => p !== "transform" && p !== "opacity");
}
console.log(JSON.stringify(auditTransition(["transform", "width", "opacity", "top"])));`,
        explanation: { en: 'Flags layout-triggering properties like width and top.', km: 'រកឃើញ property ដែលបង្ក Layout ដូចជា width និង top។' }
      }
    }
  }),

  'css-stage-08': makeCssLesson({
    id: 'css-stage-08',
    number: '08',
    badgeEn: 'Keyframe Animations',
    badgeKm: 'Keyframe Animations',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'CSS Keyframe Animations', km: 'CSS Keyframe Animations' },
    objectives: {
      en: [
        'Author multi-step `@keyframes` timelines with percentage stops (`0%`, `50%`, `100%`).',
        'Control playback with `animation-fill-mode`, `animation-iteration-count`, and `animation-play-state`.',
        'Respect user accessibility preferences with `@media (prefers-reduced-motion: reduce)`.'
      ],
      km: [
        'សរសេរ `@keyframes` ច្រើនជំហានតាមភាគរយ (`0%`, `50%`, `100%`)។',
        'គ្រប់គ្រងការលេងដោយ `animation-fill-mode` និង `animation-play-state`។',
        'គោរពការកំណត់អ្នកប្រើដោយ `@media (prefers-reduced-motion: reduce)`។'
      ]
    },
    concept: {
      en: 'While transitions require a state change between A and B, `@keyframes` define full multi-stage timelines that can loop infinitely, alternate direction, or pause/resume. Always pair continuous motion with a `prefers-reduced-motion: reduce` fallback for users sensitive to vestibular motion.',
      km: '`@keyframes` អនុញ្ញាតឱ្យកំណត់ចលនាច្រើនដំណាក់កាលដែលអាចលេងដដែលៗ ឬបញ្ឈប់/បន្តបាន។ គួរតែមាន `@media (prefers-reduced-motion: reduce)` សម្រាប់អ្នកប្រើដែលមិនចូលចិត្តចលនាខ្លាំង។'
    },
    khmerExplanation: 'ប្រើ `@keyframes` សម្រាប់ចលនាស្វ័យប្រវត្តិ ឬច្រើនជំហាន ហើយប្រើ `animation-fill-mode: forwards` ដើម្បីរក្សាស្ថានភាពចុងក្រោយ។',
    terms: [
      { term: '@keyframes', def: { en: 'At-rule defining intermediate stops along an animation timeline.', km: 'ក្បួនកំណត់ចំណុចជំហាននីមួយៗនៃ Animation។' } },
      { term: 'prefers-reduced-motion', def: { en: 'Media query detecting when the user requests minimal motion.', km: 'Media query ពិនិត្យពេលអ្នកប្រើចង់កាត់បន្ថយចលនា។' } }
    ],
    syntax: {
      title: { en: 'Keyframes + Reduced Motion Guard', km: 'Keyframes និងការការពារ Reduced Motion' },
      code: `@keyframes float {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-10px); }\n}\n@media (prefers-reduced-motion: reduce) {\n  .orb { animation: none; }\n}`
    },
    steps: [
      { en: 'Define keyframes with GPU-friendly transform/opacity stops.', km: 'កំណត់ keyframes ដោយប្រើ transform និង opacity។' },
      { en: 'Toggle animation-play-state between running and paused.', km: 'ប្តូរ animation-play-state រវាង running និង paused។' }
    ],
    visual3d: {
      en: 'Switch between float, pulse, and spin presets in the Transition & Keyframes tab and pause/resume live.',
      km: 'ប្តូររវាង float, pulse និង spin ក្នុងផ្ទាំង Transition & Keyframes ហើយសាកល្បង Pause/Play។'
    },
    topicGuide: [
      {
        title: { en: '1. Interpolating Keyframe Stops', km: '១. ការគណនាចន្លោះ Keyframe' },
        explanation: { en: 'A 3-stop timeline (0% -> 50% -> 100%) peaks halfway and returns smoothly to origin.', km: 'Timeline ៣ ចំណុច (0% -> 50% -> 100%) ឡើងដល់កំពូលនៅពាក់កណ្តាល រួចត្រឡប់មកដើមវិញ។' },
        syntax: 'progress <= 0.5 ? lerp(a, b, progress*2) : lerp(b, c, (progress-0.5)*2)',
        code: `function sampleFloat(p) {
  return p <= 0.5 ? Number((-12 * (p * 2)).toFixed(1)) : Number((-12 * (1 - (p - 0.5) * 2)).toFixed(1));
}
console.log("0%:", sampleFloat(0), "50%:", sampleFloat(0.5), "100%:", sampleFloat(1));`,
        useCase: { en: 'Floating hero badges, loading pulses, and onboarding attention cues.', km: 'ស្លាកអណ្តែត, សញ្ញា loading និងការណែនាំអ្នកប្រើ។' },
        exercise: { en: 'Sample `sampleFloat(0.25)` and `sampleFloat(0.75)`.', km: 'គណនា `sampleFloat(0.25)` និង `sampleFloat(0.75)`។' }
      }
    ],
    starterCode: `// CSS 08: Keyframe Timeline & Reduced-Motion Check
const reducedMotion = false;
const animation = { name: "pulse", durationMs: 900, iterations: "infinite" };
const playState = reducedMotion ? "paused" : "running";

console.log("Animation:", animation.name, animation.durationMs + "ms");
console.log("Play state:", playState);

sceneAPI.syncCss({ mode: "motion", durationMs: animation.durationMs, keyframePreset: animation.name, motionPlaying: !reducedMotion });`,
    expectedOutput: `Animation: pulse 900ms\nPlay state: running`,
    mistakes: [
      { en: 'Forgetting `animation-fill-mode: forwards` on one-shot entrance animations, causing elements to snap back to opacity 0.', km: 'ភ្លេច `animation-fill-mode: forwards` ធ្វើឱ្យធាតុលោតត្រឡប់ទៅស្ថានភាពដើមវិញពេលចប់។' }
    ],
    exercise: {
      prompt: { en: 'Write `getAnimationConfig(prefersReduced)` returning `{ playState, durationMs }`.', km: 'សរសេរ `getAnimationConfig(prefersReduced)` ត្រឡប់ `{ playState, durationMs }`។' },
      modelSolution: {
        code: `function getAnimationConfig(prefersReduced) {
  return prefersReduced
    ? { playState: "paused", durationMs: 0 }
    : { playState: "running", durationMs: 600 };
}
console.log(JSON.stringify(getAnimationConfig(true)), JSON.stringify(getAnimationConfig(false)));`,
        explanation: { en: 'Disables or pauses non-essential motion when prefers-reduced-motion is active.', km: 'បញ្ឈប់ចលនាពេលអ្នកប្រើបើក prefers-reduced-motion។' }
      }
    }
  }),

  'css-stage-09': makeCssLesson({
    id: 'css-stage-09',
    number: '09',
    badgeEn: 'JS Animation & rAF',
    badgeKm: 'JS Animation និង rAF',
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'JavaScript Animation & requestAnimationFrame', km: 'JavaScript Animation និង requestAnimationFrame' },
    objectives: {
      en: [
        'Use `requestAnimationFrame()` instead of `setInterval()` for display-synced 60/120fps motion.',
        'Compute frame-rate-independent motion with `deltaTime` (`dt`) and linear interpolation (`lerp`).',
        'Clean up loops properly with `cancelAnimationFrame()`.'
      ],
      km: [
        'ប្រើ `requestAnimationFrame()` ជំនួស `setInterval()` ដើម្បីចលនារលូនតាមអេក្រង់។',
        'គណនាចលនាមិនអាស្រ័យល្បឿនអេក្រង់ដោយ `deltaTime` និង `lerp`។',
        'បញ្ឈប់ និងសម្អាតរង្វិលជុំដោយ `cancelAnimationFrame()`។'
      ]
    },
    concept: {
      en: '`requestAnimationFrame(callback)` invokes your update function right before the browser repaints the screen and pauses automatically in background tabs. By using `deltaTime` (seconds since last frame) and `lerp(current, target, factor)`, your animations run at the exact same speed on 60Hz laptops and 120Hz phones.',
      km: '`requestAnimationFrame()` ដំណើរការមុន Browser គូរអេក្រង់ថ្មី និងឈប់ស្វ័យប្រវត្តិពេលប្តូរ tab។ ការប្រើ `deltaTime` និង `lerp` ធ្វើឱ្យល្បឿនចលនាស្មើគ្នាគ្រប់អេក្រង់។'
    },
    khmerExplanation: 'រូបមន្ត `lerp(a, b, t) = a + (b - a) * t` ធ្វើឱ្យតម្លៃរំកិលទៅរកគោលដៅយ៉ាងរលូនបំផុត។ កុំភ្លេច `cancelAnimationFrame(id)` ពេលបញ្ឈប់។',
    terms: [
      { term: 'requestAnimationFrame', def: { en: 'Browser API scheduling a callback before the next repaint.', km: 'API របស់ Browser ដែលហៅកូដមុនពេលគូរអេក្រង់បន្ទាប់។' } },
      { term: 'lerp', def: { en: 'Linear interpolation: a + (b - a) * t.', km: 'ការគណនាចន្លោះលីនេអ៊ែរ៖ a + (b - a) * t។' } }
    ],
    syntax: {
      title: { en: 'Delta-Time rAF Loop', km: 'រង្វិលជុំ rAF ដោយប្រើ Delta-Time' },
      code: `let last = performance.now();\nfunction loop(now) {\n  const dt = Math.min(0.05, (now - last) / 1000);\n  last = now;\n  x += (targetX - x) * Math.min(1, 8 * dt);\n  rafId = requestAnimationFrame(loop);\n}`
    },
    steps: [
      { en: 'Clamp delta time (e.g. max 50ms) so tab switches never cause huge jumps.', km: 'កំណត់ដែន delta time (ឧ. 50ms) កុំឱ្យធាតុលោតឆ្ងាយពេលត្រឡប់ពី tab ផ្សេង។' },
      { en: 'Apply lerp each frame and store the ID for cancelAnimationFrame().', km: 'ប្រើ lerp រាល់ frame និងរក្សាទុក ID សម្រាប់ cancelAnimationFrame()។' }
    ],
    visual3d: {
      en: 'Use Play, Pause, and Step Frame in the JS Animation (rAF) tab to see smooth lerp motion synced to 3D.',
      km: 'ប្រើ Play, Pause និង Step Frame ក្នុងផ្ទាំង JS Animation ដើម្បីមើលចលនា lerp ក្នុង 3D។'
    },
    topicGuide: [
      {
        title: { en: '1. Simulating 5 Frames of Lerp', km: '១. សាកល្បង Lerp ៥ Frame' },
        explanation: { en: 'Each frame closes a fixed fraction of the remaining distance, producing natural deceleration.', km: 'រាល់ frame វាបង្រួមចម្ងាយដែលនៅសល់តាមសមាមាត្រថេរ បង្កើតចលនាបន្ថយល្បឿនធម្មជាតិ។' },
        syntax: 'x = x + (target - x) * factor',
        code: `let x = 0;
const target = 100;
for (let f = 1; f <= 5; f++) {
  x = Number((x + (target - x) * 0.25).toFixed(2));
}
console.log("After 5 frames:", x);`,
        useCase: { en: 'Smooth camera follow, magnetic buttons, and progress bar easing.', km: 'កាមេរ៉ាដើរតាមរលូន និង progress bar។' },
        exercise: { en: 'Simulate 3 frames starting from x=0 toward target=80 with factor=0.5.', km: 'គណនា 3 frame ពី x=0 ទៅ target=80 ដោយ factor=0.5។' }
      }
    ],
    starterCode: `// CSS 09: Frame-Rate-Independent Lerp Simulation
function lerp(a, b, t) {
  return a + (b - a) * t;
}

let x = 0;
const target = 100;
for (let frame = 1; frame <= 4; frame++) {
  x = Number(lerp(x, target, 0.25).toFixed(2));
}
console.log("Frame 4 x:", x);

sceneAPI.syncCss({ mode: "raf", rafX: x, rafFrame: 4 });`,
    expectedOutput: `Frame 4 x: 68.36`,
    mistakes: [
      { en: 'Using `setInterval(fn, 16)` which drifts out of sync with the display refresh rate and wastes battery in hidden tabs.', km: 'ប្រើ `setInterval(fn, 16)` ដែលមិនស្របនឹងអេក្រង់ និងស៊ីថ្មពេលលាក់ tab។' }
    ],
    exercise: {
      prompt: { en: 'Write `stepAnimation(current, target, factor, snapEpsilon)` that snaps to `target` when `Math.abs(target - current) < snapEpsilon`.', km: 'សរសេរ `stepAnimation(current, target, factor, snapEpsilon)` ដែលឈប់ចំ `target` ពេលចម្ងាយតូចជាង `snapEpsilon`។' },
      modelSolution: {
        code: `function stepAnimation(current, target, factor = 0.2, snapEpsilon = 0.5) {
  const next = current + (target - current) * factor;
  return Math.abs(target - next) < snapEpsilon ? target : Number(next.toFixed(2));
}
console.log(stepAnimation(99.6, 100, 0.2, 0.5), stepAnimation(0, 100, 0.2, 0.5));`,
        explanation: { en: 'Prevents infinite micro-oscillation once the element reaches its target.', km: 'ការពារកុំឱ្យចលនាគណនាគ្មានទីបញ្ចប់ពេលដល់គោលដៅ។' }
      }
    }
  }),

  'css-stage-10': makeCssLesson({
    id: 'css-stage-10',
    number: '10',
    badgeEn: 'Scroll & IO',
    badgeKm: 'Scroll និង IO',
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Scroll & Intersection Animations', km: 'Scroll និង Intersection Animations' },
    objectives: {
      en: [
        'Use `IntersectionObserver` to trigger reveal animations without heavy scroll-event polling.',
        'Configure `threshold` and `rootMargin` for early or centered reveals.',
        'Compute scroll progress ratios cleanly using passive scroll listeners.'
      ],
      km: [
        'ប្រើ `IntersectionObserver` ដើម្បីបង្ហាញធាតុតាមការរំកិលដោយមិនបន្ថយល្បឿនទំព័រ។',
        'កំណត់ `threshold` និង `rootMargin` ឱ្យសមស្រប។',
        'គណនាភាគរយការរំកិលដោយ passive scroll listeners។'
      ]
    },
    concept: {
      en: 'Listening to every scroll pixel and calling `getBoundingClientRect()` hurts performance. `IntersectionObserver` lets the browser asynchronously notify you only when an element crosses a visibility threshold (e.g. `threshold: 0.25`). For continuous progress bars, use `{ passive: true }` scroll listeners and update a single `--scroll` CSS variable.',
      km: '`IntersectionObserver` ឱ្យ Browser ជូនដំណឹងតែពេលធាតុចូល ឬចេញពីអេក្រង់តាម `threshold` ដោយមិនប៉ះពាល់ល្បឿន។ សម្រាប់ progress bar ប្រើ `{ passive: true }`។'
    },
    khmerExplanation: 'ប្រើ `IntersectionObserver` សម្រាប់ reveal animation ហើយហៅ `observer.unobserve(entry.target)` បើចង់ឱ្យវាលេងតែម្តង។',
    terms: [
      { term: 'IntersectionObserver', def: { en: 'Browser API observing visibility of elements inside a viewport or scroll container.', km: 'API តាមដានថាធាតុណាខ្លះកំពុងមើលឃើញលើអេក្រង់។' } },
      { term: 'Passive Listener', def: { en: 'Event listener option `{ passive: true }` promising not to call preventDefault() for smoother scrolling.', km: 'ជម្រើស `{ passive: true }` ជួយឱ្យការរំកិលអេក្រង់រលូន។' } }
    ],
    syntax: {
      title: { en: 'IntersectionObserver Reveal', km: 'ការប្រើ IntersectionObserver' },
      code: `const io = new IntersectionObserver((entries) => {\n  entries.forEach((e) => {\n    if (e.isIntersecting) {\n      e.target.classList.add('is-visible');\n      io.unobserve(e.target);\n    }\n  });\n}, { threshold: 0.25 });`
    },
    steps: [
      { en: 'Choose a threshold between 0.0 and 1.0.', km: 'ជ្រើសរើស threshold ចន្លោះ 0.0 ដល់ 1.0។' },
      { en: 'Add a reveal class when entry.isIntersecting becomes true.', km: 'បន្ថែម class បង្ហាញពេល entry.isIntersecting ជា true។' }
    ],
    visual3d: {
      en: 'Drag the scroll and threshold sliders in the Scroll & IO tab to watch cards cross the visibility threshold.',
      km: 'ទាញ slider scroll និង threshold ក្នុងផ្ទាំង Scroll & IO ដើម្បីមើលកាតបង្ហាញឡើង។'
    },
    topicGuide: [
      {
        title: { en: '1. Computing Scroll Progress Percentage', km: '១. ការគណនាភាគរយ Scroll' },
        explanation: { en: 'Divide scrollY by (scrollHeight - innerHeight) and clamp between 0 and 100.', km: 'ចែក scrollY នឹង (scrollHeight - innerHeight) ហើយកំណត់ដែន 0 ដល់ 100។' },
        syntax: 'Math.min(100, Math.max(0, (scrollY / maxScroll) * 100))',
        code: `function scrollPercent(scrollY, docHeight, viewHeight) {
  const max = Math.max(1, docHeight - viewHeight);
  return Math.round(Math.min(100, Math.max(0, (scrollY / max) * 100)));
}
console.log("Progress:", scrollPercent(600, 2000, 800) + "%");`,
        useCase: { en: 'Reading progress bars at the top of documentation and blog articles.', km: 'របារបង្ហាញវឌ្ឍនភាពអាននៅផ្នែកខាងលើនៃទំព័រ។' },
        exercise: { en: 'Calculate progress at scrollY=1200, docHeight=2000, viewHeight=800.', km: 'គណនាភាគរយពេល scrollY=1200, docHeight=2000, viewHeight=800។' }
      }
    ],
    starterCode: `// CSS 10: IntersectionObserver Threshold Evaluation
const entries = [
  { id: "sec-hero", ratio: 0.9 },
  { id: "sec-features", ratio: 0.45 },
  { id: "sec-pricing", ratio: 0.1 }
];
const threshold = 0.4;
const revealed = entries.filter((e) => e.ratio >= threshold).map((e) => e.id);
console.log("Revealed:", revealed.join(", "));`,
    expectedOutput: `Revealed: sec-hero, sec-features`,
    mistakes: [
      { en: 'Forgetting to disconnect or unobserve elements, causing memory leaks in single-page apps.', km: 'ភ្លេចហៅ disconnect() ឬ unobserve() ធ្វើឱ្យស៊ីអង្គចងចាំក្នុង SPA។' }
    ],
    exercise: {
      prompt: { en: 'Write `evaluateIntersections(entries, threshold)` returning `{ visibleCount, ids }`.', km: 'សរសេរ `evaluateIntersections(entries, threshold)` ត្រឡប់ `{ visibleCount, ids }`។' },
      modelSolution: {
        code: `function evaluateIntersections(entries, threshold = 0.5) {
  const ids = entries.filter((e) => e.ratio >= threshold).map((e) => e.id);
  return { visibleCount: ids.length, ids };
}
console.log(JSON.stringify(evaluateIntersections([{ id: "a", ratio: 0.8 }, { id: "b", ratio: 0.2 }], 0.5)));`,
        explanation: { en: 'Matches how IntersectionObserver filters entries against a threshold.', km: 'ច្រោះធាតុដែលឆ្លង threshold ដូច IntersectionObserver។' }
      }
    }
  }),

  'css-stage-11': makeCssLesson({
    id: 'css-stage-11',
    number: '11',
    badgeEn: 'SVG, Canvas & FX',
    badgeKm: 'SVG, Canvas និង FX',
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'SVG, Canvas & Visual Effects', km: 'SVG, Canvas និង Visual Effects' },
    objectives: {
      en: [
        'Animate SVG paths with `stroke-dasharray` and `stroke-dashoffset`.',
        'Scale HTML5 Canvas cleanly for high-DPI displays using `devicePixelRatio`.',
        'Apply CSS `filter` (`blur`, `drop-shadow`) and `backdrop-filter` responsibly.'
      ],
      km: [
        'បង្កើតចលនាគូសខ្សែ SVG ដោយ `stroke-dasharray` និង `stroke-dashoffset`។',
        'កំណត់ទំហំ HTML5 Canvas ឱ្យច្បាស់លើអេក្រង់ High-DPI ដោយ `devicePixelRatio`។',
        'ប្រើ CSS `filter` និង `backdrop-filter` ដោយប្រយ័ត្នប្រយែង។'
      ]
    },
    concept: {
      en: 'SVG excels at crisp vector icons, progress rings, and line-drawing animations via `stroke-dashoffset`. HTML5 `<canvas>` excels at hundreds of moving particles or real-time visualizations using immediate-mode 2D drawing scaled by `window.devicePixelRatio`.',
      km: 'SVG ល្អបំផុតសម្រាប់ icon ច្បាស់ និងរង្វង់ progress ដោយ `stroke-dashoffset`។ ចំណែក HTML5 `<canvas>` ល្អសម្រាប់ភាគល្អិតរាប់រយ ដោយគុណទំហំនឹង `devicePixelRatio`។'
    },
    khmerExplanation: 'សម្រាប់រង្វង់ progress ក្នុង SVG៖ ប្រវែងរង្វង់ `C = 2 * PI * r` ហើយ `stroke-dashoffset = C * (1 - progress)`។',
    terms: [
      { term: 'stroke-dashoffset', def: { en: 'Shifts where an SVG dashed stroke starts, enabling line-drawing animations.', km: 'រំកិលចំណុចចាប់ផ្តើមនៃខ្សែ SVG ដើម្បីបង្កើតចលនាគូសខ្សែ។' } },
      { term: 'devicePixelRatio', def: { en: 'Ratio of physical pixels to CSS pixels on high-DPI screens.', km: 'សមាមាត្រ pixel ពិតធៀបនឹង CSS pixel លើអេក្រង់ច្បាស់។' } }
    ],
    syntax: {
      title: { en: 'SVG Progress Ring Math', km: 'ការគណនារង្វង់ Progress SVG' },
      code: `const circumference = 2 * Math.PI * radius;\nconst dashOffset = circumference * (1 - progress);`
    },
    steps: [
      { en: 'Compute SVG circumference from radius.', km: 'គណនាបរិមាត្ររង្វង់ពីកាំ (radius)។' },
      { en: 'Set stroke-dasharray = circumference and animate stroke-dashoffset toward 0.', km: 'កំណត់ stroke-dasharray និងបន្ថយ stroke-dashoffset ទៅ 0។' }
    ],
    visual3d: {
      en: 'Combine rAF motion with SVG progress rings or Canvas particle loops for crisp 60fps effects.',
      km: 'ផ្សំ rAF ជាមួយរង្វង់ SVG ឬ Canvas ដើម្បីបង្កើតចលនា 60fps ច្បាស់ល្អ។'
    },
    topicGuide: [
      {
        title: { en: '1. High-DPI Canvas Backing Size', km: '១. ទំហំ Canvas សម្រាប់ High-DPI' },
        explanation: { en: 'Multiply logical width/height by devicePixelRatio so lines stay razor sharp on Retina screens.', km: 'គុណទំហំ width/height នឹង devicePixelRatio ដើម្បីកុំឱ្យ Canvas ព្រាល។' },
        syntax: 'backingWidth = cssWidth * dpr',
        code: `const cssW = 320, cssH = 180, dpr = 2;
console.log("Backing store:", cssW * dpr + "x" + cssH * dpr);`,
        useCase: { en: 'Crisp charts, signature pads, and 2D particle backgrounds.', km: 'ក្រាហ្វិកច្បាស់, ប្រអប់ហត្ថលេខា និងផ្ទៃភាគល្អិត 2D។' },
        exercise: { en: 'Compute backing dimensions for 400x200 at dpr=1.5.', km: 'គណនាទំហំ backing សម្រាប់ 400x200 នៅ dpr=1.5។' }
      }
    ],
    starterCode: `// CSS 11: SVG Progress Ring Dash-Offset Calculation
const radius = 50;
const circumference = Number((2 * Math.PI * radius).toFixed(2));
const progress = 0.75;
const dashOffset = Number((circumference * (1 - progress)).toFixed(2));

console.log("Circumference:", circumference);
console.log("75% dashOffset:", dashOffset);`,
    expectedOutput: `Circumference: 314.16\n75% dashOffset: 78.54`,
    mistakes: [
      { en: 'Setting Canvas width/height only in CSS without updating the HTML attributes, causing blurry stretched pixels.', km: 'កំណត់ទំហំ Canvas តែក្នុង CSS ដោយមិនកែ attribute width/height ធ្វើឱ្យរូបភាពព្រាល។' }
    ],
    exercise: {
      prompt: { en: 'Write `ringDashOffset(radius, percent)` returning the dashOffset rounded to 2 decimals.', km: 'សរសេរ `ringDashOffset(radius, percent)` ត្រឡប់ dashOffset បង្គត់ ២ ខ្ទង់។' },
      modelSolution: {
        code: `function ringDashOffset(radius, percent) {
  const c = 2 * Math.PI * radius;
  const p = Math.max(0, Math.min(100, percent)) / 100;
  return Number((c * (1 - p)).toFixed(2));
}
console.log(ringDashOffset(50, 100), ringDashOffset(50, 50));`,
        explanation: { en: 'At 100% progress, dashOffset reaches 0 so the entire SVG circle is drawn.', km: 'នៅ 100% តម្លៃ dashOffset ស្មើ 0 ដែលបង្ហាញរង្វង់ពេញ។' }
      }
    }
  }),

  'css-stage-12': makeCssLesson({
    id: 'css-stage-12',
    number: '12',
    badgeEn: 'Animation Projects',
    badgeKm: 'គម្រោង Animation',
    duration: { en: '40 min', km: '៤០ នាទី' },
    title: { en: 'Interactive Animation Projects', km: 'គម្រោង Animation អន្តរកម្ម' },
    objectives: {
      en: [
        'Combine CSS Variables, 3D Transforms, requestAnimationFrame(), and reduced-motion guards in one architecture.',
        'Separate state updates from DOM/3D rendering for clean 60fps performance.',
        'Build a reusable interactive 3D motion card controller.'
      ],
      km: [
        'ផ្សំ CSS Variables, 3D Transforms, requestAnimationFrame() និង reduced-motion ក្នុងស្ថាបត្យកម្មតែមួយ។',
        'បំបែកការគណនា state ពីការបង្ហាញ DOM/3D ដើម្បីរលូន 60fps។',
        'បង្កើត Interactive 3D Motion Card Controller ដែលអាចប្រើឡើងវិញបាន។'
      ]
    },
    concept: {
      en: 'Production interactive animations combine everything in this track: CSS Variables hold theme tokens, pointer input sets target tilt angles, `requestAnimationFrame()` smoothly interpolates current angles toward target angles via `lerp`, and `prefers-reduced-motion` gracefully disables motion when requested.',
      km: 'គម្រោង Animation ពិតប្រាកដផ្សំ CSS Variables, មុំផ្អៀង 3D ពី Mouse, ការគណនារលូនតាម `requestAnimationFrame()` + `lerp` និងការគោរព `prefers-reduced-motion`។'
    },
    khmerExplanation: 'ស្ថាបត្យកម្មល្អបំផុតគឺ Input -> Target State -> rAF Lerp -> CSS Variable / Transform + 3D Sync។',
    terms: [
      { term: 'State-Driven Motion', def: { en: 'Updating a lightweight JS state object and applying batched CSS/3D transforms per frame.', km: 'ការកែប្រែ state ក្នុង JS រួចបញ្ជូនទៅ CSS/3D តែម្តងក្នុងមួយ frame។' } }
    ],
    syntax: {
      title: { en: 'Unified Motion Controller', km: 'Motion Controller រួម' },
      code: `current.rx = lerp(current.rx, target.rx, 0.15);\ncurrent.ry = lerp(current.ry, target.ry, 0.15);\ncard.style.setProperty('--rx', current.rx + 'deg');`
    },
    steps: [
      { en: 'Capture pointer target angles and clamp them safely.', km: 'ចាប់មុំគោលដៅពី Mouse ហើយកំណត់ដែនសុវត្ថិភាព។' },
      { en: 'Smoothly interpolate angles across frames with lerp.', km: 'គណនាមុំបន្តិចម្តងៗតាម frame ដោយ lerp។' },
      { en: 'Emit CSS transform string and sync to the shared 3D stage.', km: 'បង្កើត CSS transform និងធ្វើសមកាលកម្មទៅផ្ទាំង 3D។' }
    ],
    visual3d: {
      en: 'Run the starter code to watch the unified 3D tilt controller synchronize CSS and Three.js together.',
      km: 'ដំណើរការកូដដើមដើម្បីមើល 3D tilt controller ធ្វើសមកាលកម្ម CSS និង Three.js ព្រមគ្នា។'
    },
    topicGuide: [
      {
        title: { en: '1. Complete 3D Tilt + Theme Pipeline', km: '១. ប្រព័ន្ធ 3D Tilt និង Theme ពេញលេញ' },
        explanation: { en: 'Keep motion math pure and testable so you can drive both CSS cards and Three.js meshes from one controller.', km: 'រក្សាការគណនាចលនាជាអនុគមន៍សុទ្ធ ដើម្បីអាចបញ្ជាទាំង CSS និង Three.js ពី controller តែមួយ។' },
        syntax: 'controller.step(dt) -> { rx, ry, css }',
        code: `const state = { rx: 0, ry: 0 };
const target = { rx: 16, ry: -20 };
state.rx = Number((state.rx + (target.rx - state.rx) * 0.5).toFixed(1));
state.ry = Number((state.ry + (target.ry - state.ry) * 0.5).toFixed(1));
console.log("Mid-frame tilt:", state.rx + "deg", state.ry + "deg");`,
        useCase: { en: 'Interactive landing page showcases, 3D portfolios, and game UI cards.', km: 'ទំព័រណែនាំផលិតផល, Portfolio 3D និងកាត UI ហ្គេម។' },
        exercise: { en: 'Run a second interpolation step toward target.', km: 'ដំណើរការជំហាន lerp ទី ២ ទៅរក target។' }
      }
    ],
    starterCode: `// CSS 12: Unified Interactive 3D Motion Controller
const controller = {
  hue: 265,
  perspective: 640,
  rx: 0,
  ry: 0,
  targetRx: 20,
  targetRy: -24,
  step(factor = 0.5) {
    this.rx = Number((this.rx + (this.targetRx - this.rx) * factor).toFixed(1));
    this.ry = Number((this.ry + (this.targetRy - this.ry) * factor).toFixed(1));
  }
};

controller.step(0.5);
controller.step(0.5);
console.log("Hue:", controller.hue, "| Tilt:", controller.rx + "deg,", controller.ry + "deg");

sceneAPI.syncCss({
  mode: "transform",
  hue: controller.hue,
  rotateX: controller.rx,
  rotateY: controller.ry,
  rotateZ: 0,
  scale: 1.08,
  perspective: controller.perspective
});`,
    expectedOutput: `Hue: 265 | Tilt: 15deg, -18deg`,
    mistakes: [
      { en: 'Duplicating animation loops across multiple widgets instead of managing cleanup on unmount.', km: 'បង្កើតរង្វិលជុំ rAF ច្រើនជាន់គ្នាដោយមិនសម្អាតពេលបិទ widget។' }
    ],
    exercise: {
      prompt: { en: 'Build `createMotionCard(maxDeg)` with `setPointer(nx, ny)` and `step(lerp)` returning `{ rx, ry }`.', km: 'សរសេរ `createMotionCard(maxDeg)` ដែលមាន `setPointer(nx, ny)` និង `step(lerp)` ត្រឡប់ `{ rx, ry }`។' },
      modelSolution: {
        code: `function createMotionCard(maxDeg = 20) {
  let rx = 0, ry = 0, tx = 0, ty = 0;
  return {
    setPointer(nx, ny) {
      tx = Math.max(-maxDeg, Math.min(maxDeg, -ny * maxDeg));
      ty = Math.max(-maxDeg, Math.min(maxDeg, nx * maxDeg));
    },
    step(f = 0.5) {
      rx = Number((rx + (tx - rx) * f).toFixed(2));
      ry = Number((ry + (ty - ry) * f).toFixed(2));
      return { rx, ry };
    }
  };
}
const card = createMotionCard(20);
card.setPointer(1, -0.5);
console.log(JSON.stringify(card.step(0.5)));`,
        explanation: { en: 'Clean stateful motion controller ready for both CSS transforms and 3D WebGL.', km: 'Motion controller ស្អាត និងអាចប្រើបានទាំង CSS និង Three.js។' }
      }
    }
  })
};

export const VISUAL_STEPS_CSS_01_12 = {
  'css-stage-01': [
    { line: 2, code: 'const rule = document.styleSheets[0].cssRules[0];', vars: { model: 'CSSOM', rules: '1' }, en: 'The browser parses CSS stylesheets into live CSSOM rule objects.', km: 'Browser បំប្លែងកូដ CSS ទៅជា CSSOM rule objects។' },
    { line: 5, code: 'sceneAPI.syncCss({ mode: "variables", hue: 225 });', vars: { mode: '"variables"', hue: '225' }, en: 'Sync live CSSOM state into the shared 3D CSS & Animation visualizer.', km: 'ធ្វើសមកាលកម្ម CSSOM ទៅផ្ទាំង 3D CSS & Animation។' }
  ],
  'css-stage-02': [
    { line: 2, code: 'const styles = getComputedStyle(element);', vars: { resolved: 'computed px/rgb' }, en: 'getComputedStyle() returns final resolved values after cascade and inheritance.', km: 'getComputedStyle() ត្រឡប់តម្លៃ CSS ចុងក្រោយក្រោយការគណនា cascade។' },
    { line: 6, code: 'const specificity = [idCount, classCount, tagCount];', vars: { score: '[1, 2, 1]' }, en: 'Specificity tuples (ID, Class, Element) decide which competing rule wins.', km: 'ពិន្ទុ Specificity (ID, Class, Element) កំណត់ច្បាប់ណាឈ្នះ។' }
  ],
  'css-stage-03': [
    { line: 2, code: 'root.style.setProperty("--accent-hue", "265");', vars: { '--accent-hue': '"265"' }, en: 'Updating a CSS Custom Property on :root updates every inheriting component instantly.', km: 'ការកែ CSS Custom Property លើ :root ធ្វើឱ្យធាតុទាំងអស់ប្តូរពណ៌ភ្លាមៗ។' },
    { line: 6, code: 'sceneAPI.syncCss({ mode: "variables", hue: 265 });', vars: { theme: 'Violet', hue: '265' }, en: 'Propagate the dynamic CSS variable into the 3D scene material color.', km: 'បញ្ជូនពណ៌ CSS variable ទៅសម្ភារៈ 3D។' }
  ],
  'css-stage-04': [
    { line: 2, code: 'box.style.boxSizing = "border-box";', vars: { boxSizing: '"border-box"', totalWidth: '200px' }, en: 'With border-box, padding and border stay inside the declared 200px width.', km: 'ជាមួយ border-box តម្លៃ padding និង border ស្ថិតនៅក្នុងទទឹង 200px។' },
    { line: 6, code: 'const total = width + padding * 2 + border * 2;', vars: { boxSizing: '"content-box"', totalWidth: '260px' }, en: 'With content-box, padding and border expand the total rendered box size.', km: 'ជាមួយ content-box តម្លៃ padding និង border បន្ថែមទទឹងសរុប។' }
  ],
  'css-stage-05': [
    { line: 2, code: 'el.style.transform = "translate(40px, -10px) rotate(20deg) scale(1.1)";', vars: { tx: '40px', rotZ: '20deg', scale: '1.1' }, en: '2D transforms run on the GPU compositor without triggering expensive layout reflows.', km: '2D transforms ដំណើរការលើ GPU ដោយមិនបង្ក layout reflow។' },
    { line: 6, code: 'sceneAPI.syncCss({ mode: "transform", rotateZ: 20, scale: 1.1 });', vars: { compositor: 'GPU' }, en: 'Mirror the 2D transform matrix directly onto the 3D stage card.', km: 'ឆ្លុះបញ្ចាំង 2D transform លើកាត 3D។' }
  ],
  'css-stage-06': [
    { line: 2, code: 'stage.style.perspective = "480px";', vars: { perspective: '480px', depth: 'Strong' }, en: 'Smaller perspective values move the virtual camera closer for stronger 3D foreshortening.', km: 'តម្លៃ perspective តូចធ្វើឱ្យជម្រៅ 3D មើលទៅកាន់តែច្បាស់។' },
    { line: 5, code: 'card.style.transform = "rotateX(18deg) rotateY(-24deg)";', vars: { rotateX: '18deg', rotateY: '-24deg' }, en: 'Combine rotateX and rotateY with preserve-3d for interactive spatial cards.', km: 'ផ្សំ rotateX និង rotateY ជាមួយ preserve-3d សម្រាប់កាត 3D។' }
  ],
  'css-stage-07': [
    { line: 2, code: 'el.style.transition = "transform 400ms cubic-bezier(0.22, 1, 0.36, 1)";', vars: { duration: '400ms', easing: 'ease-out' }, en: 'CSS transitions smoothly interpolate property changes over duration using an easing curve.', km: 'CSS transitions បង្កើតចលនារលូនតាមរយៈពេល និងខ្សែកោង easing។' },
    { line: 6, code: 'sceneAPI.syncCss({ mode: "motion", durationMs: 400, keyframePreset: "float" });', vars: { playing: 'true' }, en: 'Preview the eased transition timing in the 3D motion stage.', km: 'មើលល្បឿន transition លើផ្ទាំងចលនា 3D។' }
  ],
  'css-stage-08': [
    { line: 2, code: '@keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.12); } }', vars: { preset: '"pulse"', frames: '3 stops' }, en: '@keyframes defines multi-stop timelines independent of state toggles.', km: '@keyframes កំណត់ជំហានចលនាច្រើនដំណាក់កាលដោយឯករាជ្យ។' },
    { line: 6, code: 'sceneAPI.syncCss({ mode: "motion", keyframePreset: "spin", durationMs: 1200 });', vars: { preset: '"spin"', duration: '1200ms' }, en: 'Switch keyframe presets live to compare pulse, float, and spin timelines.', km: 'ប្តូរ keyframe preset ផ្ទាល់ដើម្បីប្រៀបធៀបចលនា។' }
  ],
  'css-stage-09': [
    { line: 3, code: 'x = Number(lerp(x, target, 0.25).toFixed(2));', vars: { frame: '1', x: '25', target: '100' }, en: 'Each requestAnimationFrame tick moves x 25% closer to target for organic damping.', km: 'រាល់ frame នៃ rAF រំកិល x 25% ទៅជិតគោលដៅយ៉ាងរលូន។' },
    { line: 7, code: 'sceneAPI.syncCss({ mode: "raf", rafX: 68.36, rafFrame: 4 });', vars: { frame: '4', x: '68.36' }, en: 'After 4 lerp frames x reaches 68.36 and syncs smoothly to the 3D stage.', km: 'ក្រោយ 4 frame តម្លៃ x ដល់ 68.36 ហើយធ្វើសមកាលកម្មទៅ 3D។' }
  ],
  'css-stage-10': [
    { line: 2, code: 'const io = new IntersectionObserver(onIntersect, { threshold: 0.4 });', vars: { threshold: '0.4' }, en: 'IntersectionObserver fires asynchronously only when elements cross the visibility ratio.', km: 'IntersectionObserver ជូនដំណឹងតែពេលធាតុឆ្លងកម្រិត threshold។' },
    { line: 6, code: 'const revealed = entries.filter((e) => e.ratio >= threshold);', vars: { revealed: '2 sections' }, en: 'Sections meeting ratio >= 0.4 receive the reveal class without scroll-jank.', km: 'ផ្នែកដែលមាន ratio >= 0.4 នឹងបង្ហាញឡើងយ៉ាងរលូន។' }
  ],
  'css-stage-11': [
    { line: 2, code: 'const circumference = 2 * Math.PI * radius;', vars: { radius: '50', circumference: '314.16' }, en: 'Compute the exact SVG circle perimeter to configure stroke-dasharray.', km: 'គណនាបរិមាត្ររង្វង់ SVG សម្រាប់ stroke-dasharray។' },
    { line: 5, code: 'const dashOffset = circumference * (1 - progress);', vars: { progress: '0.75', dashOffset: '78.54' }, en: 'Reducing stroke-dashoffset toward 0 animates the SVG progress ring cleanly.', km: 'ការបន្ថយ stroke-dashoffset ទៅ 0 បង្កើតចលនាគូសរង្វង់ progress។' }
  ],
  'css-stage-12': [
    { line: 7, code: 'controller.step(0.5); // interpolate rx & ry toward pointer target', vars: { rx: '15deg', ry: '-18deg' }, en: 'Separate pure motion state math from DOM/3D rendering for smooth 60fps control.', km: 'បំបែកការគណនា state ពីការបង្ហាញ DOM/3D ដើម្បីរក្សាល្បឿន 60fps។' },
    { line: 12, code: 'sceneAPI.syncCss({ mode: "transform", hue: 265, rotateX: 15, rotateY: -18 });', vars: { hue: '265', perspective: '640px' }, en: 'Drive both CSS Variables/3D Transforms and Three.js from one unified controller.', km: 'បញ្ជាទាំង CSS 3D Transforms និង Three.js ពី controller តែមួយ។' }
  ]
};
