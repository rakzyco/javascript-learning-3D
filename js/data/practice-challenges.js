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
  }
};
