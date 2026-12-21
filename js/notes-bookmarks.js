/**
 * Learning Notes & Bookmarks Persistence Module
 * Stores bookmarked lesson IDs and per-lesson personal notes in localStorage safely.
 */

const BOOKMARKS_STORAGE_KEY = 'js3d_bookmarked_lessons';
const NOTES_STORAGE_KEY = 'js3d_lesson_notes';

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

function readJson(key, fallback) {
  const raw = readStorage(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/* ---------- Bookmarks ---------- */
export function getBookmarkedLessons() {
  const list = readJson(BOOKMARKS_STORAGE_KEY, []);
  return new Set(Array.isArray(list) ? list : []);
}

export function isLessonBookmarked(lessonId) {
  return getBookmarkedLessons().has(lessonId);
}

export function toggleLessonBookmark(lessonId) {
  const bookmarks = getBookmarkedLessons();
  let isNowBookmarked = false;
  if (bookmarks.has(lessonId)) {
    bookmarks.delete(lessonId);
    isNowBookmarked = false;
  } else {
    bookmarks.add(lessonId);
    isNowBookmarked = true;
  }
  writeStorage(BOOKMARKS_STORAGE_KEY, JSON.stringify([...bookmarks]));
  return isNowBookmarked;
}

/* ---------- Per-Lesson Learning Notes ---------- */
function getAllNotes() {
  const notes = readJson(NOTES_STORAGE_KEY, {});
  return notes && typeof notes === 'object' && !Array.isArray(notes) ? notes : {};
}

export function getLessonNote(lessonId) {
  const notes = getAllNotes();
  const entry = notes[lessonId];
  if (!entry) return { text: '', updatedAt: null };
  if (typeof entry === 'string') return { text: entry, updatedAt: null };
  return {
    text: typeof entry.text === 'string' ? entry.text : '',
    updatedAt: entry.updatedAt || null
  };
}

export function saveLessonNote(lessonId, text) {
  const notes = getAllNotes();
  const trimmed = String(text ?? '');
  if (!trimmed.trim()) {
    delete notes[lessonId];
    writeStorage(NOTES_STORAGE_KEY, JSON.stringify(notes));
    return { text: '', updatedAt: null };
  }
  const entry = {
    text: trimmed,
    updatedAt: new Date().toISOString()
  };
  notes[lessonId] = entry;
  writeStorage(NOTES_STORAGE_KEY, JSON.stringify(notes));
  return entry;
}

export function clearLessonNote(lessonId) {
  return saveLessonNote(lessonId, '');
}
