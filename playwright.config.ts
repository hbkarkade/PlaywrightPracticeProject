
import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);

export default defineConfig({

  // Test discovery
  testDir: './tests',

  testMatch: [
    '**/*.spec.ts',
    '**/*.spec.js',
    '**/*.test.ts',
    '**/*.test.js'
  ],

  // Execution settings
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,

  // Timeout settings
  timeout: 70_000,

  expect: {
    timeout: 10_000
  },

  // Reporting
  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never'
    }]
  ],

  // Test artifacts
  outputDir: 'test-results',

  // Common browser settings
  use: {
    baseURL: process.env.BASE_URL || undefined,

    headless: true,

    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },

  // Browser configurations
  projects: [

    {
      name: 'Chrome',
      use: {
        ...devices['Desktop Chrome']
      }
    },

    {
      name: 'Firefox',
      use: {
        ...devices['Desktop Firefox']
      }
    },

    {
      name: 'Safari',
      use: {
        ...devices['Desktop Safari']
      }
    }

  ]

});
