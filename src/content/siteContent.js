/**
 * All approved page copy (INPUT_FILES/CONTENT_AND_BRAND_GUIDE.md).
 * Components render from this module, so wording changes never touch JSX.
 */

/** In-page anchor ids, shared by the navigation and the sections. */
export const SECTION_IDS = Object.freeze({
  top: 'top',
  main: 'main',
  outcomes: 'outcomes',
  programs: 'programs',
  register: 'register',
  faq: 'faq',
  privacy: 'privacy-notice',
});

const toHref = (id) => `#${id}`;

export const BRAND = Object.freeze({
  name: 'Vortex School',
  tagline: 'Learn with purpose',
  copyrightYear: 2026,
});

export const NAV_LINKS = Object.freeze([
  { label: 'Programs', href: toHref(SECTION_IDS.programs) },
  // "Outcomes" leads to the benefits section (what learners gain).
  { label: 'Outcomes', href: toHref(SECTION_IDS.outcomes) },
  { label: 'FAQ', href: toHref(SECTION_IDS.faq) },
]);

export const NAV_CTA = Object.freeze({ label: 'Apply now', href: toHref(SECTION_IDS.register) });

export const HERO = Object.freeze({
  eyebrow: 'Build skills. Build what’s next.',
  heading: 'Career-ready learning, made for your next move.',
  description: 'Practical, mentor-led programs with guided projects and flexible learning paths.',
  primaryCta: { label: 'Explore programs', href: toHref(SECTION_IDS.programs) },
  secondaryCta: { label: 'Register interest', href: toHref(SECTION_IDS.register) },
  imageAlt: 'Illustration of a learning dashboard with a progress chart and a completed checkmark.',
});

export const BENEFITS = Object.freeze({
  heading: 'Why learn with Vortex?',
  items: [
    {
      id: 'mentors',
      title: 'Expert mentors',
      description: 'Guidance from experienced practitioners with constructive feedback.',
    },
    {
      id: 'projects',
      title: 'Project-first learning',
      description: 'Build a focused portfolio through practical assignments.',
    },
    {
      id: 'flexible',
      title: 'Flexible pathways',
      description: 'Structured learning that fits busy student schedules.',
    },
  ],
});

export const PROGRAMS = Object.freeze({
  heading: 'Explore learning pathways',
  items: [
    { name: 'Digital Foundations', description: 'Build essential digital workplace skills.' },
    { name: 'Data & Analytics', description: 'Learn to interpret data and communicate insights.' },
    {
      name: 'Product & Design',
      description: 'Prototype helpful experiences with user-first thinking.',
    },
  ],
});

/**
 * Program names for the form dropdown, derived from PROGRAMS so they can never
 * drift apart. They must also match the API's allow-list (local-api/server.py),
 * which rejects any other value with HTTP 422.
 */
export const PROGRAM_NAMES = Object.freeze(PROGRAMS.items.map((program) => program.name));

export const REGISTRATION = Object.freeze({
  heading: 'Register your interest',
  subheading: 'Tell us a little about your learning goals.',
  labels: {
    fullName: 'Full name',
    email: 'Email address',
    program: 'Program of interest',
    consent: 'I agree to be contacted about these programs.',
  },
  programPlaceholder: 'Select a program',
  submitLabel: 'Submit registration',
  submittingLabel: 'Submitting…',
  success: 'Thanks for your interest. We’ll be in touch about your selected pathway.',
  invalid: 'Please review the highlighted fields.',
  // Shown instead of `success` when no API is configured (hosted preview),
  // because nothing is actually delivered in that mode.
  localOnlyNotice:
    'Preview mode: this hosted page has no registration server, so your details are checked in your browser and not sent anywhere.',
  localOnlySuccess:
    'Thanks for your interest. In this preview your details were checked in your browser only and were not sent or stored.',
  resetLabel: 'Register another learner',
});

export const FAQ = Object.freeze({
  heading: 'Frequently asked questions',
  items: [
    {
      question: 'Do I need prior experience?',
      answer:
        'Digital Foundations is designed for beginners. Other pathways welcome motivated learners with basic computer skills.',
    },
    {
      question: 'Are sessions flexible?',
      answer:
        'Programs combine structured resources and guided activities. Specific schedules are shared during enrollment.',
    },
    {
      question: 'Does registration guarantee admission?',
      answer:
        'No. Registration expresses interest; program availability is confirmed separately.',
    },
  ],
});

export const FOOTER = Object.freeze({
  privacyLabel: 'Privacy',
  privacyText: 'Registration details are used to respond to course enquiries.',
  // No public email or phone exists (brief: don't invent one), so "Contact"
  // leads to the registration form, which is how learners reach the school.
  links: {
    programs: { label: 'Programs', href: toHref(SECTION_IDS.programs) },
    contact: { label: 'Contact', href: toHref(SECTION_IDS.register) },
  },
});
