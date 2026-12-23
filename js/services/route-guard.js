/**
 * COOZAI Learning Platform — Phase 5.0.3
 * Route Guard (UI-Level Protected Routes)
 *
 * SECURITY NOTE:
 *   Frontend role checks control UI visibility and route navigation ONLY.
 *   All real data authorization is enforced by PostgreSQL Row Level Security (RLS).
 *
 * Existing 7 public routes remain 100% accessible in Guest / Offline Mode:
 *   dashboard, learning-path, lessons, playground, practice, progress, settings
 */

const PROTECTED_SECTION_ROLES = Object.freeze({
  account: ['student', 'admin', 'owner'],
  'admin-panel': ['admin', 'owner'],
  'owner-panel': ['owner']
});

let pendingProtectedSection = null;

export function isProtectedSection(section) {
  return Object.prototype.hasOwnProperty.call(PROTECTED_SECTION_ROLES, section);
}

export function getAllowedRolesForSection(section) {
  return PROTECTED_SECTION_ROLES[section] || null;
}

/**
 * Evaluates whether `authState` can access `section`.
 * Returns `{ allowed: true }` or `{ allowed: false, reason: 'unauthenticated' | 'forbidden' }`.
 */
export function canAccessSection(section, authState) {
  if (!isProtectedSection(section)) {
    return { allowed: true };
  }

  if (!authState || !authState.isAuthenticated) {
    return { allowed: false, reason: 'unauthenticated' };
  }

  const allowedRoles = PROTECTED_SECTION_ROLES[section];
  if (!allowedRoles.includes(authState.role)) {
    return { allowed: false, reason: 'forbidden' };
  }

  return { allowed: true };
}

export function setPendingProtectedSection(section) {
  pendingProtectedSection = isProtectedSection(section) ? section : null;
}

export function consumePendingProtectedSection() {
  const next = pendingProtectedSection;
  pendingProtectedSection = null;
  return next;
}
