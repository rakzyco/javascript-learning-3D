/**
 * Navigation Module — Handles view switching, active states,
 * URL hash synchronization for direct navigation & page refresh,
 * desktop sidebar collapse/expand, and responsive mobile drawer.
 */

import { t } from './language.js';

const SIDEBAR_STORAGE_KEY = 'js3d_sidebar_collapsed';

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

const SECTION_META = {
  dashboard: { titleKey: 'nav.dashboard', subtitleKey: 'topbar.dashboardSubtitle' },
  'learning-path': { titleKey: 'nav.learningPath', subtitleKey: 'topbar.learningPathSubtitle' },
  lessons: { titleKey: 'nav.lessons', subtitleKey: 'topbar.lessonsSubtitle' },
  playground: { titleKey: 'nav.playground', subtitleKey: 'topbar.playgroundSubtitle' },
  practice: { titleKey: 'nav.practice', subtitleKey: 'topbar.practiceSubtitle' },
  progress: { titleKey: 'nav.progress', subtitleKey: 'topbar.progressSubtitle' },
  settings: { titleKey: 'nav.settings', subtitleKey: 'topbar.settingsSubtitle' },
  account: { titleKey: 'nav.account', subtitleKey: 'topbar.accountSubtitle' }
};

let activeSection = 'dashboard';
let onNavigateCallback = null;
let routeGuardFn = null;
let lastAppliedRouteKey = 'dashboard';

export function setRouteGuard(guardFn) {
  routeGuardFn = typeof guardFn === 'function' ? guardFn : null;
}

function buildRouteKey(section, lessonId = null) {
  return section === 'lessons' && lessonId ? `lessons/${lessonId}` : section;
}

export function getActiveSection() {
  return activeSection;
}

/**
 * Parses URL hash routes such as:
 *   #dashboard
 *   #lessons
 *   #lessons/stage-03
 *   #playground
 */
export function isAuthCallbackHash(rawHash = typeof window !== 'undefined' ? window.location.hash : '') {
  const cleaned = String(rawHash || '').replace(/^#/, '');
  if (!cleaned) return false;
  return /(?:^|&)(?:access_token|refresh_token|provider_token|expires_in|token_type|error|error_code|error_description)=|(?:^|&)type=(?:recovery|signup|magiclink|invite|email_change)\b/i.test(cleaned);
}

export function parseLocationHash(rawHash = typeof window !== 'undefined' ? window.location.hash : '') {
  const cleaned = String(rawHash || '').replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { section: null, lessonId: null };
  }
  const [sectionPart, subPart] = cleaned.split('/');
  const section = SECTION_META[sectionPart] ? sectionPart : null;
  const lessonId = section === 'lessons' && subPart ? decodeURIComponent(subPart) : null;
  return { section, lessonId };
}

export function syncLocationHash(section, lessonId = null, { replace = false } = {}) {
  if (typeof window === 'undefined' || !SECTION_META[section]) return;
  const targetHash = section === 'lessons' && lessonId
    ? `#lessons/${encodeURIComponent(lessonId)}`
    : `#${section}`;
  const routeKey = buildRouteKey(section, lessonId);

  if (window.location.hash === targetHash) {
    lastAppliedRouteKey = routeKey;
    return;
  }

  // Normalize bare #lessons (or #lessons/) -> #lessons/stage-XX in place to avoid an intermediate entry
  const currentParsed = parseLocationHash();
  const isBareLessonsHash = currentParsed.section === 'lessons' && !currentParsed.lessonId;
  const shouldReplace = replace || (section === 'lessons' && Boolean(lessonId) && isBareLessonsHash);

  try {
    if (shouldReplace) {
      window.history.replaceState({ section, lessonId }, '', targetHash);
    } else {
      window.history.pushState({ section, lessonId }, '', targetHash);
    }
    lastAppliedRouteKey = routeKey;
  } catch {
    const previousRouteKey = lastAppliedRouteKey;
    lastAppliedRouteKey = routeKey;
    try {
      window.location.hash = targetHash;
    } catch {
      lastAppliedRouteKey = previousRouteKey;
    }
  }
}

export function updateTopbarMeta(section = activeSection) {
  const meta = SECTION_META[section] || SECTION_META.dashboard;
  const titleEl = document.getElementById('page-title');
  const subtitleEl = document.getElementById('page-subtitle');

  if (titleEl) {
    titleEl.setAttribute('data-i18n', meta.titleKey);
    titleEl.textContent = t(meta.titleKey);
  }
  if (subtitleEl) {
    subtitleEl.setAttribute('data-i18n', meta.subtitleKey);
    subtitleEl.textContent = t(meta.subtitleKey);
  }
}

