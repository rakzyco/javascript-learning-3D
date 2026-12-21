/**
 * Theme Module — Manages Dark/Light theme state and safe localStorage persistence.
 */

const THEME_STORAGE_KEY = 'js3d_theme';
const DEFAULT_THEME = 'dark';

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

function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Gracefully ignore storage errors
  }
}

export function getSavedTheme() {
  const saved = readStorage(THEME_STORAGE_KEY);
  return saved === 'light' || saved === 'dark' ? saved : DEFAULT_THEME;
}

export function applyTheme(theme) {
  const validTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', validTheme);
  writeStorage(THEME_STORAGE_KEY, validTheme);

  // Sync Settings theme option cards
  document.querySelectorAll('[data-theme-option]').forEach((btn) => {
    const isSelected = btn.dataset.themeOption === validTheme;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  // Update header toggle aria-pressed
  const headerBtn = document.getElementById('theme-toggle-btn');
  if (headerBtn) {
    headerBtn.setAttribute('aria-pressed', String(validTheme === 'light'));
  }

  return validTheme;
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || DEFAULT_THEME;
  return applyTheme(current === 'dark' ? 'light' : 'dark');
}

export function initTheme(onThemeChange) {
  applyTheme(getSavedTheme());

  const headerToggle = document.getElementById('theme-toggle-btn');
  if (headerToggle) {
    headerToggle.addEventListener('click', () => {
      const next = toggleTheme();
      if (typeof onThemeChange === 'function') onThemeChange(next);
    });
  }

  document.querySelectorAll('[data-theme-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = applyTheme(btn.dataset.themeOption);
      if (typeof onThemeChange === 'function') onThemeChange(next);
    });
  });
}

export function resetTheme() {
  removeStorage(THEME_STORAGE_KEY);
  return applyTheme(DEFAULT_THEME);
}
