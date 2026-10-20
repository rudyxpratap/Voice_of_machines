import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, "..", "data");
const GUESTBOOK_FILE = path.join(DATA_DIR, "guestbook.json");
const MAX_BODY = 16 * 1024;

const MISSIONS = {
  apollo11: {
    name: "Apollo 11",
    route: "#/apollo",
    events: [
      { year: "1969", title: "Launch", assetUrl: "/Cover_page.jpg", depth: 10 },
      { year: "1969", title: "Trans-Lunar Coast", assetUrl: "/Page1.jpg", depth: 20 },
      { year: "1969", title: "Lunar Orbit", assetUrl: "/Page3.jpg", depth: 30 },
      { year: "1969", title: "Lunar Landing", assetUrl: "/Page4.jpg", depth: 40 },
      { year: "1969", title: "Moonwalk", assetUrl: "/Page5.jpg", depth: 50 },
      { year: "1969", title: "Reentry", assetUrl: "/bg_img2.webp", depth: 60 },
      { year: "1969", title: "Splashdown", assetUrl: "/ghibli.mp4", depth: 70 },
    ],
  },
  voyager1: {
    name: "Voyager 1",
    route: "#/voyager",
    events: [
      { year: "1977", title: "Launch", assetUrl: "/Page2.jpg", depth: 10 },
      { year: "1979", title: "Jupiter Encounter", assetUrl: "/Page9.jpg", depth: 20 },
      { year: "1980", title: "Saturn Flyby", assetUrl: "/Page10.jpg", depth: 30 },
      { year: "1990", title: "Pale Blue Dot", assetUrl: "/Page11.jpg", depth: 40 },
      { year: "2004", title: "Crossing the Termination Shock", assetUrl: "/Page6.jpg", depth: 50 },
      { year: "2012", title: "Interstellar Space", assetUrl: "/bg_img.webp", depth: 60 },
      { year: "2026", title: "Still Transmitting", assetUrl: "/Page8.jpg", depth: 70 },
    ],
  },
};

const SEED_ENTRIES = [
  {
    id: "seed-1",
    name: "Ground Control",
    message: "Tranquility Base here. The Eagle has landed — welcome aboard this guestbook!",
    createdAt: "1969-07-20T20:17:40.000Z",
  },
  {
    id: "seed-2",
    name: "Deep Space Network",
    message: "Signal from Voyager 1 received. 15+ billion km and counting.",
    createdAt: "2026-01-14T09:00:00.000Z",
  },
];

function ensureData() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(GUESTBOOK_FILE)) {
    fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(SEED_ENTRIES, null, 2));
  }
}

function readEntries() {
  ensureData();
  try {
    const parsed = JSON.parse(fs.readFileSync(GUESTBOOK_FILE, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeEntries(entries) {
  ensureData();
  fs.writeFileSync(GUESTBOOK_FILE, JSON.stringify(entries, null, 2));
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        req.destroy();
        resolve(null);
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        resolve(null);
      }
    });
    req.on("error", () => resolve(null));
  });
}

export function apiPlugin() {
  return {
    name: "apollo-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, "http://localhost");

        if (!url.pathname.startsWith("/api/")) {
          next();
          return;
        }

        try {
          // Health check
          if (url.pathname === "/api/health") {
            sendJson(res, 200, { status: "ok", uptime: process.uptime() });
            return;
          }

          // Mission timeline data (same shape as the front-end pages)
          if (url.pathname === "/api/missions" && req.method === "GET") {
            sendJson(res, 200, { missions: MISSIONS, count: Object.keys(MISSIONS).length });
            return;
          }

          // Guestbook
          if (url.pathname === "/api/guestbook") {
            if (req.method === "GET") {
              const entries = readEntries();
              sendJson(res, 200, { entries, count: entries.length });
              return;
            }
            if (req.method === "POST") {
              const body = await readBody(req);
              if (!body || typeof body !== "object") {
                sendJson(res, 400, { error: "Invalid JSON body" });
                return;
              }
              const name = String(body.name ?? "").trim().slice(0, 60);
              const message = String(body.message ?? "").trim().slice(0, 500);
              if (!message) {
                sendJson(res, 422, { error: "Message is required" });
                return;
              }
              const entries = readEntries();
              const entry = {
                id: `gb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: name || "Anonymous",
                message,
                createdAt: new Date().toISOString(),
              };
              entries.unshift(entry);
              if (entries.length > 500) entries.length = 500;
              writeEntries(entries);
              sendJson(res, 201, { entry, count: entries.length });
              return;
            }
          }

          sendJson(res, 404, { error: "Not found" });
        } catch (err) {
          sendJson(res, 500, { error: "Internal server error" });
        }
      });
    },
  };
}
