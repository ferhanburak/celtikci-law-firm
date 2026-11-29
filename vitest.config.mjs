import { defineConfig } from 'vitest/config';

// Unit tests for the site and the contact API. Results go to
// test-results/test-hub-unit.json, where test-hub matches them with the
// cards in tests/catalog/. The browser tests stay in test-hub (tests/celtikci).
export default defineConfig({
  // JSX uses the automatic runtime (no `import React`), Vite 8's default.
  test: {
    include: ['tests/**/*.test.{js,mjs,jsx}', 'src/**/*.test.{js,jsx}', 'api/**/*.test.js'],
    environment: 'node',
    passWithNoTests: true,
    reporters: ['default', 'json'],
    outputFile: { json: 'test-results/test-hub-unit.json' },
  },
});
