import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Starting the Worker and a local database takes a few seconds
  test: { include: ['test/**/*.test.ts'], hookTimeout: 60_000 },
});
