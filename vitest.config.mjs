import { defineConfig } from 'vitest/config';

// Unit tests for the site and the contact API. Results go to
// test-results/test-hub-unit.json, where test-hub matches them with the
// cards in tests/catalog/. The browser tests stay in test-hub (tests/celtikci).
export default defineConfig({
  // The app uses the automatic JSX runtime (no `import React`), like vite.config.js's React plugin.
  esbuild: { jsx: 'automatic' },
  test: {
    include: ['tests/**/*.test.{js,mjs,jsx}', 'src/**/*.test.{js,jsx}', 'api/**/*.test.js'],
    environment: 'node',
    passWithNoTests: true,
    reporters: ['default', 'json'],
    outputFile: { json: 'test-results/test-hub-unit.json' },
  },
});
