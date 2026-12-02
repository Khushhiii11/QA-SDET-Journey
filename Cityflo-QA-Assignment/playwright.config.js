const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  reporter: 'list',
  timeout: 30_000,
  use: {
    baseURL: 'https://app.cityflostaging.com',
    storageState: './auth.json',
    headless: true,
    trace: 'retain-on-failure',
  },
});

