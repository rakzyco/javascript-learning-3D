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
  }
};
