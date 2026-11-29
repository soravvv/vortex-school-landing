import { ERROR_MESSAGES, firstInvalidField, validateRegistration } from './validation';

const PROGRAMS = ['Digital Foundations', 'Data & Analytics', 'Product & Design'];

const VALID = Object.freeze({
  fullName: 'Sample Learner',
  email: 'learner@example.com',
  program: 'Digital Foundations',
  consent: true,
});

const validate = (overrides) => validateRegistration({ ...VALID, ...overrides }, PROGRAMS);

describe('validateRegistration', () => {
  it('accepts the supplied valid fixture', () => {
    expect(validate({})).toEqual({});
  });

  it('requires a name of 2–80 characters after trimming', () => {
    expect(validate({ fullName: '   ' }).fullName).toBe(ERROR_MESSAGES.fullNameRequired);
    expect(validate({ fullName: ' A ' }).fullName).toBe(ERROR_MESSAGES.fullNameLength);
    expect(validate({ fullName: 'A'.repeat(81) }).fullName).toBe(ERROR_MESSAGES.fullNameLength);
    expect(validate({ fullName: 'Al' })).toEqual({});
    expect(validate({ fullName: 'A'.repeat(80) })).toEqual({});
  });

  it('requires a syntactically valid email', () => {
    expect(validate({ email: '' }).email).toBe(ERROR_MESSAGES.emailRequired);
    ['learner', 'learner@', 'learner@example', 'lear ner@example.com'].forEach((email) => {
      expect(validate({ email }).email).toBe(ERROR_MESSAGES.emailInvalid);
    });
  });

  it('only accepts the three listed programs', () => {
    expect(validate({ program: '' }).program).toBe(ERROR_MESSAGES.programRequired);
    expect(validate({ program: 'Astronomy' }).program).toBe(ERROR_MESSAGES.programRequired);
  });

  it('requires explicit consent', () => {
    expect(validate({ consent: false }).consent).toBe(ERROR_MESSAGES.consentRequired);
  });

  it('returns the first invalid field in on-screen order', () => {
    expect(firstInvalidField({ consent: 'x', email: 'y' })).toBe('email');
    expect(firstInvalidField({})).toBeUndefined();
  });
});
