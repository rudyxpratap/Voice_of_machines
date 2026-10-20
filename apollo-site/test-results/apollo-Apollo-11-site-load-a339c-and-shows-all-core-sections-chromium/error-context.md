# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apollo.spec.cjs >> Apollo 11 site loads, hydrates, and shows all core sections
- Location: e2e\apollo.spec.cjs:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
- Expected substring  - 1
+ Received string     + 5

- First Men on the Moon
+
+     
+   
+
+

Call log:
  - Expect "toContainText" locator('body') with timeout 20000ms
  - waiting for locator('body')
    33 × locator resolved to <body>…</body>
       - unexpected value "
    
  

"
  - Test timeout of 30000ms exceeded.

```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test");
  2  | 
  3  | const BASE_URL = process.env.APOLLO_BASE_URL || "http://localhost:5179";
  4  | 
  5  | test("Apollo 11 site loads, hydrates, and shows all core sections", async ({
  6  |   page,
  7  | }) => {
  8  |   const errors = [];
  9  |   page.on("console", (msg) => {
  10 |     if (msg.type() === "error") errors.push(msg.text());
  11 |   });
  12 |   page.on("pageerror", (err) => errors.push(err.message));
  13 | 
  14 |   await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
  15 | 
  16 |   await page.waitForFunction(
  17 |     () => {
  18 |       try {
  19 |         const root = document.getElementById("root");
  20 |         if (!root) return false;
  21 |         return root.children.length > 0;
  22 |       } catch (e) {
  23 |         return false;
  24 |       }
  25 |     },
  26 |     { timeout: 25000 }
  27 |   );
  28 | 
  29 |   const requiredText = [
  30 |     "First Men on the Moon",
  31 |     "A giant leap for mankind",
  32 |     "Launch Date",
  33 |     "July 16, 1969",
  34 |     "Crew Members",
  35 |     "Lunar Surface",
  36 |     "21h 36m",
  37 |     "Distance Traveled",
  38 |     "240,000",
  39 |     "Mission trajectory",
  40 |     "Liftoff",
  41 |     "Translunar Injection",
  42 |     "Lunar Descent",
  43 |     "Splashdown",
  44 |     "Mission archives",
  45 |     "Lunar module telemetry",
  46 |     "Accessibility",
  47 |   ];
  48 | 
  49 |   for (const text of requiredText) {
> 50 |     await expect(page.locator("body")).toContainText(text, {
     |                                        ^ Error: expect(locator).toContainText(expected) failed
  51 |       timeout: 20000,
  52 |     });
  53 |   }
  54 | 
  55 |   await expect(page).toHaveTitle(/Apollo 11/);
  56 | 
  57 |   const criticalErrors = errors.filter(
  58 |     (e) =>
  59 |       !e.includes("favicon") &&
  60 |       !e.includes("404") &&
  61 |       !e.includes("net::ERR")
  62 |   );
  63 | 
  64 |   expect(criticalErrors).toHaveLength(0);
  65 | });
  66 | 
```