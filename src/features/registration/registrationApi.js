/**
 * Sends a registration to the API.
 *
 * Contract (local-api/README.md):
 *   POST {url}  JSON { full_name, email, program, consent: true }
 *   201 → accepted · 422 → invalid fields · 400 → malformed JSON
 *
 * When `url` is null (a hosted build with no approved endpoint) nothing is
 * sent; the caller gets a `local` result so the UI can say so honestly.
 */

export const SUBMISSION_MODE = Object.freeze({
  /** Accepted by the API. */
  API: 'api',
  /** No API configured: validated in the browser only, nothing transmitted. */
  LOCAL: 'local',
});

const DEFAULT_TIMEOUT_MS = 10000;

/** User-facing messages for each failure kind. */
export const SUBMISSION_ERROR_MESSAGES = Object.freeze({
  rejected: 'Please review the highlighted fields.',
  unavailable:
    'We couldn’t reach the registration service. Check your connection and try again in a moment.',
  server: 'Something went wrong on our side. Please try again in a moment.',
});

/** An error whose `message` is safe to show to the user. */
export class RegistrationError extends Error {
  /** @param {'rejected' | 'unavailable' | 'server'} code */
  constructor(code) {
    super(SUBMISSION_ERROR_MESSAGES[code]);
    this.name = 'RegistrationError';
    this.code = code;
  }
}

/**
 * Maps form state to the API's snake_case request body.
 * @param {import('./validation').RegistrationValues} values
 */
export function toRequestBody(values) {
  return {
    full_name: values.fullName.trim(),
    email: values.email.trim(),
    program: values.program,
    consent: values.consent === true,
  };
}

/**
 * @param {ReturnType<typeof toRequestBody>} body
 * @param {object} options
 * @param {string | null} options.url          Endpoint, or null for local-only mode.
 * @param {typeof fetch} [options.fetchImpl]   Injected in tests.
 * @param {number} [options.timeoutMs]         Abort the request after this long.
 * @returns {Promise<{ mode: 'api' | 'local' }>}
 * @throws {RegistrationError}
 */
export async function sendRegistration(
  body,
  { url, fetchImpl = globalThis.fetch, timeoutMs = DEFAULT_TIMEOUT_MS },
) {
  if (!url) return { mode: SUBMISSION_MODE.LOCAL };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  let response;
  try {
    response = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    // Network failure, CORS rejection, server not running, or timeout.
    throw new RegistrationError('unavailable');
  } finally {
    clearTimeout(timeoutId);
  }

  if (response.ok) return { mode: SUBMISSION_MODE.API };
  if (response.status === 400 || response.status === 422) throw new RegistrationError('rejected');
  throw new RegistrationError('server');
}
