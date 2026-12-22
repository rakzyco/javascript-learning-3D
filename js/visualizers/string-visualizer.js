/**
 * Interactive String Visualizer (Phase 3C — Milestone 3C.1)
 *
 * Exports:
 *  - DEFAULT_STRING_VALUE
 *  - formatStringDisplay(val)
 *  - createStringVisualizerEngine(initialText)  (pure state machine, testable in Node.js)
 *  - mountStringVisualizer(container, { getLang, onStateChange })
 */

import { t } from '../language.js';
import { highlightJavaScript } from '../highlighter.js';

export const DEFAULT_STRING_VALUE = '  JS3D Studio  ';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatStringDisplay(val) {
  if (Array.isArray(val)) return JSON.stringify(val);
  if (typeof val === 'string') return JSON.stringify(val);
  if (val === undefined) return 'undefined';
  if (val === null) return 'null';
  return String(val);
}

function rangeIndices(start, end) {
  const out = [];
  for (let i = start; i < end; i += 1) out.push(i);
  return out;
}

/**
 * Pure state engine for the String Visualizer.
 * Keeps all string inspections, searches, slices, transforms, splits, Before/After snapshots,
 * live JS snippets, and bilingual explanations deterministic and unit-testable.
 */
export function createStringVisualizerEngine(initialText = DEFAULT_STRING_VALUE) {
  const seed = String(initialText);
  let text = seed;
  let lastResult = {
    operation: 'init',
    before: seed,
    after: seed,
    displayText: seed,
    returnValue: seed.length,
    splitParts: null,
    mutates: false,
    highlightIndices: [],
    code: `let text = ${JSON.stringify(seed)};\nconsole.log(text.length); // ${seed.length}`,
    explanation: {
      en: `String initialized with ${seed.length} characters (indices 0 to ${Math.max(seed.length - 1, 0)}). Click any character box or run a String method below to see live results and 3D blocks update.`,
      km: `បានបង្កើត String ដំបូងដែលមាន ${seed.length} តួអក្សរ (លេខរៀង 0 ដល់ ${Math.max(seed.length - 1, 0)})។ ចុចលើប្រអប់តួអក្សរណាមួយ ឬសាកល្បង Method ខាងក្រោម ដើម្បីមើលលទ្ធផល និងដុំ 3D ប្តូរភ្លាមៗ។`
    },
    error: null
  };

  function makeError(en, km, code = '') {
    lastResult = {
      ...lastResult,
      operation: 'error',
      before: text,
      after: text,
      displayText: text,
      splitParts: null,
      highlightIndices: [],
      code: code || lastResult.code,
      error: { en, km }
    };
    return lastResult;
  }

  function commit({
    operation,
    before,
    after,
    displayText = after,
    returnValue,
    splitParts = null,
    highlightIndices = [],
    code,
    explanation
  }) {
    lastResult = {
      operation,
      before,
      after,
      displayText,
      returnValue,
      splitParts: Array.isArray(splitParts) ? [...splitParts] : null,
      mutates: false,
      highlightIndices: [...highlightIndices],
      code,
      explanation,
      error: null
    };
    return lastResult;
  }

  return {
    getText() {
      return text;
    },
    getLastResult() {
      return lastResult;
    },
    syncExternal(newText, highlightIndices = []) {
      const cleaned = String(newText ?? '').slice(0, 60);
      const before = text;
      text = cleaned;
      const validHl = Array.isArray(highlightIndices)
        ? highlightIndices.filter((n) => Number.isInteger(n) && n >= 0 && n < text.length)
        : [];
      return commit({
        operation: 'sync',
        before,
        after: text,
        returnValue: text.length,
        highlightIndices: validHl.length > 0 ? validHl : rangeIndices(0, Math.min(text.length, 16)),
        code: `// Synced from code editor\nlet text = ${JSON.stringify(text)}; // length: ${text.length}`,
        explanation: {
          en: `Synchronized string (${text.length} characters) from the Lesson Sandbox into both the String Visualizer and 3D character blocks.`,
          km: `បានភ្ជាប់ String (${text.length} តួអក្សរ) ពីប្រអប់កូដ ទៅកាន់ទាំង String Visualizer 2D និងដុំតួអក្សរ 3D។`
        }
      });
    },
    setText(rawText) {
      const next = String(rawText ?? '');
      if (next.length > 60) {
        return makeError(
          'Please keep the visualizer string at 60 characters or fewer so every character block stays readable.',
          'សូមដាក់អក្សរត្រឹម 60 តួអក្សរ ឬតិចជាងនេះ ដើម្បីងាយមើលប្រអប់តួអក្សរនីមួយៗ។'
        );
      }
      const before = text;
      text = next;
      return commit({
        operation: 'setText',
        before,
        after: text,
        returnValue: text.length,
        highlightIndices: rangeIndices(0, Math.min(text.length, 16)),
        code: `text = ${JSON.stringify(text)};\nconsole.log(text.length); // ${text.length}`,
        explanation: {
          en: `Updated working string to ${JSON.stringify(text)} (${text.length} characters, including spaces).`,
          km: `បានប្តូរ String បច្ចុប្បន្នទៅជា ${JSON.stringify(text)} (${text.length} តួអក្សរ រួមទាំងដកឃ្លា)។`
        }
      });
    },
    selectIndex(rawIdx) {
      const idx = Number(rawIdx);
      if (!Number.isInteger(idx)) {
        return makeError(
          'Enter a whole integer index (e.g. 0, 2, or -1).',
          'សូមបញ្ចូលលេខរៀងជាចំនួនគត់ (ឧ. 0, 2 ឬ -1)។'
        );
      }
      if (text.length === 0) {
        return makeError(
          'The string is empty (length 0), so there are no characters to select.',
          'String ទទេ (ប្រវែង 0) ដូច្នេះគ្មានតួអក្សរសម្រាប់ជ្រើសរើសទេ។'
        );
      }
      const resolved = idx < 0 ? text.length + idx : idx;
      if (resolved < 0 || resolved >= text.length) {
        return makeError(
          `Index ${idx} is out of range for length ${text.length} (valid: 0..${text.length - 1} or -${text.length}..-1).`,
          `លេខរៀង ${idx} លើសដែនកំណត់សម្រាប់ប្រវែង ${text.length} (អាចប្រើ 0..${text.length - 1} ឬ -${text.length}..-1)។`,
          `text.at(${idx}); // undefined`
        );
      }
      const ch = text.at(idx);
      const charAtVal = idx >= 0 ? text.charAt(idx) : '';
      return commit({
        operation: 'selectIndex',
        before: text,
        after: text,
        returnValue: ch,
        highlightIndices: [resolved],
        code: `const ch = text.at(${idx}); // ${JSON.stringify(ch)}\n// text.charAt(${idx}) -> ${JSON.stringify(charAtVal)}`,
        explanation: {
          en: `text.at(${idx}) reads character ${JSON.stringify(ch)} at index ${resolved}. Notice at() supports negative indices from the end, while charAt(${idx}) returns ${JSON.stringify(charAtVal)}.`,
          km: `text.at(${idx}) អានបានតួអក្សរ ${JSON.stringify(ch)} នៅលេខរៀង ${resolved}។ at() គាំទ្រលេខអវិជ្ជមានពីខាងចុង ចំណែក charAt(${idx}) ត្រឡប់ ${JSON.stringify(charAtVal)}។`
        }
      });
    },
    searchIncludes(rawQuery) {
      const q = String(rawQuery ?? '');
      if (q.length === 0) {
        return makeError(
          'Enter a search keyword to test includes().',
          'សូមបញ្ចូលពាក្យស្វែងរក ដើម្បីសាកល្បង includes()។'
        );
      }
      const found = text.includes(q);
      const pos = text.indexOf(q);
      const hl = found ? rangeIndices(pos, pos + q.length) : [];
      return commit({
        operation: 'includes',
        before: text,
        after: text,
        returnValue: found,
        highlightIndices: hl,
        code: `const found = text.includes(${JSON.stringify(q)}); // ${found}\n// text.indexOf(${JSON.stringify(q)}) -> ${pos}`,
        explanation: found
          ? {
              en: `includes(${JSON.stringify(q)}) returned true! Matched starting at index ${pos} (case-sensitive).`,
              km: `includes(${JSON.stringify(q)}) ត្រឡប់ true! រកឃើញចាប់ផ្តើមពីលេខរៀង ${pos} (ប្រកាន់អក្សរធំ-តូច)។`
            }
          : {
              en: `includes(${JSON.stringify(q)}) returned false. Remember JavaScript string search is case-sensitive.`,
              km: `includes(${JSON.stringify(q)}) ត្រឡប់ false។ សូមចាំថាការស្វែងរកក្នុង JavaScript ប្រកាន់អក្សរធំ និងអក្សរតូច។`
            }
      });
    },
    checkStartsWith(rawPrefix) {
      const prefix = String(rawPrefix ?? '');
      if (prefix.length === 0) {
        return makeError(
          'Enter text to test with startsWith().',
          'សូមបញ្ចូលអក្សរ ដើម្បីសាកល្បង startsWith()។'
        );
      }
      const matches = text.startsWith(prefix);
      const hl = matches ? rangeIndices(0, prefix.length) : [];
      return commit({
        operation: 'startsWith',
        before: text,
        after: text,
        returnValue: matches,
        highlightIndices: hl,
        code: `const ok = text.startsWith(${JSON.stringify(prefix)}); // ${matches}`,
        explanation: matches
          ? {
              en: `startsWith(${JSON.stringify(prefix)}) returned true because the string begins with ${JSON.stringify(prefix)}.`,
              km: `startsWith(${JSON.stringify(prefix)}) ត្រឡប់ true ព្រោះ String ចាប់ផ្តើមដោយ ${JSON.stringify(prefix)}។`
            }
          : {
              en: `startsWith(${JSON.stringify(prefix)}) returned false. Check leading spaces or letter casing!`,
              km: `startsWith(${JSON.stringify(prefix)}) ត្រឡប់ false។ សូមពិនិត្យដកឃ្លាខាងដើម ឬអក្សរធំ-តូច!`
            }
      });
    },
    checkEndsWith(rawSuffix) {
      const suffix = String(rawSuffix ?? '');
      if (suffix.length === 0) {
        return makeError(
          'Enter text to test with endsWith().',
          'សូមបញ្ចូលអក្សរ ដើម្បីសាកល្បង endsWith()។'
        );
      }
      const matches = text.endsWith(suffix);
      const hl = matches ? rangeIndices(text.length - suffix.length, text.length) : [];
      return commit({
        operation: 'endsWith',
        before: text,
        after: text,
        returnValue: matches,
        highlightIndices: hl,
        code: `const ok = text.endsWith(${JSON.stringify(suffix)}); // ${matches}`,
        explanation: matches
          ? {
              en: `endsWith(${JSON.stringify(suffix)}) returned true because the string ends with ${JSON.stringify(suffix)}.`,
              km: `endsWith(${JSON.stringify(suffix)}) ត្រឡប់ true ព្រោះ String បញ្ចប់ដោយ ${JSON.stringify(suffix)}។`
            }
          : {
              en: `endsWith(${JSON.stringify(suffix)}) returned false. Check trailing spaces or letter casing!`,
              km: `endsWith(${JSON.stringify(suffix)}) ត្រឡប់ false។ សូមពិនិត្យដកឃ្លាខាងចុង ឬអក្សរធំ-តូច!`
            }
      });
    },
    sliceText(rawStart, rawEnd) {
      const start = Number(rawStart);
      const hasEnd = rawEnd !== '' && rawEnd !== null && rawEnd !== undefined;
      const end = hasEnd ? Number(rawEnd) : undefined;
      if (!Number.isInteger(start) || (hasEnd && !Number.isInteger(end))) {
        return makeError(
          'Enter whole integers for slice(start, end). Leave end empty to slice to the end.',
          'សូមបញ្ចូលចំនួនគត់សម្រាប់ slice(start, end)។ ទុក end ទទេដើម្បីកាត់ដល់ចុង String។'
        );
      }
      const sliced = hasEnd ? text.slice(start, end) : text.slice(start);
      const normStart = start < 0 ? Math.max(text.length + start, 0) : Math.min(start, text.length);
      const normEnd = !hasEnd
        ? text.length
        : end < 0
          ? Math.max(text.length + end, 0)
          : Math.min(end, text.length);
      const hl = normEnd > normStart ? rangeIndices(normStart, normEnd) : [];
      const argsStr = hasEnd ? `${start}, ${end}` : `${start}`;
      return commit({
        operation: 'slice',
        before: text,
        after: text,
        displayText: text,
        returnValue: sliced,
        highlightIndices: hl,
        code: `const part = text.slice(${argsStr}); // ${JSON.stringify(sliced)}`,
        explanation: {
          en: `slice(${argsStr}) extracted ${JSON.stringify(sliced)} (end index is excluded) without changing the original string.`,
          km: `slice(${argsStr}) កាត់យកបាន ${JSON.stringify(sliced)} (មិនរាប់បញ្ចូលលេខរៀងចុងក្រោយ) ដោយមិនកែ String ដើមឡើយ។`
        }
      });
    },
    substringText(rawStart, rawEnd) {
      const start = Number(rawStart);
      const hasEnd = rawEnd !== '' && rawEnd !== null && rawEnd !== undefined;
      const end = hasEnd ? Number(rawEnd) : undefined;
      if (!Number.isInteger(start) || (hasEnd && !Number.isInteger(end))) {
        return makeError(
          'Enter whole integers for substring(start, end).',
          'សូមបញ្ចូលចំនួនគត់សម្រាប់ substring(start, end)។'
        );
      }
      const extracted = hasEnd ? text.substring(start, end) : text.substring(start);
      let s = Math.min(Math.max(start, 0), text.length);
      let e = hasEnd ? Math.min(Math.max(end, 0), text.length) : text.length;
      if (s > e) [s, e] = [e, s];
      const hl = e > s ? rangeIndices(s, e) : [];
      const argsStr = hasEnd ? `${start}, ${end}` : `${start}`;
      return commit({
        operation: 'substring',
        before: text,
        after: text,
        displayText: text,
        returnValue: extracted,
        highlightIndices: hl,
        code: `const part = text.substring(${argsStr}); // ${JSON.stringify(extracted)}`,
        explanation: {
          en: `substring(${argsStr}) returned ${JSON.stringify(extracted)}. Unlike slice(), substring() clamps negative values to 0 and swaps start/end if start > end.`,
          km: `substring(${argsStr}) ត្រឡប់ ${JSON.stringify(extracted)}។ ខុសពី slice() ត្រង់ថា substring() បម្លែងលេខអវិជ្ជមានទៅ 0 ហើយប្តូរទីតាំង start/end បើ start > end។`
        }
      });
    },
    toUpperCase() {
      const before = text;
      const next = text.toUpperCase();
      text = next;
      return commit({
        operation: 'toUpperCase',
        before,
        after: next,
        returnValue: next,
        highlightIndices: rangeIndices(0, Math.min(next.length, 16)),
        code: `text = text.toUpperCase(); // ${JSON.stringify(next)}`,
        explanation: {
          en: `toUpperCase() returned a new uppercase string ${JSON.stringify(next)}. Because strings are immutable, we reassigned text to store the new result.`,
          km: `toUpperCase() បង្កើត String អក្សរធំថ្មី ${JSON.stringify(next)}។ ដោយសារ String មិនអាចកែផ្ទាល់ (Immutable) យើងផ្តល់តម្លៃថ្មីនេះទៅឱ្យអថេរ text។`
        }
      });
    },
    toLowerCase() {
      const before = text;
      const next = text.toLowerCase();
      text = next;
      return commit({
        operation: 'toLowerCase',
        before,
        after: next,
        returnValue: next,
        highlightIndices: rangeIndices(0, Math.min(next.length, 16)),
        code: `text = text.toLowerCase(); // ${JSON.stringify(next)}`,
        explanation: {
          en: `toLowerCase() returned a new lowercase string ${JSON.stringify(next)} — ideal for normalizing usernames and case-insensitive searches.`,
          km: `toLowerCase() បង្កើត String អក្សរតូចថ្មី ${JSON.stringify(next)} — ល្អបំផុតសម្រាប់រៀបចំ Username និងការស្វែងរកមិនប្រកាន់អក្សរធំ-តូច។`
        }
      });
    },
    trim() {
      const before = text;
      const next = text.trim();
      const removed = before.length - next.length;
      text = next;
      return commit({
        operation: 'trim',
        before,
        after: next,
        returnValue: next,
        highlightIndices: rangeIndices(0, Math.min(next.length, 16)),
        code: `text = text.trim(); // ${JSON.stringify(next)}`,
        explanation: {
          en: `trim() removed ${removed} leading/trailing whitespace character(s) and returned a new string of length ${next.length}. Inner spaces stay untouched.`,
          km: `trim() បានលុបដកឃ្លាខាងដើម និងខាងចុងចំនួន ${removed} តួអក្សរ ហើយត្រឡប់ String ថ្មីប្រវែង ${next.length}។ ដកឃ្លាខាងក្នុងមិនត្រូវបានលុបទេ។`
        }
      });
    },
    replace(rawFind, rawReplacement) {
      const find = String(rawFind ?? '');
      const replacement = String(rawReplacement ?? '');
      if (find.length === 0) {
        return makeError(
          'Enter text to find before clicking replace().',
          'សូមបញ្ចូលពាក្យដែលត្រូវរក មុនពេលចុច replace()។'
        );
      }
      const before = text;
      const pos = before.indexOf(find);
      const next = before.replace(find, replacement);
      text = next;
      const hl = pos >= 0 && replacement.length > 0 ? rangeIndices(pos, pos + replacement.length) : [];
      return commit({
        operation: 'replace',
        before,
        after: next,
        returnValue: next,
        highlightIndices: hl,
        code: `text = text.replace(${JSON.stringify(find)}, ${JSON.stringify(replacement)});\n// ${JSON.stringify(next)}`,
        explanation: pos >= 0
          ? {
              en: `replace() replaced ONLY the first match of ${JSON.stringify(find)} with ${JSON.stringify(replacement)} and returned a new string.`,
              km: `replace() បានជំនួសតែពាក្យ ${JSON.stringify(find)} ដំបូងគេប៉ុណ្ណោះដោយ ${JSON.stringify(replacement)} ហើយត្រឡប់ String ថ្មី។`
            }
          : {
              en: `No match found for ${JSON.stringify(find)}, so replace() returned the original string unchanged.`,
              km: `រកមិនឃើញពាក្យ ${JSON.stringify(find)} ទេ ដូច្នេះ replace() ត្រឡប់ String ដើមដដែល។`
            }
      });
    },
    replaceAll(rawFind, rawReplacement) {
      const find = String(rawFind ?? '');
      const replacement = String(rawReplacement ?? '');
      if (find.length === 0) {
        return makeError(
          'Enter text to find before clicking replaceAll().',
          'សូមបញ្ចូលពាក្យដែលត្រូវរក មុនពេលចុច replaceAll()។'
        );
      }
      const before = text;
      const next = before.replaceAll(find, replacement);
      const changed = next !== before;
      text = next;
      return commit({
        operation: 'replaceAll',
        before,
        after: next,
        returnValue: next,
        highlightIndices: changed ? rangeIndices(0, Math.min(next.length, 16)) : [],
        code: `text = text.replaceAll(${JSON.stringify(find)}, ${JSON.stringify(replacement)});\n// ${JSON.stringify(next)}`,
        explanation: changed
          ? {
              en: `replaceAll() replaced every occurrence of ${JSON.stringify(find)} with ${JSON.stringify(replacement)}.`,
              km: `replaceAll() បានជំនួសរាល់ពាក្យ ${JSON.stringify(find)} ទាំងអស់ដោយ ${JSON.stringify(replacement)}។`
            }
          : {
              en: `No matches found for ${JSON.stringify(find)}, so replaceAll() returned the string unchanged.`,
              km: `រកមិនឃើញពាក្យ ${JSON.stringify(find)} ទេ ដូច្នេះ replaceAll() ត្រឡប់ String ដើមដដែល។`
            }
      });
    },
    split(rawSep) {
      const sep = String(rawSep ?? '');
      const parts = text.split(sep);
      const hl = [];
      if (sep.length > 0) {
        let pos = text.indexOf(sep);
        while (pos !== -1) {
          for (let i = pos; i < pos + sep.length; i += 1) hl.push(i);
          pos = text.indexOf(sep, pos + sep.length);
        }
      } else {
        for (let i = 0; i < Math.min(text.length, 16); i += 1) hl.push(i);
      }
      return commit({
        operation: 'split',
        before: text,
        after: text,
        returnValue: parts,
        splitParts: parts,
        highlightIndices: hl,
        code: `const parts = text.split(${JSON.stringify(sep)});\n// ${JSON.stringify(parts)} (length: ${parts.length})`,
        explanation: {
          en: `split(${JSON.stringify(sep)}) converted the string into an Array of ${parts.length} item(s) without modifying the original string.`,
          km: `split(${JSON.stringify(sep)}) បានបំបែក String ទៅជា Array ចំនួន ${parts.length} ធាតុ ដោយមិនកែប្រែ String ដើមឡើយ។`
        }
      });
    },
    reset() {
      const before = text;
      text = seed;
      return commit({
        operation: 'reset',
        before,
        after: text,
        returnValue: text.length,
        highlightIndices: [],
        code: `text = ${JSON.stringify(seed)};`,
        explanation: {
          en: `Reset string back to default ${JSON.stringify(seed)} (${seed.length} characters, notice the leading and trailing spaces!).`,
          km: `បានកំណត់ String ត្រឡប់ទៅលំនាំដើម ${JSON.stringify(seed)} (${seed.length} តួអក្សរ — សង្កេតមើលដកឃ្លាខាងដើម និងខាងចុង!)។`
        }
      });
    }
  };
}

