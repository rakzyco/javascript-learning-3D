/**
 * Priority 5 — Bilingual Practice Challenges Data (c1, c2, c3)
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
  }
};
