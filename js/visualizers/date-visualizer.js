/**
 * Stage 10 Interactive Date & Time Visualizer (Phase 3C.3)
 * Pure testable Date & Time engine + interactive UI (Live Clock, Date Picker,
 * Formatter Comparison, Date Difference Calculator, Timestamp-based Countdown Timer)
 * with live bilingual EN/KM updates, clean timer disposal, and 3D Timeline sync.
 */

import { t } from '../language.js';

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * 1000;
const MS_PER_HOUR = 60 * 60 * 1000;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEKDAYS_KM = ['អាទិត្យ', 'ចន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pad2(n) {
  return String(Math.trunc(Math.abs(Number(n) || 0))).padStart(2, '0');
}

export function isValidDate(date) {
  return date instanceof Date && !Number.isNaN(date.getTime());
}

export function isLeapYear(year) {
  const y = Number(year);
  if (!Number.isInteger(y)) return false;
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

/**
 * Parses a local YYYY-MM-DD date and optional HH:MM(:SS) time into a local Date
 * without the UTC-midnight shift pitfall of `new Date('YYYY-MM-DD')`.
 */
export function parseLocalDateTime(dateStr, timeStr = '00:00') {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    return new Date(NaN);
  }
  const [y, m, d] = dateStr.trim().split('-').map(Number);
  const timeParts = String(timeStr || '00:00').trim().split(':').map(Number);
  const hh = Number.isFinite(timeParts[0]) ? timeParts[0] : 0;
  const mm = Number.isFinite(timeParts[1]) ? timeParts[1] : 0;
  const ss = Number.isFinite(timeParts[2]) ? timeParts[2] : 0;

  const dt = new Date(y, m - 1, d, hh, mm, ss, 0);
  // Guard against silent rollover (e.g., 2025-02-29 rolling to 2025-03-01)
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
    return new Date(NaN);
  }
  return dt;
}