export function navigateTo(section, { updateHash = true, replaceHash = false, lessonId = null, scrollTop = true } = {}) {
  if (!SECTION_META[section]) return;
  if (typeof routeGuardFn === 'function' && routeGuardFn(section, { updateHash, replaceHash, lessonId }) === false) {
    return;
  }
  const currentParsed = parseLocationHash();
  const effectiveLessonId =
    section === 'lessons' && !lessonId && currentParsed.section === 'lessons' && currentParsed.lessonId
      ? currentParsed.lessonId
      : lessonId;

  activeSection = section;

  // Toggle view visibility
  document.querySelectorAll('.view-section').forEach((view) => {
    const isTarget = view.dataset.view === section;
    view.hidden = !isTarget;
    view.classList.toggle('active', isTarget);
  });

  // Update sidebar active state
  document.querySelectorAll('.nav-item').forEach((item) => {
    const isCurrent = item.dataset.section === section;
    item.classList.toggle('active', isCurrent);
    if (isCurrent) {
      item.setAttribute('aria-current', 'page');
    } else {
      item.removeAttribute('aria-current');
    }
  });

  updateTopbarMeta(section);
  closeMobileNav();

  if (updateHash) {
    syncLocationHash(section, effectiveLessonId, { replace: replaceHash });
  } else {
    lastAppliedRouteKey = buildRouteKey(section, effectiveLessonId);
  }

  if (typeof onNavigateCallback === 'function') {
    onNavigateCallback(section, { lessonId: effectiveLessonId });
  }

  if (scrollTop && typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function setSidebarCollapsed(collapsed) {
  const appShell = document.getElementById('app-shell');
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const settingsToggle = document.getElementById('setting-sidebar-compact');

  if (appShell) appShell.classList.toggle('sidebar-collapsed', collapsed);
  if (collapseBtn) collapseBtn.setAttribute('aria-expanded', String(!collapsed));
  if (settingsToggle) settingsToggle.checked = collapsed;

  writeStorage(SIDEBAR_STORAGE_KEY, String(collapsed));
}

export function openMobileNav() {
  const appShell = document.getElementById('app-shell');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('sidebar-close-btn');
  if (appShell) appShell.classList.add('mobile-nav-open');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
  if (closeBtn) closeBtn.focus();
}

export function closeMobileNav() {
  const appShell = document.getElementById('app-shell');
  if (!appShell || !appShell.classList.contains('mobile-nav-open')) return;
  const mobileBtn = document.getElementById('mobile-menu-btn');
  appShell.classList.remove('mobile-nav-open');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

export function initNavigation(onNavigate) {
  onNavigateCallback = typeof onNavigate === 'function' ? onNavigate : null;

  // Restore collapsed sidebar preference
  const savedCollapsed = readStorage(SIDEBAR_STORAGE_KEY) === 'true';
  setSidebarCollapsed(savedCollapsed);

  // Primary sidebar nav buttons
  document.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', () => {
      navigateTo(item.dataset.section);
    });
  });

  // Declarative cross-page navigation triggers
  document.querySelectorAll('[data-nav-target]').forEach((el) => {
    const handleNavigate = (event) => {
      if (el.tagName === 'A') event.preventDefault();
      navigateTo(el.dataset.navTarget);

      // Optional track highlight when jumping to Learning Path
      const track = el.dataset.highlightTrack;
      if (track) {
        document.querySelectorAll('.roadmap-card').forEach((card) => {
          card.classList.toggle('highlighted', card.dataset.trackId === track);
        });
      }
    };

    el.addEventListener('click', handleNavigate);
    if (el.getAttribute('tabindex') === '0') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNavigate(e);
        }
      });
    }
  });

  // Desktop collapse toggle
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      const appShell = document.getElementById('app-shell');
      const isCollapsed = appShell?.classList.contains('sidebar-collapsed');
      setSidebarCollapsed(!isCollapsed);
    });
  }

  // Settings compact sidebar switch
  const settingsCompact = document.getElementById('setting-sidebar-compact');
  if (settingsCompact) {
    settingsCompact.addEventListener('change', (e) => {
      setSidebarCollapsed(e.target.checked);
    });
  }

  // Mobile drawer open/close
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileCloseBtn = document.getElementById('sidebar-close-btn');
  const backdrop = document.getElementById('sidebar-backdrop');

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', () => {
      closeMobileNav();
      if (mobileMenuBtn) mobileMenuBtn.focus();
    });
  }
  if (backdrop) backdrop.addEventListener('click', closeMobileNav);

  // Auto-close mobile drawer when resizing up to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeMobileNav();
    }
  });

  // Escape key closes mobile drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
    }
  });

  // Support browser Back/Forward (popstate) and manual hash edits (hashchange) without duplicate handling
  const handleBrowserHistoryRoute = () => {
    if (isAuthCallbackHash()) return;
    const parsed = parseLocationHash();
    if (!parsed.section && window.location.hash) return;
    const targetSection = parsed.section || 'dashboard';
    const targetLessonId = targetSection === 'lessons' ? parsed.lessonId : null;
    const routeKey = buildRouteKey(targetSection, targetLessonId);

    if (routeKey === lastAppliedRouteKey) return;
    navigateTo(targetSection, {
      updateHash: false,
      lessonId: targetLessonId,
      scrollTop: false
    });
  };

  window.addEventListener('popstate', handleBrowserHistoryRoute);
  window.addEventListener('hashchange', handleBrowserHistoryRoute);

  // Restore direct route on initial load / page refresh (e.g., #lessons/stage-03)
  // Preserve Supabase Auth callback / recovery hashes so supabase-js can parse them first.
  const initialRoute = parseLocationHash();
  if (initialRoute.section) {
    navigateTo(initialRoute.section, {
      updateHash: false,
      lessonId: initialRoute.lessonId,
      scrollTop: false
    });
  } else if (isAuthCallbackHash()) {
    activeSection = 'dashboard';
    updateTopbarMeta('dashboard');
  } else {
    activeSection = 'dashboard';
    syncLocationHash('dashboard', null, { replace: true });
    updateTopbarMeta('dashboard');
  }
}

export function resetSidebar() {
  removeStorage(SIDEBAR_STORAGE_KEY);
  setSidebarCollapsed(false);
}
