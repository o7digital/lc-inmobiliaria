import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./cms",
  testMatch: ["studio.spec.ts", "olivia.spec.ts"],
  workers: 1,
  timeout: 180000,
  use: {
    baseURL: process.env.STUDIO_TEST_URL || "http://localhost:3007",
    ...devices["Desktop Firefox"],
    headless: true,
    ignoreHTTPSErrors:
      process.env.STUDIO_TEST_URL?.startsWith("https://localhost:") || false,
  },
  reporter: "line",
});
