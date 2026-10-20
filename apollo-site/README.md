# Voices of Machines: Mission Afterlife Atlas

> *"Abandoned but not forgotten."*

A multi-mission interactive cartographic and temporal atlas celebrating human space exploration hardware left behind on the Moon, Mars, and in Deep Space. The platform tracks life journeys, resting sites, surviving hardware outcomes, and planetary decay states of retired robotic probes, landers, rovers, and human descent stages.

Built as a high-performance, dark-industrial aerospace telemetry experience with **React 19**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, **Leaflet**, and **Three.js / React Three Fiber**.

---

## Architecture & Technology Stack

| Layer | Technologies & Libraries |
| :--- | :--- |
| **Framework & Build** | [React 19.2](https://react.dev/), [Vite 8.3](https://vitejs.dev/) with React Compiler & Babel optimization |
| **Styling & Design** | [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`, aerospace HUD aesthetic, custom CRT scanline overlays |
| **Animation & Motion** | [Framer Motion 14](https://motion.dev/), CSS keyframe transitions, smooth camera interpolation |
| **Mapping & GIS** | [Leaflet 1.9](https://leafletjs.com/), [React Leaflet 5.0](https://react-leaflet.js.org/), NASA LRO WAC & NASA MGS MOLA WMTS tile layers |
| **3D Graphics** | [Three.js 0.186](https://threejs.org/), [@react-three/fiber 9.8](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei 10.7](https://github.com/pmndrs/drei) |
| **Icons & Typography** | [Lucide React 1.51](https://lucide.dev/), American Captain (`/fonts/AmericanCaptain.ttf`), JetBrains Mono, Inter |
| **Backend & Storage** | Embedded Vite `configureServer` dev middleware ([server/api.mjs](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/server/api.mjs)), atomic JSON persistence ([data/guestbook.json](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/data/guestbook.json)) |
| **Validation & Testing** | Node.js automated test suites ([scripts/validate-data.mjs](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/scripts/validate-data.mjs), [scripts/test-localhost.mjs](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/scripts/test-localhost.mjs)) |

---

## Quick Start

### 1. Installation & Local Development

```bash
# Navigate to the project directory
cd apollo-site

# Install dependencies
npm install

# Start Vite dev server and API middleware
npm run dev
```

The application runs at **`http://127.0.0.1:5173/`**. 

> **Network Note:** `vite.config.js` binds to IPv4 (`127.0.0.1`) to guarantee seamless resolution across all Windows environments. Both the frontend and `/api/*` endpoints run concurrently in the same dev process.

### 2. Validation & Verification

```bash
# Validate all 19 missions and coordinate ranges in the dataset
npm run validate-data

# Run the 24-point localhost HTTP and Vite transformation test suite
npm run test:localhost

# Execute production build
npm run build
```

---

## Core Application Modules & Features

### 1. Scale of Time Landing Canvas (`Home.jsx`)
- **Route:** `#/`
- **Dynamic Temporal Slider:** Full-screen industrial canvas (`bg-slate-950`) with an interactive range slider spanning 100 years of exploration (1950 to 2050).
- **Arrow-Key Accessibility:** Scrub through exploration epochs using keyboard Arrow keys (`←`, `→`, `↑`, `↓`) with visual focus indicators.
- **Dynamic Apollo 11 Node:** Tied to Framer Motion scale, opacity, and glow filters. When the slider approaches the **1969** threshold, the node scales into sharp focus with an amber glow border and unlocks direct entry to the mission.
- **Milestone Jump Points:** Quick scrub markers for 1969 (Apollo 11), 1976 (Viking 1), 1977 (Voyager 1), 1997 (Pathfinder), 2004 (Spirit & Opportunity), 2012 (Curiosity), and 2021 (Perseverance).

### 2. Dual-Experience Apollo 11 Showcase (`MissionDetail.jsx` & `ApolloMission.jsx`)
- **Routes:** `#/apollo` (Original Webpage default) | `#/mission/apollo11` (Afterlife Dossier default)
- **Instant Mode Switcher:** Persistent top control bar allowing instant toggling between:
  1. **Original 1969 Mission Experience:**
     - Cinematic video hero header (`apollo-mission.mp4`) with audio and mute controls.
     - Live telemetry stats banner and Apollo 11 translunar trajectory flight breakdown.
     - **Interactive 3D Lunar Module** (`LunarModuleTelemetry.jsx`) rendered with Three.js and React Three Fiber from `apollo-module.glb`.
     - Historical comic book archive viewer (`Cover_page.jpg`, `Page1.jpg`–`Page12.jpg`).
     - Live full-stack mission guestbook.
  2. **Mission Afterlife Atlas Dossier:**
     - High-resolution parallax landing site surface scanner (`ParallaxLayers.jsx`).
     - Astronaut crew hover roster (`CrewHoverRoster.jsx`) with individual bios.
     - Hardware outcome breakdowns (`ComponentBreakdown.jsx`) cataloging descent stages, seismic instruments, retroreflectors, and flags.
     - Interactive **LROC Before-and-After Comparison Slider** (`LROComparisonSlider.jsx`) comparing archival 1969 surface photos with modern Lunar Reconnaissance Orbiter orbital photography.
     - Surviving hardware status, thermal cycling wear, micrometeoroid degradation, and radiation reports.

### 3. Planetary Atlas Cartography (`AtlasMap.jsx`)
- **Route:** `#/atlas`
- **Dual-Body Surface Mapping:** Switch dynamically between the **Moon** (NASA LRO WAC global mosaic) and **Mars** (NASA MGS MOLA Shaded Relief + Carto basemap fallback).
- **Normalized Coordinate Projection:** Standardized coordinate mapping `[-180°, +180°]` ensuring flawless rendering for landing sites across both western and eastern hemispheres (e.g. Viking 2 at 134.28°E, Opportunity at -5.53°W).
- **Interactive Control Deck:** Live search filtering, status filter chips (*Active*, *Inactive*, *Intact*, *Impacted*), body toggle (Moon vs. Mars), and 1966–2026 landing epoch range slider.
- **Mission Overlays & Asset Micro-Pins:** Pinpoint primary landing sites alongside discrete asset pins (e.g. Eagle descent stage vs. PSEP seismometer vs. LRRR reflector).
- **Photojournal Imagery:** Displays official NASA JPL / LROC imagery across all 19 missions.

### 4. Scale of Time Comparative Visualizer (`ScaleOfTime.jsx`)
- **Dual Temporal Metrics:** Compares **"Active Operational Life"** vs. **"Time Since Abandonment"** computed dynamically against the live clock.
- **Two Viewing Modes:**
  1. **3D Z-Axis Depth Scrub:** Fly forward and backward through time along a simulated space-time camera track with Arrow-key support.
  2. **Horizontal Comparative Bars:** Side-by-side logarithmic and linear bars showing active lifespans versus decades of planetary silence.

### 5. Voyager 1 Interstellar Journey (`VoyagerMission.jsx`)
- **Route:** `#/voyager` or `#/mission/voyager1`
- 7-event chronological Z-axis camera flight path from the 1977 Cape Canaveral liftoff, Jupiter/Saturn flybys, Pale Blue Dot capture, and 2012 interstellar space entry to present-day transmissions.

---

## Hash Routing Reference

Navigation is managed via a lightweight hash router in [src/App.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/App.jsx):

| Route | View Component | Description |
| :--- | :--- | :--- |
| `#/` | [Home.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/components/Home.jsx) | Interactive 1950–2050 Time-Zoom entry portal |
| `#/atlas` | [AtlasMap.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/components/AtlasMap.jsx) | Planetary GIS map (Moon & Mars WMTS tile layers) |
| `#/apollo` | [MissionDetail.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/components/MissionDetail.jsx) | Original 1969 Apollo 11 Mission Webpage (with Dossier toggle) |
| `#/voyager` | [VoyagerMission.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/components/VoyagerMission.jsx) | Voyager 1 Z-axis timeline (Launch → Interstellar) |
| `#/mission/:id` | [MissionDetail.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/components/MissionDetail.jsx) | Deep-dive Afterlife Dossier for any of the 19 cataloged missions |
| `#/about` | [About.jsx](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/src/components/About.jsx) | Project mission statement, methodologies, and conservation ethics |

---

## Cataloged Missions Dataset (`src/data/missions.json`)

The platform contains 19 fully verified, schema-validated mission records:

| Body | Mission Count | Cataloged Missions |
| :--- | :---: | :--- |
| **Moon** | 8 | `surveyor1`, `surveyor3`, `apollo11`, `apollo12`, `apollo14`, `apollo15`, `apollo16`, `apollo17` |
| **Mars** | 10 | `viking1`, `viking2`, `pathfinder`, `spirit`, `opportunity`, `phoenix`, `curiosity`, `insight`, `perseverance`, `ingenuity` |
| **Deep Space** | 1 | `voyager1` |

Each mission includes structured metadata:
- Precise landing coordinates (`lat`, `lng`) and site topography description.
- UTC timestamps (`launch`, `landing`, `lastContact`, `eol`).
- Durations (`operationalDays`, `surfaceHours`, `evaHours`, `abandonedDays`).
- Crew member rosters with roles and bios.
- Hardware assets catalog with mass (kg), status (*intact*, *impacted*, *buried*, *operational*), and degradation analysis.
- Official NASA JPL and LROC imagery with captions and credits.

---

## API Endpoints (`server/api.mjs`)

The API is served directly via Vite's development middleware plugin without requiring an external process:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health and uptime monitor (`{ status: "ok", uptime: ... }`) |
| `GET` | `/api/missions` | Returns array of missions and timeline datasets |
| `GET` | `/api/guestbook` | Returns all visitor messages sorted descending by timestamp |
| `POST` | `/api/guestbook` | Appends a new message (`{ name?: string, message: string }`) |

### Example Guestbook Submission

```bash
curl -X POST http://127.0.0.1:5173/api/guestbook \
  -H "Content-Type: application/json" \
  -d '{"name":"Flight Controller","message":"Telemetry confirmed. Tranquility Base is stable."}'
```

- Data is atomic, validated, capped at 500 entries, and persisted to [data/guestbook.json](file:///c:/Users/rudyx/Desktop/backup%202/apollo-site/apollo-site/data/guestbook.json).

---

## Project Directory Layout

```
apollo-site/
├── server/
│   └── api.mjs                   # Dev-server API middleware (guestbook + missions)
├── data/
│   └── guestbook.json            # Persisted guestbook entries
├── scripts/
│   ├── fetch-data.mjs            # Data sourcing documentation generator
│   ├── normalize-coords.mjs      # Coordinate normalization utility
│   ├── test-localhost.mjs        # 24-point automated test suite for endpoints & assets
│   ├── update-mars-imagery.mjs   # Official NASA JPL photojournal image mapper
│   └── validate-data.mjs         # Schema validation for src/data/missions.json
├── public/
│   ├── fonts/
│   │   └── AmericanCaptain.ttf   # Aerospace display typeface
│   ├── apollo-module.glb         # 3D Lunar Module model
│   ├── apollo-mission.mp4        # Archival mission launch video
│   ├── Cover_page.jpg            # Historical comic book covers
│   ├── Page1.jpg ... Page12.jpg  # Comic archive pages
│   └── favicon.svg               # Mission insignia favicon
└── src/
    ├── App.jsx                   # Central hash router & body state management
    ├── index.css                 # Tailwind v4 theme, fonts, and accessibility tokens
    ├── data/
    │   └── missions.json         # Master dataset of 19 Moon, Mars & Deep Space missions
    └── components/
        ├── TopBar.jsx            # Global header with Moon/Mars body toggle & navigation
        ├── Home.jsx              # Temporal Zoom Landing Portal (1950-2050 timeline)
        ├── ScaleOfTime.jsx       # Z-axis scrub & comparative active/abandoned life bars
        ├── AtlasMap.jsx          # Interactive Leaflet Moon/Mars cartography
        ├── MissionDetail.jsx     # Master mission dossier & Apollo 11 dual mode container
        ├── ApolloMission.jsx     # Original Apollo 11 7-event Z-axis timeline
        ├── VoyagerMission.jsx    # Voyager 1 7-event Z-axis timeline
        ├── LunarModuleTelemetry.jsx # Three.js / R3F 3D model viewer
        ├── LROComparisonSlider.jsx  # 1969 vs Modern LROC split-image slider
        ├── ComponentBreakdown.jsx# Hardware outcome & asset decomposition
        ├── CrewHoverRoster.jsx   # Astronaut roster with bio inspector
        ├── ParallaxLayers.jsx    # Surface depth parallax explorer
        ├── Hero.jsx              # Original Apollo 11 video hero banner
        ├── Guestbook.jsx         # Live fullstack visitor log component
        ├── MissionComicSlider.jsx# Historical archival comic viewer
        ├── MissionStatsBanner.jsx# Mission telemetry statistics strip
        ├── MissionTrajectory.jsx # Flight stage orbital mechanics view
        ├── AccessibilityMenu.jsx # High-contrast & reduced motion controls
        ├── About.jsx             # Project methodology & conservation philosophy
        └── Footer.jsx            # Aerospace footer & credits
```

---

## Accessibility & Keyboard Controls

- **Timeline & Scale Scrubbing:** Use `Left Arrow` (`←`) and `Down Arrow` (`↓`) to step backward in time; use `Right Arrow` (`→`) and `Up Arrow` (`↑`) to step forward in time on both the Home Portal slider and the Scale of Time scrubber.
- **Reduced Motion:** Fully honors `prefers-reduced-motion` and includes an on-screen toggle in the accessibility menu to disable 3D camera sweeps and parallax shifts.
- **High-Contrast Support:** Dedicated high-contrast styling tokens for mission telemetry and map overlays.
- **Screen Reader Readiness:** Semantic markup, labeled range inputs (`aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`), and descriptive alt text for archival imagery.

---

## License & Credits

- **Imagery & Telemetry:** Courtesy of NASA, JPL-Caltech, Arizona State University (LROC), and the USGS Astrogeology Science Center.
- **Fonts:** American Captain by Michael G. Adkins.
- **Project Concept:** *Voices of Machines: Mission Afterlife Atlas* — Preserving the mechanical monuments of human exploration.
