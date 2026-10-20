#!/usr/bin/env node
/**
 * test-localhost.mjs
 * End-to-end integration & module compilation test against running dev server.
 */

const BASE_URL = "http://127.0.0.1:5173";

async function runTests() {
  console.log(`\n🧪 Testing localhost dev server at ${BASE_URL}...\n`);
  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    process.stdout.write(`  ▪ ${name} ... `);
    try {
      await fn();
      console.log(`✅ OK`);
      passed++;
    } catch (err) {
      console.log(`❌ FAILED: ${err.message}`);
      failed++;
    }
  }

  // 1. Root HTML
  await test("GET / (Root HTML)", async () => {
    const res = await fetch(`${BASE_URL}/`);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const text = await res.text();
    if (!text.includes("<!doctype html") && !text.includes("<html")) {
      throw new Error("Response is not HTML");
    }
    if (!text.includes("src/main.jsx")) {
      throw new Error("Missing entrypoint in HTML");
    }
  });

  // 2. Health API
  await test("GET /api/health", async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (data.status !== "ok") throw new Error(`Unexpected payload: ${JSON.stringify(data)}`);
  });

  // 3. Missions API
  await test("GET /api/missions", async () => {
    const res = await fetch(`${BASE_URL}/api/missions`);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (!data.missions || data.count < 2) throw new Error("Missing mission data");
  });

  // 4. Guestbook GET
  await test("GET /api/guestbook", async () => {
    const res = await fetch(`${BASE_URL}/api/guestbook`);
    if (res.status !== 200) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data.entries)) throw new Error("Entries is not an array");
  });

  // 5. Guestbook POST
  await test("POST /api/guestbook (Write message)", async () => {
    const payload = {
      name: "Automated Test Runner",
      message: "Verifying localhost live guestbook transaction.",
    };
    const res = await fetch(`${BASE_URL}/api/guestbook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.status !== 201) throw new Error(`Status ${res.status}`);
    const data = await res.json();
    if (!data.entry || data.entry.name !== payload.name) {
      throw new Error("Failed to persist guestbook entry");
    }
  });

  // 6. Vite on-the-fly compilation of main App & Components
  const modulesToCompile = [
    "/src/main.jsx",
    "/src/App.jsx",
    "/src/components/TopBar.jsx",
    "/src/components/ScaleOfTime.jsx",
    "/src/components/AtlasMap.jsx",
    "/src/components/MissionDetail.jsx",
    "/src/components/CrewHoverRoster.jsx",
    "/src/components/ParallaxLayers.jsx",
    "/src/components/ComponentBreakdown.jsx",
    "/src/components/LROComparisonSlider.jsx",
    "/src/components/Hero.jsx",
    "/src/components/TimeZoomTimeline.jsx",
    "/src/components/About.jsx",
    "/src/components/Guestbook.jsx",
  ];

  for (const mod of modulesToCompile) {
    await test(`Vite transform: ${mod}`, async () => {
      const res = await fetch(`${BASE_URL}${mod}`);
      if (res.status !== 200) {
        const body = await res.text();
        throw new Error(`Status ${res.status}: ${body.slice(0, 150)}`);
      }
      const js = await res.text();
      if (!js || js.length < 50) throw new Error("Empty transformed JS");
    });
  }

  // 7. Static Assets
  const assets = [
    "/fonts/AmericanCaptain.ttf",
    "/Cover_page.jpg",
    "/Page1.jpg",
    "/Page4.jpg",
    "/apollo-module.glb",
  ];

  for (const asset of assets) {
    await test(`Static asset: ${asset}`, async () => {
      const res = await fetch(`${BASE_URL}${asset}`);
      if (res.status !== 200) throw new Error(`Status ${res.status}`);
      const len = res.headers.get("content-length");
      if (len && parseInt(len) === 0) throw new Error("Empty asset file");
    });
  }

  console.log(`\n========================================`);
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log(`========================================\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error("Test runner error:", err);
  process.exit(1);
});
