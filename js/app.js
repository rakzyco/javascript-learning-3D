/**
 * Application Entry Point — Bootstraps Theme, Language, Navigation,
 * Dashboard, Modular Lesson System, Standalone Three.js Playground,
 * Practice Runner, and Supabase Authentication UI.
 */

import { initTheme, resetTheme } from './theme.js';
import { initLanguage, resetLanguage, t } from './language.js';
import {
  initNavigation,
  navigateTo,
  getActiveSection,
  setRouteGuard,
  updateTopbarMeta,
  resetSidebar
} from './navigation.js';
import {
  initDashboardInteractions,
  syncDashboardProgress,
  syncCubeControlsUI,
  resetMotionPreference,
  showToast
} from './dashboard.js';
import {
  initLessons,
  ensureActiveLessonLoaded,
  refreshLessonsLanguage,
  refreshLessonsTheme
} from './lessons.js';
import {
  initPlayground,
  ensurePlaygroundMounted,
  refreshPlaygroundTheme,
  refreshPlaygroundLanguage
} from './playground.js';
import {
  initPractice,
  refreshPracticeLanguage
} from './practice.js';
import { initAuth, getAuthState } from './services/auth-service.js';
import {
  canAccessSection,
  setPendingProtectedSection,
  consumePendingProtectedSection
} from './services/route-guard.js';
import {
  initAuthUI,
  openAuthModal,
  refreshAuthUILanguage
} from './ui/auth-ui.js';

function bootstrapApp() {
  initTheme((theme) => {
    refreshLessonsTheme();
    refreshPlaygroundTheme();
    showToast(theme === 'dark' ? t('toast.themeDark') : t('toast.themeLight'));
  });

  initLanguage((lang) => {
    updateTopbarMeta();
    syncCubeControlsUI();
    syncDashboardProgress();
    refreshLessonsLanguage();
    refreshPlaygroundLanguage();
    refreshPracticeLanguage();
    refreshAuthUILanguage();
    showToast(lang === 'km' ? t('toast.langKm') : t('toast.langEn'));
  });

  initLessons();
  initPlayground();
  initPractice();
  initDashboardInteractions();

  // Register route guard before initializing navigation so direct protected hashes
  // (e.g., #account) are checked safely without blocking public routes.
  setRouteGuard((section) => {
    const authState = getAuthState();
    const access = canAccessSection(section, authState);
    if (access.allowed) return true;

    if (access.reason === 'unauthenticated') {
      setPendingProtectedSection(section);
      if (authState.initialized) {
        openAuthModal('login', {
          type: 'info',
          text: t('auth.protectedDesc')
        });
      }
      return false;
    }

    if (access.reason === 'forbidden') {
      showToast(t('auth.errForbidden'));
      return false;
    }

    return false;
  });

  initAuthUI({
    navigate: navigateTo,
    getActiveSection,
    showToast
  });

  initNavigation((section, routeInfo = {}) => {
    if (section === 'lessons') {
      ensureActiveLessonLoaded(routeInfo.lessonId || null);
    } else if (section === 'playground') {
      ensurePlaygroundMounted();
    }
  });

  // Non-blocking session restoration: preserves instant offline/guest startup
  // for all 7 public routes and resumes any pending protected route if authenticated.
  initAuth().then((state) => {
    const pending = consumePendingProtectedSection();
    if (!pending) return;

    if (state.isAuthenticated && canAccessSection(pending, state).allowed) {
      navigateTo(pending, { replaceHash: true });
    } else if (!state.isAuthenticated) {
      setPendingProtectedSection(pending);
      openAuthModal('login', {
        type: 'info',
        text: t('auth.protectedDesc')
      });
    }
  });

  // Settings: Reset Preferences button
  const resetBtn = document.getElementById('reset-settings-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetTheme();
      resetLanguage({ notify: false });
      resetSidebar();
      resetMotionPreference();
      updateTopbarMeta();
      syncCubeControlsUI();
      syncDashboardProgress();
      refreshLessonsTheme();
      refreshLessonsLanguage();
      refreshPlaygroundTheme();
      refreshPlaygroundLanguage();
      refreshPracticeLanguage();
      refreshAuthUILanguage();
      showToast(t('toast.settingsReset'));
    });
  }
}

document.addEventListener('DOMContentLoaded', bootstrapApp);
