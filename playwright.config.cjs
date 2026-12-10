const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  retries: 0,
  timeout: 30000,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4401', viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce', launchOptions: { chromiumSandbox: true } },
  webServer: { command: 'node scripts/serve-demo.mjs', url: 'http://127.0.0.1:4401',
    reuseExistingServer: false, timeout: 10000 },
});
