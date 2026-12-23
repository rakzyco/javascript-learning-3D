/**
 * COOZAI Learning Platform — Phase 5.0.3
 * Authentication Service (Supabase Auth + Hardened Session & Role Sync)
 *
 * Security Guarantees:
 *   - Public registration sends ONLY `display_name` metadata (never `role`).
 *     PostgreSQL trigger `private.handle_new_user()` always assigns `student`.
 *   - Frontend role (`guest` | `student` | `admin` | `owner`) is read from
 *     `public.user_roles` strictly for UI display; PostgreSQL RLS enforces all
 *     real permissions.
 *   - Enforces `profiles.account_status === 'active'` (`suspended`/`disabled`
 *     accounts are immediately signed out with a clear message).
 *   - Protects against `getSession()` + `onAuthStateChange()` race conditions
 *     and duplicate profile fetches via `authInitPromise`, deferred callback
 *     dispatch, monotonic `syncSeq`, and per-user `inflightProfilePromise`.
 */

import { getSupabaseClient } from './supabase-client.js';
import { isSupabaseConfigured, getAuthRedirectUrl } from '../config/supabase-config.js';

const VALID_ROLES = new Set(['student', 'admin', 'owner']);
const VALID_STATUSES = new Set(['active', 'suspended', 'disabled']);

let authState = {
  configured: isSupabaseConfigured(),
  loading: false,
  initialized: false,
  isAuthenticated: false,
  user: null,
  profile: null,
  role: 'guest',
  accountStatus: null,
  recoveryMode: false,
  lastError: null
};

const listeners = new Set();
let authInitPromise = null;
let authSubscription = null;
let activeSyncSeq = 0;
let loadedUserId = null;
let inflightProfileUserId = null;
let inflightProfilePromise = null;

function notifyListeners() {
  const snapshot = getAuthState();
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {
      // Keep other subscribers unaffected
    }
  });
}

function setAuthState(patch) {
  authState = { ...authState, ...patch };
  notifyListeners();
}

export function getAuthState() {
  return {
    ...authState,
    user: authState.user ? { ...authState.user } : null,
    profile: authState.profile ? { ...authState.profile } : null
  };
}

export function subscribeAuth(listener) {
  if (typeof listener !== 'function') return () => {};
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Maps Supabase Auth / network errors to structured bilingual error keys.
 */
export function mapAuthError(error) {
  const rawMessage = String(error?.message || error || '').trim();
  const lower = rawMessage.toLowerCase();

  if (!rawMessage) {
    return { code: 'unknown', i18nKey: 'auth.errUnknown', rawMessage: '' };
  }
  if (lower.includes('invalid login credentials') || lower.includes('invalid_credentials')) {
    return { code: 'invalid_credentials', i18nKey: 'auth.errInvalidCredentials', rawMessage };
  }
  if (lower.includes('email not confirmed')) {
    return { code: 'email_not_confirmed', i18nKey: 'auth.errEmailNotConfirmed', rawMessage };
  }
  if (lower.includes('user already registered') || lower.includes('already been registered')) {
    return { code: 'email_exists', i18nKey: 'auth.errEmailExists', rawMessage };
  }
  if (lower.includes('password should be at least') || lower.includes('weak password')) {
    return { code: 'weak_password', i18nKey: 'auth.errWeakPassword', rawMessage };
  }
  if (lower.includes('rate limit') || lower.includes('too many requests')) {
    return { code: 'rate_limit', i18nKey: 'auth.errRateLimit', rawMessage };
  }
  if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('load @supabase')) {
    return { code: 'network', i18nKey: 'auth.errNetwork', rawMessage };
  }
  return { code: 'generic', i18nKey: 'auth.errGeneric', rawMessage };
}

