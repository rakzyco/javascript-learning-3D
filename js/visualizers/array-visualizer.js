/**
 * Interactive Array Visualizer (Phase 3B — Milestone 3B.2)
 *
 * Exports:
 *  - parseArrayInputValue(raw)
 *  - createArrayVisualizerEngine(initialItems)  (pure state machine, testable in Node.js)
 *  - mountArrayVisualizer(container, { getLang, onStateChange })
 */

import { t } from '../language.js';
import { highlightJavaScript } from '../highlighter.js';

export const DEFAULT_ARRAY_ITEMS = [10, 25, 40, 15, 30];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatArrayValue(val) {
  if (typeof val === 'string') return `"${val}"`;
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  return String(val);
}

export function parseArrayInputValue(raw) {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return { ok: false, value: null };
  if (trimmed === 'true') return { ok: true, value: true };
  if (trimmed === 'false') return { ok: true, value: false };
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return { ok: true, value: Number(trimmed) };
  // Strip wrapping quotes if user typed "hello"
  const unquoted = trimmed.replace(/^["'](.*)["']$/, '$1');
  return { ok: true, value: unquoted };
}

/**
 * Pure state engine for the Array Visualizer.
 * Keeps all array mutations, transforms, search results, Before/After snapshots,
 * live JS snippets, and bilingual explanations deterministic and unit-testable.
 */
export function createArrayVisualizerEngine(initialItems = DEFAULT_ARRAY_ITEMS) {
  const seed = [...initialItems];
  let items = [...seed];
  let lastResult = {
    operation: 'init',
    before: [...seed],
    after: [...seed],
    displayArray: [...seed],
    returnValue: seed.length,
    mutates: false,
    highlightIndices: [],
    code: `const arr = [${seed.map(formatArrayValue).join(', ')}];`,
    explanation: {
      en: `Array initialized with ${seed.length} elements (indices 0 to ${seed.length - 1}). Try any operation below to watch indices and 3D cubes update.`,
      km: `បានបង្កើត Array ដំបូងដែលមាន ${seed.length} ធាតុ (លេខរៀង 0 ដល់ ${seed.length - 1})។ សាកល្បងចុចប្រតិបត្តិការខាងក្រោម ដើម្បីមើលការផ្លាស់ប្តូរលេខរៀង និងគូប 3D។`
    },
    error: null
  };

  function makeError(en, km, code = '') {
    lastResult = {
      ...lastResult,
      operation: 'error',
      before: [...items],
      after: [...items],
      displayArray: [...items],
      highlightIndices: [],
      code: code || lastResult.code,
      error: { en, km }
    };
    return lastResult;
  }

  function commit({ operation, before, after, displayArray = after, returnValue, mutates, highlightIndices = [], code, explanation }) {
    lastResult = {
      operation,
      before: [...before],
      after: [...after],
      displayArray: [...displayArray],
      returnValue,
      mutates,
      highlightIndices: [...highlightIndices],
      code,
      explanation,
      error: null
    };
    return lastResult;
  }

  return {
    getItems() {
      return [...items];
    },
    getLastResult() {
      return lastResult;
    },
    syncExternal(newItems) {
      if (!Array.isArray(newItems)) return lastResult;
      const cleaned = newItems.slice(0, 12);
      const before = [...items];
      items = [...cleaned];
      return commit({
        operation: 'sync',
        before,
        after: items,
        returnValue: items.length,
        mutates: true,
        highlightIndices: items.map((_, i) => i),
        code: `// Synced from code editor\nconst arr = [${items.map(formatArrayValue).join(', ')}];`,
        explanation: {
          en: `Synchronized ${items.length} array items from the Lesson Sandbox into both the 2D Array Visualizer and 3D cubes.`,
          km: `បានភ្ជាប់ទិន្នន័យ Array ចំនួន ${items.length} ធាតុពីប្រអប់កូដ ទៅកាន់ទាំង Array Visualizer 2D និងគូប 3D។`
        }
      });
    },
    push(rawVal) {
      const parsed = parseArrayInputValue(rawVal);
      if (!parsed.ok) {
        return makeError('Enter a value before calling push().', 'សូមបញ្ចូលតម្លៃជាមុនសិន មុននឹងចុច push()។');
      }
      if (items.length >= 10) {
        return makeError('Maximum 10 items in visualizer so all cubes stay clear.', 'អនុញ្ញាតអតិបរមា ១០ ធាតុក្នុង Visualizer ដើម្បីឱ្យគូប 3D មើលឃើញច្បាស់។');
      }
      const before = [...items];
      const newLen = items.push(parsed.value);
      return commit({
        operation: 'push',
        before,
        after: items,
        returnValue: newLen,
        mutates: true,
        highlightIndices: [items.length - 1],
        code: `const newLength = arr.push(${formatArrayValue(parsed.value)}); // returns ${newLen}`,
        explanation: {
          en: `push(${formatArrayValue(parsed.value)}) appended the item at the end (index ${items.length - 1}) and returned the new length (${newLen}). Existing indices did not change.`,
          km: `push(${formatArrayValue(parsed.value)}) បានបន្ថែមធាតុថ្មីនៅខាងចុង (index ${items.length - 1}) ហើយត្រឡប់ប្រវែងថ្មី (${newLen})។ លេខរៀងធាតុចាស់ៗមិនផ្លាស់ប្តូរទេ។`
        }
      });
    },
    pop() {
      if (items.length === 0) {
        return makeError('Cannot pop() from an empty array (returns undefined).', 'មិនអាចប្រើ pop() លើ Array ទទេបានទេ (វាត្រឡប់ undefined)។', 'arr.pop(); // undefined');
      }
      const before = [...items];
      const removed = items.pop();
      return commit({
        operation: 'pop',
        before,
        after: items,
        returnValue: removed,
        mutates: true,
        highlightIndices: [],
        code: `const removed = arr.pop(); // returns ${formatArrayValue(removed)}`,
        explanation: {
          en: `pop() removed the last item (${formatArrayValue(removed)}) from index ${before.length - 1}. Length decreased from ${before.length} to ${items.length}.`,
          km: `pop() បានដកធាតុចុងក្រោយ (${formatArrayValue(removed)}) ចេញពី index ${before.length - 1}។ ប្រវែង Array ថយពី ${before.length} មក ${items.length}។`
        }
      });
    },
    unshift(rawVal) {
      const parsed = parseArrayInputValue(rawVal);
      if (!parsed.ok) {
        return makeError('Enter a value before calling unshift().', 'សូមបញ្ចូលតម្លៃជាមុនសិន មុននឹងចុច unshift()។');
      }
      if (items.length >= 10) {
        return makeError('Maximum 10 items in visualizer so all cubes stay clear.', 'អនុញ្ញាតអតិបរមា ១០ ធាតុក្នុង Visualizer ដើម្បីឱ្យគូប 3D មើលឃើញច្បាស់។');
      }
      const before = [...items];
      const newLen = items.unshift(parsed.value);
      return commit({
        operation: 'unshift',
        before,
        after: items,
        returnValue: newLen,
        mutates: true,
        highlightIndices: [0],
        code: `const newLength = arr.unshift(${formatArrayValue(parsed.value)}); // returns ${newLen}`,
        explanation: {
          en: `unshift(${formatArrayValue(parsed.value)}) inserted the item at index 0 and shifted every existing element right by +1 index.`,
          km: `unshift(${formatArrayValue(parsed.value)}) បានបញ្ចូលធាតុថ្មីនៅ index 0 ហើយរំកិលលេខរៀងធាតុចាស់ទាំងអស់ទៅស្តាំ (+1)។`
        }
      });
    },
    shift() {
      if (items.length === 0) {
        return makeError('Cannot shift() from an empty array (returns undefined).', 'មិនអាចប្រើ shift() លើ Array ទទេបានទេ (វាត្រឡប់ undefined)។', 'arr.shift(); // undefined');
      }
      const before = [...items];
      const removed = items.shift();
      return commit({
        operation: 'shift',
        before,
        after: items,
        returnValue: removed,
        mutates: true,
        highlightIndices: items.length > 0 ? [0] : [],
        code: `const removed = arr.shift(); // returns ${formatArrayValue(removed)}`,
        explanation: {
          en: `shift() removed the first item (${formatArrayValue(removed)}) at index 0 and shifted all remaining elements left by -1 index.`,
          km: `shift() បានដកធាតុដំបូង (${formatArrayValue(removed)}) នៅ index 0 ហើយរំកិលលេខរៀងធាតុដែលនៅសល់ទាំងអស់មកឆ្វេង (-1)។`
        }
      });
    },
    addAt(rawIndex, rawVal) {
      const idx = Number(rawIndex);
      const parsed = parseArrayInputValue(rawVal);
      if (!parsed.ok) {
        return makeError('Enter a value to insert.', 'សូមបញ្ចូលតម្លៃដើម្បីបន្ថែម។');
      }
      if (!Number.isInteger(idx) || idx < 0 || idx > items.length) {
        return makeError(
          `Index must be an integer between 0 and ${items.length}.`,
          `Index ត្រូវតែជាលេខគត់ចន្លោះពី 0 ដល់ ${items.length}។`
        );
      }
      if (items.length >= 10) {
        return makeError('Maximum 10 items in visualizer.', 'អនុញ្ញាតអតិបរមា ១០ ធាតុក្នុង Visualizer។');
      }
      const before = [...items];
      items.splice(idx, 0, parsed.value);
      return commit({
        operation: 'addAt',
        before,
        after: items,
        returnValue: [],
        mutates: true,
        highlightIndices: [idx],
        code: `arr.splice(${idx}, 0, ${formatArrayValue(parsed.value)});`,
        explanation: {
          en: `Inserted ${formatArrayValue(parsed.value)} at index ${idx} using splice(${idx}, 0, value). Items from index ${idx} onward shifted right.`,
          km: `បានបញ្ចូល ${formatArrayValue(parsed.value)} នៅទីតាំង index ${idx} ដោយប្រើ splice(${idx}, 0, value)។ ធាតុបន្ទាប់ត្រូវបានរំកិលទៅស្តាំ។`
        }
      });
    },
    updateAt(rawIndex, rawVal) {
      const idx = Number(rawIndex);
      const parsed = parseArrayInputValue(rawVal);
      if (!parsed.ok) {
        return makeError('Enter a new value to update.', 'សូមបញ្ចូលតម្លៃថ្មីដើម្បីកែប្រែ។');
      }
      if (!Number.isInteger(idx) || idx < 0 || idx >= items.length) {
        return makeError(
          items.length === 0
            ? 'Array is empty — add an item first.'
            : `Index out of range. Valid indices are 0 to ${items.length - 1}.`,
          items.length === 0
            ? 'Array ទទេ — សូមបន្ថែមធាតុជាមុនសិន។'
            : `Index ហួសដែនកំណត់។ Index ដែលត្រឹមត្រូវគឺពី 0 ដល់ ${items.length - 1}។`
        );
      }
      const before = [...items];
      const oldVal = items[idx];
      items[idx] = parsed.value;
      return commit({
        operation: 'updateAt',
        before,
        after: items,
        returnValue: parsed.value,
        mutates: true,
        highlightIndices: [idx],
        code: `arr[${idx}] = ${formatArrayValue(parsed.value)}; // was ${formatArrayValue(oldVal)}`,
        explanation: {
          en: `Updated arr[${idx}] directly from ${formatArrayValue(oldVal)} to ${formatArrayValue(parsed.value)}. Array length stays ${items.length}.`,
          km: `បានកែប្រែ arr[${idx}] ផ្ទាល់ពី ${formatArrayValue(oldVal)} ទៅជា ${formatArrayValue(parsed.value)}។ ប្រវែង Array នៅដដែល (${items.length})។`
        }
      });
    },
    removeAt(rawIndex) {
      const idx = Number(rawIndex);
      if (!Number.isInteger(idx) || idx < 0 || idx >= items.length) {
        return makeError(
          items.length === 0
            ? 'Array is empty — nothing to remove.'
            : `Index out of range. Valid indices are 0 to ${items.length - 1}.`,
          items.length === 0
            ? 'Array ទទេ — គ្មានធាតុសម្រាប់លុបទេ។'
            : `Index ហួសដែនកំណត់។ Index ដែលត្រឹមត្រូវគឺពី 0 ដល់ ${items.length - 1}។`
        );
      }
      const before = [...items];
      const [removed] = items.splice(idx, 1);
      return commit({
        operation: 'removeAt',
        before,
        after: items,
        returnValue: removed,
        mutates: true,
        highlightIndices: idx < items.length ? [idx] : [],
        code: `const [removed] = arr.splice(${idx}, 1); // removed ${formatArrayValue(removed)}`,
        explanation: {
          en: `Removed ${formatArrayValue(removed)} at index ${idx}. Remaining elements shifted left so indices stay contiguous.`,
          km: `បានលុប ${formatArrayValue(removed)} នៅទីតាំង index ${idx}។ ធាតុខាងស្តាំត្រូវបានរំកិលមកឆ្វេង ដើម្បីកុំឱ្យមានចន្លោះ index។`
        }
      });
    },
    runMap(mode = 'double') {
      if (items.length === 0) {
        return makeError('Add at least one item before running map().', 'សូមបន្ថែមយ៉ាងតិច ១ ធាតុ មុននឹងដំណើរការ map()។');
      }
      const before = [...items];
      const mapped =
        mode === 'plus5'
          ? items.map((x) => (typeof x === 'number' ? x + 5 : `${x}!`))
          : items.map((x) => (typeof x === 'number' ? x * 2 : `${x}×2`));
      const code =
        mode === 'plus5'
          ? `const result = arr.map((x) => x + 5); // [${mapped.map(formatArrayValue).join(', ')}]`
          : `const result = arr.map((x) => x * 2); // [${mapped.map(formatArrayValue).join(', ')}]`;
      return commit({
        operation: 'map',
        before,
        after: mapped,
        displayArray: mapped,
        returnValue: mapped,
        mutates: false,
        highlightIndices: mapped.map((_, i) => i),
        code,
        explanation: {
          en: `map() transformed every element into a brand-new array of the same length (${mapped.length}). Notice the original array stays unchanged (non-mutating).`,
          km: `map() បានបម្លែងធាតុនីមួយៗបង្កើតជា Array ថ្មីដែលមានប្រវែងដូចដើម (${mapped.length})។ Array ដើមមិនត្រូវបានកែប្រែទេ (Non-mutating)។`
        }
      });
    },
    runFilter(rawThreshold = 20) {
      const threshold = Number(rawThreshold);
      if (!Number.isFinite(threshold)) {
        return makeError('Enter a valid number for filter().', 'សូមបញ្ចូលលេខត្រឹមត្រូវសម្រាប់ filter()។');
      }
      const before = [...items];
      const filtered = items.filter((x) => typeof x === 'number' && x >= threshold);
      return commit({
        operation: 'filter',
        before,
        after: filtered,
        displayArray: filtered,
        returnValue: filtered,
        mutates: false,
        highlightIndices: filtered.map((_, i) => i),
        code: `const result = arr.filter((x) => x >= ${threshold}); // [${filtered.map(formatArrayValue).join(', ')}]`,
        explanation: {
          en: `filter() kept ${filtered.length} of ${before.length} elements matching x >= ${threshold} in a new array without mutating the original.`,
          km: `filter() បានជ្រើសរើសយក ${filtered.length} ធាតុក្នុងចំណោម ${before.length} ធាតុដែលធំជាង ឬស្មើ ${threshold} ដាក់ក្នុង Array ថ្មី ដោយមិនកែ Array ដើមទេ។`
        }
      });
    },
    runFind(rawThreshold = 20) {
      const threshold = Number(rawThreshold);
      if (!Number.isFinite(threshold)) {
        return makeError('Enter a valid number for find().', 'សូមបញ្ចូលលេខត្រឹមត្រូវសម្រាប់ find()។');
      }
      const before = [...items];
      const foundIndex = items.findIndex((x) => typeof x === 'number' && x > threshold);
      const found = foundIndex >= 0 ? items[foundIndex] : undefined;
      return commit({
        operation: 'find',
        before,
        after: items,
        displayArray: items,
        returnValue: found,
        mutates: false,
        highlightIndices: foundIndex >= 0 ? [foundIndex] : [],
        code: `const match = arr.find((x) => x > ${threshold}); // returns ${formatArrayValue(found)}`,
        explanation:
          foundIndex >= 0
            ? {
                en: `find() scanned left to right and stopped at the first match: ${formatArrayValue(found)} (index ${foundIndex}).`,
                km: `find() បានស្វែងរកពីឆ្វេងទៅស្តាំ ហើយឈប់នៅធាតុដំបូងដែលត្រូវលក្ខខណ្ឌ៖ ${formatArrayValue(found)} (index ${foundIndex})។`
              }
            : {
                en: `find() checked all elements and found no number > ${threshold}, so it returned undefined.`,
                km: `find() បានពិនិត្យធាតុទាំងអស់ ប៉ុន្តែគ្មានលេខណាធំជាង ${threshold} ទេ ដូច្នេះវាត្រឡប់ undefined។`
              }
      });
    },
    searchValue(rawQuery) {
      const parsed = parseArrayInputValue(rawQuery);
      if (!parsed.ok) {
        return makeError('Enter a value to search.', 'សូមបញ្ចូលតម្លៃដើម្បីស្វែងរក។');
      }
      const before = [...items];
      const matchIndices = [];
      items.forEach((v, i) => {
        if (v === parsed.value) matchIndices.push(i);
      });
      const exists = matchIndices.length > 0;
      const firstIndex = exists ? matchIndices[0] : -1;
      return commit({
        operation: 'search',
        before,
        after: items,
        displayArray: items,
        returnValue: { includes: exists, indexOf: firstIndex },
        mutates: false,
        highlightIndices: matchIndices,
        code: `arr.includes(${formatArrayValue(parsed.value)}); // ${exists}\narr.indexOf(${formatArrayValue(parsed.value)}); // ${firstIndex}`,
        explanation: exists
          ? {
              en: `Found ${formatArrayValue(parsed.value)} at index ${matchIndices.join(', ')}! includes() returns true and indexOf() returns ${firstIndex}.`,
              km: `រកឃើញ ${formatArrayValue(parsed.value)} នៅទីតាំង index ${matchIndices.join(', ')}! includes() ត្រឡប់ true និង indexOf() ត្រឡប់ ${firstIndex}។`
            }
          : {
              en: `${formatArrayValue(parsed.value)} is not in the array. includes() returns false and indexOf() returns -1.`,
              km: `រកមិនឃើញ ${formatArrayValue(parsed.value)} ក្នុង Array ទេ។ includes() ត្រឡប់ false និង indexOf() ត្រឡប់ -1។`
            }
      });
    },
    reset() {
      const before = [...items];
      items = [...seed];
      return commit({
        operation: 'reset',
        before,
        after: items,
        returnValue: items.length,
        mutates: true,
        highlightIndices: [],
        code: `const arr = [${seed.map(formatArrayValue).join(', ')}]; // reset`,
        explanation: {
          en: `Reset array back to its initial ${seed.length} elements and re-synchronized the 3D cubes.`,
          km: `បានកំណត់ Array ត្រឡប់ទៅតម្លៃដើមទាំង ${seed.length} ធាតុ និងធ្វើបច្ចុប្បន្នភាពគូប 3D ឡើងវិញ។`
        }
      });
    }
  };
}

function renderMiniStrip(arr, highlightSet = new Set()) {
  if (!arr || arr.length === 0) {
    return `<span class="array-viz-empty">[] (empty)</span>`;
  }
  return arr
    .map(
      (val, idx) => `
      <span class="array-mini-cell ${highlightSet.has(idx) ? 'is-highlighted' : ''}">
        <span class="array-mini-idx">${idx}</span>
        <span class="array-mini-val">${escapeHtml(formatArrayValue(val))}</span>
      </span>`
    )
    .join('');
}

/**
 * Mounts the interactive Array Visualizer inside a lesson container.
 * Returns { syncFromCode(items), updateLanguage(), destroy() }.
 */
export function mountArrayVisualizer(container, { getLang, onStateChange } = {}) {
  if (!container) return null;

  const engine = createArrayVisualizerEngine();
  let activeTab = 'mutate'; // 'mutate' | 'edit' | 'transform'
  let destroyed = false;

  function notify3D(result) {
    if (typeof onStateChange === 'function') {
      onStateChange({
        items: result.displayArray,
        highlightIndices: result.highlightIndices,
        operation: result.operation
      });
    }
  }

  function render() {
    if (destroyed || !container) return;
    const lang = typeof getLang === 'function' ? getLang() : 'en';
    const currentItems = engine.getItems();
    const res = engine.getLastResult();
    const hlSet = new Set(res.highlightIndices || []);
    const activeDisplay = res.displayArray || currentItems;

    const returnDisplay =
      res.returnValue && typeof res.returnValue === 'object' && !Array.isArray(res.returnValue)
        ? `includes: ${res.returnValue.includes}, indexOf: ${res.returnValue.indexOf}`
        : Array.isArray(res.returnValue)
          ? `[${res.returnValue.map(formatArrayValue).join(', ')}]`
          : formatArrayValue(res.returnValue);

    container.innerHTML = `
      <div class="array-viz-card">
        <div class="array-viz-header">
          <div>
            <div class="lesson-meta-row">
              <h3 class="lesson-block-title">${escapeHtml(t('lessonsUI.arrayVizTitle'))}</h3>
              <span class="pill-tag accent">length: ${currentItems.length}</span>
              <span class="code-chip">${escapeHtml(t('lessonsUI.arrayVizSynced3D'))}</span>
            </div>
            <p class="visual3d-desc">${escapeHtml(t('lessonsUI.arrayVizDesc'))}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" id="array-viz-reset-btn">
            ${escapeHtml(t('lessonsUI.arrayVizReset'))}
          </button>
        </div>

        <!-- Visual Array Cells -->
        <div class="array-viz-stage" aria-live="polite">
          ${
            activeDisplay.length === 0
              ? `<div class="array-viz-empty-box">${escapeHtml(t('lessonsUI.arrayVizEmpty'))}</div>`
              : activeDisplay
                  .map(
                    (val, idx) => `
                <div class="array-cell ${hlSet.has(idx) ? 'is-highlighted' : ''}" data-index="${idx}">
                  <span class="array-cell-index">[${idx}]</span>
                  <span class="array-cell-value">${escapeHtml(formatArrayValue(val))}</span>
                  <span class="array-cell-type">${escapeHtml(typeof val)}</span>
                </div>`
                  )
                  .join('')
          }
        </div>

        <!-- Operation Mode Tabs -->
        <div class="filter-pills array-viz-tabs" role="tablist">
          <button type="button" class="filter-pill ${activeTab === 'mutate' ? 'active' : ''}" data-viz-tab="mutate" role="tab" aria-selected="${activeTab === 'mutate'}">
            ${escapeHtml(t('lessonsUI.arrayVizTabMutate'))}
          </button>
          <button type="button" class="filter-pill ${activeTab === 'edit' ? 'active' : ''}" data-viz-tab="edit" role="tab" aria-selected="${activeTab === 'edit'}">
            ${escapeHtml(t('lessonsUI.arrayVizTabEdit'))}
          </button>
          <button type="button" class="filter-pill ${activeTab === 'transform' ? 'active' : ''}" data-viz-tab="transform" role="tab" aria-selected="${activeTab === 'transform'}">
            ${escapeHtml(t('lessonsUI.arrayVizTabTransform'))}
          </button>
        </div>

        <!-- Controls Panel -->
        <div class="array-viz-controls">
          ${
            activeTab === 'mutate'
              ? `
            <div class="array-viz-input-row">
              <label class="array-viz-field">
                <span>${escapeHtml(t('lessonsUI.arrayVizValueLabel'))}</span>
                <input type="text" id="array-viz-val-input" class="array-viz-input" value="55" placeholder="e.g. 55 or JS" />
              </label>
              <div class="array-viz-btn-group">
                <button type="button" class="btn btn-primary btn-xs" data-viz-action="push">push()</button>
                <button type="button" class="btn btn-secondary btn-xs" data-viz-action="pop">pop()</button>
                <button type="button" class="btn btn-primary btn-xs" data-viz-action="unshift">unshift()</button>
                <button type="button" class="btn btn-secondary btn-xs" data-viz-action="shift">shift()</button>
              </div>
            </div>`
              : activeTab === 'edit'
                ? `
            <div class="array-viz-input-row">
              <label class="array-viz-field">
                <span>${escapeHtml(t('lessonsUI.arrayVizIndexLabel'))}</span>
                <input type="number" id="array-viz-idx-input" class="array-viz-input array-viz-input-sm" value="1" min="0" max="10" />
              </label>
              <label class="array-viz-field">
                <span>${escapeHtml(t('lessonsUI.arrayVizValueLabel'))}</span>
                <input type="text" id="array-viz-edit-val-input" class="array-viz-input" value="99" placeholder="e.g. 99" />
              </label>
              <div class="array-viz-btn-group">
                <button type="button" class="btn btn-primary btn-xs" data-viz-action="addAt">${escapeHtml(t('lessonsUI.arrayVizAddBtn'))}</button>
                <button type="button" class="btn btn-secondary btn-xs" data-viz-action="updateAt">${escapeHtml(t('lessonsUI.arrayVizUpdateBtn'))}</button>
                <button type="button" class="btn btn-ghost btn-xs" data-viz-action="removeAt">${escapeHtml(t('lessonsUI.arrayVizRemoveBtn'))}</button>
              </div>
            </div>`
                : `
            <div class="array-viz-input-row">
              <label class="array-viz-field">
                <span>${escapeHtml(t('lessonsUI.arrayVizParamLabel'))}</span>
                <input type="text" id="array-viz-param-input" class="array-viz-input array-viz-input-sm" value="20" placeholder="20" />
              </label>
              <div class="array-viz-btn-group">
                <button type="button" class="btn btn-primary btn-xs" data-viz-action="mapDouble">map(x * 2)</button>
                <button type="button" class="btn btn-primary btn-xs" data-viz-action="mapPlus5">map(x + 5)</button>
                <button type="button" class="btn btn-secondary btn-xs" data-viz-action="filter">filter(x &gt;= N)</button>
                <button type="button" class="btn btn-secondary btn-xs" data-viz-action="find">find(x &gt; N)</button>
                <button type="button" class="btn btn-ghost btn-xs" data-viz-action="search">${escapeHtml(t('lessonsUI.arrayVizSearchBtn'))}</button>
              </div>
            </div>`
          }
        </div>

        ${
          res.error
            ? `<div class="array-viz-error" role="alert">${escapeHtml(res.error[lang] || res.error.en)}</div>`
            : ''
        }

        <!-- Before / After Comparison -->
        <div class="array-viz-compare">
          <div class="array-compare-box">
            <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizBefore'))}</span>
            <div class="array-mini-strip">${renderMiniStrip(res.before)}</div>
          </div>
          <div class="array-compare-box">
            <div class="array-compare-head">
              <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizAfter'))}</span>
              <span class="array-mut-badge ${res.mutates ? 'is-mutating' : 'is-pure'}">
                ${escapeHtml(res.mutates ? t('lessonsUI.arrayVizMutates') : t('lessonsUI.arrayVizNonMutating'))}
              </span>
            </div>
            <div class="array-mini-strip">${renderMiniStrip(res.after, hlSet)}</div>
          </div>
        </div>

        <!-- Live JS Code + Explanation -->
        <div class="array-viz-footer">
          <div class="array-viz-code-block">
            <div class="array-compare-head">
              <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizLiveCode'))}</span>
              <span class="mono-meta">${escapeHtml(t('lessonsUI.arrayVizReturn'))}: <strong>${escapeHtml(returnDisplay)}</strong></span>
            </div>
            <pre class="syntax-box"><code>${highlightJavaScript(res.code)}</code></pre>
          </div>
          <p class="array-viz-explanation">${escapeHtml(res.explanation[lang] || res.explanation.en)}</p>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    const resetBtn = container.querySelector('#array-viz-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const res = engine.reset();
        render();
        notify3D(res);
      });
    }

    container.querySelectorAll('[data-viz-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeTab = tabBtn.dataset.vizTab;
        render();
      });
    });

    container.querySelectorAll('[data-viz-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.vizAction;
        let res = null;
        if (action === 'push') {
          res = engine.push(container.querySelector('#array-viz-val-input')?.value);
        } else if (action === 'pop') {
          res = engine.pop();
        } else if (action === 'unshift') {
          res = engine.unshift(container.querySelector('#array-viz-val-input')?.value);
        } else if (action === 'shift') {
          res = engine.shift();
        } else if (action === 'addAt') {
          res = engine.addAt(
            container.querySelector('#array-viz-idx-input')?.value,
            container.querySelector('#array-viz-edit-val-input')?.value
          );
        } else if (action === 'updateAt') {
          res = engine.updateAt(
            container.querySelector('#array-viz-idx-input')?.value,
            container.querySelector('#array-viz-edit-val-input')?.value
          );
        } else if (action === 'removeAt') {
          res = engine.removeAt(container.querySelector('#array-viz-idx-input')?.value);
        } else if (action === 'mapDouble') {
          res = engine.runMap('double');
        } else if (action === 'mapPlus5') {
          res = engine.runMap('plus5');
        } else if (action === 'filter') {
          res = engine.runFilter(container.querySelector('#array-viz-param-input')?.value);
        } else if (action === 'find') {
          res = engine.runFind(container.querySelector('#array-viz-param-input')?.value);
        } else if (action === 'search') {
          res = engine.searchValue(container.querySelector('#array-viz-param-input')?.value);
        }
        render();
        if (res && !res.error) {
          notify3D(res);
        }
      });
    });
  }

  render();

  return {
    getEngine() {
      return engine;
    },
    syncFromCode(items) {
      if (destroyed) return;
      engine.syncExternal(items);
      render();
    },
    updateLanguage() {
      if (!destroyed) render();
    },
    destroy() {
      destroyed = true;
      if (container) container.innerHTML = '';
    }
  };
}
