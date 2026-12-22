/**
 * Shared Progress Store — Single Source of Truth for User Learning Progress.
 * Persists completed lessons, solved practice challenges, active lesson, and real study dates in localStorage.
 * All views (Dashboard, Lessons, Practice, Progress) subscribe to this store so metrics never drift.
 */

import { CURRICULUM_STAGES } from './data/curriculum.js';
import { getLearningTracks, getTrackProgress } from './data/tracks-registry.js';
import { resolveLessonId } from './data/lessons-registry.js';

const COMPLETED_LESSONS_KEY = 'js3d_completed_lessons';
const COMPLETED_PRACTICE_KEY = 'js3d_completed_practices';
const ACTIVE_LESSON_KEY = 'js3d_active_lesson';
const STUDY_DAYS_KEY = 'js3d_study_days';

export const AVAILABLE_LESSON_IDS = CURRICULUM_STAGES.filter((s) => s.available).map((s) => s.id);
export const AVAILABLE_3D_LESSON_IDS = CURRICULUM_STAGES.filter((s) => s.available && s.has3D).map((s) => s.id);
export const AVAILABLE_PRACTICE_IDS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19', 'c20', 'c21', 'c22', 'c23', 'c24', 'c25', 'c26', 'c27', 'c28', 'c29', 'c30', 'c31', 'c32', 'c33', 'c34', 'c35', 'c36', 'c37', 'c38', 'c39', 'c40', 'c41', 'c42', 'c43', 'c44', 'c45', 'c46', 'c47', 'c48', 'c49', 'c50', 'c51', 'c52', 'c53', 'c54', 'c55', 'c56'];

const listeners = new Set();

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Gracefully ignore storage errors in restricted browsing contexts
  }
}

function readStringArray(key, allowedIds = null) {
  const raw = readStorage(key);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique = [...new Set(parsed.filter((v) => typeof v === 'string'))];
    return allowedIds ? unique.filter((id) => allowedIds.includes(id)) : unique;
  } catch {
    return [];
  }
}

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function recordStudyDay() {
  const days = new Set(readStringArray(STUDY_DAYS_KEY));
  days.add(getTodayIso());
  writeStorage(STUDY_DAYS_KEY, JSON.stringify([...days].sort()));
}

function computeStreakDays(sortedIsoDays) {
  if (!sortedIsoDays.length) return 0;
  const set = new Set(sortedIsoDays);
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  const toIso = (dt) => {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // Allow streak to start from today or yesterday
  if (!set.has(toIso(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(toIso(cursor))) return 0;
  }

  let streak = 0;
  while (set.has(toIso(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function notify() {
  const snap = getProgressSnapshot();
  listeners.forEach((fn) => {
    try {
      fn(snap);
    } catch {
      // Keep other subscribers unaffected
    }
  });
}

export function subscribeProgress(fn) {
  if (typeof fn === 'function') listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getCompletedLessonsSet() {
  return new Set(readStringArray(COMPLETED_LESSONS_KEY, AVAILABLE_LESSON_IDS));
}

export function getCompletedPracticesSet() {
  return new Set(readStringArray(COMPLETED_PRACTICE_KEY, AVAILABLE_PRACTICE_IDS));
}

export function isLessonCompleted(rawLessonId) {
  const lessonId = resolveLessonId(rawLessonId);
  return getCompletedLessonsSet().has(lessonId);
}

export function toggleLessonCompleted(rawLessonId) {
  const lessonId = resolveLessonId(rawLessonId);
  if (!AVAILABLE_LESSON_IDS.includes(lessonId)) return false;
  const set = getCompletedLessonsSet();
  let completed = false;
  if (set.has(lessonId)) {
    set.delete(lessonId);
    completed = false;
  } else {
    set.add(lessonId);
    completed = true;
    recordStudyDay();
  }
  writeStorage(COMPLETED_LESSONS_KEY, JSON.stringify([...set]));
  notify();
  return completed;
}

export function isPracticeSolved(challengeId) {
  return getCompletedPracticesSet().has(challengeId);
}

export function markPracticeSolved(challengeId) {
  if (!AVAILABLE_PRACTICE_IDS.includes(challengeId)) return;
  const set = getCompletedPracticesSet();
  if (!set.has(challengeId)) {
    set.add(challengeId);
    writeStorage(COMPLETED_PRACTICE_KEY, JSON.stringify([...set]));
    recordStudyDay();
    notify();
  }
}

export function getActiveLessonId() {
  const saved = readStorage(ACTIVE_LESSON_KEY);
  return saved && AVAILABLE_LESSON_IDS.includes(saved) ? saved : AVAILABLE_LESSON_IDS[0];
}

export function setActiveLessonId(rawLessonId) {
  const lessonId = resolveLessonId(rawLessonId);
  if (!AVAILABLE_LESSON_IDS.includes(lessonId)) return;
  writeStorage(ACTIVE_LESSON_KEY, lessonId);
  notify();
}

export function getProgressSnapshot() {
  const completedLessons = getCompletedLessonsSet();
  const completedPractices = getCompletedPracticesSet();
  const studyDays = readStringArray(STUDY_DAYS_KEY);

  const lessonsCompleted = completedLessons.size;
  const lessonsAvailable = AVAILABLE_LESSON_IDS.length;
  const lessonsPercent = lessonsAvailable > 0 ? Math.round((lessonsCompleted / lessonsAvailable) * 100) : 0;

  const threeDCompleted = AVAILABLE_3D_LESSON_IDS.filter((id) => completedLessons.has(id)).length;
  const threeDAvailable = AVAILABLE_3D_LESSON_IDS.length;

  const practicesSolved = completedPractices.size;
  const practicesAvailable = AVAILABLE_PRACTICE_IDS.length;

  const streakDays = computeStreakDays(studyDays);
  const activeLessonId = getActiveLessonId();

  const tracks = {};
  for (const track of getLearningTracks()) {
    tracks[track.id] = getTrackProgress(track.id, completedLessons);
  }

  return {
    completedLessons,
    completedPractices,
    lessonsCompleted,
    lessonsAvailable,
    lessonsPercent,
    totalCurriculumStages: CURRICULUM_STAGES.length,
    tracks,
    threeDCompleted,
    threeDAvailable,
    practicesSolved,
    practicesAvailable,
    streakDays,
    activeLessonId
  };
}
