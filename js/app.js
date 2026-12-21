/**
 * Application Entry Point — Bootstraps Theme, Language, Navigation,
 * Dashboard interactions, and Stage 2 Interactive Lessons in a clean modular sequence.
 */

import { initTheme, resetTheme } from './theme.js';
import { initLanguage, resetLanguage, t } from './language.js';
import { initNavigation, updateTopbarMeta, resetSidebar } from './navigation.js';
import {
  initDashboardInteractions,
  syncCubeControlsUI,
  resetMotionPreference,
  showToast
} from './dashboard.js';
import {
  initLessons,
  refreshLessonsLanguage,
  refreshLessonsTheme
} from './lessons.js';

function bootstrapApp() {
  initTheme((theme) => {
    refreshLessonsTheme();
    showToast(theme === 'dark' ? t('toast.themeDark') : t('toast.themeLight'));
  });

  initLanguage((lang) => {
    updateTopbarMeta();
    syncCubeControlsUI();
    refreshLessonsLanguage();
    showToast(lang === 'km' ? t('toast.langKm') : t('toast.langEn'));
  });

  initNavigation();
  initLessons();
  initDashboardInteractions();

  // Settings: Reset Preferences button
  const resetBtn = document.getElementById('reset-settings-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetTheme();
      resetLanguage();
      resetSidebar();
      resetMotionPreference();
      updateTopbarMeta();
      refreshLessonsTheme();
      refreshLessonsLanguage();
      showToast(t('toast.settingsReset'));
    });
  }
}

document.addEventListener('DOMContentLoaded', bootstrapApp);
