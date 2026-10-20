const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./e2e",
  retries: 0,
  use: {
    baseURL: process.env.APOLLO_BASE_URL || "http://localhost:5179",
    headless: true,
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
