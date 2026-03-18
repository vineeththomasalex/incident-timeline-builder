import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:4177',
    headless: true,
  },
  webServer: {
    command: 'npm run build && npx vite preview --port 4177',
    port: 4177,
    reuseExistingServer: false,
  },
});
