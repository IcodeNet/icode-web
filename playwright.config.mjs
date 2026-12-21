import { defineConfig } from "@playwright/test";

const executablePath = process.env.CHROME_PATH;
// PORT lets a second clone run its tests beside one already on 4321.
const port = process.env.PORT ?? "4321";
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // The CI machine has two processors. Playwright's default there is one worker.
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    launchOptions: executablePath ? { executablePath } : {},
  },
  webServer: {
    command: `npx astro preview --host 127.0.0.1 --port ${port} --ignore-lock`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});
