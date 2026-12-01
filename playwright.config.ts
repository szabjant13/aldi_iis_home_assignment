
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

import { environments } from './config/environments';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

projects: [
  // API Testing
  {
    name: 'api',
    testMatch: '**/api/**/*.spec.ts',
    use: {
      baseURL: environments.api.baseURL,
    },
  },

  // GUI Testing - Chromium
  {
    name: 'chromium',
    testMatch: '**/ui/**/*.spec.ts',
    use: {
      ...devices['Desktop Chrome'],
      baseURL: environments.gui.baseURL,
    },
  },

  // GUI Testing - Firefox
  {
    name: 'firefox',
    testMatch: '**/ui/**/*.spec.ts',
    use: {
      ...devices['Desktop Firefox'],
      baseURL: environments.gui.baseURL,
    },
  },

  // GUI Testing - WebKit
  {
    name: 'webkit',
    testMatch: '**/ui/**/*.spec.ts',
    use: {
      ...devices['Desktop Safari'],
      baseURL: environments.gui.baseURL,
    },
  },
],
});
