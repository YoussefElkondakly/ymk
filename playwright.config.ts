import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const BASE_PATH = '/ymk/';

/**
 * By default the tests run against the production build served by `vite preview`,
 * under the same /ymk/ base path GitHub Pages uses (run `pnpm build` first).
 *
 * Set LIVE_URL (an origin, e.g. https://youssefelkondakly.github.io) to run the
 * same suite against the deployed site instead: `pnpm test:live`.
 */
const LIVE_URL = process.env.LIVE_URL;
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: LIVE_URL ?? `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: LIVE_URL
    ? undefined
    : {
        command: `pnpm preview`,
        url: `http://localhost:${PORT}${BASE_PATH}`,
        reuseExistingServer: !process.env.CI,
        timeout: 30_000,
      },
});
