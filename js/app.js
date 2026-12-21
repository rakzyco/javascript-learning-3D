/**
 * Application Entry Point — Bootstraps Theme, Language, Navigation,
 * and Dashboard interactions in a clean modular sequence.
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

function bootstrapApp() {
  initTheme((theme) => {
    showToast(theme === 'dark' ? t('toast.themeDark') : t('toast.themeLight'));
  });

  initLanguage((lang) => {
    updateTopbarMeta();
    syncCubeControlsUI();
    showToast(lang === 'km' ? t('toast.langKm') : t('toast.langEn'));
  });

  initNavigation();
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
      showToast(t('toast.settingsReset'));
    });
  }
}

document.addEventListener('DOMContentLoaded', bootstrapApp);
