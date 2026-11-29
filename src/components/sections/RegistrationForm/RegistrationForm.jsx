import PropTypes from 'prop-types';
import { useEffect, useRef } from 'react';
import { REGISTRATION_API_URL } from '../../../config';
import { PROGRAM_NAMES, REGISTRATION, SECTION_IDS } from '../../../content/siteContent';
import { SUBMISSION_MODE } from '../../../features/registration/registrationApi';
import useRegistrationForm from '../../../features/registration/useRegistrationForm';
import buttons from '../../../styles/buttons.module.css';
import FormField, { errorIdFor } from './FormField';
import styles from './RegistrationForm.module.css';

const { labels } = REGISTRATION;

/** Element ids, prefixed so they cannot collide with anything else on the page. */
const ids = {
  fullName: 'registration-full-name',
  email: 'registration-email',
  program: 'registration-program',
  consent: 'registration-consent',
};

/**
 * "Register your interest" section. Logic lives in useRegistrationForm; this
 * component only renders. `apiUrl` defaults to the build configuration and is
 * a prop so tests can exercise both API and local-only modes.
 *
 * Accessibility: visible labels; invalid controls get aria-invalid and point
 * at their message via aria-describedby; the form-level message is an alert;
 * the success message receives focus so it is announced.
 */
export default function RegistrationForm({ apiUrl = REGISTRATION_API_URL }) {
  const {
    values, errors, status, formMessage, resultMode, handleChange, handleSubmit, reset,
  } = useRegistrationForm({ apiUrl, programs: PROGRAM_NAMES });

  const successRef = useRef(null);
  const headingId = `${SECTION_IDS.register}-heading`;
  const isSubmitting = status === 'submitting';

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  // Airbnb style forbids spreading props, so each control sets these two
  // accessibility attributes explicitly from the helpers below.
  const isInvalid = (field) => Boolean(errors[field]);
  const describedBy = (field) => (errors[field] ? errorIdFor(ids[field]) : undefined);

  return (
    <section id={SECTION_IDS.register} className={styles.section} aria-labelledby={headingId}>
      <div className={styles.card}>
        <h2 id={headingId} className={styles.heading}>
          {REGISTRATION.heading}
        </h2>
        <p className={styles.subheading}>{REGISTRATION.subheading}</p>

        {!apiUrl && <p className={styles.notice}>{REGISTRATION.localOnlyNotice}</p>}

        {status === 'success' ? (
          <div ref={successRef} className={styles.success} role="status" tabIndex={-1}>
            <p className={styles.successText}>
              {resultMode === SUBMISSION_MODE.API
                ? REGISTRATION.success
                : REGISTRATION.localOnlySuccess}
            </p>
            <button type="button" className={styles.resetButton} onClick={reset}>
              {REGISTRATION.resetLabel}
            </button>
          </div>
        ) : (
          // noValidate: show our own accessible messages instead of browser
          // tooltips; `required` stays on controls for semantics.
          <form className={styles.form} noValidate onSubmit={handleSubmit} aria-busy={isSubmitting}>
            <div className={styles.fields}>
              <FormField controlId={ids.fullName} label={labels.fullName} error={errors.fullName}>
                <input
                  id={ids.fullName}
                  name="fullName"
                  type="text"
                  className={styles.control}
                  autoComplete="name"
                  maxLength={80}
                  required
                  value={values.fullName}
                  onChange={handleChange}
                  aria-invalid={isInvalid('fullName')}
                  aria-describedby={describedBy('fullName')}
                />
              </FormField>

              <FormField controlId={ids.email} label={labels.email} error={errors.email}>
                <input
                  id={ids.email}
                  name="email"
                  type="email"
                  inputMode="email"
                  className={styles.control}
                  autoComplete="email"
                  spellCheck={false}
                  required
                  value={values.email}
                  onChange={handleChange}
                  aria-invalid={isInvalid('email')}
                  aria-describedby={describedBy('email')}
                />
              </FormField>

              <FormField controlId={ids.program} label={labels.program} error={errors.program}>
                <select
                  id={ids.program}
                  name="program"
                  className={`${styles.control} ${styles.select}`}
                  required
                  value={values.program}
                  onChange={handleChange}
                  aria-invalid={isInvalid('program')}
                  aria-describedby={describedBy('program')}
                >
                  <option value="" disabled>
                    {REGISTRATION.programPlaceholder}
                  </option>
                  {PROGRAM_NAMES.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className={styles.consent}>
              <div className={styles.consentRow}>
                <input
                  id={ids.consent}
                  name="consent"
                  type="checkbox"
                  className={styles.checkbox}
                  required
                  checked={values.consent}
                  onChange={handleChange}
                  aria-invalid={isInvalid('consent')}
                  aria-describedby={describedBy('consent')}
                />
                <label htmlFor={ids.consent} className={styles.consentLabel}>
                  {labels.consent}
                </label>
              </div>
              {errors.consent && (
                <p id={errorIdFor(ids.consent)} className={styles.error}>
                  {errors.consent}
                </p>
              )}
            </div>

            {status === 'error' && formMessage && (
              <p className={styles.alert} role="alert">
                {formMessage}
              </p>
            )}

            <button
              type="submit"
              className={`${buttons.primary} ${styles.submit}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? REGISTRATION.submittingLabel : REGISTRATION.submitLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

RegistrationForm.propTypes = {
  /** Registration endpoint; null = local-only mode. Defaults to src/config.js. */
  apiUrl: PropTypes.string,
};
