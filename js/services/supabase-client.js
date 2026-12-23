/**
 * COOZAI Learning Platform — Phase 5.0.3
 * Lazy Dynamic ESM Singleton Supabase Client (Vanilla JS + GitHub Pages)
 *
 * Uses dynamic `import()` from pinned ESM CDNs ONLY when `isSupabaseConfigured()`
 * is true. When unconfigured or offline, zero network calls are attempted and
 * `getSupabaseClient()` resolves cleanly to `null` (Guest/Offline Mode).
 */

import { getSupabaseConfig, isSupabaseConfigured } from '../config/supabase-config.js';

const SUPABASE_ESM_URLS = [
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/+esm',
  'https://esm.sh/@supabase/supabase-js@2.49.1'
];

let clientInstance = null;
let clientPromise = null;
let sdkModuleCache = null;

async function loadSupabaseSdk() {
  if (sdkModuleCache) return sdkModuleCache;

  let lastError = null;
  for (const url of SUPABASE_ESM_URLS) {
    try {
      const mod = await import(url);
      if (mod && typeof mod.createClient === 'function') {
        sdkModuleCache = mod;
        return mod;
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error('Unable to load @supabase/supabase-js ESM bundle.');
}

/**
 * Returns the singleton Supabase client, or `null` if Supabase is not configured.
 */
export async function getSupabaseClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (clientInstance) {
    return clientInstance;
  }

  if (!clientPromise) {
    clientPromise = (async () => {
      const { url, publishableKey } = getSupabaseConfig();
      const { createClient } = await loadSupabaseSdk();
      clientInstance = createClient(url, publishableKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: 'pkce',
          storageKey: 'coozai_supabase_auth'
        }
      });
      return clientInstance;
    })().catch((err) => {
      clientPromise = null;
      throw err;
    });
  }

  return clientPromise;
}

/**
 * Test helper: resets cached client state (used only by automated QA tests).
 */
export function __resetSupabaseClientForTests() {
  clientInstance = null;
  clientPromise = null;
}
