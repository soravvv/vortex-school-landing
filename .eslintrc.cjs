/**
 * ESLint configuration — Airbnb React/JSX style guide (acceptance criterion).
 *
 * `airbnb` + `airbnb/hooks` enforce the guide. The handful of overrides below
 * are the adjustments Airbnb itself documents for modern React/Vite projects;
 * each one says why it exists.
 */
module.exports = {
  root: true,
  env: { browser: true, es2022: true },
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  extends: ['airbnb', 'airbnb/hooks'],
  settings: {
    react: { version: '18.3' },
    'import/resolver': { node: { extensions: ['.js', '.jsx'] } },
  },
  rules: {
    // React 17+ JSX transform: React no longer needs to be in scope.
    'react/react-in-jsx-scope': 'off',
    'react/jsx-uses-react': 'off',

    // React 18.3 deprecates defaultProps on function components; use default
    // parameter values instead (the rule's officially supported mode).
    'react/require-default-props': ['error', { functions: 'defaultArguments' }],

    // Airbnb's default demands a label that BOTH wraps the control AND uses
    // htmlFor. Either one alone is fully accessible; we use htmlFor.
    'jsx-a11y/label-has-associated-control': ['error', { assert: 'either' }],
  },
  overrides: [
    {
      // Build config and tests may import devDependencies.
      files: ['vite.config.js', 'src/**/*.test.{js,jsx}', 'src/test/**'],
      rules: { 'import/no-extraneous-dependencies': ['error', { devDependencies: true }] },
    },
    {
      files: ['src/**/*.test.{js,jsx}', 'src/test/**'],
      env: { node: true },
      globals: {
        describe: 'readonly', it: 'readonly', expect: 'readonly', vi: 'readonly',
        beforeEach: 'readonly', afterEach: 'readonly',
      },
    },
  ],
  ignorePatterns: ['dist/', 'node_modules/', 'coverage/'],
};
