/**
 * Registration form validation (CONTENT_AND_BRAND_GUIDE.md → Fields).
 *
 * The rules mirror the supplied API (local-api/server.py), so anything that
 * passes here is also accepted by the server. Pure functions, no React or DOM:
 * see validation.test.js.
 */

export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 80;

/** Same pattern the API uses: something@something.something, no spaces. */
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const ERROR_MESSAGES = Object.freeze({
  fullNameRequired: 'Enter your full name.',
  fullNameLength: `Full name must be ${NAME_MIN_LENGTH}–${NAME_MAX_LENGTH} characters.`,
  emailRequired: 'Enter your email address.',
  emailInvalid: 'Enter an email address in the format name@example.com.',
  programRequired: 'Choose a program of interest.',
  consentRequired: 'Tick the box to agree to be contacted.',
});

/** Field names in on-screen order: decides which invalid field gets focus. */
export const FIELD_ORDER = Object.freeze(['fullName', 'email', 'program', 'consent']);

/**
 * @typedef {object} RegistrationValues
 * @property {string} fullName
 * @property {string} email
 * @property {string} program
 * @property {boolean} consent
 */

/**
 * @param {RegistrationValues} values
 * @param {readonly string[]} programs  The only acceptable program values.
 * @returns {Partial<Record<keyof RegistrationValues, string>>}
 *   One message per invalid field; an empty object means the form is valid.
 */
export function validateRegistration(values, programs) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = ERROR_MESSAGES.fullNameRequired;
  } else if (fullName.length < NAME_MIN_LENGTH || fullName.length > NAME_MAX_LENGTH) {
    errors.fullName = ERROR_MESSAGES.fullNameLength;
  }

  if (!email) {
    errors.email = ERROR_MESSAGES.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = ERROR_MESSAGES.emailInvalid;
  }

  if (!programs.includes(values.program)) {
    errors.program = ERROR_MESSAGES.programRequired;
  }

  if (values.consent !== true) {
    errors.consent = ERROR_MESSAGES.consentRequired;
  }

  return errors;
}

/**
 * @param {Partial<Record<string, string>>} errors
 * @returns {string | undefined} The first invalid field in on-screen order.
 */
export function firstInvalidField(errors) {
  return FIELD_ORDER.find((field) => Boolean(errors[field]));
}
