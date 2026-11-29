import { useRef, useState } from 'react';
import { SUBMISSION_ERROR_MESSAGES, sendRegistration, toRequestBody } from './registrationApi';
import { firstInvalidField, validateRegistration } from './validation';

/** @type {import('./validation').RegistrationValues} */
const EMPTY_VALUES = Object.freeze({
  fullName: '',
  email: '',
  program: '',
  consent: false,
});

/**
 * Focuses a control and scrolls its label into view. A plain `.focus()` only
 * scrolls the control, which can leave its label under the sticky header.
 *
 * @param {HTMLElement | null} control
 */
function focusField(control) {
  if (!control) return;
  const label = control.labels?.[0] ?? control;
  label.scrollIntoView?.({ block: 'center' });
  control.focus({ preventScroll: true });
}

/**
 * @typedef {'idle' | 'submitting' | 'success' | 'error'} SubmitStatus
 */

/**
 * State and behaviour for the registration form, kept apart from the markup.
 *
 * - Controlled inputs; client validation runs on submit, then live.
 * - An invalid submit shows "Please review the highlighted fields." and
 *   focuses the first invalid field.
 * - While a request is in flight the submit button is disabled and further
 *   submits are ignored (no duplicate registrations).
 * - Server responses: 201 → success, 400/422 → field review message,
 *   network failure/timeout → retry message. Input is kept on failure.
 *
 * @param {object} options
 * @param {string | null} options.apiUrl            Endpoint, or null for local-only mode.
 * @param {readonly string[]} options.programs      Allowed program values.
 */
export default function useRegistrationForm({ apiUrl, programs }) {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);
  /** @type {[SubmitStatus, Function]} */
  const [status, setStatus] = useState('idle');
  const [formMessage, setFormMessage] = useState('');
  const [resultMode, setResultMode] = useState(null);
  // A ref (not state) so a second click in the same tick is also blocked.
  const inFlight = useRef(false);

  const handleChange = (event) => {
    const {
      name, type, value, checked,
    } = event.target;
    const nextValues = { ...values, [name]: type === 'checkbox' ? checked : value };

    setValues(nextValues);
    if (hasAttemptedSubmit) {
      const nextErrors = validateRegistration(nextValues, programs);
      setErrors(nextErrors);
      if (!firstInvalidField(nextErrors) && status === 'error') setFormMessage('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (inFlight.current) return;

    setHasAttemptedSubmit(true);
    const nextErrors = validateRegistration(values, programs);
    setErrors(nextErrors);

    const invalidField = firstInvalidField(nextErrors);
    if (invalidField) {
      setStatus('error');
      setFormMessage(SUBMISSION_ERROR_MESSAGES.rejected);
      focusField(event.currentTarget.elements.namedItem(invalidField));
      return;
    }

    inFlight.current = true;
    setStatus('submitting');
    setFormMessage('');
    try {
      const result = await sendRegistration(toRequestBody(values), { url: apiUrl });
      setResultMode(result.mode);
      setValues(EMPTY_VALUES); // clear personal data once accepted
      setHasAttemptedSubmit(false);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setFormMessage(error.message);
    } finally {
      inFlight.current = false;
    }
  };

  const reset = () => {
    setErrors({});
    setFormMessage('');
    setResultMode(null);
    setStatus('idle');
  };

  return {
    values, errors, status, formMessage, resultMode, handleChange, handleSubmit, reset,
  };
}
