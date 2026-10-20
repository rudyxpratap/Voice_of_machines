#!/usr/bin/env node
/**
 * fetch-data.mjs
 *
 * Documentation script for data sourcing.
 * This script documents where mission data comes from and provides
 * utilities for verifying source URLs are still accessible.
 *
 * Run: node scripts/fetch-data.mjs [--verify]
 *
 * NASA Media Usage Guidelines:
 *   https://www.nasa.gov/nasa-brand-center/images-and-media/
 *   - NASA imagery is generally not copyrighted
 *   - May be used for educational/informational purposes
 *   - Must not imply NASA endorsement
 *   - NASA logo ("meatball") should not be used
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, "..", "src", "data", "missions.json");
const VERIFY = process.argv.includes("--verify");

const SOURCES = {
  // ── Primary data sources ──────────────────────────────────────────
  "NSSDCA (Spacecraft)": {
    baseUrl: "https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action",
    description: "NASA Space Science Data Coordinated Archive — definitive spacecraft data",
    fields: ["dates", "durations", "site coordinates", "spacecraft specifications"],
  },
  "NASA Mars Exploration": {
    baseUrl: "https://mars.nasa.gov/",
    description: "Mars mission status, imagery, rover position data",
    fields: ["current status", "drive distances", "instrument status"],
  },
  "LROC (Lunar Imagery)": {
    baseUrl: "https://www.lroc.asu.edu/",
    description: "Lunar Reconnaissance Orbiter Camera — landing site imagery",
    fields: ["hardware condition", "asset positions", "before/after comparisons"],
  },
  "Apollo Lunar Surface Journal": {
    baseUrl: "https://www.hq.nasa.gov/alsj/",
    description: "Comprehensive Apollo EVA documentation",
    fields: ["equipment lists", "EVA timelines", "surface experiment details"],
  },
  "JPL Mission Pages": {
    baseUrl: "https://www.jpl.nasa.gov/missions/",
    description: "Jet Propulsion Laboratory mission documentation",
    fields: ["mission updates", "press releases", "technical parameters"],
  },
  "NASA PDS (Planetary Data System)": {
    baseUrl: "https://pds.nasa.gov/",
    description: "Raw science data archives",
    fields: ["instrument data", "calibration files", "geometry data"],
  },
  "LPI (Lunar & Planetary Institute)": {
    baseUrl: "https://www.lpi.usra.edu/",
    description: "Lunar science and Apollo documentation",
    fields: ["sample catalogs", "mission summaries", "surface maps"],
  },

  // ── Imagery sources ───────────────────────────────────────────────
  "NASA Image Gallery": {
    baseUrl: "https://images.nasa.gov/",
    description: "Official NASA image, video, and audio library",
    fields: ["mission photography", "artist concepts", "press images"],
    mediaGuideline: "Public domain unless otherwise noted. Check individual image metadata.",
  },
  "NASA Trek (Moon/Mars tiles)": {
    baseUrl: "https://trek.nasa.gov/",
    description: "Planetary map tiles (WMTS) for Moon and Mars",
    fields: ["base layer tiles", "elevation data", "nomenclature overlays"],
  },
};

// ── Main ──────────────────────────────────────────────────────────────

console.log("\n📡 Mission Data Sourcing Documentation\n");
console.log("=" .repeat(60));

for (const [name, source] of Object.entries(SOURCES)) {
  console.log(`\n📂 ${name}`);
  console.log(`   URL: ${source.baseUrl}`);
  console.log(`   ${source.description}`);
  console.log(`   Fields: ${source.fields.join(", ")}`);
  if (source.mediaGuideline) {
    console.log(`   ⚠️  Media: ${source.mediaGuideline}`);
  }
}

// Load missions and report source coverage
console.log("\n" + "=".repeat(60));
console.log("\n📊 Source Coverage Report\n");

if (fs.existsSync(DATA_FILE)) {
  const data = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  const missions = data.missions || [];

  let totalSources = 0;
  let missionsWithSources = 0;

  for (const m of missions) {
    const count = m.sources?.length || 0;
    totalSources += count;
    if (count > 0) missionsWithSources++;
    const status = count > 0 ? "✅" : "⚠️ ";
    console.log(
      `  ${status} ${m.name.padEnd(35)} ${count} source${count !== 1 ? "s" : ""}`
    );
  }

  console.log(`\n  Total: ${totalSources} sources across ${missionsWithSources}/${missions.length} missions`);

  // Verify URLs if requested
  if (VERIFY) {
    console.log("\n🔍 Verifying source URLs...\n");
    const allUrls = missions.flatMap((m) => (m.sources || []).map((url) => ({ mission: m.name, url })));

    for (const { mission, url } of allUrls) {
      try {
        const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) });
        const status = res.ok ? "✅" : `⚠️  ${res.status}`;
        console.log(`  ${status} [${mission}] ${url}`);
      } catch (err) {
        console.log(`  ❌ [${mission}] ${url} — ${err.message}`);
      }
    }
  }
} else {
  console.log("  ⚠️  missions.json not found at:", DATA_FILE);
}

console.log("\n✅ Done\n");