async function fetchProfileAndRoleDeduped(client, userId, { force = false } = {}) {
  if (!force && loadedUserId === userId && authState.profile && VALID_ROLES.has(authState.role)) {
    return {
      profile: authState.profile,
      role: authState.role,
      accountStatus: authState.accountStatus || 'active'
    };
  }

  if (!force && inflightProfilePromise && inflightProfileUserId === userId) {
    return inflightProfilePromise;
  }

  inflightProfileUserId = userId;
  inflightProfilePromise = (async () => {
    const [profileRes, roleRes] = await Promise.all([
      client
        .from('profiles')
        .select('id, display_name, username, avatar_url, account_status, preferred_theme, preferred_lang, active_lesson_id, created_at, updated_at')
        .eq('id', userId)
        .maybeSingle(),
      client
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .maybeSingle()
    ]);

    if (profileRes.error) throw profileRes.error;
    if (roleRes.error) throw roleRes.error;

    const profile = profileRes.data;
    const rawRole = roleRes.data?.role;
    const rawStatus = profile?.account_status;

    if (!profile || !VALID_STATUSES.has(rawStatus)) {
      throw new Error('Unable to verify account profile or account_status.');
    }
    if (!VALID_ROLES.has(rawRole)) {
      throw new Error('Unable to verify assigned user role.');
    }

    return { profile, role: rawRole, accountStatus: rawStatus };
  })();

  try {
    return await inflightProfilePromise;
  } finally {
    if (inflightProfileUserId === userId) {
      inflightProfileUserId = null;
      inflightProfilePromise = null;
    }
  }
}

async function syncSession(client, session, { event = 'SYNC', forceProfile = false } = {}) {
  const seq = ++activeSyncSeq;

  if (!session || !session.user) {
    loadedUserId = null;
    setAuthState({
      loading: false,
      initialized: true,
      isAuthenticated: false,
      user: null,
      profile: null,
      role: 'guest',
      accountStatus: null,
      recoveryMode: event === 'PASSWORD_RECOVERY' ? true : false,
      lastError: null
    });
    return { ok: true, isAuthenticated: false };
  }

  const user = session.user;
  const isRecovery = event === 'PASSWORD_RECOVERY' || authState.recoveryMode;

  try {
    const { profile, role, accountStatus } = await fetchProfileAndRoleDeduped(client, user.id, {
      force: forceProfile
    });

    // Discard stale async completion if a newer auth event arrived
    if (seq !== activeSyncSeq) {
      return { ok: true, stale: true };
    }

    // Enforce active account status (mirrors PostgreSQL RLS `private.is_active_user()`)
    if (accountStatus === 'suspended' || accountStatus === 'disabled') {
      loadedUserId = null;
      try {
        await client.auth.signOut();
      } catch {
        // Ignore signOut network errors when clearing blocked session
      }
      const blockedKey = accountStatus === 'disabled' ? 'auth.errAccountDisabled' : 'auth.errAccountSuspended';
      setAuthState({
        loading: false,
        initialized: true,
        isAuthenticated: false,
        user: null,
        profile: null,
        role: 'guest',
        accountStatus,
        recoveryMode: false,
        lastError: { code: accountStatus, i18nKey: blockedKey, rawMessage: '' }
      });
      return { ok: false, error: { code: accountStatus, i18nKey: blockedKey } };
    }

    loadedUserId = user.id;
    setAuthState({
      loading: false,
      initialized: true,
      isAuthenticated: true,
      user: {
        id: user.id,
        email: user.email || ''
      },
      profile,
      role,
      accountStatus,
      recoveryMode: isRecovery,
      lastError: null
    });

    return { ok: true, isAuthenticated: true, role, profile };
  } catch (err) {
    if (seq !== activeSyncSeq) {
      return { ok: true, stale: true };
    }
    loadedUserId = null;
    const mapped = mapAuthError(err);
    setAuthState({
      loading: false,
      initialized: true,
      isAuthenticated: false,
      user: null,
      profile: null,
      role: 'guest',
      accountStatus: null,
      recoveryMode: isRecovery,
      lastError: mapped
    });
    return { ok: false, error: mapped };
  }
}

/**
 * Initializes Supabase Auth once, restores persisted session via `getSession()`,
 * and subscribes to `onAuthStateChange()` with race-condition protection.
 * Safe to call when Supabase is not configured (enters Guest/Offline Mode).
 */
