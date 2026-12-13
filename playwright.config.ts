import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost:3164";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  reporter: "list",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    contextOptions: { reducedMotion: "reduce" },
  },
  webServer: {
    command: "node tests/support/preview.mjs",
    url: baseURL + "/pt",
    env: { HOSTNAME: "localhost", PORT: "3164", RESEND_API_KEY: "" },
  },
});
