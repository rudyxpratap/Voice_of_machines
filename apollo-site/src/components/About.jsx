import { ExternalLink, Database, Camera, Scale, Code2 } from "lucide-react";

const DATA_SOURCES = [
  {
    name: "NASA Space Science Data Coordinated Archive (NSSDCA)",
    url: "https://nssdc.gsfc.nasa.gov/",
    description: "Definitive archive for spacecraft data, mission parameters, and instrument specifications.",
  },
  {
    name: "NASA Mars Exploration Program",
    url: "https://mars.nasa.gov/",
    description: "Current status, imagery, and mission data for all Mars surface and orbital missions.",
  },
  {
    name: "Lunar Reconnaissance Orbiter (LRO) Camera",
    url: "https://www.lroc.asu.edu/",
    description: "High-resolution imagery of Apollo and Surveyor landing sites from lunar orbit.",
  },
  {
    name: "NASA Planetary Data System (PDS)",
    url: "https://pds.nasa.gov/",
    description: "Raw science data from planetary missions, including images, spectra, and telemetry.",
  },
  {
    name: "Jet Propulsion Laboratory (JPL)",
    url: "https://www.jpl.nasa.gov/",
    description: "Mission updates, press releases, and technical documentation for JPL-managed missions.",
  },
  {
    name: "Lunar and Planetary Institute (LPI)",
    url: "https://www.lpi.usra.edu/",
    description: "Apollo mission documentation, surface experiment data, and lunar science resources.",
  },
  {
    name: "Voyager Mission Status",
    url: "https://voyager.jpl.nasa.gov/",
    description: "Real-time distance, instrument status, and mission updates for Voyager 1 and 2.",
  },
];

const METHODOLOGY = [
  {
    title: "Equipment Cataloging",
    description:
      "Each mission's abandoned hardware is cataloged from official NASA mission reports, post-flight analyses, and LRO/HiRISE imagery. Mass values come from spacecraft specifications and experiment documentation.",
  },
  {
    title: "Coordinate Determination",
    description:
      "Landing site coordinates are sourced from NSSDCA and cross-referenced with LRO NAC imagery for Apollo/Surveyor sites, and MRO HiRISE for Mars sites. Asset-level positions are estimated from EVA traverse maps and surface photography.",
  },
  {
    title: "Status Assessment",
    description:
      "Hardware status (intact, non-functional, destroyed, etc.) is determined from the most recent available imagery, last known telemetry, and environmental modeling of the lunar/Martian surface.",
  },
  {
    title: "Timeline Construction",
    description:
      "Mission timelines are compiled from official NASA press kits, mission operation reports, and post-flight crew debriefs. Dates and times are in UTC unless otherwise noted.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-950 pt-11">
      {/* Header */}
      <section className="border-b border-slate-800 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <span className="h-px w-8 bg-amber-500/60" />
            About This Project
          </p>
          <h1 className="font-['American_Captain'] text-4xl uppercase tracking-wider text-white sm:text-5xl lg:text-6xl">
            Voices of Machines
          </h1>
          <p className="mt-2 font-['American_Captain'] text-xl uppercase tracking-wider text-amber-500/80">
            Mission Afterlife Atlas
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400">
            This project tracks the life journeys and hardware outcomes of human-exploration
            equipment retired or left behind on the Moon and Mars. Every descent stage, rover,
            seismometer, and flag that was carried to another world and never brought back.
            Abandoned but not forgotten.
          </p>
        </div>
      </section>

      {/* Methodology */}
      <section className="border-b border-slate-800 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <Scale size={12} />
            Methodology
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {METHODOLOGY.map((item) => (
              <div
                key={item.title}
                className="rounded-none border border-slate-800 bg-slate-900/30 p-5 transition-colors duration-75 hover:border-slate-700"
              >
                <h3 className="mb-2 text-sm font-medium text-white">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="border-b border-slate-800 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <Database size={12} />
            Data Sources
          </p>
          <div className="space-y-2">
            {DATA_SOURCES.map((source) => (
              <a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-none border border-slate-800 bg-slate-900/30 p-4 transition-all duration-75 hover:border-slate-700 hover:bg-slate-900/50"
              >
                <ExternalLink
                  size={14}
                  className="mt-0.5 shrink-0 text-slate-600 group-hover:text-amber-500"
                />
                <div>
                  <p className="text-sm font-medium text-slate-300 group-hover:text-white">
                    {source.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{source.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Media Guidelines */}
      <section className="border-b border-slate-800 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <Camera size={12} />
            NASA Media Usage
          </p>
          <div className="rounded-none border border-slate-800 bg-slate-900/30 p-5">
            <p className="text-xs leading-relaxed text-slate-400">
              NASA imagery and data are generally not copyrighted and are available for
              educational and informational use. Per{" "}
              <a
                href="https://www.nasa.gov/nasa-brand-center/images-and-media/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-500 underline underline-offset-2 hover:text-amber-400"
              >
                NASA Media Usage Guidelines
              </a>
              , NASA material may be used for informational purposes without needing explicit
              permission, provided it is not used to imply NASA endorsement. The NASA logo
              ("meatball") is not used on this site.
            </p>
          </div>
        </div>
      </section>

      {/* Credits */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <Code2 size={12} />
            Credits & Technology
          </p>
          <div className="rounded-none border border-slate-800 bg-slate-900/30 p-5">
            <div className="space-y-3 text-xs text-slate-400">
              <p>
                Built with{" "}
                <span className="text-slate-300">React</span>,{" "}
                <span className="text-slate-300">Vite</span>,{" "}
                <span className="text-slate-300">Tailwind CSS v4</span>,{" "}
                <span className="text-slate-300">Framer Motion</span>,{" "}
                <span className="text-slate-300">Leaflet.js</span>, and{" "}
                <span className="text-slate-300">Three.js</span>.
              </p>
              <p>
                Font:{" "}
                <span className="text-slate-300">American Captain</span> by{" "}
                <span className="text-slate-300">Michael Hagemann</span>. Icons by{" "}
                <span className="text-slate-300">Lucide</span>.
              </p>
              <p>
                Planetary map tiles from{" "}
                <span className="text-slate-300">NASA Trek WMTS</span> and{" "}
                <span className="text-slate-300">USGS Astrogeology</span>.
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-600">
                All mission data is sourced from publicly available NASA archives.
                This is an educational/archival project.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
