#!/usr/bin/env node
/**
 * validate-data.mjs
 * Validates src/data/missions.json against the expected schema.
 * Run: npm run validate-data
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILE = path.resolve(__dirname, "..", "src", "data", "missions.json");

const VALID_BODIES = ["Moon", "Mars", "Interstellar"];
const VALID_STATUSES = ["active", "completed", "silent", "grounded", "destroyed"];
const VALID_OUTCOMES = ["success", "exceeded", "ongoing", "partial", "failure"];
const VALID_ASSET_STATUSES = [
  "intact", "partial", "non-functional", "still-functional",
  "discarded", "likely-fallen", "silent", "stuck-silent",
  "destroyed", "grounded-damaged",
];

let errors = 0;
let warnings = 0;

function error(path, msg) {
  console.error(`  ❌ ${path}: ${msg}`);
  errors++;
}

function warn(path, msg) {
  console.warn(`  ⚠️  ${path}: ${msg}`);
  warnings++;
}

function ok(msg) {
  console.log(`  ✅ ${msg}`);
}

function validateMission(m, index) {
  const p = `missions[${index}]`;

  // Required string fields
  for (const field of ["id", "name", "agency", "body", "status", "outcome", "statusDetail"]) {
    if (typeof m[field] !== "string" || !m[field].trim()) {
      error(`${p}.${field}`, `Missing or empty required string`);
    }
  }

  // id format
  if (m.id && !/^[a-z0-9-]+$/.test(m.id)) {
    error(`${p}.id`, `Must be lowercase alphanumeric with hyphens: "${m.id}"`);
  }

  // body enum
  if (m.body && !VALID_BODIES.includes(m.body)) {
    error(`${p}.body`, `Invalid body "${m.body}". Must be one of: ${VALID_BODIES.join(", ")}`);
  }

  // status enum
  if (m.status && !VALID_STATUSES.includes(m.status)) {
    error(`${p}.status`, `Invalid status "${m.status}". Must be one of: ${VALID_STATUSES.join(", ")}`);
  }

  // outcome enum
  if (m.outcome && !VALID_OUTCOMES.includes(m.outcome)) {
    error(`${p}.outcome`, `Invalid outcome "${m.outcome}". Must be one of: ${VALID_OUTCOMES.join(", ")}`);
  }

  // site
  if (!m.site || typeof m.site !== "object") {
    error(`${p}.site`, `Missing site object`);
  } else {
    if (!m.site.name) error(`${p}.site.name`, `Missing site name`);
    // lat/lng can be null for interstellar missions
    if (m.body !== "Interstellar") {
      if (typeof m.site.lat !== "number") error(`${p}.site.lat`, `Must be a number`);
      if (typeof m.site.lng !== "number") error(`${p}.site.lng`, `Must be a number`);
    }
  }

  // dates
  if (!m.dates || typeof m.dates !== "object") {
    error(`${p}.dates`, `Missing dates object`);
  } else {
    if (!m.dates.launch) error(`${p}.dates.launch`, `Missing launch date`);
    if (m.dates.launch && isNaN(Date.parse(m.dates.launch))) {
      error(`${p}.dates.launch`, `Invalid date format: "${m.dates.launch}"`);
    }
  }

  // durations
  if (!m.durations || typeof m.durations !== "object") {
    error(`${p}.durations`, `Missing durations object`);
  }

  // timeline
  if (!Array.isArray(m.timeline)) {
    error(`${p}.timeline`, `Must be an array`);
  } else {
    if (m.timeline.length === 0) {
      warn(`${p}.timeline`, `Empty timeline array`);
    }
    m.timeline.forEach((evt, ei) => {
      const ep = `${p}.timeline[${ei}]`;
      if (!evt.year) error(`${ep}.year`, `Missing year`);
      if (!evt.title) error(`${ep}.title`, `Missing title`);
      if (typeof evt.depth !== "number") error(`${ep}.depth`, `Missing or non-numeric depth`);
    });
  }

  // assets (optional but should be array)
  if (m.assets !== undefined && !Array.isArray(m.assets)) {
    error(`${p}.assets`, `Must be an array if present`);
  } else if (Array.isArray(m.assets)) {
    m.assets.forEach((asset, ai) => {
      const ap = `${p}.assets[${ai}]`;
      if (!asset.id) error(`${ap}.id`, `Missing asset id`);
      if (!asset.name) error(`${ap}.name`, `Missing asset name`);
      if (typeof asset.massKg !== "number") error(`${ap}.massKg`, `Must be a number`);
      if (asset.status && !VALID_ASSET_STATUSES.includes(asset.status)) {
        error(`${ap}.status`, `Invalid asset status "${asset.status}". Must be one of: ${VALID_ASSET_STATUSES.join(", ")}`);
      }
    });
  }

  // crew (optional but should be array)
  if (m.crew !== undefined && !Array.isArray(m.crew)) {
    error(`${p}.crew`, `Must be an array if present`);
  }

  // imagery (optional but should be object)
  if (m.imagery !== undefined && (typeof m.imagery !== "object" || m.imagery === null)) {
    error(`${p}.imagery`, `Must be an object if present`);
  }

  // sources
  if (!Array.isArray(m.sources) || m.sources.length === 0) {
    warn(`${p}.sources`, `Should have at least one source URL`);
  }
}

// ── Main ──────────────────────────────────────────────────────────────
console.log(`\n🔍 Validating ${DATA_FILE}\n`);

if (!fs.existsSync(DATA_FILE)) {
  console.error(`❌ File not found: ${DATA_FILE}`);
  process.exit(1);
}

let raw;
try {
  raw = fs.readFileSync(DATA_FILE, "utf8");
} catch (err) {
  console.error(`❌ Could not read file: ${err.message}`);
  process.exit(1);
}

let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  console.error(`❌ Invalid JSON: ${err.message}`);
  process.exit(1);
}

ok("Valid JSON");

if (!data.missions || !Array.isArray(data.missions)) {
  error("root", "Top-level 'missions' must be an array");
  process.exit(1);
}

ok(`Found ${data.missions.length} missions`);

// Check for duplicate IDs
const ids = data.missions.map((m) => m.id);
const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dupes.length) {
  error("root", `Duplicate mission IDs: ${[...new Set(dupes)].join(", ")}`);
}

// Validate each mission
data.missions.forEach((m, i) => validateMission(m, i));

console.log("");
if (errors > 0) {
  console.error(`💥 Validation FAILED: ${errors} error(s), ${warnings} warning(s)\n`);
  process.exit(1);
} else if (warnings > 0) {
  console.log(`✅ Validation PASSED with ${warnings} warning(s)\n`);
} else {
  console.log(`✅ Validation PASSED — all ${data.missions.length} missions are valid\n`);
}
