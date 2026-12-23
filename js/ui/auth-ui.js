/**
 * COOZAI Learning Platform — Phase 5.0.3
 * Authentication UI Controller (Topbar Controls, Login/Register/Reset Modal, Account Profile View)
 *
 * Security Rules:
 *   - All user-supplied strings (`display_name`, `email`, error messages) are rendered
 *     strictly via `.textContent` or `.value` (NEVER interpolated into `.innerHTML`).
 *   - Public registration form collects Display Name, Email, and Password only (no role selector).
 *   - Role badge is purely visual; PostgreSQL RLS enforces all real authorization.
 */

import { t } from '../language.js';
import {
  getAuthState,
  subscribeAuth,
  loginWithEmail,
  registerWithEmail,
  logout,
  requestPasswordReset,
  updatePassword,
  updateDisplayName
} from '../services/auth-service.js';
import {
  consumePendingProtectedSection,
  isProtectedSection
} from '../services/route-guard.js';

let modalOpen = false;
let modalMode = 'login'; // 'login' | 'register' | 'forgot' | 'recovery'
let modalFeedback = null; // { type: 'error' | 'success' | 'info', text: string }
let profileFeedback = null;
let isSubmitting = false;
let formDraft = { displayName: '', email: '' };
let navigateFn = null;
let getActiveSectionFn = null;
let toastFn = null;
let initialized = false;

function el(tag, className = '', text = null) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== null && text !== undefined) node.textContent = String(text);
  return node;
}

function resolveFeedbackText(res, fallbackKey) {
  if (!res) return t(fallbackKey);
  if (res.messageKey) return t(res.messageKey);
  if (res.error?.i18nKey) return t(res.error.i18nKey);
  return t(fallbackKey);
}

function getRoleLabel(role) {
  if (role === 'owner') return t('auth.roleOwner');
  if (role === 'admin') return t('auth.roleAdmin');
  if (role === 'student') return t('auth.roleStudent');
  return t('auth.roleGuest');
}

function getDisplayInitial(state) {
  const name = state.profile?.display_name || state.user?.email || 'U';
  return name.trim().charAt(0).toUpperCase() || 'U';
}

/* ============================================================================
 * 1. Topbar Auth Controls (#auth-topbar-slot)
 * ============================================================================ */
function renderTopbarAuth() {
  const slot = document.getElementById('auth-topbar-slot');
  if (!slot) return;

  const state = getAuthState();
  slot.textContent = '';

  if (state.loading && !state.initialized) {
    const pill = el('span', 'auth-status-pill', t('auth.checkingSession'));
    slot.appendChild(pill);
    return;
  }

  if (!state.isAuthenticated) {
    const wrap = el('div', 'auth-topbar-guest');

    const loginBtn = el('button', 'btn btn-secondary btn-sm auth-topbar-btn', t('auth.loginBtn'));
    loginBtn.type = 'button';
    loginBtn.id = 'topbar-login-btn';
    loginBtn.addEventListener('click', () => openAuthModal('login'));

    const registerBtn = el('button', 'btn btn-primary btn-sm auth-topbar-btn auth-register-cta', t('auth.registerBtn'));
    registerBtn.type = 'button';
    registerBtn.id = 'topbar-register-btn';
    registerBtn.addEventListener('click', () => openAuthModal('register'));

    wrap.appendChild(loginBtn);
    wrap.appendChild(registerBtn);
    slot.appendChild(wrap);
    return;
  }

  const wrap = el('div', 'auth-topbar-user');

  const profileBtn = el('button', 'auth-user-chip');
  profileBtn.type = 'button';
  profileBtn.id = 'topbar-account-btn';
  profileBtn.title = t('auth.openAccount');

  const avatar = el('span', 'auth-avatar-badge', getDisplayInitial(state));
  avatar.setAttribute('aria-hidden', 'true');

  const nameSpan = el('span', 'auth-user-name', state.profile?.display_name || state.user?.email || t('auth.roleStudent'));
  const roleBadge = el('span', `auth-role-badge role-${state.role}`, getRoleLabel(state.role));

  profileBtn.appendChild(avatar);
  profileBtn.appendChild(nameSpan);
  profileBtn.appendChild(roleBadge);
  profileBtn.addEventListener('click', () => {
    if (typeof navigateFn === 'function') navigateFn('account');
  });

  const logoutBtn = el('button', 'btn btn-secondary btn-sm auth-logout-btn', t('auth.logoutBtn'));
  logoutBtn.type = 'button';
  logoutBtn.id = 'topbar-logout-btn';
  logoutBtn.addEventListener('click', handleLogout);

  wrap.appendChild(profileBtn);
  wrap.appendChild(logoutBtn);
  slot.appendChild(wrap);
}