/**
 * Mounts the interactive String Visualizer UI into a host container.
 */
export function mountStringVisualizer(container, { getLang, onStateChange } = {}) {
  if (!container) return { destroy() {}, refresh() {}, updateLanguage() {}, syncFromCode() {} };

  const engine = createStringVisualizerEngine(DEFAULT_STRING_VALUE);
  let destroyed = false;

  function lang() {
    return typeof getLang === 'function' ? getLang() : 'en';
  }

  function emit3D(res) {
    if (typeof onStateChange === 'function') {
      onStateChange({
        text: res.displayText,
        highlightIndices: res.highlightIndices,
        operation: res.operation
      });
    }
  }

  function render() {
    if (destroyed || !container) return;
    const res = engine.getLastResult();
    const curLang = lang();
    const chars = [...res.displayText];
    const hlSet = new Set(res.highlightIndices);

    const charBoxesHtml =
      chars.length === 0
        ? `<div class="arr-viz-empty">${escapeHtml(t('strViz.emptyState'))}</div>`
        : chars
            .map((ch, idx) => {
              const isSpace = ch === ' ';
              const displayCh = isSpace ? '␣' : ch;
              const isHl = hlSet.has(idx);
              return `
                <button
                  type="button"
                  class="str-viz-char-box ${isHl ? 'highlighted' : ''} ${isSpace ? 'is-space' : ''}"
                  data-str-char-index="${idx}"
                  title="index ${idx}: ${escapeHtml(JSON.stringify(ch))}"
                >
                  <span class="str-viz-char-val">${escapeHtml(displayCh)}</span>
                  <span class="str-viz-char-idx">[${idx}]</span>
                </button>
              `;
            })
            .join('');

    const splitHtml = Array.isArray(res.splitParts)
      ? `
        <div class="str-viz-split-preview">
          <span class="mono-meta">${escapeHtml(t('strViz.splitResultLabel'))} (${res.splitParts.length})</span>
          <div class="str-viz-split-chips">
            ${res.splitParts
              .map(
                (part, i) => `
              <span class="str-viz-split-chip">
                <span class="str-viz-split-idx">[${i}]</span>
                <span>${escapeHtml(JSON.stringify(part))}</span>
              </span>`
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    const errorHtml = res.error
      ? `<div class="arr-viz-error" role="alert">${escapeHtml(res.error[curLang] || res.error.en)}</div>`
      : '';

    container.innerHTML = `
      <div class="arr-viz-shell str-viz-shell">
        <div class="arr-viz-header">
          <div>
            <div class="lesson-meta-row">
              <h3 class="lesson-block-title">${escapeHtml(t('strViz.title'))}</h3>
              <span class="pill-tag accent">length: ${chars.length}</span>
              <span class="pill-tag success">${escapeHtml(t('strViz.immutableBadge'))}</span>
            </div>
            <p class="visual3d-desc">${escapeHtml(t('strViz.subtitle'))}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" id="str-viz-reset-btn">
            ${escapeHtml(t('strViz.resetBtn'))}
          </button>
        </div>

        <!-- Character Index Strip -->
        <div class="str-viz-strip-wrap">
          <div class="str-viz-strip-meta">
            <span class="mono-meta">${escapeHtml(t('strViz.charStripLabel'))}</span>
            <span class="mono-meta">${escapeHtml(t('strViz.spaceLegend'))}</span>
          </div>
          <div class="str-viz-char-strip" role="list" aria-label="${escapeHtml(t('strViz.charStripLabel'))}">
            ${charBoxesHtml}
          </div>
          ${splitHtml}
        </div>

        ${errorHtml}

        <!-- Controls Grid -->
        <div class="arr-viz-controls-grid">
          <!-- 1. Set String & Index Lookup -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('strViz.groupInput'))}</span>
            <div class="arr-viz-input-row">
              <input type="text" id="str-viz-text-input" class="arr-viz-input" value="${escapeHtml(engine.getText())}" maxlength="60" placeholder="${escapeHtml(t('strViz.textPlaceholder'))}">
              <button type="button" class="btn btn-primary btn-xs" id="str-viz-set-btn">${escapeHtml(t('strViz.setBtn'))}</button>
            </div>
            <div class="arr-viz-input-row">
              <input type="number" id="str-viz-index-input" class="arr-viz-input arr-viz-input-sm" value="2" placeholder="${escapeHtml(t('strViz.indexPlaceholder'))}">
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-select-idx-btn">at() / charAt()</button>
            </div>
          </div>

          <!-- 2. Search Methods -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('strViz.groupSearch'))}</span>
            <div class="arr-viz-input-row">
              <input type="text" id="str-viz-search-input" class="arr-viz-input" value="JS3D" placeholder="${escapeHtml(t('strViz.searchPlaceholder'))}">
            </div>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-includes-btn">includes()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-starts-btn">startsWith()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-ends-btn">endsWith()</button>
            </div>
          </div>

          <!-- 3. Slice & Substring -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('strViz.groupExtract'))}</span>
            <div class="arr-viz-input-row">
              <input type="number" id="str-viz-start-input" class="arr-viz-input arr-viz-input-sm" value="2" placeholder="start">
              <input type="number" id="str-viz-end-input" class="arr-viz-input arr-viz-input-sm" value="6" placeholder="end">
            </div>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-slice-btn">slice()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-substring-btn">substring()</button>
            </div>
          </div>

          <!-- 4. Case & Trim -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('strViz.groupTransform'))}</span>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-upper-btn">toUpperCase()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-lower-btn">toLowerCase()</button>
              <button type="button" class="btn btn-primary btn-xs" id="str-viz-trim-btn">trim()</button>
            </div>
          </div>

          <!-- 5. Replace & ReplaceAll -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('strViz.groupReplace'))}</span>
            <div class="arr-viz-input-row">
              <input type="text" id="str-viz-find-input" class="arr-viz-input" value="Studio" placeholder="${escapeHtml(t('strViz.findPlaceholder'))}">
              <input type="text" id="str-viz-repl-input" class="arr-viz-input" value="3D Lab" placeholder="${escapeHtml(t('strViz.replacePlaceholder'))}">
            </div>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-replace-btn">replace()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-replaceall-btn">replaceAll()</button>
            </div>
          </div>

          <!-- 6. Split -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('strViz.groupSplit'))}</span>
            <div class="arr-viz-input-row">
              <input type="text" id="str-viz-split-input" class="arr-viz-input" value=" " placeholder="${escapeHtml(t('strViz.splitPlaceholder'))}">
              <button type="button" class="btn btn-secondary btn-xs" id="str-viz-split-btn">split()</button>
            </div>
          </div>
        </div>

        <!-- Before / After + Return Value + Live JS Code -->
        <div class="arr-viz-telemetry">
          <div class="arr-viz-diff-row">
            <div class="arr-viz-diff-card">
              <span class="mono-meta">${escapeHtml(t('strViz.beforeLabel'))}</span>
              <code>${escapeHtml(JSON.stringify(res.before))}</code>
            </div>
            <div class="arr-viz-diff-card">
              <span class="mono-meta">${escapeHtml(t('strViz.afterLabel'))}</span>
              <code>${escapeHtml(JSON.stringify(res.after))}</code>
            </div>
            <div class="arr-viz-diff-card">
              <span class="mono-meta">${escapeHtml(t('strViz.returnValueLabel'))}</span>
              <code>${escapeHtml(formatStringDisplay(res.returnValue))}</code>
            </div>
          </div>

          <div class="arr-viz-code-card">
            <span class="mono-meta">${escapeHtml(t('strViz.liveCodeLabel'))}</span>
            <pre class="syntax-box"><code>${highlightJavaScript(res.code)}</code></pre>
            <p class="arr-viz-explain">${escapeHtml(res.explanation[curLang] || res.explanation.en)}</p>
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function runAndUpdate(fn) {
    const res = fn();
    render();
    if (!res.error) emit3D(res);
  }

  function bindEvents() {
    container.querySelectorAll('[data-str-char-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.strCharIndex);
        runAndUpdate(() => engine.selectIndex(idx));
      });
    });

    container.querySelector('#str-viz-reset-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.reset());
    });

    container.querySelector('#str-viz-set-btn')?.addEventListener('click', () => {
      const val = container.querySelector('#str-viz-text-input')?.value ?? '';
      runAndUpdate(() => engine.setText(val));
    });

    container.querySelector('#str-viz-select-idx-btn')?.addEventListener('click', () => {
      const val = container.querySelector('#str-viz-index-input')?.value ?? '0';
      runAndUpdate(() => engine.selectIndex(val));
    });

    container.querySelector('#str-viz-includes-btn')?.addEventListener('click', () => {
      const q = container.querySelector('#str-viz-search-input')?.value ?? '';
      runAndUpdate(() => engine.searchIncludes(q));
    });

    container.querySelector('#str-viz-starts-btn')?.addEventListener('click', () => {
      const q = container.querySelector('#str-viz-search-input')?.value ?? '';
      runAndUpdate(() => engine.checkStartsWith(q));
    });

    container.querySelector('#str-viz-ends-btn')?.addEventListener('click', () => {
      const q = container.querySelector('#str-viz-search-input')?.value ?? '';
      runAndUpdate(() => engine.checkEndsWith(q));
    });

    container.querySelector('#str-viz-slice-btn')?.addEventListener('click', () => {
      const s = container.querySelector('#str-viz-start-input')?.value ?? '0';
      const e = container.querySelector('#str-viz-end-input')?.value ?? '';
      runAndUpdate(() => engine.sliceText(s, e));
    });

    container.querySelector('#str-viz-substring-btn')?.addEventListener('click', () => {
      const s = container.querySelector('#str-viz-start-input')?.value ?? '0';
      const e = container.querySelector('#str-viz-end-input')?.value ?? '';
      runAndUpdate(() => engine.substringText(s, e));
    });

    container.querySelector('#str-viz-upper-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.toUpperCase());
    });

    container.querySelector('#str-viz-lower-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.toLowerCase());
    });

    container.querySelector('#str-viz-trim-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.trim());
    });

    container.querySelector('#str-viz-replace-btn')?.addEventListener('click', () => {
      const find = container.querySelector('#str-viz-find-input')?.value ?? '';
      const repl = container.querySelector('#str-viz-repl-input')?.value ?? '';
      runAndUpdate(() => engine.replace(find, repl));
    });

    container.querySelector('#str-viz-replaceall-btn')?.addEventListener('click', () => {
      const find = container.querySelector('#str-viz-find-input')?.value ?? '';
      const repl = container.querySelector('#str-viz-repl-input')?.value ?? '';
      runAndUpdate(() => engine.replaceAll(find, repl));
    });

    container.querySelector('#str-viz-split-btn')?.addEventListener('click', () => {
      const sep = container.querySelector('#str-viz-split-input')?.value ?? ' ';
      runAndUpdate(() => engine.split(sep));
    });
  }

  render();
  emit3D(engine.getLastResult());

  return {
    refresh() {
      render();
    },
    updateLanguage() {
      render();
    },
    syncFromCode(newText, highlightIndices = []) {
      const res = engine.syncExternal(newText, highlightIndices);
      render();
      emit3D(res);
    },
    destroy() {
      destroyed = true;
      if (container) container.innerHTML = '';
    }
  };
}