export async function initAuth() {
  if (authInitPromise) return authInitPromise;

  authInitPromise = (async () => {
    const configured = isSupabaseConfigured();
    if (!configured) {
      setAuthState({
        configured: false,
        loading: false,
        initialized: true,
        isAuthenticated: false,
        user: null,
        profile: null,
        role: 'guest',
        accountStatus: null,
        recoveryMode: false,
        lastError: null
      });
      return getAuthState();
    }

    setAuthState({ configured: true, loading: true, lastError: null });

    try {
      const client = await getSupabaseClient();
      if (!client) {
        setAuthState({ configured: false, loading: false, initialized: true });
        return getAuthState();
      }

      // Register listener once; defer DB queries out of Supabase's auth lock callback
      if (!authSubscription) {
        const { data } = client.auth.onAuthStateChange((event, session) => {
          setTimeout(() => {
            if (event === 'SIGNED_OUT') {
              syncSession(client, null, { event });
            } else if (event === 'PASSWORD_RECOVERY') {
              syncSession(client, session, { event: 'PASSWORD_RECOVERY', forceProfile: false });
            } else if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'USER_UPDATED') {
              syncSession(client, session, {
                event,
                forceProfile: event === 'USER_UPDATED'
              });
            } else if (event === 'TOKEN_REFRESHED' && session?.user) {
              // Avoid duplicate profile query when token refreshes for same user
              syncSession(client, session, { event, forceProfile: false });
            }
          }, 0);
        });
        authSubscription = data?.subscription || null;
      }

      const { data, error } = await client.auth.getSession();
      if (error) {
        setAuthState({
          loading: false,
          initialized: true,
          lastError: mapAuthError(error)
        });
        return getAuthState();
      }

      await syncSession(client, data?.session || null, { event: 'GET_SESSION' });
      return getAuthState();
    } catch (err) {
      setAuthState({
        configured: true,
        loading: false,
        initialized: true,
        isAuthenticated: false,
        user: null,
        profile: null,
        role: 'guest',
        lastError: mapAuthError(err)
      });
      return getAuthState();
    }
  })();

  return authInitPromise;
}

/**
 * Public Student Registration via `supabase.auth.signUp()`.
 * Sends ONLY `display_name` metadata — NEVER a role.
 * Handles Email Confirmation flow cleanly when `data.session === null`.
 */
export async function registerWithEmail({ displayName, email, password }) {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: { code: 'not_configured', i18nKey: 'auth.errNotConfigured' } };
  }

  const cleanName = String(displayName || '').trim().slice(0, 120);
  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  if (cleanName.length < 2) {
    return { ok: false, error: { code: 'invalid_name', i18nKey: 'auth.errNameRequired' } };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: { code: 'invalid_email', i18nKey: 'auth.errInvalidEmail' } };
  }
  if (rawPassword.length < 8) {
    return { ok: false, error: { code: 'weak_password', i18nKey: 'auth.errWeakPassword' } };
  }

  try {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.signUp({
      email: cleanEmail,
      password: rawPassword,
      options: {
        emailRedirectTo: getAuthRedirectUrl(),
        data: {
          display_name: cleanName
        }
      }
    });

    if (error) {
      return { ok: false, error: mapAuthError(error) };
    }

    // Supabase returns empty identities array for existing email when confirmation is on
    const existingObfuscated = Array.isArray(data?.user?.identities) && data.user.identities.length === 0;
    if (existingObfuscated) {
      return {
        ok: true,
        needsEmailConfirmation: true,
        messageKey: 'auth.msgCheckEmailGeneric'
      };
    }

    // Email confirmation enabled -> no active session yet; do NOT fetch profile
    if (!data?.session) {
      return {
        ok: true,
        needsEmailConfirmation: true,
        messageKey: 'auth.msgConfirmEmail'
      };
    }

    // Email confirmation disabled -> immediate authenticated student session
    const syncRes = await syncSession(client, data.session, { event: 'SIGNED_IN', forceProfile: true });
    if (!syncRes.ok) {
      return { ok: false, error: syncRes.error };
    }
    return {
      ok: true,
      needsEmailConfirmation: false,
      messageKey: 'auth.msgRegisterSuccess'
    };
  } catch (err) {
    return { ok: false, error: mapAuthError(err) };
  }
}

/**
 * Login via `supabase.auth.signInWithPassword()`.
 */
