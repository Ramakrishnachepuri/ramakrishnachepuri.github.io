import { defineConfig } from "@playwright/test";

/**
 * e2e tests for the portfolio. By default they run against the static export in out/
 * (npm run build first). Set BASE_URL to test another copy, for example the live site:
 *   BASE_URL=https://ramakrishnachepuri.github.io npm run test:e2e
 */
const base = process.env.BASE_URL || "http://localhost:4321";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 90_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.BASE_URL ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: base, trace: "off" },
  projects: [
    { name: "desktop", use: { browserName: "chromium", viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { browserName: "chromium", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: "node tests/e2e/static-server.mjs", url: "http://localhost:4321/", reuseExistingServer: true, timeout: 30_000 },
});
