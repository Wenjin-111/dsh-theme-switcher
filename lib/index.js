/**
 * dsh-theme-switcher - host half.
 *
 * Theme switching is entirely client-side: the browser half overrides
 * theme tokens (`theme.overrideTokens`) and injects per-style CSS.
 * This host plugin exists so the bundle row mounts cleanly; it owns
 * no services and performs no work.
 *
 * Future work: a durable "default theme at startup" preference written
 * through the settings scope.
 */
export const name = "theme-switcher";

export function apply() {}
