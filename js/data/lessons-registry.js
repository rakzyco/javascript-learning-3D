/**
 * Modular Lesson Registry & Dynamic Loader (Phase 3A)
 *
 * Separates lightweight curriculum metadata (curriculum.js) from heavy lesson content modules.
 * Loads lesson chunks lazily on demand via ES module dynamic import(), deduplicates concurrent
 * requests, caches resolved modules, and supports clean retry on failure.
 */

import { CURRICULUM_STAGES } from './curriculum.js';

const STAGE_META_MAP = new Map(CURRICULUM_STAGES.map((stage) => [stage.id, stage]));
const CANONICAL_ID_MAP = new Map(
  CURRICULUM_STAGES
    .filter((stage) => stage.canonicalId && stage.canonicalId !== stage.id)
    .map((stage) => [stage.canonicalId, stage.id])
);

export function resolveLessonId(lessonId) {
  if (typeof lessonId !== 'string') return '';
  return CANONICAL_ID_MAP.get(lessonId) || lessonId;
}

/**
 * Planned & active lesson module descriptors.
 * Active modules provide dynamic import() loaders relative to this file so they work
 * cleanly on root hosting, subpath hosting (e.g., GitHub Pages), and static CDNs.
 */
export const LESSON_MODULE_MANIFEST = {
  'stage-01-04': {
    stages: ['stage-01', 'stage-02', 'stage-03', 'stage-04'],
    implemented: true,
    load: async ({ forceRetry = false } = {}) => {
      // Append cache-buster on explicit retry so browsers bypass the negative ES module map cache
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const [lessonsMod, stepsMod] = await Promise.all([
        import(`./lessons-stage-01-04.js${suffix}`),
        import(`./visual-steps.js${suffix}`)
      ]);
      return {
        lessons: lessonsMod.LESSONS_STAGE_01_04 || lessonsMod.LESSONS || {},
        visualSteps: stepsMod.VISUAL_STEPS_STAGE_01_04 || stepsMod.VISUAL_STEPS || {}
      };
    }
  },
  'stage-05-07': {
    stages: ['stage-05', 'stage-06', 'stage-07'],
    implemented: true,
    plannedPath: './modules/lessons-stage-05-07.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-stage-05-07.js${suffix}`);
      return {
        lessons: mod.LESSONS_STAGE_05_07 || mod.LESSONS || {},
        visualSteps: mod.VISUAL_STEPS_STAGE_05_07 || mod.VISUAL_STEPS || {}
      };
    }
  },
  'stage-08-10': {
    stages: ['stage-08', 'stage-09', 'stage-10'],
    implemented: true,
    plannedPath: './modules/lessons-stage-08-10.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-stage-08-10.js${suffix}`);
      return {
        lessons: mod.LESSONS_STAGE_08_10 || mod.LESSONS || {},
        visualSteps: mod.VISUAL_STEPS_STAGE_08_10 || mod.VISUAL_STEPS || {}
      };
    }
  },
  'stage-11-15': {
    stages: ['stage-11', 'stage-12', 'stage-13', 'stage-14', 'stage-15'],
    implemented: true,
    plannedPath: './modules/lessons-stage-11-15.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-stage-11-15.js${suffix}`);
      return {
        lessons: mod.LESSONS_STAGE_11_15 || mod.LESSONS || {},
        visualSteps: mod.VISUAL_STEPS_STAGE_11_15 || mod.VISUAL_STEPS || {}
      };
    }
  },
  'stage-16-20': {
    stages: ['stage-16', 'stage-17', 'stage-18', 'stage-19', 'stage-20'],
    implemented: true,
    plannedPath: './modules/lessons-stage-16-20.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-stage-16-20.js${suffix}`);
      return {
        lessons: mod.LESSONS_STAGE_16_20 || mod.LESSONS || {},
        visualSteps: mod.VISUAL_STEPS_STAGE_16_20 || mod.VISUAL_STEPS || {}
      };
    }
  },
  'dom-01-12': {
    track: 'dom',
    stages: Array.from({ length: 12 }, (_, i) => `dom-stage-${String(i + 1).padStart(2, '0')}`),
    implemented: true,
    plannedPath: './modules/lessons-dom-01-12.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-dom-01-12.js${suffix}`);
      return {
        lessons: mod.LESSONS_DOM_01_12 || {},
        visualSteps: mod.VISUAL_STEPS_DOM_01_12 || {}
      };
    }
  },
  'css-01-12': {
    track: 'css',
    stages: Array.from({ length: 12 }, (_, i) => `css-stage-${String(i + 1).padStart(2, '0')}`),
    implemented: true,
    plannedPath: './modules/lessons-css-01-12.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-css-01-12.js${suffix}`);
      return {
        lessons: mod.LESSONS_CSS_01_12 || {},
        visualSteps: mod.VISUAL_STEPS_CSS_01_12 || {}
      };
    }
  },
  'three-01-15': {
    track: 'threejs',
    stages: Array.from({ length: 15 }, (_, i) => `three-stage-${String(i + 1).padStart(2, '0')}`),
    implemented: true,
    plannedPath: './modules/lessons-three-01-15.js',
    load: async ({ forceRetry = false } = {}) => {
      const suffix = forceRetry ? `?retry=${Date.now()}` : '';
      const mod = await import(`./modules/lessons-three-01-15.js${suffix}`);
      return {
        lessons: mod.LESSONS_THREE_01_15 || {},
        visualSteps: mod.VISUAL_STEPS_THREE_01_15 || {}
      };
    }
  }
};