export function toLocalDateInputValue(date) {
  if (!isValidDate(date)) return '';
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function toLocalTimeInputValue(date) {
  if (!isValidDate(date)) return '00:00';
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

export function extractDateParts(date) {
  if (!isValidDate(date)) {
    return { valid: false };
  }
  const dayIdx = date.getDay();
  return {
    valid: true,
    year: date.getFullYear(),
    monthIndex: date.getMonth(), // 0-11
    monthNumber: date.getMonth() + 1, // 1-12
    date: date.getDate(), // 1-31
    dayIndex: dayIdx, // 0-6
    weekdayEn: WEEKDAYS_EN[dayIdx],
    weekdayKm: WEEKDAYS_KM[dayIdx],
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
    milliseconds: date.getMilliseconds(),
    timestamp: date.getTime(),
    unixSeconds: Math.floor(date.getTime() / 1000),
    utcYear: date.getUTCFullYear(),
    utcMonthNumber: date.getUTCMonth() + 1,
    utcDate: date.getUTCDate(),
    utcHours: date.getUTCHours(),
    utcMinutes: date.getUTCMinutes(),
    utcSeconds: date.getUTCSeconds(),
    iso: date.toISOString(),
    tzOffsetMinutes: date.getTimezoneOffset()
  };
}

export function formatDateVariants(date) {
  if (!isValidDate(date)) {
    return {
      valid: false,
      dateString: 'Invalid Date',
      timeString: 'Invalid Date',
      isoString: 'Invalid Date',
      localeDate: 'Invalid Date',
      localeTime: 'Invalid Date'
    };
  }
  return {
    valid: true,
    dateString: date.toDateString(),
    timeString: date.toTimeString(),
    isoString: date.toISOString(),
    localeDate: date.toLocaleDateString(),
    localeTime: date.toLocaleTimeString()
  };
}

/**
 * Calculates exact elapsed time AND DST-safe calendar-day difference between two Dates.
 */
export function calculateDateDifference(startDate, endDate) {
  if (!isValidDate(startDate) || !isValidDate(endDate)) {
    return { valid: false };
  }
  const diffMs = endDate.getTime() - startDate.getTime();
  const isNegative = diffMs < 0;
  const absMs = Math.abs(diffMs);

  const totalSeconds = Math.floor(absMs / MS_PER_SECOND);
  const totalMinutes = Math.floor(absMs / MS_PER_MINUTE);
  const totalHours = Math.floor(absMs / MS_PER_HOUR);
  const totalDays = Math.floor(absMs / MS_PER_DAY);

  const days = totalDays;
  const hours = Math.floor((absMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((absMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((absMs % MS_PER_MINUTE) / MS_PER_SECOND);

  // DST-safe calendar-day difference using UTC midnights
  const startUtcDay = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const endUtcDay = Date.UTC(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
  const calendarDays = Math.round((endUtcDay - startUtcDay) / MS_PER_DAY);

  return {
    valid: true,
    diffMs,
    absMs,
    isNegative,
    isEqual: diffMs === 0,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    days,
    hours,
    minutes,
    seconds,
    calendarDays
  };
}

/**
 * Calculates remaining countdown time strictly from targetTimestamp - nowMs.
 */
export function calculateCountdown(targetDate, nowMs = Date.now(), initialSpanMs = MS_PER_DAY) {
  if (!isValidDate(targetDate)) {
    return { valid: false, expired: false };
  }
  const diffMs = targetDate.getTime() - nowMs;
  if (diffMs <= 0) {
    return {
      valid: true,
      expired: true,
      diffMs,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      progressRatio: 1
    };
  }
  const days = Math.floor(diffMs / MS_PER_DAY);
  const hours = Math.floor((diffMs % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((diffMs % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((diffMs % MS_PER_MINUTE) / MS_PER_SECOND);
  const span = Math.max(Number(initialSpanMs) || MS_PER_DAY, 1000);
  const progressRatio = Math.min(Math.max(1 - diffMs / span, 0.04), 0.99);

  return {
    valid: true,
    expired: false,
    diffMs,
    days,
    hours,
    minutes,
    seconds,
    progressRatio
  };
}

/**
 * Pure testable state engine for the Date & Time Visualizer.
 */
export function createDateVisualizerEngine(nowProvider = () => Date.now()) {
  const initialNow = new Date(nowProvider());
  let selectedDate = new Date(initialNow.getTime());
  let diffStartDate = new Date(initialNow.getFullYear(), initialNow.getMonth(), initialNow.getDate(), 9, 0, 0);
  let diffEndDate = new Date(diffStartDate.getTime() + 5 * MS_PER_DAY + 4 * MS_PER_HOUR + 30 * MS_PER_MINUTE);
  let countdownTarget = new Date(initialNow.getTime() + 2 * MS_PER_DAY + 3 * MS_PER_HOUR + 15 * MS_PER_MINUTE);
  let countdownInitialSpanMs = countdownTarget.getTime() - initialNow.getTime();
  let lastAction = {
    mode: 'clock',
    code: `const now = new Date();\nconsole.log(now.toISOString(), now.getTime());`,
    explanation: {
      en: 'Live Clock reads the current local time, UTC time, and Unix timestamp in milliseconds.',
      km: 'នាឡិកាផ្ទាល់អានពេលវេលាក្នុងតំបន់ (Local), ពេលវេលា UTC និង Unix Timestamp គិតជាមិល្លីវិនាទី។'
    },
    error: null
  };

  function getTimelinePayload() {
    const nowMs = nowProvider();
    const nowDate = new Date(nowMs);
    const diff = calculateDateDifference(diffStartDate, diffEndDate);
    const cd = calculateCountdown(countdownTarget, nowMs, countdownInitialSpanMs);

    const selValid = isValidDate(selectedDate);
    const selDeltaDays = selValid ? (selectedDate.getTime() - nowMs) / MS_PER_DAY : 0;
    const selOffset = Math.max(-1, Math.min(1, selDeltaDays / 30));

    return {
      mode: lastAction.mode,
      nowLabel: toLocalDateInputValue(nowDate),
      selectedValid: selValid,
      selectedLabel: selValid ? toLocalDateInputValue(selectedDate) : 'Invalid Date',
      selectedOffset: selOffset,
      selectedIsPast: selValid && selectedDate.getTime() < nowMs - 60000,
      selectedIsFuture: selValid && selectedDate.getTime() > nowMs + 60000,
      diffDays: diff.valid ? (diff.isNegative ? -diff.totalDays : diff.totalDays) : 0,
      diffLabel: diff.valid ? `${diff.isNegative ? '-' : '+'}${diff.totalDays}d ${diff.hours}h` : 'Invalid',
      countdownExpired: cd.valid ? cd.expired : false,
      countdownProgress: cd.valid ? cd.progressRatio : 0,
      countdownLabel: cd.valid
        ? cd.expired
          ? 'Expired'
          : `${cd.days}d ${pad2(cd.hours)}:${pad2(cd.minutes)}:${pad2(cd.seconds)}`
        : 'Invalid'
    };
  }

  return {
    getNowDate() {
      return new Date(nowProvider());
    },
    getSelectedDate() {
      return selectedDate;
    },
    getDiffRange() {
      return { start: diffStartDate, end: diffEndDate };
    },
    getCountdownTarget() {
      return countdownTarget;
    },
    getLastAction() {
      return lastAction;
    },
    getLiveClockSnapshot() {
      const now = new Date(nowProvider());
      return {
        date: now,
        parts: extractDateParts(now),
        formats: formatDateVariants(now)
      };
    },
    getCountdownSnapshot() {
      return calculateCountdown(countdownTarget, nowProvider(), countdownInitialSpanMs);
    },
    getDifferenceSnapshot() {
      return calculateDateDifference(diffStartDate, diffEndDate);
    },
    getTimelinePayload,
    setSelectedDateTime(dateStr, timeStr = '12:00') {
      const parsed = parseLocalDateTime(dateStr, timeStr);
      selectedDate = parsed;
      if (!isValidDate(parsed)) {
        lastAction = {
          mode: 'invalid',
          code: `const d = new Date(${JSON.stringify(dateStr)});\nNumber.isNaN(d.getTime()); // true`,
          explanation: {
            en: 'Invalid Date detected! Always check Number.isNaN(date.getTime()) before formatting or calculating.',
            km: 'រកឃើញ Invalid Date! ត្រូវពិនិត្យ Number.isNaN(date.getTime()) ជានិច្ចមុនធ្វើការបង្ហាញ ឬគណនា។'
          },
          error: {
            en: 'Invalid date value (e.g. non-leap Feb 29 or malformed string).',
            km: 'តម្លៃកាលបរិច្ឆេទមិនត្រឹមត្រូវ (ឧ. ថ្ងៃ ២៩ កុម្ភៈ ក្នុងឆ្នាំមិនមែនឆ្នាំបង្គ្រប់)។'
          }
        };
        return { valid: false, timeline: getTimelinePayload() };
      }
      const p = extractDateParts(parsed);
      lastAction = {
        mode: 'selected',
        code: `const d = new Date(${p.year}, ${p.monthIndex}, ${p.date}, ${p.hours}, ${p.minutes}); // monthIndex is 0-11!\nd.getTime(); // ${p.timestamp}`,
        explanation: {
          en: `Selected ${toLocalDateInputValue(parsed)} ${pad2(p.hours)}:${pad2(p.minutes)}. Notice getMonth() is ${p.monthIndex} (0-indexed), getDate() is ${p.date}, and getDay() is ${p.dayIndex} (${p.weekdayEn}).`,
          km: `បានជ្រើស ${toLocalDateInputValue(parsed)} ${pad2(p.hours)}:${pad2(p.minutes)}។ ចំណាំ៖ getMonth() គឺ ${p.monthIndex} (រាប់ពី 0), getDate() គឺ ${p.date} និង getDay() គឺ ${p.dayIndex} (ថ្ងៃ${p.weekdayKm})។`
        },
        error: null
      };
      return { valid: true, parts: p, timeline: getTimelinePayload() };
    },
    triggerInvalidDateDemo() {
      selectedDate = new Date('not-a-valid-date');
      lastAction = {
        mode: 'invalid',
        code: `const bad = new Date("not-a-valid-date");\nconsole.log(Number.isNaN(bad.getTime())); // true`,
        explanation: {
          en: 'Invalid dates do not throw an error on creation—they return NaN from .getTime(). Detect them with Number.isNaN(date.getTime()).',
          km: 'កាលបរិច្ឆេទមិនត្រឹមត្រូវមិនបង្កើត Error ភ្លាមទេ តែ .getTime() ត្រឡប់ NaN។ សូមពិនិត្យដោយ Number.isNaN(date.getTime())។'
        },
        error: {
          en: 'Simulated Invalid Date: Number.isNaN(date.getTime()) === true',
          km: 'សាកល្បង Invalid Date៖ Number.isNaN(date.getTime()) === true'
        }
      };
      return { valid: false, timeline: getTimelinePayload() };
    },
    setDifferenceRange(startDateStr, endDateStr, startTime = '00:00', endTime = '00:00') {
      const s = parseLocalDateTime(startDateStr, startTime);
      const e = parseLocalDateTime(endDateStr, endTime);
      diffStartDate = s;
      diffEndDate = e;
      const diff = calculateDateDifference(s, e);
      if (!diff.valid) {
        lastAction = {
          mode: 'diff',
          code: `// Invalid start or end date`,
          explanation: {
            en: 'Both Start Date and End Date must be valid dates to compute their difference.',
            km: 'ទាំងកាលបរិច្ឆេទចាប់ផ្តើម និងបញ្ចប់ត្រូវតែជាកាលបរិច្ឆេទត្រឹមត្រូវ ទើបអាចគណនាភាពខុសគ្នាបាន។'
          },
          error: {
            en: 'Please provide valid Start and End dates.',
            km: 'សូមបញ្ចូលកាលបរិច្ឆេទចាប់ផ្តើម និងបញ្ចប់ឱ្យបានត្រឹមត្រូវ។'
          }
        };
        return { valid: false, timeline: getTimelinePayload() };
      }
      lastAction = {
        mode: 'diff',
        code: `const diffMs = end.getTime() - start.getTime(); // ${diff.diffMs} ms\n// ${diff.isNegative ? 'Reversed (End < Start): ' : ''}${diff.totalDays}d ${diff.hours}h ${diff.minutes}m | Calendar days (UTC): ${diff.calendarDays}`,
        explanation: diff.isNegative
          ? {
              en: `End Date is earlier than Start Date (negative difference: -${diff.totalDays}d ${diff.hours}h ${diff.minutes}m, calendar delta ${diff.calendarDays} days).`,
              km: `ថ្ងៃបញ្ចប់មុនថ្ងៃចាប់ផ្តើម (ភាពខុសគ្នាអវិជ្ជមាន៖ -${diff.totalDays} ថ្ងៃ ${diff.hours} ម៉ោង ${diff.minutes} នាទី, ប្រតិទិន ${diff.calendarDays} ថ្ងៃ)។`
            }
          : {
              en: `Difference is ${diff.totalDays} days (${diff.totalHours} total hours, ${diff.totalMinutes} total minutes, DST-safe calendar days: ${diff.calendarDays}).`,
              km: `ភាពខុសគ្នាគឺ ${diff.totalDays} ថ្ងៃ (សរុប ${diff.totalHours} ម៉ោង, ${diff.totalMinutes} នាទី, ថ្ងៃប្រតិទិនសុវត្ថិភាព DST៖ ${diff.calendarDays} ថ្ងៃ)។`
            },
        error: null
      };
      return { valid: true, diff, timeline: getTimelinePayload() };
    },
    setCountdownTarget(dateStr, timeStr = '00:00') {
      const target = parseLocalDateTime(dateStr, timeStr);
      countdownTarget = target;
      const nowMs = nowProvider();
      countdownInitialSpanMs = isValidDate(target) ? Math.max(target.getTime() - nowMs, MS_PER_MINUTE) : MS_PER_DAY;
      const cd = calculateCountdown(target, nowMs, countdownInitialSpanMs);
      if (!cd.valid) {
        lastAction = {
          mode: 'countdown',
          code: `// Invalid countdown target`,
          explanation: {
            en: 'Enter a valid target date and time for the countdown timer.',
            km: 'សូមបញ្ចូលកាលបរិច្ឆេទ និងម៉ោងគោលដៅឱ្យបានត្រឹមត្រូវសម្រាប់កម្មវិធីរាប់ថយក្រោយ។'
          },
          error: {
            en: 'Invalid countdown target date.',
            km: 'កាលបរិច្ឆេទគោលដៅរាប់ថយក្រោយមិនត្រឹមត្រូវ។'
          }
        };
        return { valid: false, timeline: getTimelinePayload() };
      }
      lastAction = {
        mode: 'countdown',
        code: `const remainingMs = target.getTime() - Date.now(); // ${cd.diffMs} ms\n// Always compute from targetTimestamp - Date.now()`,
        explanation: cd.expired
          ? {
              en: 'Target time is in the past — countdown has expired (remainingMs <= 0).',
              km: 'ពេលវេលាគោលដៅបានកន្លងផុតហើយ — ការរាប់ថយក្រោយបានបញ្ចប់ (remainingMs <= 0)។'
            }
          : {
              en: `Countdown active: ${cd.days}d ${cd.hours}h ${cd.minutes}m ${cd.seconds}s remaining (recalculated from targetTimestamp - Date.now() every tick).`,
              km: `កំពុងរាប់ថយក្រោយ៖ នៅសល់ ${cd.days} ថ្ងៃ ${cd.hours} ម៉ោង ${cd.minutes} នាទី ${cd.seconds} វិនាទី (គណនាពី targetTimestamp - Date.now() រៀងរាល់វិនាទី)។`
            },
        error: null
      };
      return { valid: true, countdown: cd, timeline: getTimelinePayload() };
    },
    resetCountdown() {
      const nowMs = nowProvider();
      countdownTarget = new Date(nowMs + 2 * MS_PER_DAY + 3 * MS_PER_HOUR + 15 * MS_PER_MINUTE);
      countdownInitialSpanMs = countdownTarget.getTime() - nowMs;
      const cd = calculateCountdown(countdownTarget, nowMs, countdownInitialSpanMs);
      lastAction = {
        mode: 'countdown',
        code: `const target = new Date(Date.now() + 2 * 86400000); // +2 days from now`,
        explanation: {
          en: 'Reset countdown target to 2 days, 3 hours, 15 minutes from now.',
          km: 'បានកំណត់គោលដៅរាប់ថយក្រោយឡើងវិញទៅ ២ ថ្ងៃ ៣ ម៉ោង ១៥ នាទីខាងមុខ។'
        },
        error: null
      };
      return { valid: true, countdown: cd, timeline: getTimelinePayload() };
    },
    syncExternal(payload) {
      if (!payload) return getTimelinePayload();
      if (typeof payload === 'string' || typeof payload === 'number') {
        const d = new Date(payload);
        if (isValidDate(d)) selectedDate = d;
      } else if (typeof payload === 'object') {
        if (payload.selectedIso) {
          const d = new Date(payload.selectedIso);
          if (isValidDate(d)) selectedDate = d;
        }
        if (payload.startIso && payload.endIso) {
          const s = new Date(payload.startIso);
          const e = new Date(payload.endIso);
          if (isValidDate(s) && isValidDate(e)) {
            diffStartDate = s;
            diffEndDate = e;
          }
        }
        if (payload.targetIso) {
          const tgt = new Date(payload.targetIso);
          if (isValidDate(tgt)) {
            countdownTarget = tgt;
            countdownInitialSpanMs = Math.max(tgt.getTime() - nowProvider(), MS_PER_MINUTE);
          }
        }
        if (payload.mode) {
          lastAction = {
            ...lastAction,
            mode: String(payload.mode),
            error: null
          };
        }
      }
      return getTimelinePayload();
    }
  };
}

/**
 * Mounts the interactive Date & Time Visualizer into a lesson container.
 */
export function mountDateVisualizer(container, { getLang, onStateChange } = {}) {
  if (!container) {
    return { destroy() {}, refresh() {}, updateLanguage() {}, syncFromCode() {}, getActiveTimerCount: () => 0 };
  }

  const engine = createDateVisualizerEngine();
  let destroyed = false;
  let tickTimer = null;

  function lang() {
    return typeof getLang === 'function' ? getLang() : 'en';
  }

  function emit3D() {
    if (!destroyed && typeof onStateChange === 'function') {
      onStateChange(engine.getTimelinePayload());
    }
  }

  function stopTicker() {
    if (tickTimer !== null) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  function updateLiveTickDOM() {
    if (destroyed || !container) return;
    const clock = engine.getLiveClockSnapshot();
    const cd = engine.getCountdownSnapshot();

    const localTimeEl = container.querySelector('#dv-live-local-time');
    const localDateEl = container.querySelector('#dv-live-local-date');
    const utcEl = container.querySelector('#dv-live-utc');
    const tsEl = container.querySelector('#dv-live-ts');
    if (localTimeEl) localTimeEl.textContent = clock.formats.localeTime;
    if (localDateEl) localDateEl.textContent = clock.formats.dateString;
    if (utcEl) utcEl.textContent = clock.formats.isoString;
    if (tsEl) tsEl.textContent = String(clock.parts.timestamp);

    const cdDisplay = container.querySelector('#dv-cd-display');
    const cdStatus = container.querySelector('#dv-cd-status');
    if (cdDisplay && cd.valid) {
      cdDisplay.textContent = cd.expired
        ? t('dateViz.expiredBadge')
        : `${cd.days}d : ${pad2(cd.hours)}h : ${pad2(cd.minutes)}m : ${pad2(cd.seconds)}s`;
    }
    if (cdStatus && cd.valid) {
      cdStatus.textContent = cd.expired ? t('dateViz.expiredHint') : t('dateViz.activeHint');
      cdStatus.className = `pill-tag ${cd.expired ? 'danger' : 'success'}`;
    }
  }

  function startTicker() {
    stopTicker();
    if (typeof setInterval === 'function' && !destroyed) {
      tickTimer = setInterval(() => {
        updateLiveTickDOM();
      }, 1000);
    }
  }

  function render() {
    if (destroyed || !container) return;
    const curLang = lang();
    const clock = engine.getLiveClockSnapshot();
    const sel = engine.getSelectedDate();
    const selParts = extractDateParts(sel);
    const selFormats = formatDateVariants(sel);
    const { start: diffStart, end: diffEnd } = engine.getDiffRange();
    const diff = engine.getDifferenceSnapshot();
    const cdTarget = engine.getCountdownTarget();
    const cd = engine.getCountdownSnapshot();
    const action = engine.getLastAction();

    const selDateVal = isValidDate(sel) ? toLocalDateInputValue(sel) : '';
    const selTimeVal = isValidDate(sel) ? toLocalTimeInputValue(sel) : '12:00';
    const diffStartVal = isValidDate(diffStart) ? toLocalDateInputValue(diffStart) : '';
    const diffEndVal = isValidDate(diffEnd) ? toLocalDateInputValue(diffEnd) : '';
    const cdDateVal = isValidDate(cdTarget) ? toLocalDateInputValue(cdTarget) : '';
    const cdTimeVal = isValidDate(cdTarget) ? toLocalTimeInputValue(cdTarget) : '00:00';

    const weekdayLabel = selParts.valid
      ? curLang === 'km'
        ? `${selParts.dayIndex} (${selParts.weekdayKm})`
        : `${selParts.dayIndex} (${selParts.weekdayEn})`
      : 'NaN';

    container.innerHTML = `
      <div class="arr-viz-card date-viz-card">
        <div class="arr-viz-header">
          <div>
            <h3 class="lesson-block-title">${escapeHtml(t('dateViz.title'))}</h3>
            <p class="visual3d-desc">${escapeHtml(t('dateViz.subtitle'))}</p>
          </div>
          <div class="arr-viz-header-actions">
            <span class="pill-tag accent">Date · UTC · Timestamp</span>
            <button type="button" class="btn btn-ghost btn-xs" id="dv-invalid-demo-btn">${escapeHtml(t('dateViz.invalidDemoBtn'))}</button>
          </div>
        </div>

        <!-- A. Live Clock -->
        <div class="date-viz-clock-grid">
          <div class="date-viz-clock-card">
            <span class="mono-meta">${escapeHtml(t('dateViz.liveLocalLabel'))}</span>
            <strong class="date-viz-clock-time" id="dv-live-local-time">${escapeHtml(clock.formats.localeTime)}</strong>
            <span class="mono-meta" id="dv-live-local-date">${escapeHtml(clock.formats.dateString)}</span>
          </div>
          <div class="date-viz-clock-card">
            <span class="mono-meta">${escapeHtml(t('dateViz.liveUtcLabel'))}</span>
            <code class="date-viz-mono-val" id="dv-live-utc">${escapeHtml(clock.formats.isoString)}</code>
            <span class="mono-meta">${escapeHtml(t('dateViz.liveTimestampLabel'))}: <strong id="dv-live-ts">${clock.parts.timestamp}</strong></span>
          </div>
        </div>

        <div class="arr-viz-controls-grid">
          <!-- B. Date & Time Picker -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('dateViz.groupPicker'))}</span>
            <div class="arr-viz-input-row">
              <input type="date" id="dv-date-input" class="arr-viz-input" value="${escapeHtml(selDateVal)}" />
              <input type="time" id="dv-time-input" class="arr-viz-input" value="${escapeHtml(selTimeVal)}" />
              <button type="button" class="btn btn-primary btn-xs" id="dv-apply-date-btn">${escapeHtml(t('dateViz.applyBtn'))}</button>
            </div>
            <div class="num-viz-flags">
              <span class="num-viz-flag">getFullYear(): ${selParts.valid ? selParts.year : 'NaN'}</span>
              <span class="num-viz-flag">getMonth() [0-11]: ${selParts.valid ? selParts.monthIndex : 'NaN'}</span>
              <span class="num-viz-flag">getDate(): ${selParts.valid ? selParts.date : 'NaN'}</span>
              <span class="num-viz-flag">getDay(): ${escapeHtml(weekdayLabel)}</span>
              <span class="num-viz-flag">getTime(): ${selParts.valid ? selParts.timestamp : 'NaN'}</span>
            </div>
          </div>

          <!-- C. Date Formatter Comparison -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('dateViz.groupFormatter'))}</span>
            <div class="date-viz-format-list">
              <div class="date-viz-format-row"><code>toDateString()</code><span>${escapeHtml(selFormats.dateString)}</span></div>
              <div class="date-viz-format-row"><code>toTimeString()</code><span>${escapeHtml(selFormats.timeString)}</span></div>
              <div class="date-viz-format-row"><code>toISOString()</code><span>${escapeHtml(selFormats.isoString)}</span></div>
              <div class="date-viz-format-row"><code>toLocaleDateString()</code><span>${escapeHtml(selFormats.localeDate)}</span></div>
              <div class="date-viz-format-row"><code>toLocaleTimeString()</code><span>${escapeHtml(selFormats.localeTime)}</span></div>
            </div>
          </div>

          <!-- D. Date Difference Calculator -->
          <div class="arr-viz-control-group">
            <span class="arr-viz-group-label">${escapeHtml(t('dateViz.groupDifference'))}</span>
            <div class="arr-viz-input-row">
              <input type="date" id="dv-diff-start" class="arr-viz-input" value="${escapeHtml(diffStartVal)}" aria-label="${escapeHtml(t('dateViz.startDateLabel'))}" />
              <input type="date" id="dv-diff-end" class="arr-viz-input" value="${escapeHtml(diffEndVal)}" aria-label="${escapeHtml(t('dateViz.endDateLabel'))}" />
              <button type="button" class="btn btn-secondary btn-xs" id="dv-diff-btn">${escapeHtml(t('dateViz.calcDiffBtn'))}</button>
            </div>
            <div class="num-viz-flags">
              ${
                diff.valid
                  ? `<span class="num-viz-flag">${diff.isNegative ? '-' : ''}${diff.totalDays} ${escapeHtml(t('dateViz.daysUnit'))}</span>
                     <span class="num-viz-flag">${diff.isNegative ? '-' : ''}${diff.totalHours} ${escapeHtml(t('dateViz.hoursUnit'))}</span>
                     <span class="num-viz-flag">${diff.isNegative ? '-' : ''}${diff.totalMinutes} ${escapeHtml(t('dateViz.minutesUnit'))}</span>
                     <span class="num-viz-flag">${diff.isNegative ? '-' : ''}${diff.totalSeconds} ${escapeHtml(t('dateViz.secondsUnit'))}</span>
                     <span class="num-viz-flag">UTC Cal: ${diff.calendarDays}d</span>`
                  : `<span class="pill-tag danger">Invalid Date</span>`
              }
            </div>
          </div>

          <!-- E. Countdown Timer -->
          <div class="arr-viz-control-group">
            <div class="date-viz-cd-header">
              <span class="arr-viz-group-label">${escapeHtml(t('dateViz.groupCountdown'))}</span>
              <span class="pill-tag ${cd.valid && cd.expired ? 'danger' : 'success'}" id="dv-cd-status">
                ${escapeHtml(cd.valid && cd.expired ? t('dateViz.expiredHint') : t('dateViz.activeHint'))}
              </span>
            </div>
            <div class="arr-viz-input-row">
              <input type="date" id="dv-cd-date" class="arr-viz-input" value="${escapeHtml(cdDateVal)}" />
              <input type="time" id="dv-cd-time" class="arr-viz-input" value="${escapeHtml(cdTimeVal)}" />
              <button type="button" class="btn btn-primary btn-xs" id="dv-cd-apply-btn">${escapeHtml(t('dateViz.applyBtn'))}</button>
              <button type="button" class="btn btn-ghost btn-xs" id="dv-cd-reset-btn">${escapeHtml(t('dateViz.resetBtn'))}</button>
            </div>
            <div class="date-viz-cd-readout" id="dv-cd-display">
              ${
                cd.valid
                  ? cd.expired
                    ? escapeHtml(t('dateViz.expiredBadge'))
                    : `${cd.days}d : ${pad2(cd.hours)}h : ${pad2(cd.minutes)}m : ${pad2(cd.seconds)}s`
                  : 'Invalid Date'
              }
            </div>
          </div>
        </div>

        <!-- Live Code & Bilingual Explanation -->
        <div class="arr-viz-code-box">
          <span class="mono-meta">${escapeHtml(t('dateViz.liveCodeLabel'))}</span>
          <pre class="syntax-box"><code>${escapeHtml(action.code)}</code></pre>
        </div>
        ${
          action.error
            ? `<p class="arr-viz-error">${escapeHtml(action.error[curLang] || action.error.en)}</p>`
            : ''
        }
        <p class="arr-viz-explanation">${escapeHtml(action.explanation[curLang] || action.explanation.en)}</p>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelector('#dv-apply-date-btn')?.addEventListener('click', () => {
      const d = container.querySelector('#dv-date-input')?.value || '';
      const tm = container.querySelector('#dv-time-input')?.value || '12:00';
      engine.setSelectedDateTime(d, tm);
      render();
      emit3D();
    });

    container.querySelector('#dv-invalid-demo-btn')?.addEventListener('click', () => {
      engine.triggerInvalidDateDemo();
      render();
      emit3D();
    });

    container.querySelector('#dv-diff-btn')?.addEventListener('click', () => {
      const s = container.querySelector('#dv-diff-start')?.value || '';
      const e = container.querySelector('#dv-diff-end')?.value || '';
      engine.setDifferenceRange(s, e);
      render();
      emit3D();
    });

    container.querySelector('#dv-cd-apply-btn')?.addEventListener('click', () => {
      const d = container.querySelector('#dv-cd-date')?.value || '';
      const tm = container.querySelector('#dv-cd-time')?.value || '00:00';
      engine.setCountdownTarget(d, tm);
      render();
      emit3D();
    });

    container.querySelector('#dv-cd-reset-btn')?.addEventListener('click', () => {
      engine.resetCountdown();
      render();
      emit3D();
    });
  }

  render();
  startTicker();
  emit3D();

  return {
    getEngine() {
      return engine;
    },
    getActiveTimerCount() {
      return tickTimer !== null ? 1 : 0;
    },
    refresh() {
      if (!destroyed) render();
    },
    updateLanguage() {
      if (!destroyed) render();
    },
    syncFromCode(payload) {
      if (destroyed) return;
      engine.syncExternal(payload);
      render();
      emit3D();
    },
    destroy() {
      destroyed = true;
      stopTicker();
      if (container) container.innerHTML = '';
    }
  };
}
