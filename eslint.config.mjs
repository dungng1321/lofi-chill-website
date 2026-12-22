import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

// For the API and the database. The web app has its own config.
export default defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  // TypeScript checks this, and knows the globals of Node.js and Workers
  { rules: { 'no-undef': 'off' } },
  globalIgnores(['apps/web/**', '**/dist/**', '**/.wrangler/**']),
]);
