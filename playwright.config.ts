import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: "http://127.0.0.1:3416",
    launchOptions: { executablePath: process.env.MUKHWAS_TEST_CHROMIUM }
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3416",
    url: "http://127.0.0.1:3416",
    reuseExistingServer: false
  },
  workers: 2
});
