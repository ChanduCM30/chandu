import { defineConfig, devices } from '@playwright/test';
import dotenv from "dotenv"

 dotenv.config({
   path: process.env.TEST_ENV?`./env-files/.env.${process.env.TEST_ENV}`:`./env-files/.env.dev`
 })

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({



//   expect:{
// toHaveScreenshot:{
//   maxDiffPixels:20,
//   maxDiffPixelRatio:0.1
// }
  // },
  // grep:/Sanity/,
  // grepInvert:/QA/,
  // grep:/Sanity|Smoke/,

  // globalSetup:'./global-setup.ts',

  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI, //true
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 5,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // reporter: [['html', { open: 'always', outputFolder: '/customFolderReport' }], ['json', { outputFile: './report.json' }]],
  reporter:"allure-playwright",
  // reporter:[['allure-playwright',{outputFolder:'GoogleAllureReports'}]],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  timeout: 40000,//when element takes time then it will wait for specified time
  expect: {
    timeout: 10000 // this time out is applicable for when we making assertion
  },

  use: {
    baseURL: "https://restful-booker.herokuapp.com",
    extraHTTPHeaders:{
      Accept:"application/json",
      "Content-Type":"application/json"
    },
    testIdAttribute: 'data-test',
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
    screenshot: 'on',
    video: 'on',
    headless: false,
    // storageState: './playwright/.auth/auth1.json'
  },

  /* Configure projects for major browsers */
  projects: [

    {
      name: 'setup',
      testMatch: 'global.setup.ts'
      // testMatch:/.*\.setup\.ts/
    },
    {
      name: 'chromium',
      // dependencies: ["setup"],
      use: {
        ...devices['Desktop Chrome'],
        // storageState: './playwright/.auth/.auth.json'
      },
    },

    // {
    //   name: 'firefox',
    //   // dependencies: ["setup"],
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     // storageState: './playwright/.auth/.auth.json'
    //   },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
    // {
    //   name:'Iphone',
    //   use:{...devices['iPhone 15 Pro Max']}
    // }

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
