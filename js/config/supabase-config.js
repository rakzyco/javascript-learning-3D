/**
 * COOZAI Learning Platform — Phase 5.0.3
 * Safe Public Supabase Configuration (Vanilla JS ES Modules + GitHub Pages)
 *
 * SECURITY RULES:
 *   - ONLY place your public SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY (anon key) here.
 *   - NEVER place SUPABASE_SERVICE_ROLE_KEY, database passwords, or private secrets
 *     in frontend JavaScript or HTML.
 *   - If left empty (default), the app safely runs in Guest / Offline Mode so all
 *     59 stages, 56 practice challenges, 18 visualizers, and Three.js work normally.
 *
 * Optional runtime override (e.g. for local testing without editing this file):
 *   window.__COOZAI_SUPABASE_CONFIG__ = {
 *     url: 'https://YOUR-PROJECT-REF.supabase.co',
 *     publishableKey: 'YOUR-SUPABASE-ANON-OR-PUBLISHABLE-KEY'
 *   };
 */

const DEFAULT_CONFIG = Object.freeze({
  url: '',
  publishableKey: ''
});

function readRuntimeOverride() {
  if (typeof window === 'undefined') return null;
  const cfg = window.__COOZAI_SUPABASE_CONFIG__;
  if (!cfg || typeof cfg !== 'object') return null;
  return {
    url: typeof cfg.url === 'string' ? cfg.url.trim() : '',
    publishableKey: typeof cfg.publishableKey === 'string' ? cfg.publishableKey.trim() : ''
  };
}

export function getSupabaseConfig() {
  const override = readRuntimeOverride();
  const url = (override && override.url) || DEFAULT_CONFIG.url.trim();
  const publishableKey = (override && override.publishableKey) || DEFAULT_CONFIG.publishableKey.trim();

  return {
    url,
    publishableKey
  };
}

/**
 * Returns true only when both a valid HTTPS/HTTP Supabase URL and a non-empty
 * publishable/anon key are configured (and never a placeholder string).
 */
export function isSupabaseConfigured() {
  const { url, publishableKey } = getSupabaseConfig();
  if (!url || !publishableKey) return false;
  if (!/^https?:\/\/[a-z0-9.-]+/i.test(url)) return false;
  if (/YOUR[-_]|REPLACE[-_]|EXAMPLE/i.test(url) || /YOUR[-_]|REPLACE[-_]/i.test(publishableKey)) {
    return false;
  }
  return publishableKey.length >= 20;
}

export function getAuthRedirectUrl() {
  if (typeof window === 'undefined' || !window.location) return undefined;
  return `${window.location.origin}${window.location.pathname}`;
}