const loadedModuleKeys = new Set();
const inFlightModuleLoads = new Map();
const lessonCache = new Map();
const visualStepsCache = new Map();
const testLoaderOverrides = new Map();

export class LessonLoadError extends Error {
  constructor(code, message, cause = null) {
    super(message);
    this.name = 'LessonLoadError';
    this.code = code;
    this.cause = cause;
  }
}

/* ---------- Synchronous Metadata API (Zero Content Bundle Cost) ---------- */

export function getCurriculumStages() {
  return CURRICULUM_STAGES;
}

export function getLessonMeta(lessonId) {
  const resolved = resolveLessonId(lessonId);
  return STAGE_META_MAP.get(resolved) || null;
}

export function getAvailableLessonIds(trackId = null) {
  return CURRICULUM_STAGES
    .filter((s) => s.available && (!trackId || (s.track || 'core') === trackId))
    .map((s) => s.id);
}

export function isLessonAvailable(lessonId) {
  const meta = getLessonMeta(lessonId);
  return Boolean(meta && meta.available);
}

export function getAdjacentLessonIds(lessonId) {
  const resolved = resolveLessonId(lessonId);
  const meta = getLessonMeta(resolved);
  const trackId = meta ? (meta.track || 'core') : null;
  const available = getAvailableLessonIds(trackId);
  const idx = available.indexOf(resolved);
  return {
    prevId: idx > 0 ? available[idx - 1] : null,
    nextId: idx >= 0 && idx < available.length - 1 ? available[idx + 1] : null
  };
}

/* ---------- Cache Inspection ---------- */

export function isLessonCached(lessonId) {
  return lessonCache.has(lessonId);
}

export function getCachedLesson(lessonId) {
  return lessonCache.get(lessonId) || null;
}

export function getCachedVisualSteps(lessonId) {
  return visualStepsCache.get(lessonId) || [];
}

export function getRegistryStats() {
  return {
    loadedModules: [...loadedModuleKeys],
    inFlightModules: [...inFlightModuleLoads.keys()],
    cachedLessons: [...lessonCache.keys()]
  };
}

/* ---------- Deduplicated Dynamic Module Loader ---------- */

function resolveModuleLoader(moduleKey) {
  if (testLoaderOverrides.has(moduleKey)) {
    return testLoaderOverrides.get(moduleKey);
  }
  const entry = LESSON_MODULE_MANIFEST[moduleKey];
  return entry && typeof entry.load === 'function' ? entry.load : null;
}

