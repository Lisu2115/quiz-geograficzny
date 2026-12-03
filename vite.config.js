import { defineConfig } from 'vite';

export default defineConfig({
  test: {
    // jsdom symuluje przeglądarkę (document, localStorage), potrzebne w testach integracyjnych UI
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
  },
});
