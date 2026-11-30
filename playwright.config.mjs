import { defineConfig } from "@playwright/test";

const executablePath = process.env.CHROME_PATH;
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://127.0.0.1:4321",
    launchOptions: executablePath ? { executablePath } : {},
  },
  webServer: {
    command: "npx astro preview --host 127.0.0.1 --port 4321 --ignore-lock",
    url: "http://127.0.0.1:4321",
    reuseExistingServer: !process.env.CI,
  },
});
