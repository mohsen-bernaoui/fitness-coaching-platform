import { defineConfig, devices } from '@playwright/test';

// Runs against the full stack: docker compose up --build --wait
export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  workers: 1,
  forbidOnly: !!process.env['CI'],
  use: {
    baseURL: process.env['BASE_URL'] ?? 'http://localhost:4600',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
