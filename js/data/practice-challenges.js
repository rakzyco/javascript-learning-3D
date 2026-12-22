/**
 * Bilingual Practice Challenges Data (c1–c6)
 * Each challenge includes starter code, hints, bilingual explanations,
 * and an isolated validation test script run inside the safe sandbox.
 */

export const PRACTICE_CHALLENGES = {
  c1: {
    id: 'c1',
    difficulty: 'beginner',
    metaKey: 'practicePage.c1Meta',
    title: {
      en: 'Filter Active 3D Objects',
      km: 'ចម្រោះវត្ថុ 3D ដែលកំពុងបង្ហាញ'
    },
    instructions: {
      en: 'Write a function getVisibleMeshes(meshes) that uses Array.filter() to return only objects where visible === true.',
      km: 'សរសេរ Function ឈ្មោះ getVisibleMeshes(meshes) ដែលប្រើ Array.filter() ដើម្បីត្រឡប់តែវត្ថុដែលមាន visible === true ប៉ុណ្ណោះ។'
    },
    hint: {
      en: 'Return meshes.filter((item) => item.visible === true);',
      km: 'ប្រើ return meshes.filter((item) => item.visible === true);'
    },
    explanation: {
      en: 'Array.filter() creates a new array containing only items whose callback returns true—ideal for selecting active meshes in a 3D scene without mutating the original list.',
      km: 'Array.filter() បង្កើត Array ថ្មីដែលផ្ទុកតែធាតុដែលលក្ខខណ្ឌពិត (true)។ វាល្អណាស់សម្រាប់ជ្រើសរើសវត្ថុ 3D ដែលកំពុងបង្ហាញដោយមិនកែប្រែបញ្ជីដើម។'
    },
    starterCode: `function getVisibleMeshes(meshes) {
  // TODO: Return only meshes where visible === true
  return meshes;
}

const sceneObjects = [
  { name: "HeroCube", visible: true },
  { name: "HiddenWall", visible: false },
  { name: "LightOrb", visible: true }
];

console.log(getVisibleMeshes(sceneObjects));`,
    validationHarness: `
;(() => {
  if (typeof getVisibleMeshes !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const sample = [
    { name: 'A', visible: true },
    { name: 'B', visible: false },
    { name: 'C', visible: true }
  ];
  const res = getVisibleMeshes(sample);
  const ok = Array.isArray(res) && res.length === 2 && res[0].name === 'A' && res[1].name === 'C';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_FILTER');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getVisibleMeshes(meshes).',
        km: 'សូមរក្សាឈ្មោះ Function ជា getVisibleMeshes(meshes)។'
      },
      WRONG_FILTER: {
        en: 'Your function returned the wrong items. Use meshes.filter((m) => m.visible === true).',
        km: 'លទ្ធផលមិនទាន់ត្រឹមត្រូវទេ។ សូមប្រើ meshes.filter((m) => m.visible === true)។'
      }
    }
  },

  c2: {
    id: 'c2',
    difficulty: 'beginner',
    metaKey: 'practicePage.c2Meta',
    title: {
      en: 'Vector3 Position Updater',
      km: 'ធ្វើបច្ចុប្បន្នភាពទីតាំង Vector3'
    },
    instructions: {
      en: 'Write a function movePosition(pos, dx, dy, dz) that returns a NEW object with updated x, y, and z coordinates (pos.x + dx, pos.y + dy, pos.z + dz).',
      km: 'សរសេរ Function ឈ្មោះ movePosition(pos, dx, dy, dz) ដែលត្រឡប់ Object ថ្មីមានកូអរដោនេ x, y, z បូកបន្ថែម (pos.x + dx, pos.y + dy, pos.z + dz)។'
    },
    hint: {
      en: 'Return { x: pos.x + dx, y: pos.y + dy, z: pos.z + dz };',
      km: 'ប្រើ return { x: pos.x + dx, y: pos.y + dy, z: pos.z + dz };'
    },
    explanation: {
      en: 'Returning a new { x, y, z } object keeps position updates predictable and avoids accidental mutations across shared 3D coordinates.',
      km: 'ការត្រឡប់ Object ថ្មី { x, y, z } ជួយឱ្យការផ្លាស់ប្តូរទីតាំង 3D មានភាពច្បាស់លាស់ និងមិនបង្កការកែប្រែដោយចៃដន្យលើទិន្នន័យដើម។'
    },
    starterCode: `function movePosition(pos, dx, dy, dz) {
  // TODO: Return a new object with updated x, y, z values
  return pos;
}

const start = { x: 1, y: 2, z: -1 };
const next = movePosition(start, 2, -0.5, 3);
console.log("Updated position:", next);`,
    validationHarness: `
;(() => {
  if (typeof movePosition !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const orig = { x: 1, y: 2, z: -1 };
  const out = movePosition(orig, 2, -0.5, 3);
  const ok = out && out !== orig && out.x === 3 && out.y === 1.5 && out.z === 2 && orig.x === 1;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_VECTOR');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named movePosition(pos, dx, dy, dz).',
        km: 'សូមរក្សាឈ្មោះ Function ជា movePosition(pos, dx, dy, dz)។'
      },
      WRONG_VECTOR: {
        en: 'Make sure you return a NEW object { x: pos.x + dx, y: pos.y + dy, z: pos.z + dz } without mutating pos.',
        km: 'ត្រូវប្រាកដថាអ្នកត្រឡប់ Object ថ្មី { x: pos.x + dx, y: pos.y + dy, z: pos.z + dz } ដោយមិនកែប្រែ pos ដើម។'
      }
    }
  },

  c3: {
    id: 'c3',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c3Meta',
    title: {
      en: 'Keyboard Camera Controller',
      km: 'បញ្ជាកាមេរ៉ាតាមក្តារចុច'
    },
    instructions: {
      en: 'Complete handleKeyDirection(key, state) so "ArrowRight" adds +1 to state.x, "ArrowLeft" subtracts 1 from state.x, "ArrowUp" adds +1 to state.y, and "ArrowDown" subtracts 1 from state.y. Return the updated state.',
      km: 'បំពេញ handleKeyDirection(key, state) ដើម្បីឱ្យ "ArrowRight" បូក 1 លើ state.x, "ArrowLeft" ដក 1 ពី state.x, "ArrowUp" បូក 1 លើ state.y និង "ArrowDown" ដក 1 ពី state.y រួចត្រឡប់ state។'
    },
    hint: {
      en: 'Use if / else if (or switch(key)) to adjust state.x and state.y, then return state.',
      km: 'ប្រើ if / else if (ឬ switch(key)) ដើម្បីកែ state.x និង state.y រួច return state។'
    },
    explanation: {
      en: 'Separating pure keyboard state logic into a testable function makes DOM keydown listeners and Three.js camera controls clean, reusable, and easy to debug.',
      km: 'ការបំបែកតក្កវិជ្ជាបញ្ជាក្តារចុចជា Function ដាច់ដោយឡែក ធ្វើឱ្យ Event Listener និងការបញ្ជាកាមេរ៉ា Three.js ស្អាត និងងាយស្រួលសាកល្បង។'
    },
    starterCode: `function handleKeyDirection(key, state) {
  // TODO: Update state.x and state.y for ArrowRight, ArrowLeft, ArrowUp, ArrowDown
  if (key === "ArrowRight") {
    state.x += 1;
  }
  return state;
}

const cam = { x: 0, y: 0 };
console.log(handleKeyDirection("ArrowRight", cam));`,
    validationHarness: `
;(() => {
  if (typeof handleKeyDirection !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const s = { x: 0, y: 0 };
  handleKeyDirection('ArrowRight', s);
  handleKeyDirection('ArrowRight', s);
  handleKeyDirection('ArrowLeft', s);
  handleKeyDirection('ArrowUp', s);
  handleKeyDirection('ArrowDown', s);
  handleKeyDirection('ArrowDown', s);
  const ok = s.x === 1 && s.y === -1;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_KEYS');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named handleKeyDirection(key, state).',
        km: 'សូមរក្សាឈ្មោះ Function ជា handleKeyDirection(key, state)។'
      },
      WRONG_KEYS: {
        en: 'Check all 4 arrow keys: ArrowRight (+1 x), ArrowLeft (-1 x), ArrowUp (+1 y), ArrowDown (-1 y).',
        km: 'សូមពិនិត្យគ្រាប់ចុចទាំង ៤៖ ArrowRight (+1 x), ArrowLeft (-1 x), ArrowUp (+1 y), ArrowDown (-1 y)។'
      }
    }
  },

  c4: {
    id: 'c4',
    difficulty: 'beginner',
    metaKey: 'practicePage.c4Meta',
    title: {
      en: 'Order Total Calculator',
      km: 'គណនាតម្លៃសរុបការបញ្ជាទិញ'
    },
    instructions: {
      en: 'Write a function calculateOrderTotal(subtotal, discountPercent = 10, deliveryFee = 2) that returns the final total: subtotal minus the discount plus deliveryFee.',
      km: 'សរសេរ Function ឈ្មោះ calculateOrderTotal(subtotal, discountPercent = 10, deliveryFee = 2) ដែលត្រឡប់តម្លៃចុងក្រោយ៖ subtotal ដកប្រាក់បញ្ចុះតម្លៃ រួចបូក deliveryFee។'
    },
    hint: {
      en: 'Compute const discount = subtotal * (discountPercent / 100); then return subtotal - discount + deliveryFee;',
      km: 'គណនា const discount = subtotal * (discountPercent / 100); រួច return subtotal - discount + deliveryFee;'
    },
    explanation: {
      en: 'Using default parameters (discountPercent = 10, deliveryFee = 2) makes your function flexible for callers who omit optional arguments, while returning a pure number makes it easy to reuse.',
      km: 'ការប្រើ Default Parameters (discountPercent = 10, deliveryFee = 2) ធ្វើឱ្យ Function បត់បែនបានងាយស្រួល ទោះបីអ្នកហៅប្រើមិនបញ្ជូន Arguments ខ្លះក៏ដោយ។'
    },
    starterCode: `function calculateOrderTotal(subtotal, discountPercent = 10, deliveryFee = 2) {
  // TODO: Subtract discountPercent of subtotal, then add deliveryFee
  return subtotal;
}

console.log("Default:", calculateOrderTotal(100));
console.log("25% off:", calculateOrderTotal(200, 25));`,
    validationHarness: `
;(() => {
  if (typeof calculateOrderTotal !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const a = calculateOrderTotal(100);
  const b = calculateOrderTotal(200, 25);
  const c = calculateOrderTotal(50, 0, 5);
  const ok = a === 92 && b === 152 && c === 55;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_RESULT');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named calculateOrderTotal(subtotal, discountPercent = 10, deliveryFee = 2).',
        km: 'សូមរក្សាឈ្មោះ Function ជា calculateOrderTotal(subtotal, discountPercent = 10, deliveryFee = 2)។'
      },
      WRONG_RESULT: {
        en: 'Check your formula and defaults: calculateOrderTotal(100) should return 92, and calculateOrderTotal(200, 25) should return 152.',
        km: 'សូមពិនិត្យរូបមន្ត និងតម្លៃលំនាំដើម៖ calculateOrderTotal(100) ត្រូវបាន 92 និង calculateOrderTotal(200, 25) ត្រូវបាន 152។'
      }
    }
  },

  c5: {
    id: 'c5',
    difficulty: 'beginner',
    metaKey: 'practicePage.c5Meta',
    title: {
      en: 'Passing Score Pipeline',
      km: 'គណនាពិន្ទុជាប់ដោយ Array Pipeline'
    },
    instructions: {
      en: 'Write getBoostedTotal(scores) using filter(), map(), and reduce(): keep scores >= 60, add +5 to each passing score, and return their total sum without mutating the original array.',
      km: 'សរសេរ getBoostedTotal(scores) ដោយប្រើ filter(), map() និង reduce()៖ ជ្រើសយកពិន្ទុ >= 60, បូក +5 លើពិន្ទុជាប់នីមួយៗ រួចត្រឡប់ផលបូកសរុប ដោយមិនកែ Array ដើម។'
    },
    hint: {
      en: 'Chain scores.filter((s) => s >= 60).map((s) => s + 5).reduce((sum, s) => sum + s, 0);',
      km: 'ភ្ជាប់ Method តគ្នា៖ scores.filter((s) => s >= 60).map((s) => s + 5).reduce((sum, s) => sum + s, 0);'
    },
    explanation: {
      en: 'Chaining filter(), map(), and reduce() builds a clean, non-mutating data pipeline that handles empty arrays safely when reduce() starts from 0.',
      km: 'ការភ្ជាប់ filter(), map() និង reduce() បង្កើតជាដំណើរការទិន្នន័យស្អាត មិនកែ Array ដើម និងមានសុវត្ថិភាពសូម្បីពេល Array ទទេ។'
    },
    starterCode: `function getBoostedTotal(scores) {
  // TODO: filter >= 60, map +5, reduce sum starting from 0
  return 0;
}

const sample = [45, 60, 80, 50, 95];
console.log("Boosted total:", getBoostedTotal(sample));`,
    validationHarness: `
;(() => {
  if (typeof getBoostedTotal !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const input = [45, 60, 80, 50, 95];
  const snapshot = JSON.stringify(input);
  const res1 = getBoostedTotal(input);
  const res2 = getBoostedTotal([]);
  const untouched = JSON.stringify(input) === snapshot;
  const ok = res1 === 250 && res2 === 0 && untouched;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_PIPELINE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getBoostedTotal(scores).',
        km: 'សូមរក្សាឈ្មោះ Function ជា getBoostedTotal(scores)។'
      },
      WRONG_PIPELINE: {
        en: 'For [45, 60, 80, 50, 95], passing scores (+5) are [65, 85, 100] -> total 250, and [] -> 0 without mutating scores.',
        km: 'សម្រាប់ [45, 60, 80, 50, 95] ពិន្ទុជាប់បូក 5 គឺ [65, 85, 100] -> សរុប 250 និង [] -> 0 ដោយមិនកែ scores ដើម។'
      }
    }
  },

  c6: {
    id: 'c6',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c6Meta',
    title: {
      en: '3D Scene Catalog Summary',
      km: 'សង្ខេបបញ្ជីវត្ថុ 3D Catalog'
    },
    instructions: {
      en: 'Write summarizeCatalog(items) that filters items where inStock === true and returns an object { count, totalValue, names } with the count, sum of price, and array of name strings.',
      km: 'សរសេរ summarizeCatalog(items) ដែលជ្រើសយកតែទំនិញមាន inStock === true ហើយត្រឡប់ Object { count, totalValue, names } ដែលមានចំនួន ផលបូកតម្លៃ និង Array ឈ្មោះ។'
    },
    hint: {
      en: 'First const available = items.filter((i) => i.inStock === true); then return { count: available.length, totalValue: available.reduce((s, i) => s + i.price, 0), names: available.map((i) => i.name) };',
      km: 'ដំបូង const available = items.filter((i) => i.inStock === true); រួច return { count: available.length, totalValue: available.reduce((s, i) => s + i.price, 0), names: available.map((i) => i.name) };'
    },
    explanation: {
      en: 'Combining Arrays of Objects with filter(), map(), and reduce() lets you transform raw records into structured summary objects ready for UI cards or dashboards.',
      km: 'ការផ្សំ Arrays of Objects ជាមួយ filter(), map() និង reduce() ជួយបម្លែងទិន្នន័យឆៅទៅជា Object សង្ខេបសម្រាប់បង្ហាញលើ Dashboard ឬ UI។'
    },
    starterCode: `function summarizeCatalog(items) {
  // TODO: Filter inStock === true, then return { count, totalValue, names }
  return { count: 0, totalValue: 0, names: [] };
}

const catalog = [
  { name: "Cube", price: 15, inStock: true },
  { name: "Pyramid", price: 40, inStock: false },
  { name: "Torus", price: 20, inStock: true }
];

console.log(summarizeCatalog(catalog));`,
    validationHarness: `
;(() => {
  if (typeof summarizeCatalog !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const sample = [
    { name: 'Cube', price: 15, inStock: true },
    { name: 'Pyramid', price: 40, inStock: false },
    { name: 'Torus', price: 20, inStock: true }
  ];
  const res = summarizeCatalog(sample);
  const emptyRes = summarizeCatalog([{ name: 'X', price: 10, inStock: false }]);
  const ok =
    res &&
    res.count === 2 &&
    res.totalValue === 35 &&
    Array.isArray(res.names) &&
    res.names.length === 2 &&
    res.names[0] === 'Cube' &&
    res.names[1] === 'Torus' &&
    emptyRes &&
    emptyRes.count === 0 &&
    emptyRes.totalValue === 0 &&
    Array.isArray(emptyRes.names) &&
    emptyRes.names.length === 0;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_SUMMARY');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named summarizeCatalog(items).',
        km: 'សូមរក្សាឈ្មោះ Function ជា summarizeCatalog(items)។'
      },
      WRONG_SUMMARY: {
        en: 'Return { count, totalValue, names } using only items where inStock === true (expected count: 2, totalValue: 35, names: ["Cube", "Torus"]).',
        km: 'ត្រឡប់ { count, totalValue, names } ដោយយកតែទំនិញមាន inStock === true (ត្រូវបាន count: 2, totalValue: 35, names: ["Cube", "Torus"])។'
      }
    }
  },

  c7: {
    id: 'c7',
    difficulty: 'beginner',
    metaKey: 'practicePage.c7Meta',
    title: {
      en: 'Username Formatter',
      km: 'រៀបចំទម្រង់ Username'
    },
    instructions: {
      en: 'Write formatUsername(rawName) that trims leading/trailing spaces, converts the name to lowercase, replaces inner spaces with underscores ("_"), and prefixes "@" (for example, "  Dara Sok  " -> "@dara_sok"). Return "" if the trimmed input is empty.',
      km: 'សរសេរ formatUsername(rawName) ដែលលុបដកឃ្លាខាងដើម-ចុងដោយ trim(), បម្លែងជាអក្សរតូច (toLowerCase), ជំនួសដកឃ្លាខាងក្នុងដោយ "_" រួចបន្ថែម "@" ខាងមុខ (ឧ. "  Dara Sok  " -> "@dara_sok")។ បើអក្សរទទេ ត្រឡប់ ""។'
    },
    hint: {
      en: 'First const clean = String(rawName).trim().toLowerCase(); if (!clean) return ""; then return `@${clean.replaceAll(" ", "_")}`;',
      km: 'ដំបូង const clean = String(rawName).trim().toLowerCase(); if (!clean) return ""; រួច return `@${clean.replaceAll(" ", "_")}`;'
    },
    explanation: {
      en: 'Chaining trim(), toLowerCase(), and replaceAll() normalizes messy user input into clean, consistent handles.',
      km: 'ការភ្ជាប់ trim(), toLowerCase() និង replaceAll() ជួយសម្អាតឈ្មោះដែលអ្នកប្រើវាយចូល ទៅជា Username ស្អាត និងមានស្តង់ដារ។'
    },
    starterCode: `function formatUsername(rawName) {
  // TODO: trim spaces, convert to lowercase, replace spaces with "_", prefix "@"
  return "";
}

console.log(formatUsername("  Dara Sok  "));
console.log(formatUsername("  JS3D Admin "));`,
    modelSolution: `function formatUsername(rawName) {
  const clean = String(rawName).trim().toLowerCase();
  if (!clean) return "";
  return \`@\${clean.replaceAll(" ", "_")}\`;
}

console.log(formatUsername("  Dara Sok  "));
console.log(formatUsername("  JS3D Admin "));`,
    validationHarness: `
;(() => {
  if (typeof formatUsername !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = formatUsername('  Dara Sok  ');
  const r2 = formatUsername('  JS3D Admin ');
  const r3 = formatUsername('   ');
  const ok = r1 === '@dara_sok' && r2 === '@js3d_admin' && r3 === '';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_FORMAT');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named formatUsername(rawName).',
        km: 'សូមរក្សាឈ្មោះ Function ជា formatUsername(rawName)។'
      },
      WRONG_FORMAT: {
        en: 'Expected formatUsername("  Dara Sok  ") === "@dara_sok", formatUsername("  JS3D Admin ") === "@js3d_admin", and formatUsername("   ") === "".',
        km: 'ត្រូវបាន formatUsername("  Dara Sok  ") === "@dara_sok", formatUsername("  JS3D Admin ") === "@js3d_admin" និង formatUsername("   ") === ""។'
      }
    }
  },

  c8: {
    id: 'c8',
    difficulty: 'beginner',
    metaKey: 'practicePage.c8Meta',
    title: {
      en: 'Text Search',
      km: 'ស្វែងរកពាក្យក្នុងអត្ថបទ'
    },
    instructions: {
      en: 'Write searchKeyword(sentence, keyword) that checks (case-insensitively) whether sentence contains the trimmed keyword. Return "Found: <keyword>" when matched, or "Not found: <keyword>" when not matched (use the trimmed keyword).',
      km: 'សរសេរ searchKeyword(sentence, keyword) ដែលពិនិត្យ (មិនប្រកាន់អក្សរធំ-តូច) ថា sentence មានពាក្យ keyword (ក្រោយ trim) ឬទេ។ បើរកឃើញ ត្រឡប់ "Found: <keyword>" បើរកមិនឃើញ ត្រឡប់ "Not found: <keyword>"។'
    },
    hint: {
      en: 'Trim keyword first, then check sentence.toLowerCase().includes(cleanKeyword.toLowerCase()) and return a Template Literal.',
      km: 'trim() លើ keyword សិន រួចពិនិត្យ sentence.toLowerCase().includes(cleanKeyword.toLowerCase()) ហើយត្រឡប់ដោយប្រើ Template Literal។'
    },
    explanation: {
      en: 'Normalizing both the sentence and search keyword with toLowerCase() before includes() ensures user searches work regardless of capitalization.',
      km: 'ការបម្លែងទាំងប្រយោគ និងពាក្យស្វែងរកជា toLowerCase() មុនហៅ includes() ធ្វើឱ្យការស្វែងរកដំណើរការត្រឹមត្រូវ ទោះវាយអក្សរធំ ឬតូចក៏ដោយ។'
    },
    starterCode: `function searchKeyword(sentence, keyword) {
  // TODO: case-insensitive check using includes()
  return "";
}

console.log(searchKeyword("Learn Three.js in Cambodia", "  three.js "));
console.log(searchKeyword("Learn Three.js in Cambodia", "Python"));`,
    modelSolution: `function searchKeyword(sentence, keyword) {
  const cleanKey = String(keyword).trim();
  const matched =
    cleanKey.length > 0 &&
    String(sentence).toLowerCase().includes(cleanKey.toLowerCase());
  return matched ? \`Found: \${cleanKey}\` : \`Not found: \${cleanKey}\`;
}

console.log(searchKeyword("Learn Three.js in Cambodia", "  three.js "));
console.log(searchKeyword("Learn Three.js in Cambodia", "Python"));`,
    validationHarness: `
;(() => {
  if (typeof searchKeyword !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = searchKeyword('Learn Three.js in Cambodia', '  three.js ');
  const r2 = searchKeyword('Learn Three.js in Cambodia', 'Python');
  const r3 = searchKeyword('JavaScript Strings', 'STRINGS');
  const ok =
    r1 === 'Found: three.js' &&
    r2 === 'Not found: Python' &&
    r3 === 'Found: STRINGS';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_SEARCH');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named searchKeyword(sentence, keyword).',
        km: 'សូមរក្សាឈ្មោះ Function ជា searchKeyword(sentence, keyword)។'
      },
      WRONG_SEARCH: {
        en: 'Expected "Found: three.js", "Not found: Python", and "Found: STRINGS" (case-insensitive match with trimmed keyword).',
        km: 'ត្រូវបាន "Found: three.js", "Not found: Python" និង "Found: STRINGS" (ស្វែងរកមិនប្រកាន់អក្សរធំ-តូច និង trim keyword)។'
      }
    }
  },

  c9: {
    id: 'c9',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c9Meta',
    title: {
      en: 'Product Text Formatter',
      km: 'រៀបចំអក្សរស្លាកផលិតផល'
    },
    instructions: {
      en: 'Write formatProductLabel(rawName, oldWord, newWord, price) that trims rawName, replaces all occurrences of oldWord with newWord, converts the name to uppercase, and returns a Template Literal formatted as "<NAME> - $<price>" (price to 2 decimals with toFixed(2)).',
      km: 'សរសេរ formatProductLabel(rawName, oldWord, newWord, price) ដែល trim() លើ rawName, ជំនួស oldWord ទាំងអស់ដោយ newWord (replaceAll), បម្លែងឈ្មោះជាអក្សរធំ រួចត្រឡប់ជា Template Literal ទម្រង់ "<NAME> - $<price>" (តម្លៃ 2 ខ្ទង់ក្រោយក្បៀសដោយ toFixed(2))។'
    },
    hint: {
      en: 'const clean = rawName.trim().replaceAll(oldWord, newWord).toUpperCase(); return `${clean} - $${Number(price).toFixed(2)}`;',
      km: 'const clean = rawName.trim().replaceAll(oldWord, newWord).toUpperCase(); return `${clean} - $${Number(price).toFixed(2)}`;'
    },
    explanation: {
      en: 'Combining trim(), replaceAll(), toUpperCase(), and Template Literals turns raw catalog data into polished storefront labels.',
      km: 'ការផ្សំ trim(), replaceAll(), toUpperCase() និង Template Literals ជួយបម្លែងឈ្មោះទំនិញឆៅទៅជាស្លាកតម្លៃស្អាតសម្រាប់បង្ហាញលើហាងអនឡាញ។'
    },
    starterCode: `function formatProductLabel(rawName, oldWord, newWord, price) {
  // TODO: trim, replaceAll, toUpperCase, and format with Template Literal
  return "";
}

console.log(formatProductLabel("  mini-cube-kit  ", "-", " ", 19.5));`,
    modelSolution: `function formatProductLabel(rawName, oldWord, newWord, price) {
  const cleanName = String(rawName)
    .trim()
    .replaceAll(oldWord, newWord)
    .toUpperCase();
  return \`\${cleanName} - $\${Number(price).toFixed(2)}\`;
}

console.log(formatProductLabel("  mini-cube-kit  ", "-", " ", 19.5));`,
    validationHarness: `
;(() => {
  if (typeof formatProductLabel !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = formatProductLabel('  mini-cube-kit  ', '-', ' ', 19.5);
  const r2 = formatProductLabel('pro basic mesh', 'basic', '3d', 40);
  const ok = r1 === 'MINI CUBE KIT - $19.50' && r2 === 'PRO 3D MESH - $40.00';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_LABEL');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named formatProductLabel(rawName, oldWord, newWord, price).',
        km: 'សូមរក្សាឈ្មោះ Function ជា formatProductLabel(rawName, oldWord, newWord, price)។'
      },
      WRONG_LABEL: {
        en: 'Expected "MINI CUBE KIT - $19.50" and "PRO 3D MESH - $40.00" using trim(), replaceAll(), toUpperCase(), and toFixed(2).',
        km: 'ត្រូវបាន "MINI CUBE KIT - $19.50" និង "PRO 3D MESH - $40.00" ដោយប្រើ trim(), replaceAll(), toUpperCase() និង toFixed(2)។'
      }
    }
  },

  c10: {
    id: 'c10',
    difficulty: 'beginner',
    metaKey: 'practicePage.c10Meta',
    title: {
      en: 'Price Tax & Rounding Calculator',
      km: 'គណនាតម្លៃបូកពន្ធ និងបង្គត់លេខ'
    },
    instructions: {
      en: 'Write calculateFinalPrice(price, taxPercent = 10) that adds taxPercent% to price and returns a Number rounded to 2 decimal places using Math.round(total * 100) / 100 (for example, calculateFinalPrice(19.99, 10) -> 21.99).',
      km: 'សរសេរ calculateFinalPrice(price, taxPercent = 10) ដែលបូកពន្ធ taxPercent% លើ price រួចត្រឡប់ជា Number បង្គត់ 2 ខ្ទង់ក្រោយក្បៀសដោយប្រើ Math.round(total * 100) / 100 (ឧ. calculateFinalPrice(19.99, 10) -> 21.99)។'
    },
    hint: {
      en: 'Compute const total = price * (1 + taxPercent / 100); then return Math.round(total * 100) / 100; (returns a Number, not a String).',
      km: 'គណនា const total = price * (1 + taxPercent / 100); រួច return Math.round(total * 100) / 100; (ត្រឡប់ជា Number មិនមែន String ទេ)។'
    },
    explanation: {
      en: 'Using Math.round(total * 100) / 100 avoids binary floating-point tails while keeping the return type as a real Number for further math.',
      km: 'ការប្រើ Math.round(total * 100) / 100 ជួយជៀសវាងកន្ទុយទសភាគលើសពី Binary Float និងរក្សាប្រភេទទិន្នន័យជា Number ពិតប្រាកដ។'
    },
    starterCode: `function calculateFinalPrice(price, taxPercent = 10) {
  // TODO: add taxPercent% and return a Number rounded to 2 decimal places
  return 0;
}

console.log(calculateFinalPrice(19.99, 10));
console.log(calculateFinalPrice(50));`,
    modelSolution: `function calculateFinalPrice(price, taxPercent = 10) {
  const total = price * (1 + taxPercent / 100);
  return Math.round(total * 100) / 100;
}

console.log(calculateFinalPrice(19.99, 10));
console.log(calculateFinalPrice(50));`,
    validationHarness: `
;(() => {
  if (typeof calculateFinalPrice !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = calculateFinalPrice(19.99, 10);
  const r2 = calculateFinalPrice(50);
  const r3 = calculateFinalPrice(12.345, 7);
  const ok =
    typeof r1 === 'number' && r1 === 21.99 &&
    typeof r2 === 'number' && r2 === 55 &&
    typeof r3 === 'number' && r3 === 13.21;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_PRICE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named calculateFinalPrice(price, taxPercent = 10).',
        km: 'សូមរក្សាឈ្មោះ Function ជា calculateFinalPrice(price, taxPercent = 10)។'
      },
      WRONG_PRICE: {
        en: 'Expected Numbers: calculateFinalPrice(19.99, 10) === 21.99, calculateFinalPrice(50) === 55, and calculateFinalPrice(12.345, 7) === 13.21.',
        km: 'ត្រូវបាន Number៖ calculateFinalPrice(19.99, 10) === 21.99, calculateFinalPrice(50) === 55 និង calculateFinalPrice(12.345, 7) === 13.21។'
      }
    }
  },

  c11: {
    id: 'c11',
    difficulty: 'beginner',
    metaKey: 'practicePage.c11Meta',
    title: {
      en: 'Rounding & Math Methods: 2D Distance & Clamp',
      km: 'ការបង្គត់ និង Math Methods៖ ចម្ងាយ 2D និង Clamp'
    },
    instructions: {
      en: 'Write getClampedDistance(x1, y1, x2, y2, maxDist) that calculates the Euclidean distance Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2), clamps it between 0 and maxDist using Math.min / Math.max, and rounds to 2 decimal places with Math.round().',
      km: 'សរសេរ getClampedDistance(x1, y1, x2, y2, maxDist) ដែលគណនាចម្ងាយ Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2), កំណត់ព្រំដែនចន្លោះ 0 ដល់ maxDist ដោយ Math.min / Math.max រួចបង្គត់ 2 ខ្ទង់ក្រោយក្បៀសដោយ Math.round()។'
    },
    hint: {
      en: 'const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2); const clamped = Math.min(Math.max(dist, 0), maxDist); return Math.round(clamped * 100) / 100;',
      km: 'const dist = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2); const clamped = Math.min(Math.max(dist, 0), maxDist); return Math.round(clamped * 100) / 100;'
    },
    explanation: {
      en: 'Combining Math.sqrt(), Math.min(), Math.max(), and Math.round() is a core pattern in Three.js cameras, hitboxes, and physics boundaries.',
      km: 'ការផ្សំ Math.sqrt(), Math.min(), Math.max() និង Math.round() គឺជាគំរូមូលដ្ឋានក្នុងកាមេរ៉ា 3D និងហ្គេម។'
    },
    starterCode: `function getClampedDistance(x1, y1, x2, y2, maxDist) {
  // TODO: calculate 2D distance, clamp to [0, maxDist], and round to 2 decimals
  return 0;
}

console.log(getClampedDistance(0, 0, 3, 4, 10));
console.log(getClampedDistance(0, 0, 10, 10, 8));`,
    modelSolution: `function getClampedDistance(x1, y1, x2, y2, maxDist) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx ** 2 + dy ** 2);
  const clamped = Math.min(Math.max(dist, 0), maxDist);
  return Math.round(clamped * 100) / 100;
}

console.log(getClampedDistance(0, 0, 3, 4, 10));
console.log(getClampedDistance(0, 0, 10, 10, 8));`,
    validationHarness: `
;(() => {
  if (typeof getClampedDistance !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = getClampedDistance(0, 0, 3, 4, 10);
  const r2 = getClampedDistance(0, 0, 10, 10, 8);
  const r3 = getClampedDistance(1, 1, 2, 2, 10);
  const ok = r1 === 5 && r2 === 8 && r3 === 1.41;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_DISTANCE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getClampedDistance(x1, y1, x2, y2, maxDist).',
        km: 'សូមរក្សាឈ្មោះ Function ជា getClampedDistance(x1, y1, x2, y2, maxDist)។'
      },
      WRONG_DISTANCE: {
        en: 'Expected 5 for (0,0)->(3,4) max 10, 8 for (0,0)->(10,10) max 8, and 1.41 for (1,1)->(2,2) max 10.',
        km: 'ត្រូវបាន 5 សម្រាប់ (0,0)->(3,4) max 10, 8 សម្រាប់ (0,0)->(10,10) max 8 និង 1.41 សម្រាប់ (1,1)->(2,2) max 10។'
      }
    }
  },

  c12: {
    id: 'c12',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c12Meta',
    title: {
      en: 'Number Conversion & Validation: Safe Parser',
      km: 'ការបម្លែង និងពិនិត្យលេខ៖ Safe Number Parser'
    },
    instructions: {
      en: 'Write parseSafeNumber(input, fallback = 0) that parses input with parseFloat(input) and returns the parsed number only when Number.isFinite(parsed) is true; otherwise return fallback.',
      km: 'សរសេរ parseSafeNumber(input, fallback = 0) ដែលបម្លែង input ដោយ parseFloat(input) ហើយត្រឡប់លេខនោះលុះត្រាតែ Number.isFinite(parsed) ជា true; បើមិនដូច្នោះ ត្រឡប់ fallback។'
    },
    hint: {
      en: 'const parsed = parseFloat(input); return Number.isFinite(parsed) ? parsed : fallback;',
      km: 'const parsed = parseFloat(input); return Number.isFinite(parsed) ? parsed : fallback;'
    },
    explanation: {
      en: 'Number.isFinite() rejects both NaN and Infinity/-Infinity in one clean check, protecting UI forms and 3D parameters from broken values.',
      km: 'Number.isFinite() ច្រានចោលទាំង NaN និង Infinity/-Infinity ក្នុងលក្ខខណ្ឌតែមួយ ជួយការពារ Form និងតម្លៃ 3D ពីកំហុសគណនា។'
    },
    starterCode: `function parseSafeNumber(input, fallback = 0) {
  // TODO: use parseFloat() and Number.isFinite() to safely return a valid number
  return fallback;
}

console.log(parseSafeNumber(" 42.5px ", 0));
console.log(parseSafeNumber("not-a-number", 10));`,
    modelSolution: `function parseSafeNumber(input, fallback = 0) {
  const parsed = parseFloat(input);
  return Number.isFinite(parsed) ? parsed : fallback;
}

console.log(parseSafeNumber(" 42.5px ", 0));
console.log(parseSafeNumber("not-a-number", 10));`,
    validationHarness: `
;(() => {
  if (typeof parseSafeNumber !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = parseSafeNumber(' 42.5px ', 0);
  const r2 = parseSafeNumber('not-a-number', 10);
  const r3 = parseSafeNumber('Infinity', 5);
  const r4 = parseSafeNumber(-7.25, 0);
  const ok = r1 === 42.5 && r2 === 10 && r3 === 5 && r4 === -7.25;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_PARSE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named parseSafeNumber(input, fallback = 0).',
        km: 'សូមរក្សាឈ្មោះ Function ជា parseSafeNumber(input, fallback = 0)។'
      },
      WRONG_PARSE: {
        en: 'Expected 42.5 for " 42.5px ", fallback 10 for "not-a-number", fallback 5 for "Infinity", and -7.25 for -7.25.',
        km: 'ត្រូវបាន 42.5 សម្រាប់ " 42.5px ", 10 សម្រាប់ "not-a-number", 5 សម្រាប់ "Infinity" និង -7.25 សម្រាប់ -7.25។'
      }
    }
  },

  c13: {
    id: 'c13',
    difficulty: 'beginner',
    metaKey: 'practicePage.c13Meta',
    title: {
      en: 'Birthday Calculator',
      km: 'កម្មវិធីគណនាថ្ងៃខួបកំណើតបន្ទាប់'
    },
    instructions: {
      en: 'Write getDaysUntilNextBirthday(birthMonth, birthDay, nowDate) using DST-safe Date.UTC() math (birthMonth 1–12, birthDay 1–31). Return 0 if today is the birthday, handle Feb 29 birthdays on Feb 28 in non-leap years, and return null for invalid dates or impossible month/day values.',
      km: 'សរសេរ getDaysUntilNextBirthday(birthMonth, birthDay, nowDate) ដោយប្រើ Date.UTC() ដើម្បីជៀសវាងកំហុស DST (birthMonth 1–12, birthDay 1–31)។ ត្រឡប់ 0 បើថ្ងៃនេះជាខួបកំណើត, ប្រើថ្ងៃ ២៨ កុម្ភៈសម្រាប់ខួប ២៩ កុម្ភៈក្នុងឆ្នាំមិនបង្គ្រប់ និងត្រឡប់ null បើកាលបរិច្ឆេទមិនត្រឹមត្រូវ។'
    },
    hint: {
      en: 'Check validity with Number.isNaN(now.getTime()) and a leap-year check Date.UTC(2024, birthMonth - 1, birthDay). Compare Date.UTC(y, m - 1, day) against todayUtc.',
      km: 'ពិនិត្យសុពលភាពដោយ Number.isNaN(now.getTime()) និង Date.UTC(2024, birthMonth - 1, birthDay) រួចប្រៀបធៀប Date.UTC(y, m - 1, day) ជាមួយ todayUtc។'
    },
    explanation: {
      en: 'Normalizing calendar dates with Date.UTC(year, monthIndex, day) ensures every calendar day is exactly 86,400,000 ms regardless of local Daylight Saving Time shifts.',
      km: 'ការប្រើ Date.UTC(year, monthIndex, day) ធានាថារាល់ថ្ងៃប្រតិទិនមាន 86,400,000 ms ជានិច្ច ដោយមិនរងផលប៉ះពាល់ពី Daylight Saving Time។'
    },
    starterCode: `function getDaysUntilNextBirthday(birthMonth, birthDay, nowDate = new Date()) {
  // TODO: validate inputs, handle Feb 29 in non-leap years, and compute DST-safe days with Date.UTC()
  return null;
}

console.log(getDaysUntilNextBirthday(6, 20, new Date(Date.UTC(2026, 5, 15))));
console.log(getDaysUntilNextBirthday(2, 29, new Date(Date.UTC(2025, 1, 20))));`,
    modelSolution: `function getDaysUntilNextBirthday(birthMonth, birthDay, nowDate = new Date()) {
  const now = nowDate instanceof Date ? nowDate : new Date(nowDate);
  if (Number.isNaN(now.getTime())) return null;
  if (!Number.isInteger(birthMonth) || !Number.isInteger(birthDay)) return null;
  if (birthMonth < 1 || birthMonth > 12 || birthDay < 1 || birthDay > 31) return null;

  // Validate month/day against leap year 2024 so Feb 29 is allowed while Feb 30/Apr 31 are rejected
  const check = new Date(Date.UTC(2024, birthMonth - 1, birthDay));
  if (check.getUTCMonth() !== birthMonth - 1 || check.getUTCDate() !== birthDay) return null;

  const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const birthdayUtcForYear = (y) => {
    const day = birthMonth === 2 && birthDay === 29 && !isLeap(y) ? 28 : birthDay;
    return Date.UTC(y, birthMonth - 1, day);
  };

  const y = now.getUTCFullYear();
  const todayUtc = Date.UTC(y, now.getUTCMonth(), now.getUTCDate());
  let nextUtc = birthdayUtcForYear(y);
  if (nextUtc < todayUtc) {
    nextUtc = birthdayUtcForYear(y + 1);
  }
  return Math.round((nextUtc - todayUtc) / 86400000);
}

console.log(getDaysUntilNextBirthday(6, 20, new Date(Date.UTC(2026, 5, 15))));
console.log(getDaysUntilNextBirthday(2, 29, new Date(Date.UTC(2025, 1, 20))));`,
    validationHarness: `
;(() => {
  if (typeof getDaysUntilNextBirthday !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = getDaysUntilNextBirthday(6, 20, new Date(Date.UTC(2026, 5, 15)));
  const r2 = getDaysUntilNextBirthday(6, 15, new Date(Date.UTC(2026, 5, 15)));
  const r3 = getDaysUntilNextBirthday(1, 10, new Date(Date.UTC(2026, 5, 15)));
  const r4 = getDaysUntilNextBirthday(2, 29, new Date(Date.UTC(2025, 1, 20)));
  const r5 = getDaysUntilNextBirthday(2, 29, new Date(Date.UTC(2024, 1, 20)));
  const r6 = getDaysUntilNextBirthday(2, 30, new Date(Date.UTC(2026, 0, 1)));
  const r7 = getDaysUntilNextBirthday(5, 10, new Date('invalid-date'));
  const ok = r1 === 5 && r2 === 0 && r3 === 209 && r4 === 8 && r5 === 9 && r6 === null && r7 === null;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_BIRTHDAY');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getDaysUntilNextBirthday(birthMonth, birthDay, nowDate).',
        km: 'សូមរក្សាឈ្មោះ Function ជា getDaysUntilNextBirthday(birthMonth, birthDay, nowDate)។'
      },
      WRONG_BIRTHDAY: {
        en: 'Check upcoming (5), same-day (0), next-year wrap (209), Feb 29 in non-leap 2025 (8) vs leap 2024 (9), and null for invalid dates like Feb 30.',
        km: 'សូមពិនិត្យករណីខាងមុខ (5), ថ្ងៃនេះ (0), ឆ្លងឆ្នាំ (209), ២៩ កុម្ភៈ ឆ្នាំ 2025 (8) ធៀប 2024 (9) និង null សម្រាប់ថ្ងៃខុសដូច ៣០ កុម្ភៈ។'
      }
    }
  },

  c14: {
    id: 'c14',
    difficulty: 'beginner',
    metaKey: 'practicePage.c14Meta',
    title: {
      en: 'Countdown Timer Calculator',
      km: 'កម្មវិធីគណនា Countdown Timer'
    },
    instructions: {
      en: 'Write getCountdownParts(targetInput, nowMs = Date.now()) that computes remaining time from targetTimestamp - nowMs and returns { expired, days, hours, minutes, seconds }. If targetInput is invalid or nowMs is not finite, return null. If remaining <= 0, return expired: true with all zeros.',
      km: 'សរសេរ getCountdownParts(targetInput, nowMs = Date.now()) ដែលគណនាពេលនៅសល់ពី targetTimestamp - nowMs ហើយត្រឡប់ { expired, days, hours, minutes, seconds }។ បើកាលបរិច្ឆេទមិនត្រឹមត្រូវ ត្រឡប់ null; បើផុតកំណត់ (<= 0) ត្រឡប់ expired: true និងលេខ 0 ទាំងអស់។'
    },
    hint: {
      en: 'Parse const target = new Date(targetInput); check Number.isNaN(target.getTime()). Subtract nowMs and divide by 86400000, 3600000, 60000, and 1000.',
      km: 'បង្កើត const target = new Date(targetInput); ពិនិត្យ Number.isNaN(target.getTime())។ ដក nowMs រួចចែកនឹង 86400000, 3600000, 60000 និង 1000។'
    },
    explanation: {
      en: 'Computing remaining time directly from targetTimestamp - Date.now() prevents timer drift even if a browser tab pauses setInterval.',
      km: 'ការគណនាពេលនៅសល់ផ្ទាល់ពី targetTimestamp - Date.now() ជួយការពារកុំឱ្យម៉ោងខុសពេល Browser ផ្អាក Tab។'
    },
    starterCode: `function getCountdownParts(targetInput, nowMs = Date.now()) {
  // TODO: validate targetInput & nowMs, return { expired, days, hours, minutes, seconds } or null
  return null;
}

const base = Date.UTC(2026, 5, 1, 0, 0, 0);
console.log(getCountdownParts(base + 93784000, base));`,
    modelSolution: `function getCountdownParts(targetInput, nowMs = Date.now()) {
  const target = targetInput instanceof Date ? targetInput : new Date(targetInput);
  if (Number.isNaN(target.getTime()) || !Number.isFinite(nowMs)) return null;

  const diffMs = target.getTime() - nowMs;
  if (diffMs <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diffMs / 86400000);
  const hours = Math.floor((diffMs % 86400000) / 3600000);
  const minutes = Math.floor((diffMs % 3600000) / 60000);
  const seconds = Math.floor((diffMs % 60000) / 1000);
  return { expired: false, days, hours, minutes, seconds };
}

const base = Date.UTC(2026, 5, 1, 0, 0, 0);
console.log(getCountdownParts(base + 93784000, base));`,
    validationHarness: `
;(() => {
  if (typeof getCountdownParts !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const base = Date.UTC(2026, 5, 1, 0, 0, 0);
  const r1 = getCountdownParts(base + 93784000, base); // 1d 2h 3m 4s
  const r2 = getCountdownParts(base - 5000, base);
  const r3 = getCountdownParts(base, base);
  const r4 = getCountdownParts('not-a-date', base);
  const ok =
    r1 && r1.expired === false && r1.days === 1 && r1.hours === 2 && r1.minutes === 3 && r1.seconds === 4 &&
    r2 && r2.expired === true && r2.days === 0 && r2.hours === 0 && r2.minutes === 0 && r2.seconds === 0 &&
    r3 && r3.expired === true && r3.seconds === 0 &&
    r4 === null;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_COUNTDOWN');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getCountdownParts(targetInput, nowMs = Date.now()).',
        km: 'សូមរក្សាឈ្មោះ Function ជា getCountdownParts(targetInput, nowMs = Date.now())។'
      },
      WRONG_COUNTDOWN: {
        en: 'Expected { expired: false, days: 1, hours: 2, minutes: 3, seconds: 4 } for +93784000ms, expired: true with zeros for past/equal targets, and null for invalid dates.',
        km: 'ត្រូវបាន { expired: false, days: 1, hours: 2, minutes: 3, seconds: 4 } សម្រាប់ +93784000ms, expired: true សម្រាប់ពេលកន្លងផុត និង null សម្រាប់ថ្ងៃខុស។'
      }
    }
  },

  c15: {
    id: 'c15',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c15Meta',
    title: {
      en: 'Date Difference Calculator',
      km: 'កម្មវិធីគណនាគម្លាតរវាងកាលបរិច្ឆេទពីរ'
    },
    instructions: {
      en: 'Write getDateDifference(startInput, endInput) that returns { isNegative, days, hours, minutes, seconds } between two dates. Handle reversed date order cleanly (isNegative: true with positive magnitude parts), equal timestamps (all zeros, isNegative: false), and invalid dates (return null).',
      km: 'សរសេរ getDateDifference(startInput, endInput) ដែលត្រឡប់ { isNegative, days, hours, minutes, seconds } រវាងកាលបរិច្ឆេទពីរ។ ត្រូវគាំទ្រករណីថ្ងៃបញ្ច្រាស (isNegative: true ជាមួយតម្លៃវិជ្ជមាន), ពេលស្មើគ្នា និងថ្ងៃមិនត្រឹមត្រូវ (ត្រឡប់ null)។'
    },
    hint: {
      en: 'Validate both Dates with Number.isNaN(d.getTime()). Compute diffMs = end.getTime() - start.getTime(), isNegative = diffMs < 0, and break down Math.abs(diffMs).',
      km: 'ពិនិត្យ Date ទាំងពីរដោយ Number.isNaN(d.getTime())។ គណនា diffMs = end.getTime() - start.getTime(), isNegative = diffMs < 0 រួចបំបែក Math.abs(diffMs)។'
    },
    explanation: {
      en: 'Separating the sign (isNegative) from the magnitude (Math.abs(diffMs)) keeps days, hours, minutes, and seconds clean and predictable even when the end date is earlier than the start date.',
      km: 'ការបំបែកសញ្ញា (isNegative) ចេញពីតម្លៃដាច់ខាត (Math.abs(diffMs)) ជួយឱ្យលទ្ធផល ថ្ងៃ ម៉ោង នាទី វិនាទី ស្អាត និងត្រឹមត្រូវទោះថ្ងៃចប់នៅមុនថ្ងៃចាប់ផ្តើម។'
    },
    starterCode: `function getDateDifference(startInput, endInput) {
  // TODO: validate both dates and return { isNegative, days, hours, minutes, seconds } or null
  return null;
}

console.log(getDateDifference("2026-06-01T00:00:00Z", "2026-06-03T04:05:06Z"));
console.log(getDateDifference("2026-06-03T04:05:06Z", "2026-06-01T00:00:00Z"));`,
    modelSolution: `function getDateDifference(startInput, endInput) {
  const start = startInput instanceof Date ? startInput : new Date(startInput);
  const end = endInput instanceof Date ? endInput : new Date(endInput);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;

  const diffMs = end.getTime() - start.getTime();
  const isNegative = diffMs < 0;
  const absMs = Math.abs(diffMs);

  const days = Math.floor(absMs / 86400000);
  const hours = Math.floor((absMs % 86400000) / 3600000);
  const minutes = Math.floor((absMs % 3600000) / 60000);
  const seconds = Math.floor((absMs % 60000) / 1000);
  return { isNegative, days, hours, minutes, seconds };
}

console.log(getDateDifference("2026-06-01T00:00:00Z", "2026-06-03T04:05:06Z"));
console.log(getDateDifference("2026-06-03T04:05:06Z", "2026-06-01T00:00:00Z"));`,
    validationHarness: `
;(() => {
  if (typeof getDateDifference !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = getDateDifference('2026-06-01T00:00:00Z', '2026-06-03T04:05:06Z');
  const r2 = getDateDifference('2026-06-03T04:05:06Z', '2026-06-01T00:00:00Z');
  const r3 = getDateDifference('2026-06-01T00:00:00Z', '2026-06-01T00:00:00Z');
  const r4 = getDateDifference('bad-date', '2026-06-01T00:00:00Z');
  const ok =
    r1 && r1.isNegative === false && r1.days === 2 && r1.hours === 4 && r1.minutes === 5 && r1.seconds === 6 &&
    r2 && r2.isNegative === true && r2.days === 2 && r2.hours === 4 && r2.minutes === 5 && r2.seconds === 6 &&
    r3 && r3.isNegative === false && r3.days === 0 && r3.hours === 0 && r3.minutes === 0 && r3.seconds === 0 &&
    r4 === null;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_DIFF');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getDateDifference(startInput, endInput).',
        km: 'សូមរក្សាឈ្មោះ Function ជា getDateDifference(startInput, endInput)។'
      },
      WRONG_DIFF: {
        en: 'Check forward (2d 4h 5m 6s, isNegative: false), reversed (same parts, isNegative: true), equal (all 0), and null for invalid dates.',
        km: 'សូមពិនិត្យករណីទៅមុខ (2d 4h 5m 6s, isNegative: false), បញ្ច្រាស (isNegative: true), ស្មើគ្នា (0 ទាំងអស់) និង null សម្រាប់ថ្ងៃខុស។'
      }
    }
  },

  c16: {
    id: 'c16',
    difficulty: 'beginner',
    metaKey: 'practicePage.c16Meta',
    title: {
      en: 'Email Format Validator',
      km: 'កម្មវិធីផ្ទៀងផ្ទាត់ទម្រង់អ៊ីមែល'
    },
    instructions: {
      en: 'Write isValidEmail(input) using a Regular Expression with ^ and $ anchors to return true only for valid email strings (no whitespace, one "@", non-empty local part and domain with a "." and at least a 2-letter TLD like .com or .io). Return false for non-strings or invalid formats.',
      km: 'សរសេរ isValidEmail(input) ដោយប្រើ Regular Expression ដែលមាន Anchors ^ និង $ ដើម្បីត្រឡប់ true តែសម្រាប់អ៊ីមែលត្រឹមត្រូវ (គ្មានដកឃ្លា, មាន "@" តែមួយ, មាន domain និង TLD យ៉ាងតិច ២ តួដូច .com ឬ .io)។ ត្រឡប់ false បើមិនត្រឹមត្រូវ។'
    },
    hint: {
      en: 'Check typeof input === "string", then test with /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(input.trim()).',
      km: 'ពិនិត្យ typeof input === "string" រួចផ្ទៀងផ្ទាត់ដោយ /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(input.trim())។'
    },
    explanation: {
      en: 'Anchors ^ and $ ensure the entire string matches the email pattern, while escaping \\. requires a literal dot before the top-level domain.',
      km: 'Anchors ^ និង $ ធានាថាអត្ថបទទាំងមូលត្រូវតាមទម្រង់អ៊ីមែល ហើយ \\. តម្រូវឱ្យមានសញ្ញាចុចពិតប្រាកដមុន TLD។'
    },
    starterCode: `function isValidEmail(input) {
  // TODO: validate full email string using a RegExp with ^ and $ anchors
  return false;
}

console.log(isValidEmail("dev@js3d.io"));
console.log(isValidEmail("bad@domain"));`,
    modelSolution: `function isValidEmail(input) {
  if (typeof input !== 'string') return false;
  const emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;
  return emailRe.test(input.trim());
}

console.log(isValidEmail("dev@js3d.io"));
console.log(isValidEmail("bad@domain"));`,
    validationHarness: `
;(() => {
  if (typeof isValidEmail !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const ok =
    isValidEmail('dev@js3d.io') === true &&
    isValidEmail('user.name+1@khmer.edu.kh') === true &&
    isValidEmail('bad@domain') === false &&
    isValidEmail('no at sign.com') === false &&
    isValidEmail('user@sub.a') === false &&
    isValidEmail('two@@test.com') === false &&
    isValidEmail(12345) === false;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_EMAIL');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named isValidEmail(input).',
        km: 'សូមរក្សាឈ្មោះ Function ជា isValidEmail(input)។'
      },
      WRONG_EMAIL: {
        en: 'Make sure valid emails return true, while missing TLD ("bad@domain"), 1-char TLD ("user@sub.a"), spaces, double "@@", and non-strings return false.',
        km: 'សូមប្រាកដថាអ៊ីមែលត្រឹមត្រូវត្រឡប់ true ចំណែកអ៊ីមែលគ្មាន TLD, TLD ១ តួ, មានដកឃ្លា, មាន "@@" ឬមិនមែន String ត្រឡប់ false។'
      }
    }
  },

  c17: {
    id: 'c17',
    difficulty: 'beginner',
    metaKey: 'practicePage.c17Meta',
    title: {
      en: 'Hashtag Extractor',
      km: 'កម្មវិធីដកស្រង់ Hashtags'
    },
    instructions: {
      en: 'Write extractHashtags(text) using a global RegExp (/#[a-zA-Z0-9_]+/g) and String.prototype.match() to return an array of all hashtags in text. Return an empty array [] if no hashtags exist or if text is not a string.',
      km: 'សរសេរ extractHashtags(text) ដោយប្រើ Global RegExp (/#[a-zA-Z0-9_]+/g) និង String.prototype.match() ដើម្បីត្រឡប់ Array នៃ Hashtags ទាំងអស់។ ត្រឡប់ Array ទទេ [] បើគ្មាន Hashtag ឬមិនមែន String។'
    },
    hint: {
      en: 'if (typeof text !== "string") return []; return text.match(/#[a-zA-Z0-9_]+/g) || [];',
      km: 'if (typeof text !== "string") return []; return text.match(/#[a-zA-Z0-9_]+/g) || [];'
    },
    explanation: {
      en: 'String.prototype.match() with /g returns null when nothing matches, so combining it with || [] prevents null-reference crashes.',
      km: 'String.prototype.match() ជាមួយ /g ត្រឡប់ null ពេលគ្មាន Match ដូច្នេះការប្រើ || [] ជួយការពារកំហុស null។'
    },
    starterCode: `function extractHashtags(text) {
  // TODO: extract all hashtags like #JS3D or #web_dev, returning [] if none found
  return [];
}

console.log(extractHashtags("Learn #JS3D and #RegExp_11 today!"));
console.log(extractHashtags("No tags here"));`,
    modelSolution: `function extractHashtags(text) {
  if (typeof text !== 'string') return [];
  return text.match(/#[a-zA-Z0-9_]+/g) || [];
}

console.log(extractHashtags("Learn #JS3D and #RegExp_11 today!"));
console.log(extractHashtags("No tags here"));`,
    validationHarness: `
;(() => {
  if (typeof extractHashtags !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = extractHashtags('Learn #JS3D and #RegExp_11 today!');
  const r2 = extractHashtags('Plain text without tags or lone #');
  const r3 = extractHashtags(null);
  const ok =
    Array.isArray(r1) && r1.length === 2 && r1[0] === '#JS3D' && r1[1] === '#RegExp_11' &&
    Array.isArray(r2) && r2.length === 0 &&
    Array.isArray(r3) && r3.length === 0;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_TAGS');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named extractHashtags(text).',
        km: 'សូមរក្សាឈ្មោះ Function ជា extractHashtags(text)។'
      },
      WRONG_TAGS: {
        en: 'Expected ["#JS3D", "#RegExp_11"] for valid tags and [] when there are no tags, a lone "#", or non-string input.',
        km: 'ត្រូវបាន ["#JS3D", "#RegExp_11"] សម្រាប់ Hashtags ត្រឹមត្រូវ និង [] ពេលគ្មាន Tag ឬមានតែសញ្ញា "#" ទទេ។'
      }
    }
  },

  c18: {
    id: 'c18',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c18Meta',
    title: {
      en: 'Phone Number Masker (Capturing Groups)',
      km: 'កម្មវិធីបិទបាំងលេខទូរស័ព្ទ (Capturing Groups)'
    },
    instructions: {
      en: 'Write maskPhoneNumbers(text) using a global RegExp with a capturing group and String.prototype.replace() to mask every 9-digit hyphenated phone number like "012-345-678" into "***-***-678" (keeping only the last 3 digits visible). Leave other text untouched.',
      km: 'សរសេរ maskPhoneNumbers(text) ដោយប្រើ Global RegExp ជាមួយ Capturing Group និង String.prototype.replace() ដើម្បីបិទបាំងលេខទូរស័ព្ទទម្រង់ "012-345-678" ទៅជា "***-***-678" (រក្សាតែ ៣ ខ្ទង់ចុងក្រោយ) ដោយទុកអត្ថបទផ្សេងដដែល។'
    },
    hint: {
      en: 'Use text.replace(/\\b\\d{3}-\\d{3}-(\\d{3})\\b/g, "***-***-$1").',
      km: 'ប្រើ text.replace(/\\b\\d{3}-\\d{3}-(\\d{3})\\b/g, "***-***-$1")។'
    },
    explanation: {
      en: 'Capturing the final 3 digits in (\\d{3}) lets you reference them with $1 inside replace(), while word boundaries \\b prevent partial matches inside longer digit strings.',
      km: 'ការចាប់យក ៣ ខ្ទង់ចុងក្រោយក្នុង (\\d{3}) អនុញ្ញាតឱ្យប្រើ $1 ក្នុង replace() ហើយព្រំដែនពាក្យ \\b ការពារកុំឱ្យត្រូវពាក់កណ្តាលលេខវែងជាងនេះ។'
    },
    starterCode: `function maskPhoneNumbers(text) {
  // TODO: mask all NNN-NNN-NNN phone numbers to ***-***-NNN using a capturing group and $1
  return text;
}

console.log(maskPhoneNumbers("Call 012-345-678 or 099-111-222 now."));`,
    modelSolution: `function maskPhoneNumbers(text) {
  if (typeof text !== 'string') return '';
  return text.replace(/\\b\\d{3}-\\d{3}-(\\d{3})\\b/g, '***-***-$1');
}

console.log(maskPhoneNumbers("Call 012-345-678 or 099-111-222 now."));`,
    validationHarness: `
;(() => {
  if (typeof maskPhoneNumbers !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = maskPhoneNumbers('Call 012-345-678 or 099-111-222 now.');
  const r2 = maskPhoneNumbers('No phone here');
  const ok =
    r1 === 'Call ***-***-678 or ***-***-222 now.' &&
    r2 === 'No phone here';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_MASK');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named maskPhoneNumbers(text).',
        km: 'សូមរក្សាឈ្មោះ Function ជា maskPhoneNumbers(text)។'
      },
      WRONG_MASK: {
        en: 'Expected "Call ***-***-678 or ***-***-222 now." using /\\b\\d{3}-\\d{3}-(\\d{3})\\b/g and "***-***-$1".',
        km: 'ត្រូវបាន "Call ***-***-678 or ***-***-222 now." ដោយប្រើ /\\b\\d{3}-\\d{3}-(\\d{3})\\b/g និង "***-***-$1"។'
      }
    }
  },

  c19: {
    id: 'c19',
    difficulty: 'beginner',
    metaKey: 'practicePage.c19Meta',
    title: {
      en: 'Convert JavaScript Object to JSON',
      km: 'បម្លែង JavaScript Object ទៅជា JSON'
    },
    instructions: {
      en: 'Write serializeProfile(user, pretty = false) that converts a valid JavaScript object into a JSON string using JSON.stringify(). When pretty is true, format with 2-space indentation; when false, return compact JSON. Return "{}" if user is null, an array, or not an object.',
      km: 'សរសេរ serializeProfile(user, pretty = false) ដែលបម្លែង JavaScript Object ទៅជាអក្សរ JSON ដោយ JSON.stringify()។ បើ pretty ជា true ត្រូវដាក់ចន្លោះ 2 spaces; បើ false ត្រូវត្រឡប់ JSON ខ្លី។ ត្រឡប់ "{}" បើ user ជា null, Array ឬមិនមែន Object។'
    },
    hint: {
      en: 'Check if (!user || typeof user !== "object" || Array.isArray(user)) return "{}"; then return pretty ? JSON.stringify(user, null, 2) : JSON.stringify(user);',
      km: 'ពិនិត្យ if (!user || typeof user !== "object" || Array.isArray(user)) return "{}"; រួចត្រឡប់ pretty ? JSON.stringify(user, null, 2) : JSON.stringify(user);'
    },
    explanation: {
      en: 'JSON.stringify(obj) creates compact JSON for network requests, while JSON.stringify(obj, null, 2) creates readable multi-line JSON for debugging and exports.',
      km: 'JSON.stringify(obj) បង្កើត JSON ខ្លីសម្រាប់បណ្តាញ ហើយ JSON.stringify(obj, null, 2) បង្កើត JSON ច្រើនជួរងាយអានសម្រាប់ Debug។'
    },
    starterCode: `function serializeProfile(user, pretty = false) {
  // TODO: guard non-plain objects and return compact or 2-space pretty JSON
  return "";
}

console.log(serializeProfile({ name: "Dara", stage: 12 }, false));
console.log(serializeProfile({ name: "Dara", stage: 12 }, true));`,
    modelSolution: `function serializeProfile(user, pretty = false) {
  if (!user || typeof user !== 'object' || Array.isArray(user)) return '{}';
  return pretty ? JSON.stringify(user, null, 2) : JSON.stringify(user);
}

console.log(serializeProfile({ name: "Dara", stage: 12 }, false));
console.log(serializeProfile({ name: "Dara", stage: 12 }, true));`,
    validationHarness: `
;(() => {
  if (typeof serializeProfile !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const obj = { name: 'Dara', stage: 12 };
  const r1 = serializeProfile(obj, false);
  const r2 = serializeProfile(obj, true);
  const r3 = serializeProfile(null, false);
  const r4 = serializeProfile([1, 2], false);
  const ok =
    r1 === '{"name":"Dara","stage":12}' &&
    r2 === JSON.stringify(obj, null, 2) &&
    r3 === '{}' &&
    r4 === '{}';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_JSON');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named serializeProfile(user, pretty = false).',
        km: 'សូមរក្សាឈ្មោះ Function ជា serializeProfile(user, pretty = false)។'
      },
      WRONG_JSON: {
        en: 'Return compact JSON when pretty is false, 2-space JSON.stringify(user, null, 2) when pretty is true, and "{}" for null or arrays.',
        km: 'ត្រឡប់ JSON ខ្លីពេល pretty ជា false, JSON.stringify(user, null, 2) ពេល pretty ជា true និង "{}" សម្រាប់ null ឬ Array។'
      }
    }
  },

  c20: {
    id: 'c20',
    difficulty: 'beginner',
    metaKey: 'practicePage.c20Meta',
    title: {
      en: 'Parse JSON and Access Nested Data',
      km: 'អាន JSON និងចូលប្រើទិន្នន័យជាន់គ្នា'
    },
    instructions: {
      en: 'Write getNestedCity(jsonText, fallback = "Unknown") that safely parses jsonText inside try/catch, reads data.user.address.city, and returns that non-empty string. Return fallback if jsonText is invalid JSON or any nested property is missing.',
      km: 'សរសេរ getNestedCity(jsonText, fallback = "Unknown") ដែលប្រើ JSON.parse() ក្នុង try/catch, អាន data.user.address.city និងត្រឡប់ឈ្មោះទីក្រុងនោះ។ ត្រឡប់ fallback បើ JSON ខូច ឬគ្មាន Property ជាន់គ្នា។'
    },
    hint: {
      en: 'Wrap JSON.parse(jsonText) in try/catch, then read const city = data?.user?.address?.city; return typeof city === "string" && city.length > 0 ? city : fallback;',
      km: 'ដាក់ JSON.parse(jsonText) ក្នុង try/catch រួចអាន const city = data?.user?.address?.city; return typeof city === "string" && city.length > 0 ? city : fallback;'
    },
    explanation: {
      en: 'Pairing try/catch around JSON.parse() with optional chaining (?.) safely handles both malformed JSON strings and incomplete API payloads.',
      km: 'ការផ្សំ try/catch ជុំវិញ JSON.parse() ជាមួយ Optional Chaining (?.) ជួយការពារទាំងអក្សរ JSON ខូច និងទិន្នន័យ API មិនគ្រប់លក្ខណៈ។'
    },
    starterCode: `function getNestedCity(jsonText, fallback = "Unknown") {
  // TODO: parse jsonText safely and return data.user.address.city (or fallback)
  return fallback;
}

console.log(getNestedCity('{"user":{"address":{"city":"Phnom Penh"}}}'));
console.log(getNestedCity('{invalid json}', 'N/A'));`,
    modelSolution: `function getNestedCity(jsonText, fallback = "Unknown") {
  if (typeof jsonText !== 'string') return fallback;
  try {
    const data = JSON.parse(jsonText);
    const city = data?.user?.address?.city;
    return typeof city === 'string' && city.trim().length > 0 ? city : fallback;
  } catch {
    return fallback;
  }
}

console.log(getNestedCity('{"user":{"address":{"city":"Phnom Penh"}}}'));
console.log(getNestedCity('{invalid json}', 'N/A'));`,
    validationHarness: `
;(() => {
  if (typeof getNestedCity !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = getNestedCity('{"user":{"address":{"city":"Phnom Penh"}}}');
  const r2 = getNestedCity('{"user":{}}', 'Siem Reap');
  const r3 = getNestedCity('{bad json}', 'N/A');
  const r4 = getNestedCity('null', 'Fallback');
  const ok = r1 === 'Phnom Penh' && r2 === 'Siem Reap' && r3 === 'N/A' && r4 === 'Fallback';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_CITY');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named getNestedCity(jsonText, fallback = "Unknown").',
        km: 'សូមរក្សាឈ្មោះ Function ជា getNestedCity(jsonText, fallback = "Unknown")។'
      },
      WRONG_CITY: {
        en: 'Return "Phnom Penh" for valid nested JSON, and return fallback for missing nested keys, "null", or invalid JSON without throwing.',
        km: 'ត្រូវត្រឡប់ "Phnom Penh" សម្រាប់ JSON ត្រឹមត្រូវ និងត្រឡប់ fallback សម្រាប់ Key បាត់, "null" ឬ JSON ខូចដោយមិនបោះកំហុស។'
      }
    }
  },

  c21: {
    id: 'c21',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c21Meta',
    title: {
      en: 'Save and Load Data with localStorage',
      km: 'រក្សាទុក និងអានទិន្នន័យជាមួយ localStorage'
    },
    instructions: {
      en: 'Write saveJsonSetting(storage, key, value) and loadJsonSetting(storage, key, fallback = null) that mirror the browser localStorage API (storage.setItem / storage.getItem). saveJsonSetting must store JSON.stringify(value) and return true (false if serialization fails). loadJsonSetting must read storage.getItem(key), parse it safely inside try/catch, and return fallback if the key is missing or contains invalid JSON.',
      km: 'សរសេរ saveJsonSetting(storage, key, value) និង loadJsonSetting(storage, key, fallback = null) ដែលប្រើ API ដូច localStorage (storage.setItem / storage.getItem)។ saveJsonSetting រក្សាទុក JSON.stringify(value) រួចត្រឡប់ true។ loadJsonSetting អាន storage.getItem(key), ប្រើ JSON.parse() ក្នុង try/catch និងត្រឡប់ fallback បើគ្មាន Key ឬ JSON ខូច។'
    },
    hint: {
      en: 'In saveJsonSetting: try { storage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }. In loadJsonSetting: const raw = storage.getItem(key); if (raw === null || raw === undefined) return fallback; try { return JSON.parse(raw); } catch { return fallback; }',
      km: 'saveJsonSetting៖ ប្រើ storage.setItem(key, JSON.stringify(value)) ក្នុង try/catch។ loadJsonSetting៖ ពិនិត្យ raw == null រួច JSON.parse(raw) ក្នុង try/catch ដោយត្រឡប់ fallback។'
    },
    explanation: {
      en: 'Passing a storage object with setItem/getItem teaches the exact browser localStorage + JSON persistence pattern while keeping your helper 100% testable in isolated sandboxes.',
      km: 'ការទទួល storage ដែលមាន setItem/getItem បង្រៀនគំរូ localStorage + JSON ពិតប្រាកដ និងអាចសាកល្បងបានដោយសុវត្ថិភាពក្នុង Sandbox។'
    },
    starterCode: `function saveJsonSetting(storage, key, value) {
  // TODO: serialize value with JSON.stringify() and call storage.setItem(key, json)
  return false;
}

function loadJsonSetting(storage, key, fallback = null) {
  // TODO: read storage.getItem(key) and parse safely with JSON.parse() inside try/catch
  return fallback;
}

// Local mock matching the browser localStorage API
const mem = new Map();
const mockStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v))
};

saveJsonSetting(mockStorage, "prefs", { theme: "dark", stage: 12 });
console.log(loadJsonSetting(mockStorage, "prefs", {}));`,
    modelSolution: `function saveJsonSetting(storage, key, value) {
  try {
    const serialized = JSON.stringify(value);
    if (serialized === undefined) return false;
    storage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}

function loadJsonSetting(storage, key, fallback = null) {
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

const mem = new Map();
const mockStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v))
};

saveJsonSetting(mockStorage, "prefs", { theme: "dark", stage: 12 });
console.log(loadJsonSetting(mockStorage, "prefs", {}));`,
    validationHarness: `
;(() => {
  if (typeof saveJsonSetting !== 'function' || typeof loadJsonSetting !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const storeMap = new Map();
  const st = {
    getItem: (k) => (storeMap.has(k) ? storeMap.get(k) : null),
    setItem: (k, v) => storeMap.set(k, String(v))
  };
  const saved = saveJsonSetting(st, 'js3d_prefs', { theme: 'dark', tags: ['json', '3d'] });
  const loaded = loadJsonSetting(st, 'js3d_prefs', null);
  const missing = loadJsonSetting(st, 'no_such_key', { default: true });
  storeMap.set('broken', '{corrupted');
  const recovered = loadJsonSetting(st, 'broken', 'SAFE');
  const ok =
    saved === true &&
    typeof storeMap.get('js3d_prefs') === 'string' &&
    loaded && loaded.theme === 'dark' && Array.isArray(loaded.tags) && loaded.tags[1] === '3d' &&
    missing && missing.default === true &&
    recovered === 'SAFE';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_STORAGE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep both functions named saveJsonSetting(storage, key, value) and loadJsonSetting(storage, key, fallback = null).',
        km: 'សូមរក្សាឈ្មោះ Function ទាំងពីរជា saveJsonSetting និង loadJsonSetting។'
      },
      WRONG_STORAGE: {
        en: 'Make sure saveJsonSetting stores JSON.stringify(value) via storage.setItem and returns true, while loadJsonSetting parses stored JSON safely and returns fallback for missing or corrupted keys.',
        km: 'សូមប្រាកដថា saveJsonSetting រក្សាទុក JSON.stringify(value) ហើយត្រឡប់ true និង loadJsonSetting អាន JSON ដោយសុវត្ថិភាពព្រមទាំងត្រឡប់ fallback ពេលគ្មាន Key ឬទិន្នន័យខូច។'
      }
    }
  },

  c22: {
    id: 'c22',
    difficulty: 'beginner',
    metaKey: 'practicePage.c22Meta',
    title: {
      en: 'Map-Based Product Inventory',
      km: 'ប្រព័ន្ធគ្រប់គ្រងស្តុកទំនិញដោយ Map'
    },
    instructions: {
      en: 'Write buildInventoryMap(entries, adjustments = []) that creates a Map from entries (array of [name, qty] pairs), sums duplicate product quantities using has()/get()/set(), applies adjustments ([name, delta]), removes any product whose final quantity is <= 0 using delete(), and returns the Map.',
      km: 'សរសេរ buildInventoryMap(entries, adjustments = []) ដែលបង្កើត Map ពី entries (Array នៃ [name, qty]), បូកបញ្ចូលចំនួនទំនិញដូចគ្នាដោយ has()/get()/set(), អនុវត្ត adjustments ([name, delta]), លុបទំនិញដែលសល់ <= 0 ដោយ delete() រួចត្រឡប់ Map។'
    },
    hint: {
      en: 'const inv = new Map(); for (const [name, qty] of [...entries, ...adjustments]) { const next = (inv.get(name) || 0) + qty; if (next <= 0) inv.delete(name); else inv.set(name, next); } return inv;',
      km: 'ប្រើ const inv = new Map(); រត់ Loop លើ [...entries, ...adjustments] បូកតម្លៃ (inv.get(name) || 0) + qty បើ <= 0 ហៅ inv.delete(name) បើ > 0 ហៅ inv.set(name, next)។'
    },
    explanation: {
      en: 'Map provides clean O(1) lookups with get(), set(), and delete(), making it ideal for real-time inventory counters and shopping carts.',
      km: 'Map ផ្តល់ការអាន កែ និងលុបលឿន (O(1)) ដោយ get(), set() និង delete() ដែលស័ក្តិសមបំផុតសម្រាប់ប្រព័ន្ធស្តុកទំនិញ។'
    },
    starterCode: `function buildInventoryMap(entries, adjustments = []) {
  // TODO: build a Map summing quantities, applying adjustments, and deleting items <= 0
  return new Map();
}

const inv = buildInventoryMap([["cube", 10], ["light", 4]], [["cube", 5], ["light", -4], ["camera", 2]]);
console.log([...inv.entries()]);`,
    modelSolution: `function buildInventoryMap(entries, adjustments = []) {
  const inv = new Map();
  const all = [
    ...(Array.isArray(entries) ? entries : []),
    ...(Array.isArray(adjustments) ? adjustments : [])
  ];
  for (const [name, delta] of all) {
    if (typeof name !== 'string' || !Number.isFinite(delta)) continue;
    const next = (inv.get(name) || 0) + delta;
    if (next <= 0) {
      inv.delete(name);
    } else {
      inv.set(name, next);
    }
  }
  return inv;
}

const inv = buildInventoryMap([["cube", 10], ["light", 4]], [["cube", 5], ["light", -4], ["camera", 2]]);
console.log([...inv.entries()]);`,
    validationHarness: `
;(() => {
  if (typeof buildInventoryMap !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const inv = buildInventoryMap(
    [['cube', 10], ['light', 4], ['cube', 2]],
    [['cube', 3], ['light', -4], ['camera', 2]]
  );
  const ok =
    inv instanceof Map &&
    inv.size === 2 &&
    inv.get('cube') === 15 &&
    inv.get('camera') === 2 &&
    inv.has('light') === false;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_INVENTORY');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named buildInventoryMap(entries, adjustments = []).',
        km: 'សូមរក្សាឈ្មោះ Function ជា buildInventoryMap(entries, adjustments = [])។'
      },
      WRONG_INVENTORY: {
        en: 'Expected a Map with size 2: "cube" => 15, "camera" => 2, and "light" deleted because its final stock is 0.',
        km: 'ត្រូវបាន Map ដែលមាន size 2៖ "cube" => 15, "camera" => 2 និងលុប "light" ចោលព្រោះសល់ 0។'
      }
    }
  },

  c23: {
    id: 'c23',
    difficulty: 'beginner',
    metaKey: 'practicePage.c23Meta',
    title: {
      en: 'Remove Duplicate Values Using Set',
      km: 'លុបតម្លៃស្ទួនដោយប្រើ Set'
    },
    instructions: {
      en: 'Write removeDuplicates(items) using new Set() to return a new array containing only unique values in their original first-seen order. Return an empty array [] if items is not an array.',
      km: 'សរសេរ removeDuplicates(items) ដោយប្រើ new Set() ដើម្បីត្រឡប់ Array ថ្មីដែលមានតែតម្លៃមិនស្ទួនតាមលំដាប់ឃើញដំបូង។ ត្រឡប់ [] បើ items មិនមែនជា Array។'
    },
    hint: {
      en: 'if (!Array.isArray(items)) return []; return [...new Set(items)];',
      km: 'if (!Array.isArray(items)) return []; return [...new Set(items)];'
    },
    explanation: {
      en: '[...new Set(items)] deduplicates an array in O(n) time while preserving first-seen insertion order.',
      km: '[...new Set(items)] លុបតម្លៃស្ទួនក្នុងល្បឿន O(n) ដោយរក្សាលំដាប់ឃើញដំបូងដដែល។'
    },
    starterCode: `function removeDuplicates(items) {
  // TODO: return an array of unique items using Set (or [] if not an array)
  return [];
}

console.log(removeDuplicates(["js", "3d", "js", "set", "3d"]));
console.log(removeDuplicates([1, 2, 2, 3, 1]));`,
    modelSolution: `function removeDuplicates(items) {
  if (!Array.isArray(items)) return [];
  return [...new Set(items)];
}

console.log(removeDuplicates(["js", "3d", "js", "set", "3d"]));
console.log(removeDuplicates([1, 2, 2, 3, 1]));`,
    validationHarness: `
;(() => {
  if (typeof removeDuplicates !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = removeDuplicates(['js', '3d', 'js', 'set', '3d']);
  const r2 = removeDuplicates([1, 2, 2, 3, 1]);
  const r3 = removeDuplicates('not-an-array');
  const ok =
    JSON.stringify(r1) === '["js","3d","set"]' &&
    JSON.stringify(r2) === '[1,2,3]' &&
    Array.isArray(r3) && r3.length === 0;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_UNIQUE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named removeDuplicates(items).',
        km: 'សូមរក្សាឈ្មោះ Function ជា removeDuplicates(items)។'
      },
      WRONG_UNIQUE: {
        en: 'Expected ["js","3d","set"], [1,2,3], and [] for non-array inputs.',
        km: 'ត្រូវបាន ["js","3d","set"], [1,2,3] និង [] សម្រាប់ទិន្នន័យមិនមែន Array។'
      }
    }
  },

  c24: {
    id: 'c24',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c24Meta',
    title: {
      en: 'Unique User Tracker',
      km: 'កម្មវិធីតាមដានអ្នកប្រើមិនស្ទួន (Set Tracker)'
    },
    instructions: {
      en: 'Write createUniqueUserTracker(initialUsers = []) backed by an internal Set that returns an object with 5 methods: add(id) (adds non-empty string id and returns true if newly added, false if duplicate/invalid), has(id), remove(id) (returns boolean), count() (returns Set.size), and list() (returns array of unique IDs).',
      km: 'សរសេរ createUniqueUserTracker(initialUsers = []) ដែលប្រើ Set ខាងក្នុង ហើយត្រឡប់ Object មានវិធីសាស្ត្រ ៥៖ add(id) (ត្រឡប់ true បើជា ID ថ្មី, false បើស្ទួន ឬមិនត្រឹមត្រូវ), has(id), remove(id), count() និង list()។'
    },
    hint: {
      en: 'Store const users = new Set(); check if (typeof id !== "string" || !id.trim() || users.has(id)) return false; users.add(id); return true;',
      km: 'ប្រើ const users = new Set(); ក្នុង add(id) ពិនិត្យថាជា String មិនទទេ និង !users.has(id) មុនហៅ users.add(id)។'
    },
    explanation: {
      en: 'Encapsulating a Set inside a factory function creates a clean, reusable tracker for online users, unique visitors, or active selections.',
      km: 'ការដាក់ Set ក្នុង Factory Function បង្កើតជា Tracker ស្អាត និងប្រើឡើងវិញបានសម្រាប់រាប់អ្នកប្រើអនឡាញ ឬអ្នកទស្សនាមិនស្ទួន។'
    },
    starterCode: `function createUniqueUserTracker(initialUsers = []) {
  // TODO: back the tracker with a Set and implement add, has, remove, count, list
  return {
    add: () => false,
    has: () => false,
    remove: () => false,
    count: () => 0,
    list: () => []
  };
}

const tracker = createUniqueUserTracker(["u1", "u2", "u1"]);
console.log(tracker.add("u3"), tracker.add("u1"), tracker.count(), tracker.list());`,
    modelSolution: `function createUniqueUserTracker(initialUsers = []) {
  const users = new Set();
  if (Array.isArray(initialUsers)) {
    for (const id of initialUsers) {
      if (typeof id === 'string' && id.trim().length > 0) {
        users.add(id.trim());
      }
    }
  }

  return {
    add(id) {
      if (typeof id !== 'string') return false;
      const clean = id.trim();
      if (!clean || users.has(clean)) return false;
      users.add(clean);
      return true;
    },
    has(id) {
      return typeof id === 'string' && users.has(id.trim());
    },
    remove(id) {
      return typeof id === 'string' && users.delete(id.trim());
    },
    count() {
      return users.size;
    },
    list() {
      return [...users];
    }
  };
}

const tracker = createUniqueUserTracker(["u1", "u2", "u1"]);
console.log(tracker.add("u3"), tracker.add("u1"), tracker.count(), tracker.list());`,
    validationHarness: `
;(() => {
  if (typeof createUniqueUserTracker !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const t = createUniqueUserTracker(['u1', 'u2', 'u1']);
  const a1 = t.add('u3');
  const a2 = t.add('u1');
  const a3 = t.add('   ');
  const h1 = t.has('u3');
  const r1 = t.remove('u2');
  const r2 = t.remove('missing');
  const ok =
    a1 === true && a2 === false && a3 === false &&
    h1 === true && r1 === true && r2 === false &&
    t.count() === 2 &&
    JSON.stringify(t.list()) === '["u1","u3"]';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_TRACKER');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createUniqueUserTracker(initialUsers = []).',
        km: 'សូមរក្សាឈ្មោះ Function ជា createUniqueUserTracker(initialUsers = [])។'
      },
      WRONG_TRACKER: {
        en: 'Verify add() returns true only for new non-empty IDs, remove() returns boolean, count() returns Set.size, and list() returns ["u1","u3"] after removing "u2".',
        km: 'សូមផ្ទៀងផ្ទាត់ថា add() ត្រឡប់ true តែសម្រាប់ ID ថ្មី, remove() ត្រឡប់ Boolean, count() ត្រឡប់ Set.size និង list() ត្រឡប់ ["u1","u3"]។'
      }
    }
  },

  c25: {
    id: 'c25',
    difficulty: 'beginner',
    metaKey: 'practicePage.c25Meta',
    title: {
      en: 'WeakMap Private Metadata Store',
      km: 'ឃ្លាំង Metadata ឯកជនដោយ WeakMap'
    },
    instructions: {
      en: 'Write createPrivateMetaStore() backed by an internal WeakMap that returns { setMeta(obj, meta), getMeta(obj), hasMeta(obj), deleteMeta(obj) }. Reject non-object keys (primitives or null) safely by returning false on setMeta/hasMeta/deleteMeta and undefined on getMeta without throwing a TypeError.',
      km: 'សរសេរ createPrivateMetaStore() ដែលប្រើ WeakMap ខាងក្នុង ហើយត្រឡប់ { setMeta(obj, meta), getMeta(obj), hasMeta(obj), deleteMeta(obj) }។ ត្រូវការពារកុំឱ្យមាន TypeError ពេលបញ្ជូន Primitive ឬ null ដោយត្រឡប់ false សម្រាប់ setMeta/hasMeta/deleteMeta និង undefined សម្រាប់ getMeta។'
    },
    hint: {
      en: 'Use helper const isObj = (v) => v !== null && (typeof v === "object" || typeof v === "function"); and store data in const store = new WeakMap();.',
      km: 'ប្រើ const isObj = (v) => v !== null && (typeof v === "object" || typeof v === "function"); និង const store = new WeakMap();។'
    },
    explanation: {
      en: 'Wrapping a WeakMap in a guard helper lets you attach private metadata to any live object while safely rejecting invalid primitive keys.',
      km: 'ការដាក់ WeakMap ជាមួយលក្ខខណ្ឌពិនិត្យ Object អនុញ្ញាតឱ្យភ្ជាប់ Metadata ឯកជនដោយសុវត្ថិភាព និងមិនបង្ក Error ពេលជួប Primitive។'
    },
    starterCode: `function createPrivateMetaStore() {
  // TODO: back with a WeakMap and guard against non-object / null keys
  return {
    setMeta: () => false,
    getMeta: () => undefined,
    hasMeta: () => false,
    deleteMeta: () => false
  };
}

const store = createPrivateMetaStore();
const user = { name: "Dara" };
console.log(store.setMeta(user, { role: "admin" }), store.getMeta(user), store.setMeta("badKey", 1));`,
    modelSolution: `function createPrivateMetaStore() {
  const store = new WeakMap();
  const isObj = (v) => v !== null && (typeof v === 'object' || typeof v === 'function');

  return {
    setMeta(obj, meta) {
      if (!isObj(obj)) return false;
      store.set(obj, meta);
      return true;
    },
    getMeta(obj) {
      if (!isObj(obj)) return undefined;
      return store.get(obj);
    },
    hasMeta(obj) {
      if (!isObj(obj)) return false;
      return store.has(obj);
    },
    deleteMeta(obj) {
      if (!isObj(obj)) return false;
      return store.delete(obj);
    }
  };
}

const store = createPrivateMetaStore();
const user = { name: "Dara" };
console.log(store.setMeta(user, { role: "admin" }), store.getMeta(user), store.setMeta("badKey", 1));`,
    validationHarness: `
;(() => {
  if (typeof createPrivateMetaStore !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const s = createPrivateMetaStore();
  const u1 = { id: 1 };
  const u2 = { id: 1 };
  const setOk = s.setMeta(u1, { role: 'admin' });
  const badSet = s.setMeta('primitive', 123);
  const nullSet = s.setMeta(null, 123);
  const has1 = s.hasMeta(u1);
  const has2 = s.hasMeta(u2);
  const meta1 = s.getMeta(u1);
  const del1 = s.deleteMeta(u1);
  const hasAfter = s.hasMeta(u1);
  const ok =
    setOk === true && badSet === false && nullSet === false &&
    has1 === true && has2 === false &&
    meta1 && meta1.role === 'admin' &&
    Object.keys(u1).length === 1 &&
    del1 === true && hasAfter === false &&
    s.getMeta('primitive') === undefined;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_WEAKMAP');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createPrivateMetaStore().',
        km: 'សូមរក្សាឈ្មោះ Function ជា createPrivateMetaStore()។'
      },
      WRONG_WEAKMAP: {
        en: 'Ensure setMeta/hasMeta/deleteMeta return false for primitives/null, do not mutate the object key, and work strictly by object reference.',
        km: 'សូមប្រាកដថា setMeta/hasMeta/deleteMeta ត្រឡប់ false សម្រាប់ Primitive/null, មិនកែ Object ដើម និងពិនិត្យតាម Object Reference។'
      }
    }
  },

  c26: {
    id: 'c26',
    difficulty: 'beginner',
    metaKey: 'practicePage.c26Meta',
    title: {
      en: 'WeakSet Object Tracker',
      km: 'កម្មវិធីតាមដាន Object ដោយ WeakSet'
    },
    instructions: {
      en: 'Write createObjectTracker() backed by an internal WeakSet that returns { mark(obj), isMarked(obj), unmark(obj) }. mark(obj) returns true only when a valid object is newly added (false if already marked or non-object/null). isMarked(obj) and unmark(obj) return booleans safely for any input.',
      km: 'សរសេរ createObjectTracker() ដែលប្រើ WeakSet ខាងក្នុង ហើយត្រឡប់ { mark(obj), isMarked(obj), unmark(obj) }។ mark(obj) ត្រឡប់ true តែពេល Object ត្រឹមត្រូវត្រូវបានបន្ថែមថ្មី (false បើមានស្រាប់ ឬមិនមែន Object)។'
    },
    hint: {
      en: 'Check if (!isObj(obj) || tracked.has(obj)) return false; tracked.add(obj); return true;',
      km: 'ពិនិត្យ if (!isObj(obj) || tracked.has(obj)) return false; tracked.add(obj); return true;'
    },
    explanation: {
      en: 'A WeakSet tracker prevents duplicate processing of objects (such as DOM elements or scene meshes) without holding strong references that cause memory leaks.',
      km: 'Tracker ដែលប្រើ WeakSet ការពារកុំឱ្យដំណើរការ Object ដដែលស្ទួនគ្នា ដោយមិនបង្ក Memory Leak។'
    },
    starterCode: `function createObjectTracker() {
  // TODO: back with a WeakSet and implement mark, isMarked, unmark safely
  return {
    mark: () => false,
    isMarked: () => false,
    unmark: () => false
  };
}

const tracker = createObjectTracker();
const node = { id: "mesh-1" };
console.log(tracker.mark(node), tracker.mark(node), tracker.isMarked(node), tracker.unmark(node));`,
    modelSolution: `function createObjectTracker() {
  const tracked = new WeakSet();
  const isObj = (v) => v !== null && (typeof v === 'object' || typeof v === 'function');

  return {
    mark(obj) {
      if (!isObj(obj) || tracked.has(obj)) return false;
      tracked.add(obj);
      return true;
    },
    isMarked(obj) {
      if (!isObj(obj)) return false;
      return tracked.has(obj);
    },
    unmark(obj) {
      if (!isObj(obj)) return false;
      return tracked.delete(obj);
    }
  };
}

const tracker = createObjectTracker();
const node = { id: "mesh-1" };
console.log(tracker.mark(node), tracker.mark(node), tracker.isMarked(node), tracker.unmark(node));`,
    validationHarness: `
;(() => {
  if (typeof createObjectTracker !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const t = createObjectTracker();
  const a = { id: 'a' };
  const b = { id: 'a' };
  const ok =
    t.mark(a) === true &&
    t.mark(a) === false &&
    t.mark('str') === false &&
    t.mark(null) === false &&
    t.isMarked(a) === true &&
    t.isMarked(b) === false &&
    t.isMarked(42) === false &&
    t.unmark(a) === true &&
    t.unmark(a) === false &&
    t.isMarked(a) === false;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_WEAKSET');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createObjectTracker().',
        km: 'សូមរក្សាឈ្មោះ Function ជា createObjectTracker()។'
      },
      WRONG_WEAKSET: {
        en: 'Verify mark(obj) returns true only on first add for valid objects, false on duplicates/primitives/null, and unmark(obj) removes it.',
        km: 'សូមផ្ទៀងផ្ទាត់ថា mark(obj) ត្រឡប់ true តែពេលបន្ថែមដំបូងសម្រាប់ Object ត្រឹមត្រូវ, false សម្រាប់ស្ទួន ឬ Primitive និង unmark() លុបវាចេញ។'
      }
    }
  },

  c27: {
    id: 'c27',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c27Meta',
    title: {
      en: 'Object Reference Manager (WeakMap + WeakSet)',
      km: 'កម្មវិធីគ្រប់គ្រងឯកសារយោង Object (WeakMap + WeakSet)'
    },
    instructions: {
      en: 'Write createObjectReferenceManager() combining a WeakMap (for private metadata) and a WeakSet (for active status) with 4 methods: register(obj, label) (attaches label, marks active, returns true; returns false for non-objects/null), inspect(obj) (returns { active, label } where label is null if absent), deactivate(obj) (removes from WeakSet only, keeping metadata, returns boolean), and purge(obj) (removes from both WeakMap and WeakSet, returns true if removed from either).',
      km: 'សរសេរ createObjectReferenceManager() ដែលផ្សំ WeakMap (រក្សា Metadata) និង WeakSet (ស្ថានភាពសកម្ម) មានវិធីសាស្ត្រ ៤៖ register(obj, label), inspect(obj) (ត្រឡប់ { active, label }), deactivate(obj) (ដកតែពី WeakSet) និង purge(obj) (លុបពីទាំង WeakMap និង WeakSet)។'
    },
    hint: {
      en: 'Keep const meta = new WeakMap(); and const active = new WeakSet();. In inspect(obj), return { active: active.has(obj), label: meta.has(obj) ? meta.get(obj) : null }.',
      km: 'ប្រើ const meta = new WeakMap(); និង const active = new WeakSet();។ ក្នុង inspect(obj) ត្រឡប់ { active: active.has(obj), label: meta.has(obj) ? meta.get(obj) : null }។'
    },
    explanation: {
      en: 'Combining WeakMap and WeakSet lets you track both lifecycle status and private metadata for objects cleanly, without mutating objects or blocking Garbage Collection.',
      km: 'ការផ្សំ WeakMap និង WeakSet អនុញ្ញាតឱ្យគ្រប់គ្រងទាំងស្ថានភាពសកម្ម និង Metadata ឯកជនលើ Object ដោយមិនកែ Object ដើម ឬរារាំង Garbage Collection។'
    },
    starterCode: `function createObjectReferenceManager() {
  // TODO: combine a WeakMap and WeakSet to implement register, inspect, deactivate, purge
  return {
    register: () => false,
    inspect: () => ({ active: false, label: null }),
    deactivate: () => false,
    purge: () => false
  };
}

const mgr = createObjectReferenceManager();
const mesh = { id: "cube" };
mgr.register(mesh, "Hero Cube");
console.log(mgr.inspect(mesh));`,
    modelSolution: `function createObjectReferenceManager() {
  const meta = new WeakMap();
  const active = new WeakSet();
  const isObj = (v) => v !== null && (typeof v === 'object' || typeof v === 'function');

  return {
    register(obj, label) {
      if (!isObj(obj)) return false;
      meta.set(obj, label);
      active.add(obj);
      return true;
    },
    inspect(obj) {
      if (!isObj(obj)) return { active: false, label: null };
      return {
        active: active.has(obj),
        label: meta.has(obj) ? meta.get(obj) : null
      };
    },
    deactivate(obj) {
      if (!isObj(obj)) return false;
      return active.delete(obj);
    },
    purge(obj) {
      if (!isObj(obj)) return false;
      const d1 = active.delete(obj);
      const d2 = meta.delete(obj);
      return d1 || d2;
    }
  };
}

const mgr = createObjectReferenceManager();
const mesh = { id: "cube" };
mgr.register(mesh, "Hero Cube");
console.log(mgr.inspect(mesh));`,
    validationHarness: `
;(() => {
  if (typeof createObjectReferenceManager !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const m = createObjectReferenceManager();
  const obj = { id: 'cube' };
  const r1 = m.register(obj, 'Hero');
  const rBad = m.register('notObj', 'Nope');
  const i1 = m.inspect(obj);
  const d1 = m.deactivate(obj);
  const i2 = m.inspect(obj);
  const p1 = m.purge(obj);
  const p2 = m.purge(obj);
  const i3 = m.inspect(obj);
  const ok =
    r1 === true && rBad === false &&
    i1.active === true && i1.label === 'Hero' &&
    d1 === true &&
    i2.active === false && i2.label === 'Hero' &&
    p1 === true && p2 === false &&
    i3.active === false && i3.label === null;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_MANAGER');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createObjectReferenceManager().',
        km: 'សូមរក្សាឈ្មោះ Function ជា createObjectReferenceManager()។'
      },
      WRONG_MANAGER: {
        en: 'Check that register() sets both WeakMap and WeakSet, deactivate() removes only from WeakSet (keeping label), and purge() removes from both.',
        km: 'សូមពិនិត្យថា register() បន្ថែមទាំង WeakMap និង WeakSet, deactivate() ដកតែពី WeakSet (រក្សា label) និង purge() លុបពីទាំងពីរ។'
      }
    }
  },

  c28: {
    id: 'c28',
    difficulty: 'beginner',
    metaKey: 'practicePage.c28Meta',
    title: {
      en: 'Create a Student Class',
      km: 'បង្កើត Class សិស្ស (Student Class)'
    },
    instructions: {
      en: 'Create a class named Student with constructor(name, score), a getter `grade` returning "A" (>=90), "B" (>=80), "C" (>=70), "D" (>=60), or "F" (<60), an instance method `introduce()` returning `"Hi, I am <name> (Grade <grade>)"`, and a static method `compareScores(a, b)` returning `a.score - b.score`.',
      km: 'បង្កើត Class ឈ្មោះ Student ដែលមាន constructor(name, score), Getter `grade` ត្រឡប់ "A" (>=90), "B" (>=80), "C" (>=70), "D" (>=60) ឬ "F" (<60), Method `introduce()` ត្រឡប់ `"Hi, I am <name> (Grade <grade>)"` និង Static Method `compareScores(a, b)` ត្រឡប់ `a.score - b.score`។'
    },
    hint: {
      en: 'Inside class Student, use get grade() { ... }, introduce() { return `Hi, I am ${this.name} (Grade ${this.grade})`; }, and static compareScores(a, b) { return a.score - b.score; }.',
      km: 'ក្នុង class Student ប្រើ get grade(), introduce() និង static compareScores(a, b) { return a.score - b.score; }។'
    },
    explanation: {
      en: 'Combining a constructor, getter, instance method, and static helper method showcases the core building blocks of a clean ES6 class.',
      km: 'ការផ្សំ constructor, getter, instance method និង static method បង្ហាញពីគ្រឹះសំខាន់ៗនៃ ES6 Class។'
    },
    starterCode: `class Student {
  constructor(name, score) {
    // TODO: store this.name and this.score
  }

  get grade() {
    // TODO: return "A", "B", "C", "D", or "F"
    return "";
  }

  introduce() {
    // TODO: return "Hi, I am <name> (Grade <grade>)"
    return "";
  }

  static compareScores(a, b) {
    // TODO: return a.score - b.score
    return 0;
  }
}

const s1 = new Student("Dara", 92);
const s2 = new Student("Bopha", 75);
console.log(s1.introduce(), Student.compareScores(s1, s2));`,
    modelSolution: `class Student {
  constructor(name, score) {
    this.name = name;
    this.score = score;
  }

  get grade() {
    if (this.score >= 90) return 'A';
    if (this.score >= 80) return 'B';
    if (this.score >= 70) return 'C';
    if (this.score >= 60) return 'D';
    return 'F';
  }

  introduce() {
    return \`Hi, I am \${this.name} (Grade \${this.grade})\`;
  }

  static compareScores(a, b) {
    return a.score - b.score;
  }
}

const s1 = new Student("Dara", 92);
const s2 = new Student("Bopha", 75);
console.log(s1.introduce(), Student.compareScores(s1, s2));`,
    validationHarness: `
;(() => {
  if (typeof Student !== 'function') {
    console.log('__TEST_FAIL__:MISSING_CLASS');
    return;
  }
  const s1 = new Student('Dara', 92);
  const s2 = new Student('Bopha', 75);
  const s3 = new Student('Vanna', 55);
  const ok =
    s1 instanceof Student &&
    s1.grade === 'A' &&
    s2.grade === 'C' &&
    s3.grade === 'F' &&
    s1.introduce() === 'Hi, I am Dara (Grade A)' &&
    typeof Student.compareScores === 'function' &&
    Student.compareScores(s1, s2) === 17 &&
    s1.compareScores === undefined;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_STUDENT');
})();`,
    failHints: {
      MISSING_CLASS: {
        en: 'Keep the class named Student.',
        km: 'សូមរក្សាឈ្មោះ Class ជា Student។'
      },
      WRONG_STUDENT: {
        en: 'Verify grade thresholds (A>=90, B>=80, C>=70, D>=60, else F), introduce() string format, and static Student.compareScores(a, b).',
        km: 'សូមពិនិត្យកម្រិតពិន្ទុ grade, ទម្រង់អក្សរ introduce() និង static Student.compareScores(a, b)។'
      }
    }
  },

  c29: {
    id: 'c29',
    difficulty: 'beginner',
    metaKey: 'practicePage.c29Meta',
    title: {
      en: 'Build an Inheritance System',
      km: 'បង្កើតប្រព័ន្ធបន្តពូជ Class (Inheritance)'
    },
    instructions: {
      en: 'Create a parent class `Vehicle` with constructor(brand, year) and method `describe()` returning `"<year> <brand>"`. Then create a child class `ElectricCar extends Vehicle` with constructor(brand, year, rangeKm) calling `super(brand, year)`, storing `this.rangeKm = rangeKm`, and overriding `describe()` to return `"<super.describe()> (EV: <rangeKm>km)"`.',
      km: 'បង្កើត Class មេ `Vehicle` មាន constructor(brand, year) និង `describe()` ត្រឡប់ `"<year> <brand>"`។ បន្ទាប់មកបង្កើត Class កូន `ElectricCar extends Vehicle` មាន constructor(brand, year, rangeKm) ហៅ `super(brand, year)` និង Override `describe()` ត្រឡប់ `"<super.describe()> (EV: <rangeKm>km)"`។'
    },
    hint: {
      en: 'Inside ElectricCar constructor, call super(brand, year) before setting this.rangeKm = rangeKm. In describe(), return `${super.describe()} (EV: ${this.rangeKm}km)`.',
      km: 'ក្នុង Constructor របស់ ElectricCar ហៅ super(brand, year) មុនកំណត់ this.rangeKm = rangeKm រួចក្នុង describe() ប្រើ super.describe()។'
    },
    explanation: {
      en: 'Using `extends`, `super()`, and `super.describe()` lets subclasses reuse parent logic cleanly while extending behavior.',
      km: 'ការប្រើ `extends`, `super()` និង `super.describe()` ជួយឱ្យ Class កូនប្រើឡើងវិញនូវកូដ Class មេបានស្អាត។'
    },
    starterCode: `class Vehicle {
  constructor(brand, year) {
    // TODO: set this.brand and this.year
  }

  describe() {
    // TODO: return "<year> <brand>"
    return "";
  }
}

class ElectricCar extends Vehicle {
  constructor(brand, year, rangeKm) {
    // TODO: call super(brand, year) and set this.rangeKm
    super(brand, year);
  }

  describe() {
    // TODO: override using super.describe()
    return "";
  }
}

const ev = new ElectricCar("BYD", 2026, 480);
console.log(ev.describe(), ev instanceof Vehicle);`,
    modelSolution: `class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }

  describe() {
    return \`\${this.year} \${this.brand}\`;
  }
}

class ElectricCar extends Vehicle {
  constructor(brand, year, rangeKm) {
    super(brand, year);
    this.rangeKm = rangeKm;
  }

  describe() {
    return \`\${super.describe()} (EV: \${this.rangeKm}km)\`;
  }
}

const ev = new ElectricCar("BYD", 2026, 480);
console.log(ev.describe(), ev instanceof Vehicle);`,
    validationHarness: `
;(() => {
  if (typeof Vehicle !== 'function' || typeof ElectricCar !== 'function') {
    console.log('__TEST_FAIL__:MISSING_CLASS');
    return;
  }
  const v = new Vehicle('Honda', 2025);
  const ev = new ElectricCar('BYD', 2026, 480);
  const ok =
    v.describe() === '2025 Honda' &&
    ev instanceof ElectricCar &&
    ev instanceof Vehicle &&
    !(v instanceof ElectricCar) &&
    ev.rangeKm === 480 &&
    ev.describe() === '2026 BYD (EV: 480km)';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_INHERITANCE');
})();`,
    failHints: {
      MISSING_CLASS: {
        en: 'Keep both class names Vehicle and ElectricCar.',
        km: 'សូមរក្សាឈ្មោះ Class ទាំងពីរជា Vehicle និង ElectricCar។'
      },
      WRONG_INHERITANCE: {
        en: 'Check Vehicle.describe() ("2025 Honda"), ElectricCar extends Vehicle, super(brand, year), and ElectricCar.describe() ("2026 BYD (EV: 480km)").',
        km: 'សូមពិនិត្យ Vehicle.describe(), ការប្រើ extends Vehicle, super(brand, year) និងទម្រង់អក្សរ ElectricCar.describe()។'
      }
    }
  },

  c30: {
    id: 'c30',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c30Meta',
    title: {
      en: 'Private Bank Account Class',
      km: 'Class គណនីធនាគារឯកជន (Private Fields #)'
    },
    instructions: {
      en: 'Create a class `BankAccount` with a private field `#balance = 0`, constructor(owner, initialBalance = 0) (only accepts positive finite initialBalance), getter `balance` returning `#balance`, `deposit(amount)` (adds positive finite amount and returns true, else false), and `withdraw(amount)` (subtracts positive finite amount if `<= #balance` and returns true, else false). Ensure `#balance` is NOT exposed as a public property.',
      km: 'បង្កើត Class `BankAccount` ដែលមាន Private Field `#balance = 0`, constructor(owner, initialBalance = 0), Getter `balance` ត្រឡប់ `#balance`, `deposit(amount)` (បូកចំនួនវិជ្ជមាន រួចត្រឡប់ true បើមិនដូច្នោះទេ false) និង `withdraw(amount)` (ដកពេល `<= #balance` រួចត្រឡប់ true បើមិនដូច្នោះទេ false)។ កុំបង្ហាញ `#balance` ជា Public Property។'
    },
    hint: {
      en: 'Declare `#balance = 0;` at the top of BankAccount, validate `typeof amount === "number" && Number.isFinite(amount) && amount > 0`, and expose `get balance() { return this.#balance; }`.',
      km: 'ប្រកាស `#balance = 0;` នៅខាងលើ BankAccount, ផ្ទៀងផ្ទាត់ `amount > 0` និងប្រើ `get balance() { return this.#balance; }`។'
    },
    explanation: {
      en: 'Private fields (`#balance`) guarantee that external code cannot tamper with the balance directly — every change must pass through deposit() or withdraw() validation.',
      km: 'Private Field (`#balance`) ធានាថាកូដខាងក្រៅមិនអាចកែសមតុល្យផ្ទាល់បានទេ — គ្រប់ការផ្លាស់ប្តូរត្រូវឆ្លងកាត់ការផ្ទៀងផ្ទាត់ក្នុង deposit() ឬ withdraw()។'
    },
    starterCode: `class BankAccount {
  #balance = 0;

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    // TODO: initialize #balance if initialBalance is a positive finite number
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    // TODO: validate positive finite amount, update #balance, return boolean
    return false;
  }

  withdraw(amount) {
    // TODO: validate positive finite amount <= #balance, update #balance, return boolean
    return false;
  }
}

const acc = new BankAccount("Sokha", 100);
console.log(acc.deposit(50), acc.withdraw(40), acc.withdraw(500), acc.balance);`,
    modelSolution: `class BankAccount {
  #balance = 0;

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    if (typeof initialBalance === 'number' && Number.isFinite(initialBalance) && initialBalance > 0) {
      this.#balance = initialBalance;
    }
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) return false;
    this.#balance += amount;
    return true;
  }

  withdraw(amount) {
    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0 || amount > this.#balance) return false;
    this.#balance -= amount;
    return true;
  }
}

const acc = new BankAccount("Sokha", 100);
console.log(acc.deposit(50), acc.withdraw(40), acc.withdraw(500), acc.balance);`,
    validationHarness: `
;(() => {
  if (typeof BankAccount !== 'function') {
    console.log('__TEST_FAIL__:MISSING_CLASS');
    return;
  }
  const acc = new BankAccount('Sokha', 100);
  const d1 = acc.deposit(50);
  const dBad = acc.deposit(-10);
  const w1 = acc.withdraw(40);
  const wBad = acc.withdraw(500);
  const wZero = acc.withdraw(0);
  const keys = Object.keys(acc);
  const ok =
    acc.owner === 'Sokha' &&
    d1 === true && dBad === false &&
    w1 === true && wBad === false && wZero === false &&
    acc.balance === 110 &&
    keys.length === 1 && keys[0] === 'owner';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_ACCOUNT');
})();`,
    failHints: {
      MISSING_CLASS: {
        en: 'Keep the class named BankAccount.',
        km: 'សូមរក្សាឈ្មោះ Class ជា BankAccount។'
      },
      WRONG_ACCOUNT: {
        en: 'Ensure #balance is private (only "owner" in Object.keys), deposit/withdraw return booleans, reject <= 0 or overdrafts, and final balance is 110.',
        km: 'សូមប្រាកដថា #balance ជា Private (Object.keys មានតែ "owner"), deposit/withdraw ត្រឡប់ Boolean និងសមតុល្យចុងក្រោយជា 110។'
      }
    }
  },
  c31: {
    id: 'c31',
    difficulty: 'beginner',
    metaKey: 'practicePage.c31Meta',
    title: {
      en: 'Object Prototype Inspector',
      km: 'ឧបករណ៍ពិនិត្យ Prototype របស់ Object'
    },
    instructions: {
      en: 'Write `inspectPrototype(obj, prop)` that inspects any object (including `Object.create(null)`) and returns `{ hasOwn, inChain, protoDepth }`, where `hasOwn` uses `Object.hasOwn()`, `inChain` checks `prop in obj`, and `protoDepth` counts how many prototype objects exist above `obj` before reaching `null`.',
      km: 'សរសេរ Function `inspectPrototype(obj, prop)` ដែលពិនិត្យ Object ណាមួយ (រួមទាំង `Object.create(null)`) ហើយត្រឡប់ `{ hasOwn, inChain, protoDepth }` ដែល `hasOwn` ប្រើ `Object.hasOwn()`, `inChain` ពិនិត្យ `prop in obj` និង `protoDepth` រាប់ចំនួន Prototype ខាងលើ `obj` មុនដល់ `null`។'
    },
    starterCode: `// Challenge c31: Object Prototype Inspector
function inspectPrototype(obj, prop) {
  // TODO: return { hasOwn, inChain, protoDepth }
}

const base = { role: "Mesh" };
const node = Object.create(base);
node.name = "cubeA";
console.log(inspectPrototype(node, "role"));`,
    hint: {
      en: 'Walk the chain with `let depth = 0; let current = Object.getPrototypeOf(obj); while (current !== null) { depth++; current = Object.getPrototypeOf(current); }` and use `Object.hasOwn(obj, prop)`.',
      km: 'ដើររាប់ខ្សែសង្វាក់ដោយ `let depth = 0; let current = Object.getPrototypeOf(obj); while (current !== null) { depth++; current = Object.getPrototypeOf(current); }` និងប្រើ `Object.hasOwn(obj, prop)`។'
    },
    explanation: {
      en: '`Object.getPrototypeOf()` safely walks any prototype chain until `null`, while `Object.hasOwn()` accurately distinguishes own properties from inherited ones even on null-prototype objects.',
      km: '`Object.getPrototypeOf()` ដើរពិនិត្យខ្សែសង្វាក់ Prototype ដោយសុវត្ថិភាពរហូតដល់ `null` ចំណែក `Object.hasOwn()` បែងចែក Own និង Inherited Property បានត្រឹមត្រូវ។'
    },
    modelSolution: `function inspectPrototype(obj, prop) {
  let protoDepth = 0;
  let current = Object.getPrototypeOf(obj);
  while (current !== null) {
    protoDepth += 1;
    current = Object.getPrototypeOf(current);
  }
  return {
    hasOwn: Object.hasOwn(obj, prop),
    inChain: prop in obj,
    protoDepth
  };
}`,
    validationHarness: `;(function(){
  if (typeof inspectPrototype !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const base = { role: 'Mesh' };
  const node = Object.create(base);
  node.name = 'cubeA';
  const bare = Object.create(null);
  bare.id = 1;

  const r1 = inspectPrototype(node, 'name');
  const r2 = inspectPrototype(node, 'role');
  const r3 = inspectPrototype(bare, 'id');
  const r4 = inspectPrototype({}, 'missing');

  const ok =
    r1 && r1.hasOwn === true && r1.inChain === true && r1.protoDepth === 2 &&
    r2 && r2.hasOwn === false && r2.inChain === true && r2.protoDepth === 2 &&
    r3 && r3.hasOwn === true && r3.inChain === true && r3.protoDepth === 0 &&
    r4 && r4.hasOwn === false && r4.inChain === false && r4.protoDepth === 1;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_INSPECT');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named inspectPrototype.',
        km: 'សូមរក្សាឈ្មោះ Function ជា inspectPrototype។'
      },
      WRONG_INSPECT: {
        en: 'Check that hasOwn uses Object.hasOwn, inChain uses `prop in obj`, and protoDepth counts links until null (0 for null-proto, 1 for {}, 2 for Object.create(base)).',
        km: 'សូមពិនិត្យ hasOwn (Object.hasOwn), inChain (`prop in obj`) និង protoDepth (0 សម្រាប់ null-proto, 1 សម្រាប់ {}, 2 សម្រាប់ Object.create(base))។'
      }
    }
  },
  c32: {
    id: 'c32',
    difficulty: 'beginner',
    metaKey: 'practicePage.c32Meta',
    title: {
      en: 'Create an Object Using Object.create()',
      km: 'បង្កើត Object ដោយប្រើ Object.create()'
    },
    instructions: {
      en: 'Define `vehicleProto` with `kind: "Vehicle"` and `summary()` returning `this.brand + " (" + this.kind + ", " + this.year + ")"`. Then write `createVehicle(brand, year)` that creates a child object via `Object.create(vehicleProto)` with own properties `brand` and `year`.',
      km: 'បង្កើត `vehicleProto` ដែលមាន `kind: "Vehicle"` និង `summary()` ត្រឡប់ `this.brand + " (" + this.kind + ", " + this.year + ")"`។ បន្ទាប់មកសរសេរ `createVehicle(brand, year)` ដែលប្រើ `Object.create(vehicleProto)` និងកំណត់ Own Properties `brand` និង `year`។'
    },
    starterCode: `// Challenge c32: Create an Object Using Object.create()
const vehicleProto = {
  kind: "Vehicle",
  summary() {
    return this.brand + " (" + this.kind + ", " + this.year + ")";
  }
};

function createVehicle(brand, year) {
  // TODO: create object linked to vehicleProto with own brand and year
}

const v = createVehicle("Honda", 2026);
console.log(v && v.summary());`,
    hint: {
      en: 'Use `const obj = Object.create(vehicleProto); obj.brand = brand; obj.year = year; return obj;` without copying `kind` or `summary` onto `obj`.',
      km: 'ប្រើ `const obj = Object.create(vehicleProto); obj.brand = brand; obj.year = year; return obj;` ដោយមិនចម្លង `kind` ឬ `summary` ដាក់លើ `obj` ឡើយ។'
    },
    explanation: {
      en: '`Object.create(vehicleProto)` links the new object directly to `vehicleProto`, so `kind` and `summary()` are inherited rather than duplicated as own properties.',
      km: '`Object.create(vehicleProto)` ភ្ជាប់ Object ថ្មីផ្ទាល់ទៅ `vehicleProto` ដូច្នេះ `kind` និង `summary()` ត្រូវបានទទួលមរតក មិនមែនចម្លងជា Own Property ទេ។'
    },
    modelSolution: `const vehicleProto = {
  kind: "Vehicle",
  summary() {
    return this.brand + " (" + this.kind + ", " + this.year + ")";
  }
};

function createVehicle(brand, year) {
  const obj = Object.create(vehicleProto);
  obj.brand = brand;
  obj.year = year;
  return obj;
}`,
    validationHarness: `;(function(){
  if (typeof vehicleProto !== 'object' || typeof createVehicle !== 'function') {
    console.log('__TEST_FAIL__:MISSING_ITEMS');
    return;
  }
  const car = createVehicle('Toyota', 2026);
  const ok =
    car &&
    Object.getPrototypeOf(car) === vehicleProto &&
    Object.hasOwn(car, 'brand') &&
    Object.hasOwn(car, 'year') &&
    !Object.hasOwn(car, 'kind') &&
    !Object.hasOwn(car, 'summary') &&
    car.summary() === 'Toyota (Vehicle, 2026)';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_VEHICLE');
})();`,
    failHints: {
      MISSING_ITEMS: {
        en: 'Keep both vehicleProto and createVehicle defined.',
        km: 'សូមរក្សាទាំង vehicleProto និង createVehicle។'
      },
      WRONG_VEHICLE: {
        en: 'Ensure createVehicle returns Object.create(vehicleProto) with own brand/year, inherited kind/summary, and summary() returning "Toyota (Vehicle, 2026)".',
        km: 'សូមប្រាកដថា createVehicle ប្រើ Object.create(vehicleProto), មាន own brand/year, ទទួលមរតក kind/summary និង summary() ត្រឡប់ "Toyota (Vehicle, 2026)"។'
      }
    }
  },
  c33: {
    id: 'c33',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c33Meta',
    title: {
      en: 'Build a Prototype Inheritance System',
      km: 'បង្កើតប្រព័ន្ធ Prototype Inheritance'
    },
    instructions: {
      en: 'Implement Constructor Functions `Animal(name)` (with `Animal.prototype.speak()` returning `this.name + " makes a sound"`) and `Dog(name, breed)` that calls `Animal.call(this, name)`, links `Dog.prototype = Object.create(Animal.prototype)`, restores `Dog.prototype.constructor = Dog`, and overrides `Dog.prototype.speak()` to return `this.name + " (" + this.breed + ") barks"`.',
      km: 'បង្កើត Constructor Function `Animal(name)` (`Animal.prototype.speak()` ត្រឡប់ `this.name + " makes a sound"`) និង `Dog(name, breed)` ដែលហៅ `Animal.call(this, name)`, ភ្ជាប់ `Dog.prototype = Object.create(Animal.prototype)`, កំណត់ `Dog.prototype.constructor = Dog` និង Override `Dog.prototype.speak()` ឱ្យត្រឡប់ `this.name + " (" + this.breed + ") barks"`។'
    },
    starterCode: `// Challenge c33: Build a Prototype Inheritance System
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound";
};

function Dog(name, breed) {
  // TODO: inherit name via Animal.call(this, name) and set this.breed
}

// TODO: link Dog.prototype via Object.create(Animal.prototype), restore constructor, and override speak()

const d = new Dog("Milo", "Husky");
console.log(d.speak());`,
    hint: {
      en: 'Set `Dog.prototype = Object.create(Animal.prototype); Dog.prototype.constructor = Dog;` BEFORE assigning `Dog.prototype.speak = function () { ... };`.',
      km: 'កំណត់ `Dog.prototype = Object.create(Animal.prototype); Dog.prototype.constructor = Dog;` មុនពេលកំណត់ `Dog.prototype.speak = function () { ... };`។'
    },
    explanation: {
      en: 'Classic constructor inheritance combines `Animal.call(this, name)` for own properties with `Object.create(Animal.prototype)` for prototype-chain linkage, ensuring `dog instanceof Dog` and `dog instanceof Animal` are both `true`.',
      km: 'Prototype Inheritance ប្រើ `Animal.call(this, name)` សម្រាប់ Own Properties និង `Object.create(Animal.prototype)` សម្រាប់ភ្ជាប់ខ្សែសង្វាក់ ដើម្បីឱ្យទាំង `dog instanceof Dog` និង `dog instanceof Animal` ជា `true`។'
    },
    modelSolution: `function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return this.name + " makes a sound";
};

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
  return this.name + " (" + this.breed + ") barks";
};`,
    validationHarness: `;(function(){
  if (typeof Animal !== 'function' || typeof Dog !== 'function') {
    console.log('__TEST_FAIL__:MISSING_CTORS');
    return;
  }
  const a = new Animal('Kiki');
  const d = new Dog('Milo', 'Husky');
  const ok =
    a.speak() === 'Kiki makes a sound' &&
    d.speak() === 'Milo (Husky) barks' &&
    d instanceof Dog &&
    d instanceof Animal &&
    Object.getPrototypeOf(Dog.prototype) === Animal.prototype &&
    Dog.prototype.constructor === Dog &&
    !Object.hasOwn(d, 'speak');
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_INHERITANCE');
})();`,
    failHints: {
      MISSING_CTORS: {
        en: 'Keep both Animal and Dog constructor functions defined.',
        km: 'សូមរក្សាទាំង Constructor Animal និង Dog។'
      },
      WRONG_INHERITANCE: {
        en: 'Check Animal.call(this, name), Dog.prototype = Object.create(Animal.prototype), Dog.prototype.constructor = Dog, and Dog.prototype.speak() output.',
        km: 'សូមពិនិត្យ Animal.call(this, name), Dog.prototype = Object.create(Animal.prototype), Dog.prototype.constructor = Dog និងលទ្ធផល Dog.prototype.speak()។'
      }
    }
  },
  c34: {
    id: 'c34',
    difficulty: 'beginner',
    metaKey: 'practicePage.c34Meta',
    title: {
      en: 'Build a Proxy with a get Trap',
      km: 'បង្កើត Proxy ជាមួយ get Trap'
    },
    instructions: {
      en: 'Write `createDefaultProxy(target, fallback = "N/A")` that returns a `Proxy` wrapping `target`. In its `get` trap, if the property exists (`prop in t`), return `Reflect.get(t, prop, receiver)`; otherwise return `fallback`.',
      km: 'សរសេរ Function `createDefaultProxy(target, fallback = "N/A")` ដែលត្រឡប់ `Proxy` រុំ `target`។ ក្នុង `get` Trap បើមាន Property (`prop in t`) ត្រូវត្រឡប់ `Reflect.get(t, prop, receiver)`; បើគ្មាន ត្រឡប់ `fallback`។'
    },
    starterCode: `// Challenge c34: Build a Proxy with a get Trap
function createDefaultProxy(target, fallback = "N/A") {
  // TODO: return new Proxy(target, { get(t, prop, receiver) { ... } })
}

const p = createDefaultProxy({ name: "Sokha", score: 0 }, "Unknown");
console.log(p.name, p.score, p.missing);`,
    hint: {
      en: 'Use `prop in t` (not `t[prop]`) so falsy values like `0`, `false`, or `""` are returned instead of `fallback`.',
      km: 'ប្រើ `prop in t` (មិនមែន `t[prop]`) ដើម្បីឱ្យតម្លៃ `0`, `false` ឬ `""` នៅតែត្រឡប់តម្លៃដើម មិនជំនួសដោយ `fallback`។'
    },
    explanation: {
      en: 'Checking `prop in t` with `Reflect.get(t, prop, receiver)` ensures genuine falsy values (`0`, `""`, `false`) are preserved while missing properties cleanly return `fallback`.',
      km: 'ការពិនិត្យ `prop in t` រួមជាមួយ `Reflect.get(t, prop, receiver)` រក្សាតម្លៃ `0`, `""`, `false` បានត្រឹមត្រូវ ខណៈ Property ដែលគ្មានត្រឡប់ `fallback`។'
    },
    modelSolution: `function createDefaultProxy(target, fallback = "N/A") {
  return new Proxy(target, {
    get(t, prop, receiver) {
      if (prop in t) {
        return Reflect.get(t, prop, receiver);
      }
      return fallback;
    }
  });
}`,
    validationHarness: `;(function(){
  if (typeof createDefaultProxy !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const src = { name: 'Sokha', score: 0, active: false };
  const p = createDefaultProxy(src, 'N/A');
  const p2 = createDefaultProxy({ a: 1 });
  const ok =
    p !== src &&
    p.name === 'Sokha' &&
    p.score === 0 &&
    p.active === false &&
    p.missingKey === 'N/A' &&
    p2.nope === 'N/A';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_GET_PROXY');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createDefaultProxy.',
        km: 'សូមរក្សាឈ្មោះ Function ជា createDefaultProxy។'
      },
      WRONG_GET_PROXY: {
        en: 'Ensure createDefaultProxy returns a Proxy that preserves falsy values (0, false) and returns fallback ("N/A" by default) for missing keys.',
        km: 'សូមប្រាកដថា createDefaultProxy ត្រឡប់ Proxy ដែលរក្សា 0/false និងត្រឡប់ fallback ("N/A") សម្រាប់ Key ដែលគ្មាន។'
      }
    }
  },
  c35: {
    id: 'c35',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c35Meta',
    title: {
      en: 'Create a Validated Object with Proxy',
      km: 'បង្កើត Object មានការផ្ទៀងផ្ទាត់ដោយ Proxy'
    },
    instructions: {
      en: 'Write `createValidatedUser(initial)` that wraps `{ ...initial }` in a `Proxy` with a `set` trap: `age` must be a finite number `>= 0 && <= 150`, `name` must be a non-empty trimmed string, and keys starting with `"_"` cannot be modified. Throw a `TypeError` on invalid writes, and forward valid writes using `Reflect.set()`.',
      km: 'សរសេរ `createValidatedUser(initial)` ដែលរុំ `{ ...initial }` ក្នុង `Proxy` ជាមួយ `set` Trap៖ `age` ជាលេខចន្លោះ `0..150`, `name` ជា String មិនទទេ និងហាមកែ Key ផ្តើមដោយ `"_"`។ បើខុស Throw `TypeError` ហើយបើត្រូវប្រើ `Reflect.set()`។'
    },
    starterCode: `// Challenge c35: Create a Validated Object with Proxy
function createValidatedUser(initial = {}) {
  const target = { ...initial };
  // TODO: return new Proxy(target, { set(t, prop, value, receiver) { ... } })
}

const u = createValidatedUser({ name: "Dara", age: 20, _role: "admin" });
u.age = 25;
console.log(u.name, u.age);`,
    hint: {
      en: 'Check `String(prop).startsWith("_")`, `prop === "age"` with `Number.isFinite(value)`, and `prop === "name"` with `typeof value === "string" && value.trim().length > 0`, then `return Reflect.set(t, prop, value, receiver)`.',
      km: 'ពិនិត្យ `String(prop).startsWith("_")`, `prop === "age"` ដោយ `Number.isFinite(value)` និង `prop === "name"` រួច `return Reflect.set(t, prop, value, receiver)`។'
    },
    explanation: {
      en: 'Throwing `TypeError` inside the `set` trap prevents invalid state from ever reaching the target, while `Reflect.set()` applies valid updates cleanly.',
      km: 'ការ Throw `TypeError` ក្នុង `set` Trap ការពារមិនឱ្យទិន្នន័យខុសចូលទៅ Target ហើយ `Reflect.set()` អនុវត្តការកែប្រែដែលត្រឹមត្រូវ។'
    },
    modelSolution: `function createValidatedUser(initial = {}) {
  const target = { ...initial };
  return new Proxy(target, {
    set(t, prop, value, receiver) {
      if (String(prop).startsWith("_")) {
        throw new TypeError("Cannot modify private property");
      }
      if (prop === "age") {
        if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 150) {
          throw new TypeError("Invalid age");
        }
      }
      if (prop === "name") {
        if (typeof value !== "string" || value.trim().length === 0) {
          throw new TypeError("Invalid name");
        }
      }
      return Reflect.set(t, prop, value, receiver);
    }
  });
}`,
    validationHarness: `;(function(){
  if (typeof createValidatedUser !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const u = createValidatedUser({ name: 'Dara', age: 20, _role: 'admin' });
  let errAge = false, errNaN = false, errName = false, errPriv = false;
  try { u.age = -1; } catch (e) { errAge = e instanceof TypeError; }
  try { u.age = NaN; } catch (e) { errNaN = e instanceof TypeError; }
  try { u.name = '   '; } catch (e) { errName = e instanceof TypeError; }
  try { u._role = 'guest'; } catch (e) { errPriv = e instanceof TypeError; }
  u.age = 28;
  u.name = 'Lina';
  const ok =
    errAge && errNaN && errName && errPriv &&
    u.age === 28 && u.name === 'Lina' && u._role === 'admin';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_VALIDATOR');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createValidatedUser.',
        km: 'សូមរក្សាឈ្មោះ Function ជា createValidatedUser។'
      },
      WRONG_VALIDATOR: {
        en: 'Throw TypeError for negative/NaN/>150 age, blank name, or _-prefixed keys; allow valid updates via Reflect.set().',
        km: 'ត្រូវ Throw TypeError សម្រាប់ age ខុសលក្ខខណ្ឌ, name ទទេ ឬ Key ផ្តើមដោយ _ ហើយប្រើ Reflect.set() សម្រាប់តម្លៃត្រឹមត្រូវ។'
      }
    }
  },
  c36: {
    id: 'c36',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c36Meta',
    title: {
      en: 'Use Proxy and Reflect Together',
      km: 'ប្រើ Proxy និង Reflect រួមគ្នា'
    },
    instructions: {
      en: 'Write `createObservable(target, onChange)` using `Proxy` + `Reflect`: (1) `has` hides `_`-prefixed keys (`false`), otherwise delegates to `Reflect.has()`; (2) `set` reads `oldValue` via `Reflect.get()`, updates via `Reflect.set()`, and if `ok && oldValue !== value` calls `onChange({ action: "set", key: String(prop), oldValue, newValue: value })`; (3) `deleteProperty` checks `Reflect.has()`, deletes via `Reflect.deleteProperty()`, and if existed calls `onChange({ action: "delete", key: String(prop), oldValue })`.',
      km: 'សរសេរ `createObservable(target, onChange)` ដោយប្រើ `Proxy` + `Reflect`៖ (១) `has` លាក់ Key ផ្តើមដោយ `_` (`false`) បើមិនដូច្នោះប្រើ `Reflect.has()`; (២) `set` ប្រើ `Reflect.get/set` ហើយហៅ `onChange({ action: "set", key, oldValue, newValue })` ពេលតម្លៃប្តូរ; (៣) `deleteProperty` ប្រើ `Reflect.deleteProperty()` ហើយហៅ `onChange({ action: "delete", key, oldValue })` បើ Key នោះមាន។'
    },
    starterCode: `// Challenge c36: Use Proxy and Reflect Together
function createObservable(target, onChange) {
  // TODO: return new Proxy(target, { has, set, deleteProperty }) using Reflect
}

const events = [];
const state = createObservable({ scale: 1, _id: 99 }, (e) => events.push(e));
state.scale = 2;
console.log(events);`,
    hint: {
      en: 'Combine `Reflect.get`, `Reflect.set`, `Reflect.has`, and `Reflect.deleteProperty` cleanly inside each matching trap.',
      km: 'ផ្សំ `Reflect.get`, `Reflect.set`, `Reflect.has` និង `Reflect.deleteProperty` ក្នុង Trap នីមួយៗ។'
    },
    explanation: {
      en: 'Pairing Proxy traps with 1-to-1 `Reflect` methods builds a clean reactive observable object that hides internal keys while reporting real state transitions.',
      km: 'ការផ្គូផ្គង Proxy Trap ជាមួយ `Reflect` បង្កើត Observable Object ដែលលាក់ Key សម្ងាត់ និងជូនដំណឹងរាល់ការផ្លាស់ប្តូរទិន្នន័យ។'
    },
    modelSolution: `function createObservable(target, onChange) {
  return new Proxy(target, {
    has(t, prop) {
      if (String(prop).startsWith("_")) return false;
      return Reflect.has(t, prop);
    },
    set(t, prop, value, receiver) {
      const oldValue = Reflect.get(t, prop, receiver);
      const ok = Reflect.set(t, prop, value, receiver);
      if (ok && oldValue !== value && typeof onChange === "function") {
        onChange({ action: "set", key: String(prop), oldValue, newValue: value });
      }
      return ok;
    },
    deleteProperty(t, prop) {
      const existed = Reflect.has(t, prop);
      const oldValue = Reflect.get(t, prop);
      const ok = Reflect.deleteProperty(t, prop);
      if (ok && existed && typeof onChange === "function") {
        onChange({ action: "delete", key: String(prop), oldValue });
      }
      return ok;
    }
  });
}`,
    validationHarness: `;(function(){
  if (typeof createObservable !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const events = [];
  const state = createObservable({ scale: 1, temp: 'ok', _id: 99 }, (e) => events.push(e));
  const hidePriv = !('_id' in state);
  const showPub = ('scale' in state);
  state.scale = 2;
  state.scale = 2; // duplicate write should not emit
  delete state.temp;
  delete state.nonExistent; // missing key should not emit
  const ok =
    hidePriv && showPub &&
    events.length === 2 &&
    events[0].action === 'set' && events[0].key === 'scale' && events[0].oldValue === 1 && events[0].newValue === 2 &&
    events[1].action === 'delete' && events[1].key === 'temp' && events[1].oldValue === 'ok';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_OBSERVABLE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createObservable.',
        km: 'សូមរក្សាឈ្មោះ Function ជា createObservable។'
      },
      WRONG_OBSERVABLE: {
        en: 'Check has hides _-keys, set fires onChange only when oldValue !== value, and deleteProperty fires onChange only if the key existed.',
        km: 'សូមពិនិត្យ has លាក់ _-keys, set ហៅ onChange តែពេលតម្លៃប្តូរ និង deleteProperty ហៅ onChange តែពេល Key នោះមាន។'
      }
    }
  },
  c37: {
    id: 'c37',
    difficulty: 'beginner',
    metaKey: 'practicePage.c37Meta',
    title: {
      en: 'Build a Custom Iterator',
      km: 'បង្កើត Custom Iterator'
    },
    instructions: {
      en: 'Write `createRange(start, end, step = 1)` that returns a reusable iterable object implementing `[Symbol.iterator]()`. Its `next()` method should emit numbers from `start` up to `end` (inclusive) incrementing by `step`, so `[...createRange(2, 6, 2)]` equals `[2, 4, 6]` and spreading the same range object twice works cleanly.',
      km: 'សរសេរ `createRange(start, end, step = 1)` ដែលត្រឡប់ Iterable Object ប្រើ `[Symbol.iterator]()`។ Method `next()` ត្រូវបញ្ចេញលេខពី `start` ដល់ `end` ដោយបូកបន្ថែម `step` ដើម្បីឱ្យ `[...createRange(2, 6, 2)]` ស្មើ `[2, 4, 6]` ហើយអាច Spread បានច្រើនដង។'
    },
    starterCode: `// Challenge c37: Build a Custom Iterator
function createRange(start, end, step = 1) {
  // TODO: return an object with [Symbol.iterator]() returning { next() { ... } }
}

const r = createRange(2, 6, 2);
console.log(r ? [...r] : []);`,
    hint: {
      en: 'Initialize `let current = start;` INSIDE `[Symbol.iterator]()` so each `for...of` or `[...r]` starts fresh.',
      km: 'កំណត់ `let current = start;` នៅខាងក្នុង `[Symbol.iterator]()` ដើម្បីឱ្យរាល់ `for...of` ឬ `[...r]` ចាប់ផ្តើមថ្មីជានិច្ច។'
    },
    explanation: {
      en: 'Keeping the cursor variable local inside `[Symbol.iterator]()` makes the returned iterable reusable across multiple `for...of` loops and spread expressions.',
      km: 'ការរក្សាអថេរទីតាំងក្នុង `[Symbol.iterator]()` ធ្វើឱ្យ Iterable Object អាចប្រើឡើងវិញបានច្រើនដងជាមួយ `for...of` និង spread។'
    },
    modelSolution: `function createRange(start, end, step = 1) {
  return {
    [Symbol.iterator]() {
      let current = start;
      return {
        next() {
          if (current <= end) {
            const value = current;
            current += step;
            return { value, done: false };
          }
          return { value: undefined, done: true };
        }
      };
    }
  };
}`,
    validationHarness: `;(function(){
  if (typeof createRange !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r = createRange(2, 6, 2);
  if (!r || typeof r[Symbol.iterator] !== 'function') {
    console.log('__TEST_FAIL__:NOT_ITERABLE');
    return;
  }
  const first = [...r];
  const second = [...r];
  const single = [...createRange(1, 4)];
  const ok =
    JSON.stringify(first) === '[2,4,6]' &&
    JSON.stringify(second) === '[2,4,6]' &&
    JSON.stringify(single) === '[1,2,3,4]';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_RANGE');
})();`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function named createRange.',
        km: 'សូមរក្សាឈ្មោះ Function ជា createRange។'
      },
      NOT_ITERABLE: {
        en: 'Return an object with a [Symbol.iterator]() method.',
        km: 'ត្រូវត្រឡប់ Object ដែលមាន Method [Symbol.iterator]()។'
      },
      WRONG_RANGE: {
        en: 'Ensure createRange(2, 6, 2) yields [2,4,6] on repeated spreads and createRange(1, 4) yields [1,2,3,4].',
        km: 'សូមប្រាកដថា createRange(2, 6, 2) ផ្តល់ [2,4,6] គ្រប់ដង និង createRange(1, 4) ផ្តល់ [1,2,3,4]។'
      }
    }
  },
  c38: {
    id: 'c38',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c38Meta',
    title: {
      en: 'Create a Generator Function',
      km: 'បង្កើត Generator Function'
    },
    instructions: {
      en: 'Write a generator function `function* fibonacci(limit)` that yields the first `limit` Fibonacci numbers starting from `0, 1, 1, 2, 3, 5, ...`. Return nothing if `limit <= 0`.',
      km: 'សរសេរ Generator Function `function* fibonacci(limit)` ដែល `yield` លេខ Fibonacci ចំនួន `limit` ដំបូងចាប់ពី `0, 1, 1, 2, 3, 5, ...`។ បើ `limit <= 0` មិនត្រូវ yield អ្វីឡើយ។'
    },
    starterCode: `// Challenge c38: Create a Generator Function
function* fibonacci(limit) {
  // TODO: yield the first 'limit' Fibonacci numbers (0, 1, 1, 2, 3, 5...)
}

console.log([...fibonacci(6)]);`,
    hint: {
      en: 'Track `let a = 0, b = 1;` and loop `for (let i = 0; i < limit; i++) { yield a; [a, b] = [b, a + b]; }`.',
      km: 'ប្រើ `let a = 0, b = 1;` និង `for (let i = 0; i < limit; i++) { yield a; [a, b] = [b, a + b]; }`។'
    },
    explanation: {
      en: 'Each `yield a` suspends `fibonacci()` and emits the next Fibonacci term lazily without allocating an array until the caller pulls values.',
      km: '`yield a` ផ្អាក `fibonacci()` និងបញ្ចេញលេខបន្ទាប់ម្តងមួយៗដោយមិនបង្កើត Array ទុកជាមុនឡើយ។'
    },
    modelSolution: `function* fibonacci(limit) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < limit; i += 1) {
    yield a;
    [a, b] = [b, a + b];
  }
}`,
    validationHarness: `;(function(){
  if (typeof fibonacci !== 'function') {
    console.log('__TEST_FAIL__:MISSING_GEN');
    return;
  }
  const gen = fibonacci(6);
  const isGen = gen && typeof gen.next === 'function' && typeof gen[Symbol.iterator] === 'function';
  if (!isGen) {
    console.log('__TEST_FAIL__:NOT_GENERATOR');
    return;
  }
  const seq6 = [...gen];
  const seq1 = [...fibonacci(1)];
  const seq0 = [...fibonacci(0)];
  const ok =
    JSON.stringify(seq6) === '[0,1,1,2,3,5]' &&
    JSON.stringify(seq1) === '[0]' &&
    JSON.stringify(seq0) === '[]';
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_FIB');
})();`,
    failHints: {
      MISSING_GEN: {
        en: 'Keep the generator function named fibonacci.',
        km: 'សូមរក្សាឈ្មោះ Generator Function ជា fibonacci។'
      },
      NOT_GENERATOR: {
        en: 'Declare fibonacci using function* syntax so it returns a generator iterator.',
        km: 'ត្រូវប្រកាស fibonacci ដោយវាក្យសម្ព័ន្ធ function*។'
      },
      WRONG_FIB: {
        en: 'Ensure fibonacci(6) yields [0,1,1,2,3,5], fibonacci(1) yields [0], and fibonacci(0) yields [].',
        km: 'សូមប្រាកដថា fibonacci(6) ផ្តល់ [0,1,1,2,3,5], fibonacci(1) ផ្តល់ [0] និង fibonacci(0) ផ្តល់ []។'
      }
    }
  },
  c39: {
    id: 'c39',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c39Meta',
    title: {
      en: 'Use Async Iterators',
      km: 'ប្រើប្រាស់ Async Iterators'
    },
    instructions: {
      en: 'Write an async generator `async function* createAsyncStream(items)` that yields `await Promise.resolve(String(item).toUpperCase())` for each item in `items`, and write `async function collectAsync(asyncIterable)` using `for await...of` to return an array of all received values.',
      km: 'សរសេរ Async Generator `async function* createAsyncStream(items)` ដែល `yield await Promise.resolve(String(item).toUpperCase())` សម្រាប់គ្រប់ធាតុ និងសរសេរ `async function collectAsync(asyncIterable)` ប្រើ `for await...of` ដើម្បីប្រមូលតម្លៃជា Array។'
    },
    starterCode: `// Challenge c39: Use Async Iterators
async function* createAsyncStream(items) {
  // TODO: yield await Promise.resolve(String(item).toUpperCase())
}

async function collectAsync(asyncIterable) {
  // TODO: use for await...of to collect values into an array and return it
}`,
    hint: {
      en: 'Inside `createAsyncStream(items)`: `for (const item of items) { yield await Promise.resolve(String(item).toUpperCase()); }`. Inside `collectAsync`: `const out = []; for await (const v of asyncIterable) out.push(v); return out;`.',
      km: 'ក្នុង `createAsyncStream`: `for (const item of items) { yield await Promise.resolve(String(item).toUpperCase()); }` និងក្នុង `collectAsync`: `for await (const v of asyncIterable) out.push(v); return out;`។'
    },
    explanation: {
      en: '`async function*` automatically implements `[Symbol.asyncIterator]()` returning Promises from `next()`, and `for await...of` awaits every emitted value cleanly in order.',
      km: '`async function*` បង្កើត `[Symbol.asyncIterator]()` ស្វ័យប្រវត្តិ ហើយ `for await...of` រង់ចាំតម្លៃនីមួយៗតាមលំដាប់។'
    },
    modelSolution: `async function* createAsyncStream(items) {
  for (const item of items) {
    yield await Promise.resolve(String(item).toUpperCase());
  }
}

async function collectAsync(asyncIterable) {
  const out = [];
  for await (const val of asyncIterable) {
    out.push(val);
  }
  return out;
}`,
    validationHarness: `return (async function(){
  if (typeof createAsyncStream !== 'function' || typeof collectAsync !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FNS');
    return;
  }
  const stream = createAsyncStream(['cube', 'orb', 'ring']);
  if (!stream || typeof stream[Symbol.asyncIterator] !== 'function') {
    console.log('__TEST_FAIL__:NOT_ASYNC_ITERABLE');
    return;
  }
  const res = await collectAsync(stream);
  const empty = await collectAsync(createAsyncStream([]));
  const ok =
    Array.isArray(res) &&
    JSON.stringify(res) === '["CUBE","ORB","RING"]' &&
    Array.isArray(empty) &&
    empty.length === 0;
  console.log(ok ? '__TEST_PASS__' : '__TEST_FAIL__:WRONG_ASYNC');
})();`,
    failHints: {
      MISSING_FNS: {
        en: 'Keep both createAsyncStream and collectAsync defined.',
        km: 'សូមរក្សាទាំង createAsyncStream និង collectAsync។'
      },
      NOT_ASYNC_ITERABLE: {
        en: 'Declare createAsyncStream with async function* so it implements [Symbol.asyncIterator]().',
        km: 'ត្រូវប្រកាស createAsyncStream ដោយ async function* ដើម្បីឱ្យមាន [Symbol.asyncIterator]()។'
      },
      WRONG_ASYNC: {
        en: 'Ensure collectAsync(createAsyncStream(["cube","orb","ring"])) resolves to ["CUBE","ORB","RING"].',
        km: 'សូមប្រាកដថា collectAsync(createAsyncStream(["cube","orb","ring"])) ត្រឡប់ ["CUBE","ORB","RING"]។'
      }
    }
  },
  c40: {
    id: 'c40',
    difficulty: 'beginner',
    metaKey: 'practicePage.c40Meta',
    title: {
      en: 'Understand the Call Stack',
      km: 'យល់ដឹងពី Call Stack'
    },
    instructions: {
      en: 'Implement `traceCallStack()` so it returns an array showing the exact LIFO push/pop log of calling `first()` -> `second()` -> `third()`. Push `"enter:first"`, `"enter:second"`, `"enter:third"`, then pop `"exit:third"`, `"exit:second"`, `"exit:first"` by actually invoking the nested functions.',
      km: 'សរសេរអនុគមន៍ `traceCallStack()` ដែលត្រឡប់ Array បង្ហាញលំដាប់ LIFO (Push/Pop) នៃការហៅ `first()` -> `second()` -> `third()` ពិតប្រាកដ៖ `"enter:first"`, `"enter:second"`, `"enter:third"`, `"exit:third"`, `"exit:second"`, `"exit:first"`។'
    },
    starterCode: `function traceCallStack() {
  const trace = [];

  function third() {
    // TODO: record enter:third and exit:third
  }

  function second() {
    // TODO: record enter:second, call third(), record exit:second
  }

  function first() {
    // TODO: record enter:first, call second(), record exit:first
  }

  first();
  return trace;
}

console.log(traceCallStack().join(" -> "));`,
    hint: {
      en: 'In each function, call `trace.push("enter:<name>")` before calling the next function and `trace.push("exit:<name>")` right after it returns.',
      km: 'ក្នុង Function នីមួយៗ ហៅ `trace.push("enter:<name>")` មុនហៅ Function បន្ទាប់ និង `trace.push("exit:<name>")` ក្រោយវាត្រឡប់មកវិញ។'
    },
    explanation: {
      en: 'Because the Call Stack is Last-In, First-Out (LIFO), `third()` enters last and exits first before `second()` and `first()` can pop off the stack.',
      km: 'ដោយសារ Call Stack ជា LIFO (ចូលក្រោយចេញមុន) `third()` ចូលក្រោយគេ ហើយចេញមុនគេ មុនពេល `second()` និង `first()` អាចបញ្ចប់។'
    },
    modelSolution: `function traceCallStack() {
  const trace = [];

  function third() {
    trace.push("enter:third");
    trace.push("exit:third");
  }

  function second() {
    trace.push("enter:second");
    third();
    trace.push("exit:second");
  }

  function first() {
    trace.push("enter:first");
    second();
    trace.push("exit:first");
  }

  first();
  return trace;
}

console.log(traceCallStack().join(" -> "));`,
    validationHarness: `
;(() => {
  if (typeof traceCallStack !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const res = traceCallStack();
  if (!Array.isArray(res)) {
    console.log('__TEST_FAIL__:NOT_ARRAY');
    return;
  }
  const expected = ['enter:first', 'enter:second', 'enter:third', 'exit:third', 'exit:second', 'exit:first'];
  if (JSON.stringify(res) !== JSON.stringify(expected)) {
    console.log('__TEST_FAIL__:WRONG_ORDER');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep the function traceCallStack() defined.',
        km: 'សូមរក្សាអនុគមន៍ traceCallStack() ឱ្យនៅដដែល។'
      },
      NOT_ARRAY: {
        en: 'traceCallStack() must return an Array.',
        km: 'traceCallStack() ត្រូវតែត្រឡប់ Array។'
      },
      WRONG_ORDER: {
        en: 'Expected exact LIFO trace: ["enter:first","enter:second","enter:third","exit:third","exit:second","exit:first"].',
        km: 'ត្រូវត្រឡប់លំដាប់ LIFO ពិត៖ ["enter:first","enter:second","enter:third","exit:third","exit:second","exit:first"]។'
      }
    }
  },
  c41: {
    id: 'c41',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c41Meta',
    title: {
      en: 'Microtask vs Task Queue',
      km: 'Microtask ទល់នឹង Task Queue'
    },
    instructions: {
      en: 'Implement `runQueuePriority()` returning a Promise that resolves to an array recording real execution order across: synchronous `"sync"`, a `setTimeout(..., 0)` task `"task"`, and a `Promise.resolve().then(...)` microtask `"microtask"` (plus a nested `"nested-microtask"` queued inside the first microtask).',
      km: 'សរសេរ `runQueuePriority()` ដែលត្រឡប់ Promise ផ្តល់ Array នៃលំដាប់ដំណើរការពិត៖ `"sync"`, `"microtask"`, `"nested-microtask"` (ក្នុង Promise.then) និង `"task"` (ក្នុង setTimeout 0ms)។'
    },
    starterCode: `function runQueuePriority() {
  const order = [];
  return new Promise((resolve) => {
    // TODO: schedule setTimeout (task), Promise.resolve().then (microtask + nested-microtask),
    // push "sync", and resolve(order) inside setTimeout.
    resolve(order);
  });
}

runQueuePriority().then((res) => console.log(res.join(" -> ")));`,
    hint: {
      en: 'Resolve the outer Promise inside the `setTimeout(..., 0)` callback so both microtasks and the task are captured before resolving.',
      km: 'ហៅ `resolve(order)` នៅក្នុង `setTimeout(..., 0)` ដើម្បីប្រមូលបានទាំង Microtask និង Task គ្រប់លំដាប់។'
    },
    explanation: {
      en: 'The Event Loop always runs synchronous code first, then drains ALL microtasks (including nested ones), and only afterwards runs the next macrotask from `setTimeout`.',
      km: 'Event Loop តែងដំណើរការកូដសមកាលិកមុន បន្ទាប់មកដំណើរការ Microtask ទាំងអស់ (រួមទាំង Nested) ហើយទើបដំណើរការ Task ពី `setTimeout`។'
    },
    modelSolution: `function runQueuePriority() {
  const order = [];
  return new Promise((resolve) => {
    setTimeout(() => {
      order.push("task");
      resolve(order);
    }, 0);

    Promise.resolve().then(() => {
      order.push("microtask");
      Promise.resolve().then(() => {
        order.push("nested-microtask");
      });
    });

    order.push("sync");
  });
}

runQueuePriority().then((res) => console.log(res.join(" -> ")));`,
    validationHarness: `
;(async () => {
  if (typeof runQueuePriority !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const maybePromise = runQueuePriority();
  if (!maybePromise || typeof maybePromise.then !== 'function') {
    console.log('__TEST_FAIL__:NOT_PROMISE');
    return;
  }
  const res = await maybePromise;
  const expected = ['sync', 'microtask', 'nested-microtask', 'task'];
  if (!Array.isArray(res) || JSON.stringify(res) !== JSON.stringify(expected)) {
    console.log('__TEST_FAIL__:WRONG_ORDER');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep runQueuePriority() defined.',
        km: 'សូមរក្សាអនុគមន៍ runQueuePriority()។'
      },
      NOT_PROMISE: {
        en: 'runQueuePriority() must return a Promise.',
        km: 'runQueuePriority() ត្រូវតែត្រឡប់ Promise។'
      },
      WRONG_ORDER: {
        en: 'Expected exact order: ["sync","microtask","nested-microtask","task"].',
        km: 'ត្រូវត្រឡប់លំដាប់ពិត៖ ["sync","microtask","nested-microtask","task"]។'
      }
    }
  },
  c42: {
    id: 'c42',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c42Meta',
    title: {
      en: 'Predict the Event Loop Output',
      km: 'ទស្សន៍ទាយលទ្ធផល Event Loop'
    },
    instructions: {
      en: 'Given a real snippet combining `console.log("A")`, `setTimeout(() => log("D"), 0)`, an `async` function logging `"B"` before `await Promise.resolve()` and `"E"` after, and `console.log("C")`, return the exact output array from `predictEventLoopOutput()`.',
      km: 'សម្រាប់កូដដែលមាន `console.log("A")`, `setTimeout(() => log("D"), 0)`, អនុគមន៍ `async` បង្ហាញ `"B"` មុន `await Promise.resolve()` និង `"E"` ក្រោយ `await` ព្រមទាំង `console.log("C")` ចូរឱ្យ `predictEventLoopOutput()` ត្រឡប់ Array លំដាប់លទ្ធផលពិត។'
    },
    starterCode: `function predictEventLoopOutput() {
  // Replace with the exact execution order of:
  // A (sync), B (inside async before await), C (sync after call),
  // E (after await microtask), D (setTimeout task)
  return ["A", "B", "C", "D", "E"];
}

console.log(predictEventLoopOutput().join(" -> "));`,
    hint: {
      en: 'Remember: `async` code runs synchronously up to `await`, then pauses while `"C"` runs. The continuation after `await` (`"E"`) is a microtask, which beats `setTimeout` (`"D"`).',
      km: 'ចងចាំថា កូដ `async` ដំណើរការសមកាលិកដល់ `await` ទើបផ្អាកឱ្យ `"C"` ដំណើរការ។ កូដក្រោយ `await` (`"E"`) ជា Microtask ដែលរត់មុន `setTimeout` (`"D"`)។'
    },
    explanation: {
      en: 'Exact runtime order: `"A"` (sync), `"B"` (async body before `await`), `"C"` (sync after async call), `"E"` (microtask after `await`), and `"D"` (`setTimeout` macrotask).',
      km: 'លំដាប់ពិតប្រាកដ៖ `"A"` (sync), `"B"` (ក្នុង async មុន await), `"C"` (sync ក្រោយហៅ async), `"E"` (microtask ក្រោយ await) និង `"D"` (setTimeout task)។'
    },
    modelSolution: `function predictEventLoopOutput() {
  return ["A", "B", "C", "E", "D"];
}

console.log(predictEventLoopOutput().join(" -> "));`,
    validationHarness: `
;(() => {
  if (typeof predictEventLoopOutput !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const res = predictEventLoopOutput();
  if (!Array.isArray(res)) {
    console.log('__TEST_FAIL__:NOT_ARRAY');
    return;
  }
  const expected = ['A', 'B', 'C', 'E', 'D'];
  if (JSON.stringify(res) !== JSON.stringify(expected)) {
    console.log('__TEST_FAIL__:WRONG_ORDER');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep predictEventLoopOutput() defined.',
        km: 'សូមរក្សាអនុគមន៍ predictEventLoopOutput()។'
      },
      NOT_ARRAY: {
        en: 'Return an Array of single-letter strings.',
        km: 'ត្រូវត្រឡប់ Array នៃតួអក្សរ។'
      },
      WRONG_ORDER: {
        en: 'Hint: after A -> B -> C, does the await continuation (E, microtask) run before or after setTimeout (D, task)?',
        km: 'តម្រុយ៖ ក្រោយ A -> B -> C តើ await continuation (E, microtask) ដំណើរការមុន ឬក្រោយ setTimeout (D, task)?'
      }
    }
  },
  c43: {
    id: 'c43',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c43Meta',
    title: {
      en: 'Dedicated Worker Communication',
      km: 'ការទាក់ទងជាមួយ Dedicated Worker'
    },
    instructions: {
      en: 'Implement `processWorkerMessage(msg)` that validates incoming Worker payloads (`{ type: "square", value: <finite number> }`), returns `{ ok: true, result: value * value }` for valid messages, and returns `{ ok: false, error: "INVALID_MESSAGE" }` for invalid inputs (missing object, unknown `type`, non-number, or `NaN`/`Infinity`).',
      km: 'សរសេរ `processWorkerMessage(msg)` ដើម្បីផ្ទៀងផ្ទាត់សារ Worker (`{ type: "square", value: <number> }`) ហើយត្រឡប់ `{ ok: true, result: value * value }` បើត្រឹមត្រូវ ឬ `{ ok: false, error: "INVALID_MESSAGE" }` បើទិន្នន័យមិនត្រឹមត្រូវ។'
    },
    starterCode: `function processWorkerMessage(msg) {
  // TODO: validate msg object, msg.type === "square", and finite numeric msg.value
  return { ok: false, error: "INVALID_MESSAGE" };
}

console.log(JSON.stringify(processWorkerMessage({ type: "square", value: 6 })));`,
    hint: {
      en: 'Check `msg && typeof msg === "object" && msg.type === "square" && typeof msg.value === "number" && Number.isFinite(msg.value)`.',
      km: 'ពិនិត្យ `msg && typeof msg === "object" && msg.type === "square" && typeof msg.value === "number" && Number.isFinite(msg.value)`។'
    },
    explanation: {
      en: 'Because `postMessage()` crosses thread boundaries asynchronously, always validate message shape, type, and numeric finiteness on both the Main Thread and Worker Thread.',
      km: 'ដោយសារ `postMessage()` ឆ្លងកាត់ Thread ត្រូវតែផ្ទៀងផ្ទាត់ទម្រង់សារ `type` និងតម្លៃលេខជានិច្ច។'
    },
    modelSolution: `function processWorkerMessage(msg) {
  if (
    !msg ||
    typeof msg !== "object" ||
    msg.type !== "square" ||
    typeof msg.value !== "number" ||
    !Number.isFinite(msg.value)
  ) {
    return { ok: false, error: "INVALID_MESSAGE" };
  }
  return { ok: true, result: msg.value * msg.value };
}

console.log(JSON.stringify(processWorkerMessage({ type: "square", value: 6 })));`,
    validationHarness: `
;(() => {
  if (typeof processWorkerMessage !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = processWorkerMessage({ type: 'square', value: 7 });
  if (!r1 || r1.ok !== true || r1.result !== 49) {
    console.log('__TEST_FAIL__:WRONG_VALID');
    return;
  }
  const r2 = processWorkerMessage({ type: 'unknown', value: 7 });
  const r3 = processWorkerMessage({ type: 'square', value: NaN });
  const r4 = processWorkerMessage(null);
  if (!r2 || r2.ok !== false || !r3 || r3.ok !== false || !r4 || r4.ok !== false) {
    console.log('__TEST_FAIL__:BAD_VALIDATION');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep processWorkerMessage(msg) defined.',
        km: 'សូមរក្សាអនុគមន៍ processWorkerMessage(msg)។'
      },
      WRONG_VALID: {
        en: 'For { type: "square", value: 7 }, return { ok: true, result: 49 }.',
        km: 'សម្រាប់ { type: "square", value: 7 } ត្រូវត្រឡប់ { ok: true, result: 49 }។'
      },
      BAD_VALIDATION: {
        en: 'Reject null, unknown message types, and NaN/non-finite numbers with { ok: false, error: "INVALID_MESSAGE" }.',
        km: 'បដិសេធ null, type មិនស្គាល់ និង NaN ដោយត្រឡប់ { ok: false, error: "INVALID_MESSAGE" }។'
      }
    }
  },
  c44: {
    id: 'c44',
    difficulty: 'intermediate',
    metaKey: 'practicePage.c44Meta',
    title: {
      en: 'Transferable ArrayBuffer',
      km: 'Transferable ArrayBuffer'
    },
    instructions: {
      en: 'Implement `prepareTransferBuffer(values)` that creates a `Float32Array` from `values` and returns `{ typedArray, byteLength, transferList }` where `transferList` is `[typedArray.buffer]` for zero-copy `postMessage()`. Also implement `isBufferDetached(buffer)` returning `true` when `buffer.byteLength === 0`.',
      km: 'សរសេរ `prepareTransferBuffer(values)` បង្កើត `Float32Array` ពី `values` ហើយត្រឡប់ `{ typedArray, byteLength, transferList }` (`[typedArray.buffer]`) និងសរសេរ `isBufferDetached(buffer)` ត្រឡប់ `true` ពេល `buffer.byteLength === 0`។'
    },
    starterCode: `function prepareTransferBuffer(values) {
  // TODO: build Float32Array and return { typedArray, byteLength, transferList }
  return null;
}

function isBufferDetached(buffer) {
  // TODO: return true if buffer is detached (byteLength === 0)
  return false;
}

console.log(prepareTransferBuffer([1, 2, 3, 4]));`,
    hint: {
      en: 'Use `const typedArray = new Float32Array(values);` and return `{ typedArray, byteLength: typedArray.byteLength, transferList: [typedArray.buffer] }`.',
      km: 'ប្រើ `const typedArray = new Float32Array(values);` ហើយត្រឡប់ `{ typedArray, byteLength: typedArray.byteLength, transferList: [typedArray.buffer] }`។'
    },
    explanation: {
      en: 'Transferring an `ArrayBuffer` via `transferList` passes memory ownership with zero copying; on the sending thread the transferred buffer becomes detached (`byteLength === 0`).',
      km: 'ការផ្ទេរ `ArrayBuffer` តាម `transferList` ផ្លាស់ប្តូរភាពជាម្ចាស់ដោយមិនចម្លង ហើយ Buffer អ្នកផ្ញើក្លាយជា Detached (`byteLength === 0`)។'
    },
    modelSolution: `function prepareTransferBuffer(values) {
  const typedArray = new Float32Array(values);
  return {
    typedArray,
    byteLength: typedArray.byteLength,
    transferList: [typedArray.buffer]
  };
}

function isBufferDetached(buffer) {
  return !buffer || buffer.byteLength === 0;
}

console.log(prepareTransferBuffer([1, 2, 3, 4]).byteLength);`,
    validationHarness: `
;(() => {
  if (typeof prepareTransferBuffer !== 'function' || typeof isBufferDetached !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FNS');
    return;
  }
  const pkg = prepareTransferBuffer([1, 2, 3, 4]);
  if (!pkg || !(pkg.typedArray instanceof Float32Array) || pkg.byteLength !== 16) {
    console.log('__TEST_FAIL__:BAD_TYPED_ARRAY');
    return;
  }
  if (!Array.isArray(pkg.transferList) || pkg.transferList[0] !== pkg.typedArray.buffer) {
    console.log('__TEST_FAIL__:BAD_TRANSFER_LIST');
    return;
  }
  if (isBufferDetached({ byteLength: 0 }) !== true || isBufferDetached(pkg.typedArray.buffer) !== false) {
    console.log('__TEST_FAIL__:BAD_DETACHED_CHECK');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FNS: {
        en: 'Keep both prepareTransferBuffer and isBufferDetached defined.',
        km: 'សូមរក្សាទាំង prepareTransferBuffer និង isBufferDetached។'
      },
      BAD_TYPED_ARRAY: {
        en: 'For 4 floats, return a Float32Array with byteLength === 16.',
        km: 'សម្រាប់ float 4 តម្លៃ ត្រូវត្រឡប់ Float32Array ដែលមាន byteLength === 16។'
      },
      BAD_TRANSFER_LIST: {
        en: 'transferList must be an array containing typedArray.buffer.',
        km: 'transferList ត្រូវតែជា Array ដែលផ្ទុក typedArray.buffer។'
      },
      BAD_DETACHED_CHECK: {
        en: 'isBufferDetached() should return true when byteLength === 0 and false otherwise.',
        km: 'isBufferDetached() ត្រូវត្រឡប់ true ពេល byteLength === 0។'
      }
    }
  },
  c45: {
    id: 'c45',
    difficulty: 'advanced',
    metaKey: 'practicePage.c45Meta',
    title: {
      en: 'Shared Memory and Atomics',
      km: 'Shared Memory និង Atomics'
    },
    instructions: {
      en: 'Implement `runSafeCounter(start, addValue)` that detects whether `SharedArrayBuffer`, `Atomics`, and `globalThis.crossOriginIsolated` are available. If available, store `start` with `Atomics.store()`, add `addValue` with `Atomics.add()`, and read back with `Atomics.load()`. Otherwise, return a graceful fallback object `{ mode: "fallback", value: start + addValue }`.',
      km: 'សរសេរ `runSafeCounter(start, addValue)` ដើម្បីពិនិត្យសមត្ថភាព `SharedArrayBuffer`, `Atomics` និង `globalThis.crossOriginIsolated`។ បើមាន ប្រើ `Atomics.store()`, `Atomics.add()` និង `Atomics.load()`។ បើគ្មាន ត្រឡប់ Fallback `{ mode: "fallback", value: start + addValue }`។'
    },
    starterCode: `function runSafeCounter(start, addValue) {
  // TODO: detect SharedArrayBuffer + Atomics + crossOriginIsolated with graceful fallback
  return { mode: "none", value: 0 };
}

console.log(JSON.stringify(runSafeCounter(10, 5)));`,
    hint: {
      en: 'When isolated and supported, return `{ mode: "shared-atomics", value: Atomics.load(view, 0) }`; otherwise return `{ mode: "fallback", value: start + addValue }`.',
      km: 'បើគាំទ្រ ត្រឡប់ `{ mode: "shared-atomics", value: Atomics.load(view, 0) }` ឬ `{ mode: "fallback", value: start + addValue }` ពេលគ្មាន។'
    },
    explanation: {
      en: '`SharedArrayBuffer` requires Cross-Origin Isolation (`COOP`/`COEP`). Combining capability detection with `Atomics` guarantees race-free shared memory when enabled and zero crashes on static hosts like GitHub Pages.',
      km: '`SharedArrayBuffer` ទាមទារ COOP/COEP headers។ ការពិនិត្យសមត្ថភាពជាមួយ Fallback ធានាថាកម្មវិធីដំណើរការល្អទោះលើ GitHub Pages។'
    },
    modelSolution: `function runSafeCounter(start, addValue) {
  const canUseSAB =
    typeof SharedArrayBuffer === "function" &&
    typeof Atomics === "object" &&
    Boolean(globalThis.crossOriginIsolated);

  if (canUseSAB) {
    const view = new Int32Array(new SharedArrayBuffer(4));
    Atomics.store(view, 0, start);
    Atomics.add(view, 0, addValue);
    return { mode: "shared-atomics", value: Atomics.load(view, 0) };
  }
  return { mode: "fallback", value: start + addValue };
}

console.log(JSON.stringify(runSafeCounter(10, 5)));`,
    validationHarness: `
;(() => {
  if (typeof runSafeCounter !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r = runSafeCounter(10, 7);
  if (!r || typeof r !== 'object' || r.value !== 17) {
    console.log('__TEST_FAIL__:WRONG_VALUE');
    return;
  }
  if (r.mode !== 'shared-atomics' && r.mode !== 'fallback') {
    console.log('__TEST_FAIL__:BAD_MODE');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep runSafeCounter(start, addValue) defined.',
        km: 'សូមរក្សាអនុគមន៍ runSafeCounter(start, addValue)។'
      },
      WRONG_VALUE: {
        en: 'runSafeCounter(10, 7) must return value: 17 in both shared-atomics and fallback modes.',
        km: 'runSafeCounter(10, 7) ត្រូវត្រឡប់ value: 17 ទាំងក្នុង mode shared-atomics និង fallback។'
      },
      BAD_MODE: {
        en: 'Return mode: "shared-atomics" when Cross-Origin Isolated, or mode: "fallback" otherwise.',
        km: 'ត្រូវត្រឡប់ mode ជា "shared-atomics" ឬ "fallback"។'
      }
    }
  },
  c46: {
    id: 'c46',
    difficulty: 'beginner',
    meta: { en: 'DOM Selectors · 10 min', km: 'DOM Selectors · ១០ នាទី' },
    title: {
      en: 'DOM Query & Safe Text',
      km: 'ការជ្រើសរើស DOM និងអត្ថបទសុវត្ថិភាព'
    },
    instructions: {
      en: 'Implement `selectAndFormat(nodes, className)` that filters an array of mock DOM element objects `{ tag, classes, text }` to those whose `classes` array includes `className`, trims each `text`, and returns an array of safe plain-text strings formatted as `"<tag>: <trimmedText>"` (never injecting HTML tags into text).',
      km: 'សរសេរ `selectAndFormat(nodes, className)` ដើម្បីច្រោះធាតុ DOM `{ tag, classes, text }` ដែលមាន `className` ក្នុង `classes`, កាត់ដកឃ្លា `text` និងត្រឡប់ Array ជាទម្រង់ `"<tag>: <trimmedText>"` ដោយសុវត្ថិភាព។'
    },
    starterCode: `function selectAndFormat(nodes, className) {
  // TODO: filter nodes matching className and return ["<tag>: <trimmedText>", ...]
  return [];
}

const sample = [
  { tag: "li", classes: ["item", "active"], text: "  DOM Tree  " },
  { tag: "p", classes: ["note"], text: "Skip me" },
  { tag: "li", classes: ["item"], text: "Events" }
];
console.log(JSON.stringify(selectAndFormat(sample, "item")));`,
    hint: {
      en: 'Use `nodes.filter((n) => Array.isArray(n.classes) && n.classes.includes(className)).map((n) => `${n.tag}: ${String(n.text || "").trim()}`)`',
      km: 'ប្រើ `nodes.filter(...)` ពិនិត្យ `n.classes.includes(className)` រួច `.map(...)` ដើម្បីផ្គុំ `tag` និង `text.trim()`។'
    },
    explanation: {
      en: 'Selecting elements by class (`querySelectorAll(".item")`) and updating plain text via `textContent` prevents accidental HTML injection and keeps DOM updates predictable.',
      km: 'ការជ្រើសរើសធាតុតាម class (`querySelectorAll`) និងប្រើ `textContent` ជួយការពារ XSS និងធ្វើឱ្យការកែប្រែ DOM មានសុវត្ថិភាព។'
    },
    modelSolution: `function selectAndFormat(nodes, className) {
  if (!Array.isArray(nodes)) return [];
  return nodes
    .filter((n) => n && Array.isArray(n.classes) && n.classes.includes(className))
    .map((n) => n.tag + ": " + String(n.text ?? "").trim());
}

const sample = [
  { tag: "li", classes: ["item", "active"], text: "  DOM Tree  " },
  { tag: "p", classes: ["note"], text: "Skip me" },
  { tag: "li", classes: ["item"], text: "Events" }
];
console.log(JSON.stringify(selectAndFormat(sample, "item")));`,
    validationHarness: `
;(() => {
  if (typeof selectAndFormat !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const list = [
    { tag: 'li', classes: ['item', 'done'], text: '  Task 1  ' },
    { tag: 'div', classes: ['box'], text: 'Ignore' },
    { tag: 'span', classes: ['item'], text: '<b>Safe</b>' }
  ];
  const out = selectAndFormat(list, 'item');
  if (!Array.isArray(out) || out.length !== 2) {
    console.log('__TEST_FAIL__:WRONG_LEN');
    return;
  }
  if (out[0] !== 'li: Task 1' || out[1] !== 'span: <b>Safe</b>') {
    console.log('__TEST_FAIL__:WRONG_FORMAT');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep selectAndFormat(nodes, className) defined.',
        km: 'សូមរក្សាអនុគមន៍ selectAndFormat(nodes, className)។'
      },
      WRONG_LEN: {
        en: 'Return only the nodes whose classes array contains className.',
        km: 'ត្រឡប់តែធាតុណាដែល classes មាន className ប៉ុណ្ណោះ។'
      },
      WRONG_FORMAT: {
        en: 'Format each entry as "<tag>: <trimmedText>" without stripping literal angle brackets.',
        km: 'ទម្រង់លទ្ធផលត្រូវជា "<tag>: <trimmedText>"។'
      }
    }
  },
  c47: {
    id: 'c47',
    difficulty: 'intermediate',
    meta: { en: 'Event Delegation · 14 min', km: 'Event Delegation · ១៤ នាទី' },
    title: {
      en: 'Event Delegation Router',
      km: 'Event Delegation Router'
    },
    instructions: {
      en: 'Implement `routeDelegatedClick(eventPath, selectorClass)` where `eventPath` is an ordered array of elements from innermost target up to container (`[{ id, classes }]`). Walk up the path like `event.target.closest("." + selectorClass)` and return the first matching element `id`, or `null` if none match.',
      km: 'សរសេរ `routeDelegatedClick(eventPath, selectorClass)` ដោយដើរតាម `eventPath` ពីគោលដៅខាងក្នុងទៅ container ដូច `event.target.closest()` រួចត្រឡប់ `id` របស់ធាតុដំបូងដែលមាន `selectorClass` ឬ `null` បើគ្មាន។'
    },
    starterCode: `function routeDelegatedClick(eventPath, selectorClass) {
  // TODO: find the first ancestor/target in eventPath matching selectorClass
  return null;
}

const path = [
  { id: "icon-1", classes: ["icon"] },
  { id: "btn-delete", classes: ["btn", "action-btn"] },
  { id: "list", classes: ["todo-list"] }
];
console.log(routeDelegatedClick(path, "action-btn"));`,
    hint: {
      en: 'Use `eventPath.find((el) => Array.isArray(el?.classes) && el.classes.includes(selectorClass))` and return `match ? match.id : null`.',
      km: 'ប្រើ `eventPath.find(...)` ស្វែងរកធាតុដំបូងដែលមាន `selectorClass` រួចត្រឡប់ `match ? match.id : null`។'
    },
    explanation: {
      en: 'Event delegation attaches one listener to a parent container and uses `event.target.closest(selector)` so clicks on nested icons or spans still resolve to the intended button.',
      km: 'Event Delegation ភ្ជាប់ listener តែមួយលើ parent ហើយប្រើ `event.target.closest(selector)` ដើម្បីចាប់ការចុចលើធាតុខាងក្នុងបានត្រឹមត្រូវ។'
    },
    modelSolution: `function routeDelegatedClick(eventPath, selectorClass) {
  if (!Array.isArray(eventPath)) return null;
  const match = eventPath.find(
    (el) => el && Array.isArray(el.classes) && el.classes.includes(selectorClass)
  );
  return match ? match.id : null;
}

const path = [
  { id: "icon-1", classes: ["icon"] },
  { id: "btn-delete", classes: ["btn", "action-btn"] },
  { id: "list", classes: ["todo-list"] }
];
console.log(routeDelegatedClick(path, "action-btn"));`,
    validationHarness: `
;(() => {
  if (typeof routeDelegatedClick !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const p1 = [
    { id: 'svg-1', classes: ['ico'] },
    { id: 'card-btn', classes: ['btn', 'buy-btn'] },
    { id: 'grid', classes: ['cards'] }
  ];
  if (routeDelegatedClick(p1, 'buy-btn') !== 'card-btn') {
    console.log('__TEST_FAIL__:WRONG_MATCH');
    return;
  }
  if (routeDelegatedClick(p1, 'missing-cls') !== null) {
    console.log('__TEST_FAIL__:WRONG_NULL');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep routeDelegatedClick(eventPath, selectorClass) defined.',
        km: 'សូមរក្សាអនុគមន៍ routeDelegatedClick(eventPath, selectorClass)។'
      },
      WRONG_MATCH: {
        en: 'Return the id of the closest (first) element in eventPath that includes selectorClass.',
        km: 'ត្រូវត្រឡប់ id របស់ធាតុដំបូងក្នុង eventPath ដែលមាន selectorClass។'
      },
      WRONG_NULL: {
        en: 'Return null when no element in eventPath matches selectorClass.',
        km: 'ត្រូវត្រឡប់ null ពេលគ្មានធាតុណាត្រូវគ្នា។'
      }
    }
  },
  c48: {
    id: 'c48',
    difficulty: 'intermediate',
    meta: { en: 'Browser Storage · 15 min', km: 'Browser Storage · ១៥ នាទី' },
    title: {
      en: 'Safe JSON Storage Helper',
      km: 'ឧបករណ៍ JSON Storage សុវត្ថិភាព'
    },
    instructions: {
      en: 'Implement `createStorageHelper(backingMap)` that returns `{ save(key, value), load(key, fallback) }`. `save` serializes `value` with `JSON.stringify` into `backingMap.set(key, json)`. `load` reads `backingMap.get(key)`, parses JSON safely inside `try/catch`, and returns `fallback` when the key is missing or contains corrupted JSON.',
      km: 'សរសេរ `createStorageHelper(backingMap)` ដែលត្រឡប់ `{ save(key, value), load(key, fallback) }`។ `save` បម្លែងជា JSON រក្សាទុកក្នុង `backingMap` ចំណែក `load` អាននិង `JSON.parse` ក្នុង `try/catch` ហើយត្រឡប់ `fallback` បើគ្មានឬ JSON ខូច។'
    },
    starterCode: `function createStorageHelper(backingMap) {
  return {
    save(key, value) {
      // TODO: stringify value and store in backingMap
    },
    load(key, fallback) {
      // TODO: safely parse JSON or return fallback
      return fallback;
    }
  };
}

const store = createStorageHelper(new Map());
store.save("prefs", { theme: "dark" });
console.log(JSON.stringify(store.load("prefs", {})));`,
    hint: {
      en: 'Check `if (!backingMap.has(key)) return fallback;` then wrap `JSON.parse(backingMap.get(key))` in a `try { ... } catch { return fallback; }`.',
      km: 'ពិនិត្យ `!backingMap.has(key)` រួចដាក់ `JSON.parse(...)` ក្នុង `try { ... } catch { return fallback; }`។'
    },
    explanation: {
      en: '`localStorage` only stores strings and can throw on corrupted JSON. Wrapping `JSON.stringify` and `JSON.parse` in a small helper prevents app crashes on startup.',
      km: '`localStorage` រក្សាទុកតែ String ហើយអាចបង្ក Error បើ JSON ខូច។ ការប្រើ helper ជាមួយ `try/catch` ជួយការពារកុំឱ្យកម្មវិធីគាំង។'
    },
    modelSolution: `function createStorageHelper(backingMap) {
  return {
    save(key, value) {
      backingMap.set(key, JSON.stringify(value));
    },
    load(key, fallback) {
      if (!backingMap.has(key)) return fallback;
      try {
        return JSON.parse(backingMap.get(key));
      } catch {
        return fallback;
      }
    }
  };
}

const store = createStorageHelper(new Map());
store.save("prefs", { theme: "dark" });
console.log(JSON.stringify(store.load("prefs", {})));`,
    validationHarness: `
;(() => {
  if (typeof createStorageHelper !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const map = new Map();
  const helper = createStorageHelper(map);
  helper.save('user', { name: 'Dara', score: 95 });
  if (typeof map.get('user') !== 'string') {
    console.log('__TEST_FAIL__:NOT_STRING');
    return;
  }
  const loaded = helper.load('user', null);
  if (!loaded || loaded.name !== 'Dara' || loaded.score !== 95) {
    console.log('__TEST_FAIL__:BAD_LOAD');
    return;
  }
  map.set('broken', '{invalid json');
  if (helper.load('broken', 'SAFE_DEFAULT') !== 'SAFE_DEFAULT') {
    console.log('__TEST_FAIL__:NO_FALLBACK');
    return;
  }
  if (helper.load('missing', 42) !== 42) {
    console.log('__TEST_FAIL__:NO_MISSING_FALLBACK');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: {
        en: 'Keep createStorageHelper(backingMap) defined.',
        km: 'សូមរក្សាអនុគមន៍ createStorageHelper(backingMap)។'
      },
      NOT_STRING: {
        en: 'Store the JSON.stringify(value) string in backingMap.',
        km: 'ត្រូវរក្សាទុកជា String តាម JSON.stringify(value) ក្នុង backingMap។'
      },
      BAD_LOAD: {
        en: 'load() should JSON.parse the stored value and return the restored object.',
        km: 'load() ត្រូវប្រើ JSON.parse ដើម្បីត្រឡប់ Object ដើមវិញ។'
      },
      NO_FALLBACK: {
        en: 'Catch JSON.parse errors and return fallback when stored JSON is corrupted.',
        km: 'ត្រូវចាប់ Error ក្នុង try/catch និងត្រឡប់ fallback ពេល JSON ខូច។'
      },
      NO_MISSING_FALLBACK: {
        en: 'Return fallback when the key does not exist in backingMap.',
        km: 'ត្រូវត្រឡប់ fallback ពេល key មិនមានក្នុង backingMap។'
      }
    }
  },
  c49: {
    id: 'c49',
    difficulty: 'beginner',
    meta: { en: 'CSS Variables · 10 min', km: 'CSS Variables · ១០ នាទី' },
    title: {
      en: 'CSS Variable Theme Controller',
      km: 'ឧបករណ៍គ្រប់គ្រង CSS Variable Theme'
    },
    instructions: {
      en: 'Implement `createThemeController(styleTarget)` where `styleTarget` exposes `setProperty(name, value)`. Return `{ applyTheme(tokens) }` that iterates `Object.entries(tokens)`, ignores any key not starting with `"--"`, calls `styleTarget.setProperty(key, String(value))` for valid CSS custom properties, and returns the count of applied tokens.',
      km: 'សរសេរ `createThemeController(styleTarget)` ដែលត្រឡប់ `{ applyTheme(tokens) }` ដោយហៅ `styleTarget.setProperty(key, String(value))` ចំពោះតែ key ដែលផ្តើមដោយ `"--"` រួចត្រឡប់ចំនួន token ដែលបានអនុវត្ត។'
    },
    starterCode: `function createThemeController(styleTarget) {
  return {
    applyTheme(tokens) {
      // TODO: apply only keys starting with "--" via styleTarget.setProperty and return count
      return 0;
    }
  };
}

const applied = {};
const ctrl = createThemeController({ setProperty: (k, v) => { applied[k] = v; } });
console.log(ctrl.applyTheme({ "--bg": "#0f172a", "--accent": "#3b82f6", invalid: "x" }));`,
    hint: {
      en: 'Loop over `Object.entries(tokens || {})`, check `key.startsWith("--")`, call `styleTarget.setProperty(key, String(val))`, and increment a counter.',
      km: 'ប្រើ `Object.entries(tokens || {})` ពិនិត្យ `key.startsWith("--")` រួចហៅ `styleTarget.setProperty(key, String(val))` និងរាប់ចំនួន។'
    },
    explanation: {
      en: 'Validating the `--` prefix before calling `setProperty()` ensures only valid CSS Custom Properties are written to `:root` or a component scope.',
      km: 'ការពិនិត្យ `--` មុនហៅ `setProperty()` ធានាថាមានតែ CSS Custom Properties ត្រឹមត្រូវប៉ុណ្ណោះដែលត្រូវបានកំណត់។'
    },
    modelSolution: `function createThemeController(styleTarget) {
  return {
    applyTheme(tokens) {
      if (!tokens || typeof tokens !== "object") return 0;
      let count = 0;
      for (const [key, value] of Object.entries(tokens)) {
        if (key.startsWith("--")) {
          styleTarget.setProperty(key, String(value));
          count += 1;
        }
      }
      return count;
    }
  };
}

const applied = {};
const ctrl = createThemeController({ setProperty: (k, v) => { applied[k] = v; } });
console.log(ctrl.applyTheme({ "--bg": "#0f172a", "--accent": "#3b82f6", invalid: "x" }));`,
    validationHarness: `
;(() => {
  if (typeof createThemeController !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const store = {};
  const ctrl = createThemeController({ setProperty: (k, v) => { store[k] = v; } });
  const n = ctrl.applyTheme({ '--bg': '#111', '--radius': '12px', color: 'red' });
  if (n !== 2) {
    console.log('__TEST_FAIL__:WRONG_COUNT');
    return;
  }
  if (store['--bg'] !== '#111' || store['--radius'] !== '12px' || 'color' in store) {
    console.log('__TEST_FAIL__:WRONG_VARS');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep createThemeController(styleTarget) defined.', km: 'សូមរក្សាអនុគមន៍ createThemeController(styleTarget)។' },
      WRONG_COUNT: { en: 'Return the exact count of valid "--" variables applied.', km: 'ត្រូវត្រឡប់ចំនួនពិតនៃអថេរ "--" ដែលបានអនុវត្ត។' },
      WRONG_VARS: { en: 'Call styleTarget.setProperty for "--" keys only and skip non-variable keys.', km: 'ហៅ setProperty តែលើ key ដែលផ្តើមដោយ "--" ប៉ុណ្ណោះ។' }
    }
  },
  c50: {
    id: 'c50',
    difficulty: 'intermediate',
    meta: { en: '3D Transforms · 14 min', km: '3D Transforms · ១៤ នាទី' },
    title: {
      en: 'Interactive 3D Transform Controller',
      km: 'ឧបករណ៍គ្រប់គ្រង 3D Transform អន្តរកម្ម'
    },
    instructions: {
      en: 'Implement `computeCardTransform(nx, ny, maxDeg = 20, perspective = 600)` where `nx` and `ny` are normalized pointer coordinates in `[-1, 1]` (clamp them to `[-1, 1]` if outside). Compute `rotateX = Number((-clampedY * maxDeg).toFixed(1))` and `rotateY = Number((clampedX * maxDeg).toFixed(1))`, and return `{ rotateX, rotateY, css }` where `css` is `"perspective(" + perspective + "px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)"`.',
      km: 'សរសេរ `computeCardTransform(nx, ny, maxDeg = 20, perspective = 600)` ដោយកំណត់ដែន `nx, ny` ក្នុង `[-1, 1]`, គណនា `rotateX` និង `rotateY` រួចត្រឡប់ `{ rotateX, rotateY, css }`។'
    },
    starterCode: `function computeCardTransform(nx, ny, maxDeg = 20, perspective = 600) {
  // TODO: clamp nx/ny to [-1, 1], compute rotateX/rotateY, and return { rotateX, rotateY, css }
  return { rotateX: 0, rotateY: 0, css: "" };
}

console.log(JSON.stringify(computeCardTransform(0.5, -0.5, 20, 600)));`,
    hint: {
      en: 'Clamp with `Math.max(-1, Math.min(1, v))`. Use `-cy * maxDeg` for `rotateX` and `cx * maxDeg` for `rotateY`.',
      km: 'កំណត់ដែនដោយ `Math.max(-1, Math.min(1, v))` រួចគណនា `rotateX = -cy * maxDeg` និង `rotateY = cx * maxDeg`។'
    },
    explanation: {
      en: 'Clamping normalized pointer coordinates prevents runaway angles when the pointer leaves the card bounds, while keeping CSS 3D perspective smooth.',
      km: 'ការកំណត់ដែនកូអរដោនេការពារកុំឱ្យកាត 3D បង្វិលជ្រុលពេល Mouse ចេញក្រៅព្រំដែន។'
    },
    modelSolution: `function computeCardTransform(nx, ny, maxDeg = 20, perspective = 600) {
  const cx = Math.max(-1, Math.min(1, Number(nx) || 0));
  const cy = Math.max(-1, Math.min(1, Number(ny) || 0));
  const rotateX = Number((-cy * maxDeg).toFixed(1));
  const rotateY = Number((cx * maxDeg).toFixed(1));
  const css = "perspective(" + perspective + "px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)";
  return { rotateX, rotateY, css };
}

console.log(JSON.stringify(computeCardTransform(0.5, -0.5, 20, 600)));`,
    validationHarness: `
;(() => {
  if (typeof computeCardTransform !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r1 = computeCardTransform(0.5, -0.5, 20, 600);
  if (!r1 || r1.rotateX !== 10 || r1.rotateY !== 10 || r1.css !== 'perspective(600px) rotateX(10deg) rotateY(10deg)') {
    console.log('__TEST_FAIL__:WRONG_MATH');
    return;
  }
  const r2 = computeCardTransform(2.5, -3, 15, 500);
  if (r2.rotateX !== 15 || r2.rotateY !== 15) {
    console.log('__TEST_FAIL__:NO_CLAMP');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep computeCardTransform defined.', km: 'សូមរក្សាអនុគមន៍ computeCardTransform។' },
      WRONG_MATH: { en: 'Check rotateX = -cy * maxDeg, rotateY = cx * maxDeg, and exact CSS string format.', km: 'ពិនិត្យរូបមន្ត rotateX, rotateY និងទម្រង់ CSS string។' },
      NO_CLAMP: { en: 'Clamp nx and ny into [-1, 1] before multiplying by maxDeg.', km: 'ត្រូវកំណត់ដែន nx និង ny ក្នុង [-1, 1] មុនគុណនឹង maxDeg។' }
    }
  },
  c51: {
    id: 'c51',
    difficulty: 'intermediate',
    meta: { en: 'rAF & Lerp · 16 min', km: 'rAF និង Lerp · ១៦ នាទី' },
    title: {
      en: 'JavaScript Animation Controller',
      km: 'ឧបករណ៍គ្រប់គ្រង JavaScript Animation'
    },
    instructions: {
      en: 'Implement `createLerpAnimator(startValue, lerpFactor = 0.25, snapEpsilon = 0.5)` returning `{ setTarget(t), step(), getState() }`. Each `step()` moves `value` toward `target` using `value + (target - value) * lerpFactor`, snaps `value = target` when `Math.abs(target - value) < snapEpsilon`, increments `frames`, and returns `{ value, target, frames, done }` (with `value` rounded to 2 decimals when not snapped).',
      km: 'សរសេរ `createLerpAnimator(startValue, lerpFactor = 0.25, snapEpsilon = 0.5)` ត្រឡប់ `{ setTarget(t), step(), getState() }` ដើម្បីរំកិលតម្លៃតាម lerp និងឈប់ចំគោលដៅពេលចម្ងាយតូចជាង `snapEpsilon`។'
    },
    starterCode: `function createLerpAnimator(startValue, lerpFactor = 0.25, snapEpsilon = 0.5) {
  // TODO: implement setTarget(t), step(), and getState()
  return {
    setTarget() {},
    step() { return { value: 0, target: 0, frames: 0, done: false }; },
    getState() { return { value: 0, target: 0, frames: 0, done: false }; }
  };
}

const anim = createLerpAnimator(0, 0.5, 0.5);
anim.setTarget(100);
console.log(JSON.stringify(anim.step()));`,
    hint: {
      en: 'Track `value`, `target`, and `frames` in closure variables. In `step()`, compute `next = value + (target - value) * lerpFactor` and snap to `target` if `Math.abs(target - next) < snapEpsilon`.',
      km: 'រក្សាទុក `value`, `target` និង `frames` ក្នុង closure រួចគណនា `next` និង snap ទៅ `target` បើចម្ងាយតូចជាង `snapEpsilon`។'
    },
    explanation: {
      en: 'Decoupling animation math from `requestAnimationFrame()` makes motion deterministic, unit-testable, and reusable across CSS transforms and Three.js scenes.',
      km: 'ការបំបែកឡូជីក Animation ពី `requestAnimationFrame()` ធ្វើឱ្យងាយសាកល្បង និងប្រើឡើងវិញបានទាំង CSS និង Three.js។'
    },
    modelSolution: `function createLerpAnimator(startValue, lerpFactor = 0.25, snapEpsilon = 0.5) {
  let value = Number(startValue) || 0;
  let target = value;
  let frames = 0;

  function getState() {
    return { value, target, frames, done: value === target };
  }

  return {
    setTarget(t) {
      target = Number(t) || 0;
    },
    step() {
      frames += 1;
      const next = value + (target - value) * lerpFactor;
      if (Math.abs(target - next) < snapEpsilon) {
        value = target;
      } else {
        value = Number(next.toFixed(2));
      }
      return getState();
    },
    getState
  };
}

const anim = createLerpAnimator(0, 0.5, 0.5);
anim.setTarget(100);
console.log(JSON.stringify(anim.step()));`,
    validationHarness: `
;(() => {
  if (typeof createLerpAnimator !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const a = createLerpAnimator(0, 0.5, 1);
  a.setTarget(100);
  const s1 = a.step();
  if (!s1 || s1.value !== 50 || s1.frames !== 1 || s1.done !== false) {
    console.log('__TEST_FAIL__:BAD_STEP1');
    return;
  }
  for (let i = 0; i < 8; i++) a.step();
  const sEnd = a.getState();
  if (sEnd.value !== 100 || sEnd.done !== true || sEnd.frames !== 9) {
    console.log('__TEST_FAIL__:NO_SNAP');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep createLerpAnimator defined.', km: 'សូមរក្សាអនុគមន៍ createLerpAnimator។' },
      BAD_STEP1: { en: 'With start=0, target=100, factor=0.5, step 1 must return { value: 50, frames: 1, done: false }.', km: 'ជំហានទី ១ ត្រូវត្រឡប់ { value: 50, frames: 1, done: false }។' },
      NO_SNAP: { en: 'Snap value directly to target and mark done: true once within snapEpsilon.', km: 'ត្រូវ snap តម្លៃចំ target និង done: true ពេលចម្ងាយតូចជាង snapEpsilon។' }
    }
  },
  c52: {
    id: 'c52',
    difficulty: 'beginner',
    meta: { en: 'Three.js Scene · 10 min', km: 'Three.js Scene · ១០ នាទី' },
    title: {
      en: 'Create a 3D Scene',
      km: 'បង្កើត Scene 3D'
    },
    instructions: {
      en: 'Implement `createThreeSceneConfig(width, height, fov = 50)` that computes `aspect = Number((width / height).toFixed(2))`, clamps `fov` into `[25, 95]`, and returns `{ background: "#0f172a", camera: { fov, aspect, near: 0.1, far: 100 }, objects: [] }`.',
      km: 'សរសេរ `createThreeSceneConfig(width, height, fov = 50)` គណនា `aspect`, កំណត់ដែន `fov` ក្នុង `[25, 95]` និងត្រឡប់ `{ background: "#0f172a", camera: { fov, aspect, near: 0.1, far: 100 }, objects: [] }`។'
    },
    starterCode: `function createThreeSceneConfig(width, height, fov = 50) {
  // TODO: return scene config with clamped fov and 2-decimal aspect ratio
  return null;
}

console.log(JSON.stringify(createThreeSceneConfig(800, 400, 50)));`,
    hint: {
      en: 'Use `Math.max(25, Math.min(95, Number(fov) || 50))` and `Number((width / height).toFixed(2))`.',
      km: 'ប្រើ `Math.max(25, Math.min(95, fov))` និង `Number((width / height).toFixed(2))`។'
    },
    explanation: {
      en: 'Setting a clean aspect ratio and bounded FOV prevents stretched meshes and clipped cameras when initializing a Three.js PerspectiveCamera.',
      km: 'ការកំណត់ aspect ratio និង FOV ត្រឹមត្រូវជួយការពាររូបភាព 3D កុំឱ្យខូចទ្រង់ទ្រាយ។'
    },
    modelSolution: `function createThreeSceneConfig(width, height, fov = 50) {
  const safeFov = Math.max(25, Math.min(95, Number(fov) || 50));
  const aspect = Number((width / Math.max(1, height)).toFixed(2));
  return {
    background: "#0f172a",
    camera: { fov: safeFov, aspect, near: 0.1, far: 100 },
    objects: []
  };
}

console.log(JSON.stringify(createThreeSceneConfig(800, 400, 50)));`,
    validationHarness: `
;(() => {
  if (typeof createThreeSceneConfig !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const s = createThreeSceneConfig(800, 500, 120);
  if (!s || !s.camera || s.camera.fov !== 95 || s.camera.aspect !== 1.6 || !Array.isArray(s.objects)) {
    console.log('__TEST_FAIL__:BAD_CONFIG');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep createThreeSceneConfig defined.', km: 'សូមរក្សាអនុគមន៍ createThreeSceneConfig។' },
      BAD_CONFIG: { en: 'Clamp fov to [25, 95], compute 2-decimal aspect (800/500 = 1.6), and include objects: [].', km: 'កំណត់ដែន fov [25, 95], គណនា aspect និងបន្ថែម objects: []។' }
    }
  },
  c53: {
    id: 'c53',
    difficulty: 'beginner',
    meta: { en: 'Geometry & PBR · 12 min', km: 'Geometry និង PBR · ១២ នាទី' },
    title: {
      en: 'Build a Geometry Controller',
      km: 'បង្កើត Geometry Controller'
    },
    instructions: {
      en: 'Implement `createGeometryController(initial = "box")` supporting `setGeometry(type)` (accepts `"box"`, `"sphere"`, `"torus"`, `"cone"`, ignoring invalid names), `setPBR(roughness, metalness)` (clamping both to `[0, 1]`), and `getState()` returning `{ geometry, roughness, metalness }`.',
      km: 'សរសេរ `createGeometryController(initial = "box")` ដែលមាន `setGeometry(type)`, `setPBR(roughness, metalness)` (ដែន `[0, 1]`) និង `getState()`។'
    },
    starterCode: `function createGeometryController(initial = "box") {
  // TODO: implement setGeometry, setPBR, getState
  return {
    setGeometry() {},
    setPBR() {},
    getState() { return { geometry: "box", roughness: 0.5, metalness: 0 }; }
  };
}

const ctrl = createGeometryController("sphere");
ctrl.setPBR(0.2, 0.8);
console.log(JSON.stringify(ctrl.getState()));`,
    hint: {
      en: 'Store allowed shapes in a Set (`["box", "sphere", "torus", "cone"]`) and clamp roughness/metalness with `Math.max(0, Math.min(1, v))`.',
      km: 'ប្រើ Set សម្រាប់ឈ្មោះ geometry ដែលអនុញ្ញាត និងកំណត់ដែន roughness/metalness ក្នុង `[0, 1]`។'
    },
    explanation: {
      en: 'Validating geometry presets and clamping PBR material sliders prevents invalid Three.js allocations and keeps UI controls synchronized.',
      km: 'ការផ្ទៀងផ្ទាត់ឈ្មោះ geometry និងដែន PBR ការពារកំហុសពេលបង្កើត Mesh។'
    },
    modelSolution: `function createGeometryController(initial = "box") {
  const allowed = new Set(["box", "sphere", "torus", "cone"]);
  let geometry = allowed.has(initial) ? initial : "box";
  let roughness = 0.35;
  let metalness = 0.25;
  return {
    setGeometry(type) {
      if (allowed.has(type)) geometry = type;
    },
    setPBR(r, m) {
      roughness = Math.max(0, Math.min(1, Number(r) || 0));
      metalness = Math.max(0, Math.min(1, Number(m) || 0));
    },
    getState() {
      return { geometry, roughness, metalness };
    }
  };
}

const ctrl = createGeometryController("sphere");
ctrl.setPBR(0.2, 0.8);
console.log(JSON.stringify(ctrl.getState()));`,
    validationHarness: `
;(() => {
  if (typeof createGeometryController !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const c = createGeometryController('box');
  c.setGeometry('torus');
  c.setGeometry('invalid-shape');
  c.setPBR(1.5, -0.4);
  const s = c.getState();
  if (!s || s.geometry !== 'torus' || s.roughness !== 1 || s.metalness !== 0) {
    console.log('__TEST_FAIL__:BAD_STATE');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep createGeometryController defined.', km: 'សូមរក្សាអនុគមន៍ createGeometryController។' },
      BAD_STATE: { en: 'Ignore unknown geometry names and clamp roughness/metalness to [0, 1].', km: 'រំលងឈ្មោះ geometry មិនត្រឹមត្រូវ និងកំណត់ដែន roughness/metalness ក្នុង [0, 1]។' }
    }
  },
  c54: {
    id: 'c54',
    difficulty: 'intermediate',
    meta: { en: 'XYZ & Radians · 14 min', km: 'XYZ និងរ៉ាដ្យង់ · ១៤ នាទី' },
    title: {
      en: 'Control a 3D Object with XYZ Coordinates',
      km: 'បញ្ជាវត្ថុ 3D ដោយកូអរដោនេ XYZ'
    },
    instructions: {
      en: 'Implement `applyObjectTransform(pos, rotDeg, scale = 1)` that converts `rotDeg` `{ x, y, z }` from degrees to radians (`Number(((d * Math.PI) / 180).toFixed(3))`), clamps `scale` to `[0.4, 2.0]`, and returns `{ position: { x, y, z }, rotationRad: { x, y, z }, scale }`.',
      km: 'សរសេរ `applyObjectTransform(pos, rotDeg, scale = 1)` បម្លែង `rotDeg` ពីដឺក្រេទៅរ៉ាដ្យង់ (3 ខ្ទង់ក្រោយក្បៀស), កំណត់ដែន `scale` ក្នុង `[0.4, 2.0]` និងត្រឡប់ `{ position, rotationRad, scale }`។'
    },
    starterCode: `function applyObjectTransform(pos, rotDeg, scale = 1) {
  // TODO: convert rotDeg to radians and clamp scale to [0.4, 2.0]
  return null;
}

console.log(JSON.stringify(applyObjectTransform({ x: 1, y: 2, z: -1 }, { x: 0, y: 90, z: 180 }, 1.2)));`,
    hint: {
      en: 'Use `const toRad = (d) => Number((((Number(d) || 0) * Math.PI) / 180).toFixed(3));`.',
      km: 'ប្រើរូបមន្ត `Number(((d * Math.PI) / 180).toFixed(3))` សម្រាប់អ័ក្ស x, y, z។'
    },
    explanation: {
      en: 'Three.js expects Euler rotations in radians, so converting user-friendly degree sliders cleanly avoids over-rotation bugs.',
      km: 'Three.js ប្រើរ៉ាដ្យង់សម្រាប់ការបង្វិល ដូច្នេះត្រូវបម្លែងពីដឺក្រេជានិច្ច។'
    },
    modelSolution: `function applyObjectTransform(pos, rotDeg, scale = 1) {
  const toRad = (d) => Number((((Number(d) || 0) * Math.PI) / 180).toFixed(3));
  return {
    position: { x: Number(pos?.x) || 0, y: Number(pos?.y) || 0, z: Number(pos?.z) || 0 },
    rotationRad: { x: toRad(rotDeg?.x), y: toRad(rotDeg?.y), z: toRad(rotDeg?.z) },
    scale: Math.max(0.4, Math.min(2.0, Number(scale) || 1))
  };
}

console.log(JSON.stringify(applyObjectTransform({ x: 1, y: 2, z: -1 }, { x: 0, y: 90, z: 180 }, 1.2)));`,
    validationHarness: `
;(() => {
  if (typeof applyObjectTransform !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const r = applyObjectTransform({ x: 1, y: -0.5, z: 2 }, { x: 0, y: 90, z: 180 }, 5);
  if (!r || r.position.x !== 1 || r.rotationRad.y !== 1.571 || r.rotationRad.z !== 3.142 || r.scale !== 2) {
    console.log('__TEST_FAIL__:BAD_TRANSFORM');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep applyObjectTransform defined.', km: 'សូមរក្សាអនុគមន៍ applyObjectTransform។' },
      BAD_TRANSFORM: { en: '90deg -> 1.571 rad, 180deg -> 3.142 rad, and scale 5 must clamp to 2.', km: '90deg -> 1.571 rad, 180deg -> 3.142 rad និង scale 5 ត្រូវកំណត់ត្រឹម 2។' }
    }
  },
  c55: {
    id: 'c55',
    difficulty: 'intermediate',
    meta: { en: 'Raycasting · 15 min', km: 'Raycasting · ១៥ នាទី' },
    title: {
      en: 'Create a Raycasting Interaction',
      km: 'បង្កើត Raycasting Interaction'
    },
    instructions: {
      en: 'Implement `resolveRaycastClick(clientX, clientY, rect, hits)` that converts `(clientX, clientY)` inside `rect` `{ left, top, width, height }` to NDC `{ x, y }` (2 decimals, Y inverted) and picks the closest hit `id` from `hits` (`[{ id, distance }]`, smallest positive distance, or `null`). Return `{ ndc, hitId }`.',
      km: 'សរសេរ `resolveRaycastClick(clientX, clientY, rect, hits)` បម្លែងកូអរដោនេ Mouse ទៅ NDC (បញ្ច្រាសអ័ក្ស Y) និងរក `hitId` ដែលមាន `distance` តូចបំផុត ឬ `null`។'
    },
    starterCode: `function resolveRaycastClick(clientX, clientY, rect, hits) {
  // TODO: compute NDC { x, y } and nearest hitId
  return { ndc: { x: 0, y: 0 }, hitId: null };
}

console.log(JSON.stringify(resolveRaycastClick(300, 100, { left: 100, top: 0, width: 400, height: 200 }, [{ id: "cube", distance: 4 }])));`,
    hint: {
      en: 'Compute `x = ((clientX - rect.left) / rect.width) * 2 - 1` and `y = -((clientY - rect.top) / rect.height) * 2 + 1`. Sort positive-distance hits ascending.',
      km: 'គណនា `x` និង `-y` ក្នុង NDC រួចតម្រៀប `hits` តាម `distance` ពីតូចទៅធំ។'
    },
    explanation: {
      en: 'This exact NDC conversion and nearest-hit selection powers interactive 3D picking in Three.js Raycaster.',
      km: 'ការបម្លែង NDC និងការរើសវត្ថុជិតបំផុតគឺជាមូលដ្ឋាននៃការចុចវត្ថុ 3D។'
    },
    modelSolution: `function resolveRaycastClick(clientX, clientY, rect, hits) {
  const x = Number((((clientX - rect.left) / rect.width) * 2 - 1).toFixed(2));
  const y = Number((-((clientY - rect.top) / rect.height) * 2 + 1).toFixed(2));
  const valid = (Array.isArray(hits) ? hits : [])
    .filter((h) => h && typeof h.distance === "number" && h.distance > 0)
    .sort((a, b) => a.distance - b.distance);
  return { ndc: { x, y }, hitId: valid.length ? valid[0].id : null };
}

console.log(JSON.stringify(resolveRaycastClick(300, 100, { left: 100, top: 0, width: 400, height: 200 }, [{ id: "cube", distance: 4 }])));`,
    validationHarness: `
;(() => {
  if (typeof resolveRaycastClick !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const rect = { left: 100, top: 50, width: 400, height: 200 };
  const r1 = resolveRaycastClick(500, 50, rect, [{ id: 'far', distance: 9 }, { id: 'near', distance: 2.5 }]);
  if (!r1 || r1.ndc.x !== 1 || r1.ndc.y !== 1 || r1.hitId !== 'near') {
    console.log('__TEST_FAIL__:BAD_PICK');
    return;
  }
  const r2 = resolveRaycastClick(300, 150, rect, []);
  if (r2.ndc.x !== 0 || r2.ndc.y !== 0 || r2.hitId !== null) {
    console.log('__TEST_FAIL__:BAD_EMPTY');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep resolveRaycastClick defined.', km: 'សូមរក្សាអនុគមន៍ resolveRaycastClick។' },
      BAD_PICK: { en: 'Top-right of rect must map to NDC (1, 1) and select the smallest positive distance hit.', km: 'ជ្រុងលើស្តាំត្រូវស្មើ NDC (1, 1) និងរើសវត្ថុដែលជិតបំផុត។' },
      BAD_EMPTY: { en: 'Return hitId: null when hits is empty.', km: 'ត្រូវត្រឡប់ hitId: null ពេលគ្មានវត្ថុប៉ះ។' }
    }
  },
  c56: {
    id: 'c56',
    difficulty: 'advanced',
    meta: { en: '3D Lifecycle · 18 min', km: '3D Lifecycle · ១៨ នាទី' },
    title: {
      en: 'Build an Interactive 3D Scene',
      km: 'បង្កើត Interactive 3D Scene ពេញលេញ'
    },
    instructions: {
      en: 'Implement `createInteractive3DScene()` managing a reusable scene lifecycle: `addObject(obj)` stores `{ id, rotY: 0, disposed: false }`, `step(dt, speed = 1)` adds `dt * speed` (rounded to 3 decimals) to every active object’s `rotY`, and `disposeAll()` marks all objects `disposed: true`, clears the active list, and returns the count of disposed objects.',
      km: 'សរសេរ `createInteractive3DScene()` ដែលមាន `addObject(id)`, `step(dt, speed = 1)` (បង្វិល rotY តាម dt * speed) និង `disposeAll()` (សម្អាតវត្ថុទាំងអស់ និងត្រឡប់ចំនួនដែលបានសម្អាត)។'
    },
    starterCode: `function createInteractive3DScene() {
  // TODO: implement addObject(id), step(dt, speed), getObjects(), disposeAll()
  return {
    addObject() {},
    step() {},
    getObjects() { return []; },
    disposeAll() { return 0; }
  };
}

const scene = createInteractive3DScene();
scene.addObject("hero");
scene.step(0.5, 2);
console.log(JSON.stringify(scene.getObjects()), "disposed:", scene.disposeAll());`,
    hint: {
      en: 'Maintain an internal array of `{ id, rotY: 0, disposed: false }`. In `disposeAll()`, set `disposed = true`, capture `count`, empty the array, and return `count`.',
      km: 'រក្សាទុក Array នៃវត្ថុក្នុង closure ហើយក្នុង `disposeAll()` សម្អាត Array និងត្រឡប់ចំនួនវត្ថុដែលបានលុប។'
    },
    explanation: {
      en: 'Combining delta-time updates with deterministic GPU resource disposal keeps long-running Three.js apps smooth and leak-free.',
      km: 'ការផ្សំ delta-time update ជាមួយការសម្អាតធនធាន GPU ធានាថាកម្មវិធី 3D រលូន និងមិនលេចធ្លាយអង្គចងចាំ។'
    },
    modelSolution: `function createInteractive3DScene() {
  const objects = [];
  return {
    addObject(id) {
      objects.push({ id: String(id), rotY: 0, disposed: false });
    },
    step(dt, speed = 1) {
      const delta = (Number(dt) || 0) * (Number(speed) || 1);
      for (const obj of objects) {
        obj.rotY = Number((obj.rotY + delta).toFixed(3));
      }
    },
    getObjects() {
      return objects.map((o) => ({ ...o }));
    },
    disposeAll() {
      const count = objects.length;
      for (const obj of objects) obj.disposed = true;
      objects.length = 0;
      return count;
    }
  };
}

const scene = createInteractive3DScene();
scene.addObject("hero");
scene.step(0.5, 2);
console.log(JSON.stringify(scene.getObjects()), "disposed:", scene.disposeAll());`,
    validationHarness: `
;(() => {
  if (typeof createInteractive3DScene !== 'function') {
    console.log('__TEST_FAIL__:MISSING_FN');
    return;
  }
  const sc = createInteractive3DScene();
  sc.addObject('sun');
  sc.addObject('planet');
  sc.step(0.25, 2);
  const objs = sc.getObjects();
  if (objs.length !== 2 || objs[0].rotY !== 0.5 || objs[1].rotY !== 0.5) {
    console.log('__TEST_FAIL__:BAD_STEP');
    return;
  }
  const freed = sc.disposeAll();
  if (freed !== 2 || sc.getObjects().length !== 0) {
    console.log('__TEST_FAIL__:BAD_DISPOSE');
    return;
  }
  console.log('__TEST_PASS__');
})();
`,
    failHints: {
      MISSING_FN: { en: 'Keep createInteractive3DScene defined.', km: 'សូមរក្សាអនុគមន៍ createInteractive3DScene។' },
      BAD_STEP: { en: 'step(0.25, 2) must advance rotY by 0.5 on every active object.', km: 'step(0.25, 2) ត្រូវបង្កើន rotY ចំនួន 0.5 លើវត្ថុនីមួយៗ។' },
      BAD_DISPOSE: { en: 'disposeAll() must clear all objects and return the count freed.', km: 'disposeAll() ត្រូវសម្អាតវត្ថុទាំងអស់ និងត្រឡប់ចំនួនដែលបានសម្អាត។' }
    }
  }
};
