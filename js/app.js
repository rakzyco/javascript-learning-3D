/**
 * Application Entry Point — Bootstraps Theme, Language, Navigation,
 * Dashboard, Stage 2 Interactive Lessons, Standalone Three.js Playground, and Practice Runner.
 */

import { initTheme, resetTheme } from './theme.js';
import { initLanguage, resetLanguage, t } from './language.js';
import { initNavigation, updateTopbarMeta, resetSidebar } from './navigation.js';
import {
  initDashboardInteractions,
  syncDashboardProgress,
  syncCubeControlsUI,
  resetMotionPreference,
  showToast
} from './dashboard.js';
import {
  initLessons,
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
    showToast(lang === 'km' ? t('toast.langKm') : t('toast.langEn'));
  });

  initLessons();
  initPlayground();
  initPractice();
  initDashboardInteractions();

  initNavigation((section) => {
    if (section === 'playground') {
      ensurePlaygroundMounted();
    }
  });

  // Settings: Reset Preferences button
  const resetBtn = document.getElementById('reset-settings-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetTheme();
      resetLanguage();
      resetSidebar();
      resetMotionPreference();
      updateTopbarMeta();
      syncDashboardProgress();
      refreshLessonsTheme();
      refreshLessonsLanguage();
      refreshPlaygroundTheme();
      refreshPlaygroundLanguage();
      refreshPracticeLanguage();
      showToast(t('toast.settingsReset'));
    });
  }
}

document.addEventListener('DOMContentLoaded', bootstrapApp);
