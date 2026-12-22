import { devices } from '@playwright/test';

const config = {
testDir: './tests',
testMatch: ['**/*.spec.js', '**/*.spec.ts'],
retries :0,
timeout: 70 * 1000,         
expect: {
    timeout: 5_000,
  },
reporter: 'html',
use: {
  browserName: 'firefox',
  headless: true,
  actionTimeout: 40 * 1000,
  navigationTimeout: 60 * 1000,
  screenshot : 'on',
  trace : 'on',//off,on 
}
};

module.exports = config;


