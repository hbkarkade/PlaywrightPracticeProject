import { devices } from '@playwright/test';

const config = {
testDir: './tests',
testMatch: '**/*.spec.js',
retries :1,
timeout: 70 * 1000,         
expect: {
    timeout: 5_000,
  },
reporter: 'html',
projects:[
  {
    name: 'firefox',
    use: {
        browserName: 'firefox',
        headless: true,
        actionTimeout: 40 * 1000,
        navigationTimeout: 60 * 1000,
        screenshot : 'on',
        trace : 'on',//off,on 
        }
  },
  {
    name: 'safari',
    use: {
        browserName: 'webkit',
        headless: false,
        actionTimeout: 40 * 1000,
        navigationTimeout: 60 * 1000,
        screenshot : 'on',
        trace : 'on',//off,on 
        video: 'retain-on-failure',
        ...devices['iPhone 17 Pro Max']
        }
  },
   {
    name: 'chrome',
    use: {
        browserName: 'chromium',
        headless: false,
        actionTimeout: 40 * 1000,
        navigationTimeout: 60 * 1000,
        screenshot : 'on',
        trace : 'on',//off,on 
        video: 'retain-on-failure',
        ignoreHTTPSErrors: true,      // Handling Self-Signed Certificates (SSL/TLS certificates)
        permissions: ['geolocation'], // Granting Geolocation or locations Permissions
        // ...devices['Galaxy S24 landscape']
        // viewport: { width: 720, height: 720 },
        }
  }
]

};

module.exports = config;


