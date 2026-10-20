const { test, expect } = require("@playwright/test");

const BASE_URL = process.env.APOLLO_BASE_URL || "http://localhost:5179";

test("Apollo 11 site loads, hydrates, and shows all core sections", async ({
  page,
}) => {
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

  await page.waitForFunction(
    () => {
      try {
        const root = document.getElementById("root");
        if (!root) return false;
        return root.children.length > 0;
      } catch (e) {
        return false;
      }
    },
    { timeout: 25000 }
  );

  const requiredText = [
    "First Men on the Moon",
    "A giant leap for mankind",
    "Launch Date",
    "July 16, 1969",
    "Crew Members",
    "Lunar Surface",
    "21h 36m",
    "Distance Traveled",
    "240,000",
    "Mission trajectory",
    "Liftoff",
    "Translunar Injection",
    "Lunar Descent",
    "Splashdown",
    "Mission archives",
    "Lunar module telemetry",
    "Accessibility",
  ];

  for (const text of requiredText) {
    await expect(page.locator("body")).toContainText(text, {
      timeout: 20000,
    });
  }

  await expect(page).toHaveTitle(/Apollo 11/);

  const criticalErrors = errors.filter(
    (e) =>
      !e.includes("favicon") &&
      !e.includes("404") &&
      !e.includes("net::ERR")
  );

  expect(criticalErrors).toHaveLength(0);
});