function loadModuleChunk(moduleKey, { forceRetry = false } = {}) {
  if (!forceRetry && loadedModuleKeys.has(moduleKey)) {
    return Promise.resolve({ fromCache: true });
  }

  if (!forceRetry && inFlightModuleLoads.has(moduleKey)) {
    return inFlightModuleLoads.get(moduleKey);
  }

  const loader = resolveModuleLoader(moduleKey);
  if (!loader) {
    return Promise.reject(
      new LessonLoadError('UNAVAILABLE', `Lesson module "${moduleKey}" is not implemented yet.`)
    );
  }

  const promise = Promise.resolve()
    .then(() => loader({ forceRetry }))
    .then((bundle) => {
      const lessons = bundle?.lessons || {};
      const visualSteps = bundle?.visualSteps || {};

      Object.entries(lessons).forEach(([id, data]) => {
        lessonCache.set(id, data);
      });
      Object.entries(visualSteps).forEach(([id, steps]) => {
        visualStepsCache.set(id, Array.isArray(steps) ? steps : []);
      });

      loadedModuleKeys.add(moduleKey);
      inFlightModuleLoads.delete(moduleKey);
      return { fromCache: false };
    })
    .catch((err) => {
      // Evict failed promise so subsequent Retry attempts run cleanly
      inFlightModuleLoads.delete(moduleKey);
      loadedModuleKeys.delete(moduleKey);
      if (err instanceof LessonLoadError) {
        throw err;
      }
      throw new LessonLoadError(
        'LOAD_FAILED',
        err?.message || `Failed to dynamically import lesson module "${moduleKey}".`,
        err
      );
    });

  inFlightModuleLoads.set(moduleKey, promise);
  return promise;
}

/**
 * Dynamically loads a single lesson and its visual execution steps.
 * Deduplicates concurrent calls for the same module chunk and caches results.
 */
export async function loadLesson(rawLessonId, { forceRetry = false } = {}) {
  const lessonId = resolveLessonId(rawLessonId);
  const meta = getLessonMeta(lessonId);
  if (!meta) {
    throw new LessonLoadError('NOT_FOUND', `Unknown lesson ID: "${lessonId}".`);
  }
  if (!meta.available) {
    throw new LessonLoadError('UNAVAILABLE', `Lesson "${lessonId}" is not available yet.`);
  }

  if (!forceRetry && lessonCache.has(lessonId)) {
    return {
      lesson: lessonCache.get(lessonId),
      visualSteps: visualStepsCache.get(lessonId) || [],
      meta,
      fromCache: true
    };
  }

  const { fromCache } = await loadModuleChunk(meta.moduleKey, { forceRetry });
  const lesson = lessonCache.get(lessonId);
  if (!lesson) {
    throw new LessonLoadError(
      'MISSING_CONTENT',
      `Lesson "${lessonId}" was not exported by module "${meta.moduleKey}".`
    );
  }

  const visualSteps = visualStepsCache.get(lessonId) || [];
  validateLessonSchema(lesson, lessonId, visualSteps);

  return {
    lesson,
    visualSteps,
    meta,
    fromCache
  };
}

/**
 * Optional fire-and-forget warm-up for adjacent lessons.
 */
export function preloadLesson(rawLessonId) {
  const lessonId = resolveLessonId(rawLessonId);
  if (!isLessonAvailable(lessonId) || isLessonCached(lessonId)) return;
  loadLesson(lessonId).catch(() => {
    // Preload errors are silent; explicit user selection shows the retry UI
  });
}

/* ---------- Test Helpers (No Production Side Effects) ---------- */

export function _setModuleLoaderForTests(moduleKey, loaderFn) {
  if (typeof loaderFn === 'function') {
    testLoaderOverrides.set(moduleKey, loaderFn);
  } else {
    testLoaderOverrides.delete(moduleKey);
  }
}

export function _resetRegistryCacheForTests() {
  loadedModuleKeys.clear();
  inFlightModuleLoads.clear();
  lessonCache.clear();
  visualStepsCache.clear();
  testLoaderOverrides.clear();
}

/**
 * Validates that a dynamically loaded lesson matches the bilingual renderer schema
 * before rendering, surfacing actionable field names instead of generic TypeErrors.
 */
