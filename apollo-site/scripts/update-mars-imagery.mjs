import fs from "node:fs";
import path from "node:path";

const filePath = path.resolve("src/data/missions.json");
const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

const MARS_IMAGES = {
  viking1: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA00563.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA00563.jpg",
  },
  viking2: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA00572.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA00572.jpg",
  },
  pathfinder: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA01120.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA01120.jpg",
  },
  spirit: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA05566.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA05566.jpg",
  },
  opportunity: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA18079.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA18079.jpg",
  },
  phoenix: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA10710.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA10710.jpg",
  },
  insight: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA23204.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA23204.jpg",
  },
  ingenuity: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA24647.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA24647.jpg",
  },
  curiosity: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA16239.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA16239.jpg",
  },
  perseverance: {
    thumbnail: "https://photojournal.jpl.nasa.gov/jpeg/PIA24487.jpg",
    hero: "https://photojournal.jpl.nasa.gov/jpeg/PIA24487.jpg",
  },
  surveyor1: {
    thumbnail: "/Page1.jpg",
    hero: "/Page1.jpg",
  },
  surveyor3: {
    thumbnail: "/Page3.jpg",
    hero: "/Page3.jpg",
  },
  apollo12: {
    thumbnail: "/Page4.jpg",
    hero: "/Page4.jpg",
  },
  apollo14: {
    thumbnail: "/Page5.jpg",
    hero: "/Page5.jpg",
  },
  apollo15: {
    thumbnail: "/Page6.jpg",
    hero: "/Page6.jpg",
  },
  apollo16: {
    thumbnail: "/Page8.jpg",
    hero: "/Page8.jpg",
  },
  apollo17: {
    thumbnail: "/Page10.jpg",
    hero: "/Page10.jpg",
  },
};

for (const m of data.missions) {
  if (MARS_IMAGES[m.id]) {
    m.imagery = {
      ...m.imagery,
      thumbnail: MARS_IMAGES[m.id].thumbnail,
      hero: MARS_IMAGES[m.id].hero,
    };
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
console.log("Successfully updated imagery for missions!");
