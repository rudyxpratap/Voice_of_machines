import fs from "node:fs";
import path from "node:path";

const filePath = path.resolve("src/data/missions.json");
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

function normalizeLng(lng) {
  if (lng == null) return null;
  while (lng > 180) lng -= 360;
  while (lng < -180) lng += 360;
  return Number(lng.toFixed(4));
}

for (const m of data.missions) {
  if (m.site?.lng != null) {
    m.site.lng = normalizeLng(m.site.lng);
  }
  if (Array.isArray(m.assets)) {
    for (const a of m.assets) {
      if (a.lng != null) {
        a.lng = normalizeLng(a.lng);
      }
    }
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
console.log("Successfully normalized coordinates in missions.json!");
