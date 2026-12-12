import { defineConfig, devices } from "@playwright/test";

const WEB = process.env.WEB_URL || "http://localhost:3000";
const LMS = process.env.LMS_URL || "http://localhost:3001";
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined;
const use = { ...devices["Desktop Chrome"], launchOptions: { executablePath } };

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  expect: { timeout: 10_000 },
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 1,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  projects: [
    { name: "web", testMatch: /web\..*\.spec\.ts/, use: { ...use, baseURL: WEB } },
    { name: "lms", testMatch: /lms\..*\.spec\.ts/, use: { ...use, baseURL: LMS } },
  ],
});
