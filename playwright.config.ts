import { defineConfig, devices } from '@playwright/test';

 import dotenv from 'dotenv';
 import path from 'path';

 const ENV_NAME = process.env.ENV ;


if (ENV_NAME) {
  console.log(`Učitavam ${ENV_NAME}.env`);
  dotenv.config({ path: path.resolve(__dirname, `${ENV_NAME}.env`) });
} else {
  console.log('ENV nije zadat – env fajl se ne učitava');
}

export default defineConfig({
  testDir: './tests',
  /* Ukupno vreme za jedan test (90 sekundi) */
  timeout: 90000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'], ['line'], ['allure-playwright']],

  use: {
    baseURL: 'https://rahulshettyacademy.com',
    trace: 'on',
    screenshot: 'on',
    video: 'on',
    headless: true,
    /* Koliko dugo čeka da se stranica otvori (60 sekundi) */
    navigationTimeout: 60000,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        /* Isključuje HTTP/3 (QUIC) zbog sporog povezivanja */
        launchOptions: { args: ['--disable-quic'] },
      },
    },
  ],
});