/* ============================================================================
 * 2. Protected Account Profile View (#view-account)
 * ============================================================================ */
function renderAccountView() {
  const container = document.getElementById('account-view-content');
  if (!container) return;

  const state = getAuthState();
  container.textContent = '';

  if (!state.isAuthenticated) {
    const card = el('article', 'card auth-guard-card');
    card.appendChild(el('h2', 'section-title', t('auth.protectedTitle')));
    card.appendChild(el('p', 'card-desc', t('auth.protectedDesc')));
    const actions = el('div', 'auth-inline-actions');
    const loginBtn = el('button', 'btn btn-primary btn-sm', t('auth.loginBtn'));
    loginBtn.type = 'button';
    loginBtn.addEventListener('click', () => openAuthModal('login'));
    const regBtn = el('button', 'btn btn-secondary btn-sm', t('auth.registerBtn'));
    regBtn.type = 'button';
    regBtn.addEventListener('click', () => openAuthModal('register'));
    actions.appendChild(loginBtn);
    actions.appendChild(regBtn);
    card.appendChild(actions);
    container.appendChild(card);
    return;
  }

  const grid = el('div', 'auth-account-grid');

  // Card 1: Profile Overview
  const overviewCard = el('article', 'card auth-profile-card');
  const header = el('div', 'auth-profile-header');
  const avatarLg = el('div', 'auth-avatar-lg', getDisplayInitial(state));
  avatarLg.setAttribute('aria-hidden', 'true');
  const meta = el('div', 'auth-profile-meta');
  meta.appendChild(el('h2', 'card-title-lg', state.profile?.display_name || t('auth.roleStudent')));
  meta.appendChild(el('p', 'card-desc auth-email-line', state.user?.email || ''));
  const badgeRow = el('div', 'auth-badge-row');
  badgeRow.appendChild(el('span', `auth-role-badge role-${state.role}`, getRoleLabel(state.role)));
  badgeRow.appendChild(el('span', 'auth-status-badge status-active', t('auth.statusActive')));
  meta.appendChild(badgeRow);
  header.appendChild(avatarLg);
  header.appendChild(meta);
  overviewCard.appendChild(header);

  const rlsNote = el('p', 'auth-security-note', t('auth.rlsNotice'));
  overviewCard.appendChild(rlsNote);

  const logoutRow = el('div', 'auth-inline-actions');
  const signOutBtn = el('button', 'btn btn-secondary btn-sm', t('auth.logoutBtn'));
  signOutBtn.type = 'button';
  signOutBtn.addEventListener('click', handleLogout);
  logoutRow.appendChild(signOutBtn);
  overviewCard.appendChild(logoutRow);

  // Card 2: Edit Display Name
  const editCard = el('article', 'card auth-profile-card');
  editCard.appendChild(el('h2', 'section-title', t('auth.editProfileTitle')));
  editCard.appendChild(el('p', 'card-desc', t('auth.editProfileDesc')));

  if (profileFeedback) {
    const alert = el('div', `auth-alert auth-alert-${profileFeedback.type}`, profileFeedback.text);
    alert.setAttribute('role', 'alert');
    editCard.appendChild(alert);
  }

  const form = el('form', 'auth-form');
  form.id = 'auth-profile-form';

  const group = el('div', 'auth-field');
  const label = el('label', 'auth-label', t('auth.displayNameLabel'));
  label.htmlFor = 'account-display-name-input';
  const input = el('input', 'auth-input');
  input.type = 'text';
  input.id = 'account-display-name-input';
  input.name = 'displayName';
  input.required = true;
  input.minLength = 2;
  input.maxLength = 120;
  input.value = state.profile?.display_name || '';
  group.appendChild(label);
  group.appendChild(input);
  form.appendChild(group);

  const saveBtn = el('button', 'btn btn-primary btn-sm', isSubmitting ? t('auth.saving') : t('auth.saveProfileBtn'));
  saveBtn.type = 'submit';
  saveBtn.disabled = isSubmitting;
  form.appendChild(saveBtn);

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (isSubmitting) return;
    isSubmitting = true;
    profileFeedback = null;
    renderAccountView();
    const res = await updateDisplayName(input.value);
    isSubmitting = false;
    profileFeedback = res.ok
      ? { type: 'success', text: resolveFeedbackText(res, 'auth.msgProfileSaved') }
      : { type: 'error', text: resolveFeedbackText(res, 'auth.errGeneric') };
    renderTopbarAuth();
    renderAccountView();
  });

  editCard.appendChild(form);
  grid.appendChild(overviewCard);
  grid.appendChild(editCard);
  container.appendChild(grid);
}

