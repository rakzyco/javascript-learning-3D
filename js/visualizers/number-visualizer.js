/**
 * Interactive Number & Math Visualizer (Phase 3C — Milestone 3C.2)
 *
 * Exports:
 *  - DEFAULT_NUMBER_VALUE
 *  - formatNumberValue(val)
 *  - createNumberVisualizerEngine(initialValue)  (pure state machine, testable in Node.js)
 *  - mountNumberVisualizer(container, { getLang, onStateChange })
 */

import { t } from '../language.js';
import { highlightJavaScript } from '../highlighter.js';

export const DEFAULT_NUMBER_VALUE = 12.68;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatNumberValue(val) {
  if (typeof val === 'string') return JSON.stringify(val);
  if (typeof val === 'boolean') return String(val);
  if (Number.isNaN(val)) return 'NaN';
  if (val === Infinity) return 'Infinity';
  if (val === -Infinity) return '-Infinity';
  if (typeof val === 'number') {
    return Number.isInteger(val) ? String(val) : String(Number(val.toFixed(6)));
  }
  return String(val);
}

/**
 * Pure state engine for the Number & Math Visualizer.
 * Handles live arithmetic, rounding, random range, min/max, abs, pow/sqrt,
 * Number/parseInt/parseFloat conversion, and NaN/Infinity inspection.
 */
