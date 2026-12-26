import { defineConfig, devices } from "@playwright/test";
import * as os from "node:os";
import { version } from "node:process";

export default defineConfig({
  // configuring the testscript Location
  testDir: "./tests",

  // declaring the number of retries  if test fails
  retries: 3,

  //declaring the number of worker to run at a time
  workers: 10,
  reporter: [
    [
      "allure-playwright",
      {
        resultsDir: "allure-results",
        categories: [
          {
            name: "Product Defects",
            matchedStatuses: ["failed"],
          },
          {
            name: "Test Defects / Flaky",
            matchedStatuses: ["broken"],
          },
          {
            name: "Timeout Issues",
            messageRegex: ".*Timeout.*",
            matchedStatuses: ["failed", "broken"],
          },
          {
            name: "Pass",
            matchedStatuses: ["passed"],
          },
        ],
        environmentInfo: {
          os_platform: os.platform(),
          node_version: version,
        },
      },
    ],
  ],

  use: {
    // baseURL: 'http://localhost:3000',
    testIdAttribute: "data-test",

    trace: "on-first-retry",
  },

  projects: [
    // chrome browser
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