/* ============================================================================
 * 3. Auth Modal (Login / Register / Forgot Password / Update Password)
 * ============================================================================ */
function buildField({ id, type, labelText, placeholderText, autocomplete, required = true, minLength = null, maxLength = null }) {
  const group = el('div', 'auth-field');
  const label = el('label', 'auth-label', labelText);
  label.htmlFor = id;
  const input = el('input', 'auth-input');
  input.type = type;
  input.id = id;
  input.name = id;
  input.required = required;
  if (placeholderText) input.placeholder = placeholderText;
  if (autocomplete) input.autocomplete = autocomplete;
  if (minLength !== null) input.minLength = minLength;
  if (maxLength !== null) input.maxLength = maxLength;
  group.appendChild(label);
  group.appendChild(input);
  return { group, input };
}

function renderAuthModal() {
  const root = document.getElementById('auth-modal-root');
  if (!root) return;

  root.textContent = '';
  if (!modalOpen) return;

  const state = getAuthState();

  const overlay = el('div', 'modal-overlay auth-modal-overlay');
  overlay.id = 'auth-modal';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'auth-modal-title');
  overlay.addEventListener('click', (ev) => {
    if (ev.target === overlay && !isSubmitting) closeAuthModal();
  });

  const dialog = el('div', 'modal-dialog card auth-modal-dialog');

  // Header
  const header = el('div', 'modal-header auth-modal-header');
  const brandPill = el('span', 'pill-tag accent auth-brand-pill', 'COOZAI Auth');
  const closeBtn = el('button', 'icon-btn auth-close-btn', '×');
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', t('common.close'));
  closeBtn.addEventListener('click', () => {
    if (!isSubmitting) closeAuthModal();
  });
  header.appendChild(brandPill);
  header.appendChild(closeBtn);
  dialog.appendChild(header);

  // Mode Tabs (Login / Register) when not in recovery mode
  if (modalMode === 'login' || modalMode === 'register') {
    const tabs = el('div', 'auth-tabs');
    tabs.setAttribute('role', 'tablist');

    const loginTab = el('button', `auth-tab${modalMode === 'login' ? ' active' : ''}`, t('auth.loginBtn'));
    loginTab.type = 'button';
    loginTab.setAttribute('role', 'tab');
    loginTab.setAttribute('aria-selected', String(modalMode === 'login'));
    loginTab.addEventListener('click', () => switchModalMode('login'));

    const regTab = el('button', `auth-tab${modalMode === 'register' ? ' active' : ''}`, t('auth.registerBtn'));
    regTab.type = 'button';
    regTab.setAttribute('role', 'tab');
    regTab.setAttribute('aria-selected', String(modalMode === 'register'));
    regTab.addEventListener('click', () => switchModalMode('register'));

    tabs.appendChild(loginTab);
    tabs.appendChild(regTab);
    dialog.appendChild(tabs);
  }

  // Title & Subtitle
  const titleKey =
    modalMode === 'register' ? 'auth.registerTitle'
    : modalMode === 'forgot' ? 'auth.forgotTitle'
    : modalMode === 'recovery' ? 'auth.recoveryTitle'
    : 'auth.loginTitle';
  const descKey =
    modalMode === 'register' ? 'auth.registerDesc'
    : modalMode === 'forgot' ? 'auth.forgotDesc'
    : modalMode === 'recovery' ? 'auth.recoveryDesc'
    : 'auth.loginDesc';

  const titleEl = el('h3', 'card-title-lg auth-modal-title', t(titleKey));
  titleEl.id = 'auth-modal-title';
  dialog.appendChild(titleEl);
  dialog.appendChild(el('p', 'card-desc auth-modal-desc', t(descKey)));

  // Guest / Unconfigured Notice
  if (!state.configured) {
    const notice = el('div', 'auth-alert auth-alert-info', t('auth.notConfiguredNotice'));
    notice.setAttribute('role', 'status');
    dialog.appendChild(notice);
  }

  // Feedback Banner
  if (modalFeedback) {
    const alert = el('div', `auth-alert auth-alert-${modalFeedback.type}`, modalFeedback.text);
    alert.setAttribute('role', 'alert');
    dialog.appendChild(alert);
  }

  // Form
  const form = el('form', 'auth-form');
  form.id = `auth-form-${modalMode}`;

  let nameField = null;
  let emailField = null;
  let passwordField = null;
  let confirmField = null;

  if (modalMode === 'register') {
    nameField = buildField({
      id: 'auth-display-name',
      type: 'text',
      labelText: t('auth.displayNameLabel'),
      placeholderText: t('auth.displayNamePlaceholder'),
      autocomplete: 'name',
      minLength: 2,
      maxLength: 120
    });
    nameField.input.value = formDraft.displayName;
    nameField.input.addEventListener('input', () => {
      formDraft.displayName = nameField.input.value;
    });
    form.appendChild(nameField.group);
  }

  if (modalMode === 'login' || modalMode === 'register' || modalMode === 'forgot') {
    emailField = buildField({
      id: 'auth-email',
      type: 'email',
      labelText: t('auth.emailLabel'),
      placeholderText: 'student@example.com',
      autocomplete: 'email'
    });
    emailField.input.value = formDraft.email;
    emailField.input.addEventListener('input', () => {
      formDraft.email = emailField.input.value;
    });
    form.appendChild(emailField.group);
  }

  if (modalMode === 'login' || modalMode === 'register' || modalMode === 'recovery') {
    passwordField = buildField({
      id: 'auth-password',
      type: 'password',
      labelText: modalMode === 'recovery' ? t('auth.newPasswordLabel') : t('auth.passwordLabel'),
      placeholderText: '••••••••',
      autocomplete: modalMode === 'login' ? 'current-password' : 'new-password',
      minLength: modalMode === 'login' ? 1 : 8
    });
    form.appendChild(passwordField.group);
  }

  if (modalMode === 'register' || modalMode === 'recovery') {
    confirmField = buildField({
      id: 'auth-password-confirm',
      type: 'password',
      labelText: t('auth.confirmPasswordLabel'),
      placeholderText: '••••••••',
      autocomplete: 'new-password',
      minLength: 8
    });
    form.appendChild(confirmField.group);
  }

  const submitLabel = isSubmitting
    ? t('auth.submitting')
    : modalMode === 'register' ? t('auth.createStudentBtn')
    : modalMode === 'forgot' ? t('auth.sendResetBtn')
    : modalMode === 'recovery' ? t('auth.updatePasswordBtn')
    : t('auth.loginBtn');

  const submitBtn = el('button', 'btn btn-primary auth-submit-btn', submitLabel);
  submitBtn.type = 'submit';
  submitBtn.disabled = isSubmitting || !state.configured;
  form.appendChild(submitBtn);

  // Secondary links
  const footerLinks = el('div', 'auth-footer-links');
  if (modalMode === 'login') {
    const forgotBtn = el('button', 'auth-link-btn', t('auth.forgotLink'));
    forgotBtn.type = 'button';
    forgotBtn.addEventListener('click', () => switchModalMode('forgot'));
    footerLinks.appendChild(forgotBtn);
  } else if (modalMode === 'forgot') {
    const backBtn = el('button', 'auth-link-btn', t('auth.backToLogin'));
    backBtn.type = 'button';
    backBtn.addEventListener('click', () => switchModalMode('login'));
    footerLinks.appendChild(backBtn);
  }
  if (footerLinks.childNodes.length > 0) {
    form.appendChild(footerLinks);
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (isSubmitting || !state.configured) return;

    if (nameField) formDraft.displayName = nameField.input.value;
    if (emailField) formDraft.email = emailField.input.value;

    if ((modalMode === 'register' || modalMode === 'recovery') && confirmField && passwordField) {
      if (passwordField.input.value !== confirmField.input.value) {
        modalFeedback = { type: 'error', text: t('auth.errPasswordMismatch') };
        renderAuthModal();
        return;
      }
    }

    isSubmitting = true;
    modalFeedback = null;
    renderAuthModal();

    let res;
    if (modalMode === 'login') {
      res = await loginWithEmail({
        email: emailField.input.value,
        password: passwordField.input.value
      });
    } else if (modalMode === 'register') {
      res = await registerWithEmail({
        displayName: nameField.input.value,
        email: emailField.input.value,
        password: passwordField.input.value
      });
    } else if (modalMode === 'forgot') {
      res = await requestPasswordReset(emailField.input.value);
    } else {
      res = await updatePassword(passwordField.input.value);
    }

    isSubmitting = false;

    if (!res.ok) {
      const baseText = resolveFeedbackText(res, 'auth.errGeneric');
      const detail = res.error?.code === 'generic' && res.error?.rawMessage
        ? ` (${res.error.rawMessage})`
        : '';
      modalFeedback = { type: 'error', text: `${baseText}${detail}` };
      renderAuthModal();
      return;
    }

    formDraft = { displayName: '', email: '' };

    // Register with Email Confirmation (no session yet) or Forgot Password
    if (modalMode === 'forgot' || (modalMode === 'register' && res.needsEmailConfirmation)) {
      modalFeedback = { type: 'success', text: resolveFeedbackText(res, 'auth.msgConfirmEmail') };
      renderAuthModal();
      return;
    }

    // Authenticated success (Login, instant Register, or Recovery Password Update)
    closeAuthModal();
    if (typeof toastFn === 'function') {
      toastFn(resolveFeedbackText(res, 'auth.msgLoginSuccess'));
    }

    const pending = consumePendingProtectedSection();
    if (pending && typeof navigateFn === 'function') {
      navigateFn(pending);
    }
  });

  dialog.appendChild(form);
  overlay.appendChild(dialog);
  root.appendChild(overlay);
}

