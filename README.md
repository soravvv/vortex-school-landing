# Vortex School India — Landing Page

A responsive single-page React application for Vortex School India. It replaces
the legacy marketing page and was built from the supplied 1440px desktop and
390px mobile designs. The registration form is integrated with the supplied
local API.

- **Live preview:** https://vortex-school-landing.vercel.app
- **Stack:** React 18 (function components + hooks) · Vite 5 · CSS Modules
- **Quality:** ESLint with the Airbnb React/JSX config · Vitest + Testing Library
  (24 tests) · Lighthouse mobile 100/100/100/100 ([report](docs/lighthouse/mobile.report.html))
- **Runtime dependencies:** `react`, `react-dom`, `prop-types`. Nothing else.

---

## Setup

Requires **Node.js 18+** (`.nvmrc` pins 20) and **Python 3.9+** for the local API.

```bash
npm install
cp .env.example .env     # optional: the default already points at the local API
npm run api              # terminal 1: local API on http://127.0.0.1:8765
npm run dev              # terminal 2: site on http://localhost:5173
```

> Keep the dev server on **port 5173**. The supplied API only allows
> cross-origin requests from `http://localhost:5173`.

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                   |
| `npm run api`       | Start the supplied registration API (port 8765)      |
| `npm run build`     | Production build into `dist/`                        |
| `npm run preview`   | Serve the production build locally                   |
| `npm run lint`      | ESLint (Airbnb rules), fails on any warning          |
| `npm test`          | Unit and component tests                             |
| `npm run check`     | Lint + tests + build: run before every commit        |

---

## Project structure

```
src/
├── main.jsx                      Entry: mounts <App/>, loads tokens + base CSS
├── app/App.jsx                   Skip link, Header, <main> sections, Footer
├── config.js                     Registration endpoint (VITE_REGISTRATION_API_URL)
├── components/
│   ├── layout/
│   │   ├── Header/               Logo, nav, accessible mobile menu   (+ tests)
│   │   └── Footer/               Brand line, links, privacy notice    (+ tests)
│   └── sections/
│       ├── Hero/                 <h1>, two CTAs, hero WebP
│       ├── Benefits/             "Why learn with Vortex?" (Outcomes) cards + icons
│       ├── Programs/             Three learning pathways
│       ├── RegistrationForm/     Form UI + FormField.jsx              (+ tests)
│       └── Faq/                  Native <details> accordion
├── features/registration/        Form logic, independent of the UI
│   ├── validation.js             Rules mirroring the API            (+ tests)
│   ├── registrationApi.js        fetch: timeout, status → message   (+ tests)
│   └── useRegistrationForm.js    State, submit flow, duplicate guard
├── content/siteContent.js        All approved copy, links and ids
├── styles/                       tokens.css, global.css, layout + buttons modules
├── assets/                       Supplied logo, icons and hero WebP (relative imports)
└── test/setup.js
local-api/                        Supplied API (unchanged) + README
docs/                             QA matrix, browser log, Lighthouse, screenshots
```

**Design decisions**

- **One folder per component**, holding its `.jsx`, its `.module.css` and its
  tests where it has behaviour. Nothing is monolithic.
- **Content is data.** All copy lives in `siteContent.js`. The form's program
  list is derived from the Programs section, so the two can never drift apart.
- **Logic is separated from markup.** Validation and the API client are
  plain, unit-tested functions; the hook holds state; components only render.
- **CSS Modules only**, built from brand tokens, with shared rules pulled in
  via `composes:` and Flexbox/Grid layouts.
- **Assets are imported relatively** (`../../../assets/…`), so Vite
  fingerprints them. There are no absolute filesystem paths.

---

## Responsive breakpoints

Mobile-first: base styles target phones, and `min-width` queries add layout.

| Range         | Layout                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------- |
| 320 – 767px   | 68px header with menu button; everything stacked; full-width hero buttons                 |
| 768 – 1023px  | 90px header with inline nav; benefit and program cards in 3 columns                       |
| 1024px and up | Two-column hero (copy + artwork); the three form fields side by side                      |

Verified with no horizontal overflow at 320, 375, 390, 768, 1024 and 1440px.

---

## Registration form and API

| Field              | Rule (mirrors `local-api/server.py`)                  |
| ------------------ | ----------------------------------------------------- |
| Full name          | Required, 2–80 characters after trimming              |
| Email address      | Required, `name@domain.tld` syntax                    |
| Program of interest| Required, one of the three programs                   |
| Consent            | Required, explicit opt-in checkbox                    |

**Request:** `POST {VITE_REGISTRATION_API_URL}` with JSON
`{ "full_name", "email", "program", "consent": true }`.

| Outcome                     | What the user sees                                                      |
| --------------------------- | ----------------------------------------------------------------------- |
| Client validation fails     | Field messages + "Please review the highlighted fields."; focus moves to the first invalid field |
| **201** accepted            | "Thanks for your interest. We'll be in touch about your selected pathway." (focused) |
| **400 / 422** from server   | "Please review the highlighted fields."; input is kept                   |
| Network error / 10 s timeout| "We couldn't reach the registration service…"; input is kept, retry allowed |

While a request is in flight the button reads "Submitting…" and is disabled,
and a ref guard ignores repeat clicks, so double submits are impossible.

### Endpoint configuration (`src/config.js`)

| Situation                                   | Endpoint used                              |
| ------------------------------------------- | ------------------------------------------ |
| `VITE_REGISTRATION_API_URL` set             | That URL                                   |
| `npm run dev`, variable not set             | `http://127.0.0.1:8765/api/register`       |
| Production build, variable not set          | **None: clearly labelled local-only mode** |

### Live-environment limitation

The supplied API is localhost-only, and no production endpoint was provided.
The Vercel preview therefore runs in **local-only mode**: it shows a visible
notice, validates in the browser, makes **no network request**, and confirms
that nothing was sent. To connect a real backend, set
`VITE_REGISTRATION_API_URL` to an approved HTTPS endpoint (with CORS for the
site's domain) in the hosting settings and redeploy.

---

## Accessibility

- Landmarks `header`, `nav` (main + footer), `main`, `section` (each labelled by
  its heading), `form`, `footer`; one `h1`; skip link as the first tab stop.
- Mobile menu: a `<button>` with `aria-expanded`/`aria-controls`. It closes on
  Escape (focus returns to the button), on link selection and on resize.
- Errors use `aria-invalid` + `aria-describedby`, and the form-level message is
  `role="alert"`. The FAQ uses native `<details>`.
- Brand supporting text is darkened slightly (#56677F) for WCAG AA contrast on
  the page background; reduced motion is respected.

---

## Testing status

Full results: [docs/ACCEPTANCE_TEST_MATRIX_25.csv](docs/ACCEPTANCE_TEST_MATRIX_25.csv)
(25/25 PASS) and [docs/BROWSER_TEST_LOG.md](docs/BROWSER_TEST_LOG.md).
Screenshots are in `docs/screenshots/`.

## Deployment

Vercel (framework preset **Vite**: build `npm run build`, output `dist`).
Netlify works the same way.

## Notes and deviations

- The desktop mock-up shows the hero heading overlapping its paragraph. That's
  treated as a design artefact, and the text is laid out without overlap.
- The design omits the FAQ section, but the brief requires it, so it's included
  after the form.
- "Outcomes" (navigation) links to the benefits section. The footer "Contact"
  links to the registration form, because the brief forbids inventing an email
  or phone number. "Privacy" reveals the approved privacy notice.