export function createNumberVisualizerEngine(initialValue = DEFAULT_NUMBER_VALUE) {
  const seed = Number(initialValue);
  let value = seed;
  let lastResult = {
    operation: 'init',
    before: seed,
    after: seed,
    returnValue: seed,
    secondary: null,
    label: 'value',
    code: `let num = ${seed};\nconsole.log(typeof num, Number.isFinite(num)); // "number" true`,
    explanation: {
      en: `Number initialized to ${seed}. Try arithmetic, rounding, Math methods, conversions, or NaN/Infinity checks below to watch the live telemetry and 3D pillar update.`,
      km: `បានកំណត់លេខដំបូងជា ${seed}។ សាកល្បងគណនា បង្គត់ ប្រើ Math Methods បម្លែងអក្សរជាលេខ ឬពិនិត្យ NaN/Infinity ខាងក្រោម ដើម្បីមើលលទ្ធផល និងសសរ 3D ផ្លាស់ប្តូរភ្លាមៗ។`
    },
    error: null
  };

  function makeError(en, km, code = '') {
    lastResult = {
      ...lastResult,
      operation: 'error',
      before: value,
      after: value,
      secondary: null,
      code: code || lastResult.code,
      error: { en, km }
    };
    return lastResult;
  }

  function commit({ operation, before, after, returnValue, secondary = null, label = 'value', code, explanation }) {
    lastResult = {
      operation,
      before,
      after,
      returnValue,
      secondary,
      label,
      code,
      explanation,
      error: null
    };
    return lastResult;
  }

  return {
    getValue() {
      return value;
    },
    getLastResult() {
      return lastResult;
    },
    syncExternal(newVal, label = 'value', secondary = null) {
      const before = value;
      const num = Number(newVal);
      value = num;
      return commit({
        operation: 'sync',
        before,
        after: value,
        returnValue: value,
        secondary: secondary !== null && secondary !== undefined ? Number(secondary) : null,
        label: String(label || 'value'),
        code: `// Synced from code editor\nlet num = ${formatNumberValue(value)};`,
        explanation: {
          en: `Synchronized ${formatNumberValue(value)} from the Lesson Sandbox into both the Number Visualizer and 3D Math Pillar.`,
          km: `បានភ្ជាប់តម្លៃ ${formatNumberValue(value)} ពីប្រអប់កូដ ទៅកាន់ទាំង Number Visualizer និងសសរ 3D។`
        }
      });
    },
    setValue(raw) {
      const trimmed = String(raw ?? '').trim();
      if (trimmed === '') {
        return makeError(
          'Enter a number (e.g. 12.68, -7, or 0) before clicking Apply.',
          'សូមបញ្ចូលលេខ (ឧ. 12.68, -7 ឬ 0) មុនពេលចុចអនុវត្ត។'
        );
      }
      const next = Number(trimmed);
      const before = value;
      value = next;
      return commit({
        operation: 'setValue',
        before,
        after: value,
        returnValue: value,
        label: 'num',
        code: `num = Number(${JSON.stringify(trimmed)}); // ${formatNumberValue(value)}`,
        explanation: Number.isNaN(value)
          ? {
              en: `Number(${JSON.stringify(trimmed)}) produced NaN (Not-a-Number). Notice typeof NaN is still "number" — use Number.isNaN(num) to detect it!`,
              km: `Number(${JSON.stringify(trimmed)}) បង្កើតបាន NaN (មិនមែនលេខ)។ សូមចាំថា typeof NaN នៅតែជា "number" — ត្រូវប្រើ Number.isNaN(num) ដើម្បីពិនិត្យ!`
            }
          : {
              en: `Updated working number to ${formatNumberValue(value)} (${Number.isInteger(value) ? 'integer' : 'floating-point'}).`,
              km: `បានប្តូរលេខបច្ចុប្បន្នទៅជា ${formatNumberValue(value)} (${Number.isInteger(value) ? 'ចំនួនគត់' : 'ចំនួនទសភាគ'})។`
            }
      });
    },
    calculate(op, rawOperand) {
      const b = Number(rawOperand);
      if (String(rawOperand ?? '').trim() === '' || Number.isNaN(b)) {
        return makeError(
          'Enter a valid second number for the arithmetic calculation.',
          'សូមបញ្ចូលលេខទីពីរដែលត្រឹមត្រូវសម្រាប់គណនា។'
        );
      }
      const before = value;
      let next;
      if (op === '+') next = before + b;
      else if (op === '-') next = before - b;
      else if (op === '*') next = before * b;
      else if (op === '/') next = before / b;
      else if (op === '%') next = before % b;
      else if (op === '**') next = before ** b;
      else {
        return makeError('Unsupported arithmetic operator.', 'សញ្ញាគណនាមិនត្រូវបានគាំទ្រទេ។');
      }
      value = next;
      return commit({
        operation: `calc_${op}`,
        before,
        after: next,
        returnValue: next,
        secondary: before,
        label: `${formatNumberValue(before)} ${op} ${formatNumberValue(b)}`,
        code: `const result = ${formatNumberValue(before)} ${op} ${formatNumberValue(b)}; // ${formatNumberValue(next)}`,
        explanation:
          op === '/' && b === 0
            ? {
                en: `Dividing by 0 in JavaScript does not crash — it produces ${formatNumberValue(next)}. Always guard denominators with Number.isFinite() or b !== 0.`,
                km: `ការចែកនឹង 0 ក្នុង JavaScript មិនធ្វើឱ្យកម្មវិធីគាំងទេ តែវាត្រឡប់ ${formatNumberValue(next)}។ គួរពិនិត្យភាគបែងជាមួយ Number.isFinite() ឬ b !== 0 ជានិច្ច។`
              }
            : {
                en: `Computed ${formatNumberValue(before)} ${op} ${formatNumberValue(b)} = ${formatNumberValue(next)}.`,
                km: `បានគណនា ${formatNumberValue(before)} ${op} ${formatNumberValue(b)} = ${formatNumberValue(next)}។`
              }
      });
    },
    compareRounding() {
      const before = value;
      const floored = Math.floor(before);
      const trunced = Math.trunc(before);
      const rounded = Math.round(before);
      const ceiled = Math.ceil(before);
      const summary = `floor:${floored} | trunc:${trunced} | round:${rounded} | ceil:${ceiled}`;
      const bars = [
        { tag: 'floor', val: floored, isPrimary: false },
        { tag: 'trunc', val: trunced, isPrimary: false },
        { tag: 'round', val: rounded, isPrimary: true },
        { tag: 'ceil', val: ceiled, isPrimary: false }
      ];
      const next = commit({
        operation: 'compare_rounding',
        before,
        after: before,
        returnValue: summary,
        label: 'rounding',
        code: `// n = ${formatNumberValue(before)}
Math.floor(n); // ${floored} | Math.trunc(n); // ${trunced}
Math.round(n); // ${rounded} | Math.ceil(n);  // ${ceiled}`,
        explanation: {
          en: `Compared all 4 rounding methods on ${formatNumberValue(before)}: floor=${floored}, trunc=${trunced}, round=${rounded}, ceil=${ceiled} (rendered as 4 side-by-side 3D pillars).`,
          km: `ប្រៀបធៀបវិធីបង្គត់ទាំង ៤ លើ ${formatNumberValue(before)}៖ floor=${floored}, trunc=${trunced}, round=${rounded}, ceil=${ceiled} (បង្ហាញជាបង្គោល 3D ចំនួន ៤ ទន្ទឹមគ្នា)។`
        }
      });
      next.bars = bars;
      lastResult = next;
      return next;
    },
    applyRounding(method, digits = 2) {
      const before = value;
      if (method === 'toFixed') {
        const d = Math.min(Math.max(Math.trunc(Number(digits) || 0), 0), 6);
        const formatted = Number.isFinite(before) ? before.toFixed(d) : String(before);
        return commit({
          operation: 'toFixed',
          before,
          after: before,
          returnValue: formatted,
          label: `toFixed(${d})`,
          code: `const text = (${formatNumberValue(before)}).toFixed(${d}); // ${JSON.stringify(formatted)} (typeof: "string")`,
          explanation: {
            en: `toFixed(${d}) formats ${formatNumberValue(before)} to ${JSON.stringify(formatted)}. Remember: toFixed() returns a String, not a Number!`,
            km: `toFixed(${d}) រៀបចំលេខ ${formatNumberValue(before)} ទៅជា ${JSON.stringify(formatted)}។ សូមចាំថា toFixed() ត្រឡប់ជា String មិនមែន Number ទេ!`
          }
        });
      }
      let next;
      if (method === 'round') next = Math.round(before);
      else if (method === 'floor') next = Math.floor(before);
      else if (method === 'ceil') next = Math.ceil(before);
      else if (method === 'trunc') next = Math.trunc(before);
      else return makeError('Unknown rounding method.', 'មិនស្គាល់ Method បង្គត់នេះទេ។');

      value = next;
      const notes = {
        round: {
          en: `Math.round(${formatNumberValue(before)}) rounded to the nearest integer: ${formatNumberValue(next)}.`,
          km: `Math.round(${formatNumberValue(before)}) បង្គត់ទៅចំនួនគត់ជិតបំផុត៖ ${formatNumberValue(next)}។`
        },
        floor: {
          en: `Math.floor(${formatNumberValue(before)}) always rounds DOWN toward -Infinity: ${formatNumberValue(next)}.`,
          km: `Math.floor(${formatNumberValue(before)}) តែងតែបង្គត់ចុះក្រោមទៅរក -Infinity៖ ${formatNumberValue(next)}។`
        },
        ceil: {
          en: `Math.ceil(${formatNumberValue(before)}) always rounds UP toward +Infinity: ${formatNumberValue(next)}.`,
          km: `Math.ceil(${formatNumberValue(before)}) តែងតែបង្គត់ឡើងលើទៅរក +Infinity៖ ${formatNumberValue(next)}។`
        },
        trunc: {
          en: `Math.trunc(${formatNumberValue(before)}) cuts off the decimal part without rounding: ${formatNumberValue(next)}.`,
          km: `Math.trunc(${formatNumberValue(before)}) កាត់ផ្នែកទសភាគចោលតែម្តង ដោយមិនបង្គត់ឡើង-ចុះ៖ ${formatNumberValue(next)}។`
        }
      };
      return commit({
        operation: method,
        before,
        after: next,
        returnValue: next,
        secondary: before,
        label: `Math.${method}()`,
        code: `num = Math.${method}(${formatNumberValue(before)}); // ${formatNumberValue(next)}`,
        explanation: notes[method]
      });
    },
    randomRange(rawMin, rawMax, rng = Math.random) {
      const min = Math.trunc(Number(rawMin));
      const max = Math.trunc(Number(rawMax));
      if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
        return makeError(
          'Enter valid integers where min <= max (e.g. 1 to 100).',
          'សូមបញ្ចូលចំនួនគត់ដែល min <= max (ឧ. 1 ដល់ 100)។'
        );
      }
      const before = value;
      const rolled = Math.floor(rng() * (max - min + 1)) + min;
      value = rolled;
      return commit({
        operation: 'random',
        before,
        after: rolled,
        returnValue: rolled,
        label: `random(${min}..${max})`,
        code: `const n = Math.floor(Math.random() * (${max} - ${min} + 1)) + ${min}; // ${rolled}`,
        explanation: {
          en: `Generated random integer ${rolled} inclusively between ${min} and ${max} using Math.random() and Math.floor().`,
          km: `បានបង្កើតលេខចៃដន្យជាចំនួនគត់ ${rolled} ចន្លោះពី ${min} ដល់ ${max} ដោយប្រើ Math.random() និង Math.floor()។`
        }
      });
    },
    compareMinMax(rawOther, mode = 'max') {
      const other = Number(rawOther);
      if (String(rawOther ?? '').trim() === '' || Number.isNaN(other)) {
        return makeError(
          'Enter a valid comparison number for Math.min() / Math.max().',
          'សូមបញ្ចូលលេខប្រៀបធៀបដែលត្រឹមត្រូវសម្រាប់ Math.min() / Math.max()។'
        );
      }
      const before = value;
      const fn = mode === 'min' ? 'min' : 'max';
      const chosen = fn === 'min' ? Math.min(before, other) : Math.max(before, other);
      return commit({
        operation: fn,
        before,
        after: before,
        returnValue: chosen,
        secondary: other,
        label: `Math.${fn}()`,
        code: `const picked = Math.${fn}(${formatNumberValue(before)}, ${formatNumberValue(other)}); // ${formatNumberValue(chosen)}`,
        explanation: {
          en: `Math.${fn}(${formatNumberValue(before)}, ${formatNumberValue(other)}) compared both numbers and returned ${formatNumberValue(chosen)}.`,
          km: `Math.${fn}(${formatNumberValue(before)}, ${formatNumberValue(other)}) បានប្រៀបធៀបលេខទាំងពីរ រួចត្រឡប់ ${formatNumberValue(chosen)}។`
        }
      });
    },
    applyAbs() {
      const before = value;
      const next = Math.abs(before);
      value = next;
      return commit({
        operation: 'abs',
        before,
        after: next,
        returnValue: next,
        secondary: before,
        label: 'Math.abs()',
        code: `num = Math.abs(${formatNumberValue(before)}); // ${formatNumberValue(next)}`,
        explanation: {
          en: `Math.abs(${formatNumberValue(before)}) returned the non-negative distance from 0: ${formatNumberValue(next)}.`,
          km: `Math.abs(${formatNumberValue(before)}) ត្រឡប់តម្លៃវិជ្ជមាន (ចម្ងាយពី 0)៖ ${formatNumberValue(next)}។`
        }
      });
    },
    applySquare() {
      const before = value;
      const next = Math.pow(before, 2);
      value = next;
      return commit({
        operation: 'square',
        before,
        after: next,
        returnValue: next,
        secondary: before,
        label: 'Math.pow(n,2)',
        code: `num = Math.pow(${formatNumberValue(before)}, 2); // ${formatNumberValue(next)}`,
        explanation: {
          en: `Math.pow(${formatNumberValue(before)}, 2) (same as n ** 2) squared the number to ${formatNumberValue(next)}.`,
          km: `Math.pow(${formatNumberValue(before)}, 2) (ដូចគ្នានឹង n ** 2) លើកជាការ៉េបាន ${formatNumberValue(next)}។`
        }
      });
    },
    applySqrt() {
      const before = value;
      const next = Math.sqrt(before);
      value = next;
      return commit({
        operation: 'sqrt',
        before,
        after: next,
        returnValue: next,
        secondary: before,
        label: 'Math.sqrt()',
        code: `num = Math.sqrt(${formatNumberValue(before)}); // ${formatNumberValue(next)}`,
        explanation: Number.isNaN(next)
          ? {
              en: `Math.sqrt(${formatNumberValue(before)}) returned NaN because real square roots require a non-negative number (>= 0).`,
              km: `Math.sqrt(${formatNumberValue(before)}) ត្រឡប់ NaN ព្រោះឫសការ៉េនៃចំនួនពិតត្រូវការលេខមិនអវិជ្ជមាន (>= 0)។`
            }
          : {
              en: `Math.sqrt(${formatNumberValue(before)}) computed the square root: ${formatNumberValue(next)}.`,
              km: `Math.sqrt(${formatNumberValue(before)}) គណនាឫសការ៉េបាន៖ ${formatNumberValue(next)}។`
            }
      });
    },
    convertText(rawText, method = 'Number') {
      const str = String(rawText ?? '');
      const before = value;
      let parsed;
      let code;
      if (method === 'parseInt') {
        parsed = parseInt(str, 10);
        code = `num = parseInt(${JSON.stringify(str)}, 10); // ${formatNumberValue(parsed)}`;
      } else if (method === 'parseFloat') {
        parsed = parseFloat(str);
        code = `num = parseFloat(${JSON.stringify(str)}); // ${formatNumberValue(parsed)}`;
      } else {
        parsed = Number(str);
        code = `num = Number(${JSON.stringify(str)}); // ${formatNumberValue(parsed)}`;
      }
      value = parsed;
      return commit({
        operation: `convert_${method}`,
        before,
        after: parsed,
        returnValue: parsed,
        label: `${method}()`,
        code,
        explanation: {
          en: `${method}(${JSON.stringify(str)}) returned ${formatNumberValue(parsed)}. Compare: Number("42px") -> NaN, parseInt("42.8px", 10) -> 42, parseFloat("42.8px") -> 42.8.`,
          km: `${method}(${JSON.stringify(str)}) ត្រឡប់ ${formatNumberValue(parsed)}។ ប្រៀបធៀប៖ Number("42px") -> NaN, parseInt("42.8px", 10) -> 42, parseFloat("42.8px") -> 42.8។`
        }
      });
    },
    inspectSpecial(preset = 'current') {
      const before = value;
      if (preset === 'nan') value = Number('abc');
      else if (preset === 'infinity') value = 1 / 0;
      else if (preset === 'negInfinity') value = -1 / 0;

      const isNaNVal = Number.isNaN(value);
      const isFiniteVal = Number.isFinite(value);
      const isIntVal = Number.isInteger(value);
      const summary = `isNaN:${isNaNVal}, isFinite:${isFiniteVal}, isInteger:${isIntVal}`;
      return commit({
        operation: 'inspect',
        before,
        after: value,
        returnValue: summary,
        label: formatNumberValue(value),
        code: `Number.isNaN(${formatNumberValue(value)}); // ${isNaNVal}\nNumber.isFinite(${formatNumberValue(value)}); // ${isFiniteVal}`,
        explanation: {
          en: `Inspected ${formatNumberValue(value)}: typeof is "number", Number.isNaN() is ${isNaNVal}, and Number.isFinite() is ${isFiniteVal}.`,
          km: `ពិនិត្យតម្លៃ ${formatNumberValue(value)}៖ typeof គឺ "number", Number.isNaN() គឺ ${isNaNVal} និង Number.isFinite() គឺ ${isFiniteVal}។`
        }
      });
    },
    reset() {
      const before = value;
      value = seed;
      return commit({
        operation: 'reset',
        before,
        after: seed,
        returnValue: seed,
        label: 'value',
        code: `num = ${seed};`,
        explanation: {
          en: `Reset working number back to default ${seed}.`,
          km: `បានកំណត់លេខត្រឡប់ទៅលំនាំដើម ${seed}។`
        }
      });
    }
  };
}