async function handleLogout() {
  const res = await logout();
  profileFeedback = null;
  if (typeof toastFn === 'function') {
    toastFn(resolveFeedbackText(res, 'auth.msgLogoutSuccess'));
  }
  const current = typeof getActiveSectionFn === 'function' ? getActiveSectionFn() : null;
  if (current && isProtectedSection(current) && typeof navigateFn === 'function') {
    navigateFn('dashboard');
  }
}

export function switchModalMode(mode) {
  modalMode = mode;
  modalFeedback = null;
  renderAuthModal();
}

export function openAuthModal(mode = 'login', initialFeedback = null) {
  modalMode = mode;
  modalOpen = true;
  modalFeedback = initialFeedback;
  renderAuthModal();
}

export function closeAuthModal() {
  modalOpen = false;
  modalFeedback = null;
  formDraft = { displayName: '', email: '' };
  renderAuthModal();
}

export function refreshAuthUILanguage() {
  renderTopbarAuth();
  renderAccountView();
  if (modalOpen) renderAuthModal();
}

export function initAuthUI({ navigate, getActiveSection, showToast } = {}) {
  if (initialized) return;
  initialized = true;
  navigateFn = typeof navigate === 'function' ? navigate : null;
  getActiveSectionFn = typeof getActiveSection === 'function' ? getActiveSection : null;
  toastFn = typeof showToast === 'function' ? showToast : null;

  // Escape key closes modal
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && modalOpen && !isSubmitting) {
      closeAuthModal();
    }
  });

  subscribeAuth((state) => {
    renderTopbarAuth();
    renderAccountView();

    if (state.initialized && !state.isAuthenticated && typeof navigateFn === 'function') {
      const current = typeof getActiveSectionFn === 'function' ? getActiveSectionFn() : null;
      const hashSection = typeof window !== 'undefined'
        ? String(window.location.hash || '').replace(/^#\/?/, '').split('/')[0]
        : '';
      if ((current && isProtectedSection(current)) || (hashSection && isProtectedSection(hashSection))) {
        navigateFn('dashboard', { replaceHash: true });
      }
    }

    if (state.recoveryMode && !modalOpen) {
      openAuthModal('recovery');
    }

    if (state.lastError && (state.lastError.code === 'suspended' || state.lastError.code === 'disabled')) {
      openAuthModal('login', {
        type: 'error',
        text: t(state.lastError.i18nKey)
      });
    }
  });

  renderTopbarAuth();
  renderAccountView();
}
