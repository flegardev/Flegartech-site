import { defineConfig } from "@playwright/test";

const localUrl = "http://127.0.0.1:3105";

export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  use: { baseURL: process.env.BASE_URL || localUrl, headless: true },
  reporter: [["list"], ["json", { outputFile: "test-results/results.json" }]],
  webServer: process.env.BASE_URL ? undefined : {
    command: "npm run start -- --hostname 127.0.0.1 --port 3105",
    url: localUrl,
    reuseExistingServer: !process.env.CI,
  },
});
