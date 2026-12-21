/**
 * Navigation Module — Handles view switching, active states,
 * desktop sidebar collapse/expand, and responsive mobile drawer.
 */

import { t } from './language.js';

const SIDEBAR_STORAGE_KEY = 'js3d_sidebar_collapsed';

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
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function setSidebarCollapsed(collapsed) {
  const appShell = document.getElementById('app-shell');
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const settingsToggle = document.getElementById('setting-sidebar-compact');

  if (appShell) appShell.classList.toggle('sidebar-collapsed', collapsed);
  if (collapseBtn) collapseBtn.setAttribute('aria-expanded', String(!collapsed));
  if (settingsToggle) settingsToggle.checked = collapsed;

  localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed));
}

export function openMobileNav() {
  const appShell = document.getElementById('app-shell');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (appShell) appShell.classList.add('mobile-nav-open');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

export function closeMobileNav() {
  const appShell = document.getElementById('app-shell');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (appShell) appShell.classList.remove('mobile-nav-open');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

export function initNavigation() {
  // Restore collapsed sidebar preference
  const savedCollapsed = localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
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
  if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileNav);
  if (backdrop) backdrop.addEventListener('click', closeMobileNav);

  // Close mobile nav on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });

  // Initial route
  navigateTo('dashboard');
}

export function resetSidebar() {
  localStorage.removeItem(SIDEBAR_STORAGE_KEY);
  setSidebarCollapsed(false);
}