export async function loginWithEmail({ email, password }) {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: { code: 'not_configured', i18nKey: 'auth.errNotConfigured' } };
  }

  const cleanEmail = String(email || '').trim().toLowerCase();
  const rawPassword = String(password || '');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: { code: 'invalid_email', i18nKey: 'auth.errInvalidEmail' } };
  }
  if (!rawPassword) {
    return { ok: false, error: { code: 'password_required', i18nKey: 'auth.errPasswordRequired' } };
  }

  try {
    const client = await getSupabaseClient();
    const { data, error } = await client.auth.signInWithPassword({
      email: cleanEmail,
      password: rawPassword
    });

    if (error) {
      return { ok: false, error: mapAuthError(error) };
    }

    const syncRes = await syncSession(client, data?.session || null, {
      event: 'SIGNED_IN',
      forceProfile: true
    });

    if (!syncRes.ok) {
      return { ok: false, error: syncRes.error };
    }

    return { ok: true, messageKey: 'auth.msgLoginSuccess' };
  } catch (err) {
    return { ok: false, error: mapAuthError(err) };
  }
}

/**
 * Logout via `supabase.auth.signOut()` (preserves existing localStorage learning data).
 */
export async function logout() {
  if (!isSupabaseConfigured()) {
    setAuthState({
      isAuthenticated: false,
      user: null,
      profile: null,
      role: 'guest',
      accountStatus: null,
      recoveryMode: false,
      lastError: null
    });
    return { ok: true };
  }

  try {
    const client = await getSupabaseClient();
    const { error } = await client.auth.signOut();
    if (error) {
      return { ok: false, error: mapAuthError(error) };
    }
    loadedUserId = null;
    setAuthState({
      isAuthenticated: false,
      user: null,
      profile: null,
      role: 'guest',
      accountStatus: null,
      recoveryMode: false,
      lastError: null
    });
    return { ok: true, messageKey: 'auth.msgLogoutSuccess' };
  } catch (err) {
    return { ok: false, error: mapAuthError(err) };
  }
}

/**
 * Password Reset Request via `supabase.auth.resetPasswordForEmail()`.
 */
export async function requestPasswordReset(email) {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: { code: 'not_configured', i18nKey: 'auth.errNotConfigured' } };
  }

  const cleanEmail = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { ok: false, error: { code: 'invalid_email', i18nKey: 'auth.errInvalidEmail' } };
  }

  try {
    const client = await getSupabaseClient();
    const { error } = await client.auth.resetPasswordForEmail(cleanEmail, {
      redirectTo: getAuthRedirectUrl()
    });
    if (error) {
      return { ok: false, error: mapAuthError(error) };
    }
    return { ok: true, messageKey: 'auth.msgResetSent' };
  } catch (err) {
    return { ok: false, error: mapAuthError(err) };
  }
}

/**
 * Update password after opening a PASSWORD_RECOVERY link.
 */
export async function updatePassword(newPassword) {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: { code: 'not_configured', i18nKey: 'auth.errNotConfigured' } };
  }
  const raw = String(newPassword || '');
  if (raw.length < 8) {
    return { ok: false, error: { code: 'weak_password', i18nKey: 'auth.errWeakPassword' } };
  }

  try {
    const client = await getSupabaseClient();
    const { error } = await client.auth.updateUser({ password: raw });
    if (error) {
      return { ok: false, error: mapAuthError(error) };
    }
    setAuthState({ recoveryMode: false });
    return { ok: true, messageKey: 'auth.msgPasswordUpdated' };
  } catch (err) {
    return { ok: false, error: mapAuthError(err) };
  }
}

/**
 * Updates the signed-in user's own `display_name` (enforced by `profiles_update_own` RLS).
 */
export async function updateDisplayName(displayName) {
  if (!isSupabaseConfigured() || !authState.isAuthenticated || !authState.user) {
    return { ok: false, error: { code: 'unauthenticated', i18nKey: 'auth.errLoginRequired' } };
  }

  const cleanName = String(displayName || '').trim().slice(0, 120);
  if (cleanName.length < 2) {
    return { ok: false, error: { code: 'invalid_name', i18nKey: 'auth.errNameRequired' } };
  }

  try {
    const client = await getSupabaseClient();
    const { data, error } = await client
      .from('profiles')
      .update({ display_name: cleanName })
      .eq('id', authState.user.id)
      .select('id, display_name, username, avatar_url, account_status, preferred_theme, preferred_lang, active_lesson_id, created_at, updated_at')
      .single();

    if (error) {
      return { ok: false, error: mapAuthError(error) };
    }

    setAuthState({ profile: data });
    return { ok: true, profile: data, messageKey: 'auth.msgProfileSaved' };
  } catch (err) {
    return { ok: false, error: mapAuthError(err) };
  }
}
