import '@testing-library/jest-dom/vitest';

// jsdom has no matchMedia; Header listens to it for the inline-nav breakpoint.
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  });
}