/**
 * Mounts the interactive Number & Math Visualizer UI into a host container.
 */
export function mountNumberVisualizer(container, { getLang, onStateChange } = {}) {
  if (!container) return { destroy() {}, refresh() {}, updateLanguage() {}, syncFromCode() {} };

  const engine = createNumberVisualizerEngine(DEFAULT_NUMBER_VALUE);
  let destroyed = false;

  function lang() {
    return typeof getLang === 'function' ? getLang() : 'en';
  }

  function emit3D(res) {
    if (typeof onStateChange === 'function') {
      onStateChange({
        value: res.after,
        secondary: res.secondary,
        label: res.label,
        bars: res.bars || null,
        operation: res.operation
      });
    }
  }

  function render() {
    if (destroyed || !container) return;
    const res = engine.getLastResult();
    const curLang = lang();
    const curVal = engine.getValue();
    const isNaNVal = Number.isNaN(curVal);
    const isFiniteVal = Number.isFinite(curVal);
    const isIntVal = Number.isInteger(curVal);

    const statusBadgeClass = isNaNVal ? 'danger' : !isFiniteVal ? 'warning' : 'success';
    const statusBadgeText = isNaNVal
      ? 'NaN'
      : !isFiniteVal
        ? curVal > 0
          ? '+Infinity'
          : '-Infinity'
        : isIntVal
          ? t('numViz.integerBadge')
          : t('numViz.floatBadge');

    const errorHtml = res.error
      ? `<div class="arr-viz-error" role="alert">${escapeHtml(res.error[curLang] || res.error.en)}</div>`
      : '';

    container.innerHTML = `
      <div class="arr-viz-shell num-viz-shell">
        <div class="arr-viz-header">
          <div>
            <div class="lesson-meta-row">
              <h3 class="lesson-block-title">${escapeHtml(t('numViz.title'))}</h3>
              <span class="pill-tag accent">typeof: "number"</span>
              <span class="pill-tag ${statusBadgeClass}">${escapeHtml(statusBadgeText)}</span>
            </div>
            <p class="visual3d-desc">${escapeHtml(t('numViz.subtitle'))}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" id="num-viz-reset-btn">
            ${escapeHtml(t('numViz.resetBtn'))}
          </button>
        </div>

        <!-- Live Value Hero & Flags -->
        <div class="num-viz-readout-bar">
          <div class="num-viz-current-value">
            <span class="mono-meta">${escapeHtml(t('numViz.currentValueLabel'))}</span>
            <strong class="num-viz-big-number">${escapeHtml(formatNumberValue(curVal))}</strong>
          </div>
          <div class="num-viz-flags">
            <span class="num-viz-flag ${isIntVal ? 'on' : ''}">isInteger: ${isIntVal}</span>
            <span class="num-viz-flag ${isFiniteVal ? 'on' : ''}">isFinite: ${isFiniteVal}</span>
            <span class="num-viz-flag ${isNaNVal ? 'warn' : ''}">isNaN: ${isNaNVal}</span>
          </div>
        </div>

        ${errorHtml}

        <!-- Controls Grid -->
        <div class="arr-viz-controls-grid">
          <!-- 1. Live Number Input -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('numViz.groupInput'))}</span>
            <div class="arr-viz-input-row">
              <input type="text" id="num-viz-value-input" class="arr-viz-input" value="${escapeHtml(formatNumberValue(curVal))}" placeholder="12.68">
              <button type="button" class="btn btn-primary btn-xs" id="num-viz-set-btn">${escapeHtml(t('numViz.setBtn'))}</button>
            </div>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" id="num-viz-abs-btn">Math.abs()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="num-viz-square-btn">Math.pow(n,2)</button>
              <button type="button" class="btn btn-secondary btn-xs" id="num-viz-sqrt-btn">Math.sqrt()</button>
              <button type="button" class="btn btn-primary btn-xs" id="num-viz-compare-round-btn">${escapeHtml(t('numViz.compareRoundingBtn'))}</button>
            </div>
          </div>

          <!-- 2. Arithmetic Calculator -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('numViz.groupArithmetic'))}</span>
            <div class="arr-viz-input-row">
              <input type="number" step="any" id="num-viz-operand-input" class="arr-viz-input" value="4" placeholder="${escapeHtml(t('numViz.operandPlaceholder'))}">
            </div>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" data-num-op="+">+</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-op="-">-</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-op="*">*</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-op="/">/</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-op="%">%</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-op="**">**</button>
            </div>
          </div>

          <!-- 3. Rounding & Formatting -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('numViz.groupRounding'))}</span>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" data-num-round="round">round()</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-round="floor">floor()</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-round="ceil">ceil()</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-round="trunc">trunc()</button>
              <button type="button" class="btn btn-primary btn-xs" data-num-round="toFixed">toFixed(2)</button>
            </div>
          </div>

          <!-- 4. Random Generator & Min/Max -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('numViz.groupRandomMinMax'))}</span>
            <div class="arr-viz-input-row">
              <input type="number" id="num-viz-min-input" class="arr-viz-input arr-viz-input-sm" value="1" placeholder="min">
              <input type="number" id="num-viz-max-input" class="arr-viz-input arr-viz-input-sm" value="50" placeholder="max">
              <button type="button" class="btn btn-primary btn-xs" id="num-viz-random-btn">Math.random()</button>
            </div>
            <div class="arr-viz-input-row">
              <input type="number" step="any" id="num-viz-compare-input" class="arr-viz-input arr-viz-input-sm" value="20" placeholder="b">
              <button type="button" class="btn btn-secondary btn-xs" id="num-viz-min-btn">Math.min()</button>
              <button type="button" class="btn btn-secondary btn-xs" id="num-viz-max-btn">Math.max()</button>
            </div>
          </div>

          <!-- 5. String-to-Number Conversion -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('numViz.groupConvert'))}</span>
            <div class="arr-viz-input-row">
              <input type="text" id="num-viz-parse-input" class="arr-viz-input" value="42.85px" placeholder="42.85px">
            </div>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" data-num-conv="Number">Number()</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-conv="parseInt">parseInt()</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-conv="parseFloat">parseFloat()</button>
            </div>
          </div>

          <!-- 6. NaN / Infinity Inspector -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('numViz.groupInspect'))}</span>
            <div class="arr-viz-btn-row">
              <button type="button" class="btn btn-secondary btn-xs" data-num-inspect="current">${escapeHtml(t('numViz.inspectCurrentBtn'))}</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-inspect="nan">Test NaN</button>
              <button type="button" class="btn btn-secondary btn-xs" data-num-inspect="infinity">1 / 0 (Infinity)</button>
            </div>
          </div>
        </div>

        <!-- Before / After + Return Value + Live JS Code -->
        <div class="arr-viz-telemetry">
          <div class="arr-viz-diff-row">
            <div class="arr-viz-diff-card">
              <span class="mono-meta">${escapeHtml(t('numViz.beforeLabel'))}</span>
              <code>${escapeHtml(formatNumberValue(res.before))}</code>
            </div>
            <div class="arr-viz-diff-card">
              <span class="mono-meta">${escapeHtml(t('numViz.afterLabel'))}</span>
              <code>${escapeHtml(formatNumberValue(res.after))}</code>
            </div>
            <div class="arr-viz-diff-card">
              <span class="mono-meta">${escapeHtml(t('numViz.returnValueLabel'))}</span>
              <code>${escapeHtml(formatNumberValue(res.returnValue))}</code>
            </div>
          </div>

          <div class="arr-viz-code-card">
            <span class="mono-meta">${escapeHtml(t('numViz.liveCodeLabel'))}</span>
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
    container.querySelector('#num-viz-reset-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.reset());
    });
    container.querySelector('#num-viz-set-btn')?.addEventListener('click', () => {
      const val = container.querySelector('#num-viz-value-input')?.value ?? '';
      runAndUpdate(() => engine.setValue(val));
    });
    container.querySelector('#num-viz-abs-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.applyAbs());
    });
    container.querySelector('#num-viz-square-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.applySquare());
    });
    container.querySelector('#num-viz-sqrt-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.applySqrt());
    });
    container.querySelector('#num-viz-compare-round-btn')?.addEventListener('click', () => {
      runAndUpdate(() => engine.compareRounding());
    });

    container.querySelectorAll('[data-num-op]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const operand = container.querySelector('#num-viz-operand-input')?.value ?? '';
        runAndUpdate(() => engine.calculate(btn.dataset.numOp, operand));
      });
    });

    container.querySelectorAll('[data-num-round]').forEach((btn) => {
      btn.addEventListener('click', () => {
        runAndUpdate(() => engine.applyRounding(btn.dataset.numRound, 2));
      });
    });

    container.querySelector('#num-viz-random-btn')?.addEventListener('click', () => {
      const min = container.querySelector('#num-viz-min-input')?.value ?? '1';
      const max = container.querySelector('#num-viz-max-input')?.value ?? '50';
      runAndUpdate(() => engine.randomRange(min, max));
    });

    container.querySelector('#num-viz-min-btn')?.addEventListener('click', () => {
      const other = container.querySelector('#num-viz-compare-input')?.value ?? '20';
      runAndUpdate(() => engine.compareMinMax(other, 'min'));
    });

    container.querySelector('#num-viz-max-btn')?.addEventListener('click', () => {
      const other = container.querySelector('#num-viz-compare-input')?.value ?? '20';
      runAndUpdate(() => engine.compareMinMax(other, 'max'));
    });

    container.querySelectorAll('[data-num-conv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = container.querySelector('#num-viz-parse-input')?.value ?? '';
        runAndUpdate(() => engine.convertText(raw, btn.dataset.numConv));
      });
    });

    container.querySelectorAll('[data-num-inspect]').forEach((btn) => {
      btn.addEventListener('click', () => {
        runAndUpdate(() => engine.inspectSpecial(btn.dataset.numInspect));
      });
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
    syncFromCode(val, label = 'value', secondary = null) {
      const res = engine.syncExternal(val, label, secondary);
      render();
      emit3D(res);
    },
    destroy() {
      destroyed = true;
      if (container) container.innerHTML = '';
    }
  };
}