export function validateLessonSchema(lesson, lessonId = lesson?.id || 'unknown', visualSteps = null) {
  const issues = [];
  const hasBilingualString = (obj) =>
    Boolean(obj && typeof obj === 'object' && typeof obj.en === 'string' && typeof obj.km === 'string');
  const hasBilingualArray = (obj) =>
    Boolean(obj && typeof obj === 'object' && Array.isArray(obj.en) && Array.isArray(obj.km));

  if (!lesson || typeof lesson !== 'object') {
    throw new LessonLoadError('INVALID_SCHEMA', `Lesson "${lessonId}" data is not an object.`);
  }
  if (typeof lesson.stageNumber !== 'string') issues.push('stageNumber');
  if (!hasBilingualString(lesson.duration)) issues.push('duration.{en,km}');
  if (!hasBilingualString(lesson.title)) issues.push('title.{en,km}');
  if (!hasBilingualArray(lesson.objectives)) issues.push('objectives.{en,km}');
  if (!hasBilingualString(lesson.concept)) issues.push('concept.{en,km}');
  if (typeof lesson.khmerExplanation !== 'string') issues.push('khmerExplanation');
  if (!Array.isArray(lesson.terms) || lesson.terms.some((item) => !item || typeof item.term !== 'string' || typeof item.en !== 'string')) {
    issues.push('terms[].{term,en,km}');
  }
  if (typeof lesson.syntax !== 'string') issues.push('syntax');
  if (typeof lesson.starterCode !== 'string') issues.push('starterCode');
  if (typeof lesson.expectedOutput !== 'string') issues.push('expectedOutput');
  if (!hasBilingualArray(lesson.steps)) issues.push('steps.{en,km}');
  if (!Array.isArray(lesson.mistakes) || lesson.mistakes.some((m) => !m || !hasBilingualString(m.explanation))) {
    issues.push('mistakes[].explanation.{en,km}');
  }
  if (
    !lesson.exercise ||
    !hasBilingualString(lesson.exercise.prompt) ||
    !hasBilingualString(lesson.exercise.hint) ||
    typeof lesson.exercise.starterCode !== 'string'
  ) {
    issues.push('exercise.{prompt,hint,starterCode}');
  } else if (
    lesson.exercise.modelSolution &&
    (typeof lesson.exercise.modelSolution !== 'object' || typeof lesson.exercise.modelSolution.code !== 'string')
  ) {
    issues.push('exercise.modelSolution.code');
  }
  if (lesson.visual3d && (!hasBilingualString(lesson.visual3d.title) || !hasBilingualString(lesson.visual3d.caption))) {
    issues.push('visual3d.{title,caption}.{en,km}');
  }
  if (Array.isArray(lesson.topicGuide)) {
    lesson.topicGuide.forEach((topic, idx) => {
      if (
        !topic ||
        !hasBilingualString(topic.title) ||
        !hasBilingualString(topic.explanation) ||
        !hasBilingualString(topic.exercise) ||
        !topic.mistake ||
        typeof topic.mistake.bad !== 'string' ||
        typeof topic.mistake.good !== 'string'
      ) {
        issues.push(`topicGuide[${idx}]`);
      }
    });
  }

  if (visualSteps !== null && visualSteps !== undefined) {
    if (!Array.isArray(visualSteps)) {
      issues.push('visualSteps[]');
    } else {
      visualSteps.forEach((step, idx) => {
        if (
          !step ||
          typeof step !== 'object' ||
          (typeof step.line !== 'number' && typeof step.line !== 'string') ||
          typeof step.code !== 'string' ||
          typeof step.en !== 'string' ||
          typeof step.km !== 'string'
        ) {
          issues.push(`visualSteps[${idx}].{line,code,en,km}`);
        }
      });
    }
  }

  if (issues.length > 0) {
    throw new LessonLoadError(
      'INVALID_SCHEMA',
      `Lesson "${lessonId}" has invalid or missing schema fields: ${issues.join(', ')}.`
    );
  }
  return true;
}
