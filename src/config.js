/**
 * Build-time configuration. Vite replaces `import.meta.env.*` when it bundles
 * the app, so nothing here is secret and nothing should be.
 *
 * Registration endpoint resolution:
 *   1. VITE_REGISTRATION_API_URL, if set (see .env.example).
 *   2. Otherwise, in `npm run dev`, the supplied local API.
 *   3. Otherwise (a production build with no URL) → `null`: the form runs in
 *      clearly labelled local-only mode and sends nothing anywhere.
 *      A deployed site must never point at a localhost address.
 */

/** The supplied local API (local-api/server.py), used by `npm run dev`. */
export const LOCAL_DEV_API_URL = 'http://127.0.0.1:8765/api/register';

const configuredUrl = import.meta.env.VITE_REGISTRATION_API_URL?.trim();

/** @type {string | null} */
export const REGISTRATION_API_URL = configuredUrl
  || (import.meta.env.DEV ? LOCAL_DEV_API_URL : null);
