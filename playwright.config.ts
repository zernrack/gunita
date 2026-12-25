import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3199";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    viewport: { width: 390, height: 844 },
  },
  webServer: {
    command: "bun run dev:vinext --host 127.0.0.1 --port 3199 --strictPort",
    url: baseURL,
  },
});
