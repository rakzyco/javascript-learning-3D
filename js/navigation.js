/**
 * Navigation Module — Handles view switching, active states,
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
  settings: { titleKey: 'nav.settings', subtitleKey: 'topbar.settingsSubtitle' }
};

let activeSection = 'dashboard';
let onNavigateCallback = null;

export function getActiveSection() {
  return activeSection;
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

export function navigateTo(section) {
  if (!SECTION_META[section]) return;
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
  if (typeof onNavigateCallback === 'function') {
    onNavigateCallback(section);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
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

  // Close mobile nav on Escape (only if preview modal is not open)
  document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('preview-modal');
    if (e.key === 'Escape' && (!modal || modal.hidden)) {
      closeMobileNav();
    }
  });

  // Initial route
  navigateTo('dashboard');
}

export function resetSidebar() {
  removeStorage(SIDEBAR_STORAGE_KEY);
  setSidebarCollapsed(false);
}
