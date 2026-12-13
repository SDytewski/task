import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://127.0.0.1:3107',
    specPattern: 'specs/**/*.cy.ts',
    supportFile: false,
  },
});
