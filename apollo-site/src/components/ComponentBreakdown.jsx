import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Zap, Activity, Shield, CheckCircle, AlertTriangle, Layers, Crosshair } from "lucide-react";

const COMPONENTS = [
  {
    id: "descent-engine",
    name: "Descent Propulsion System (DPS)",
    subsystem: "Descent Stage Engine Bell & Tanks",
    massKg: 2034,
    dimensions: "3.2m diameter nozzle · 4.2m height",
    status: "Silent Landmark",
    statusType: "intact",
    description:
      "Gimbaled, throttleable hypergolic rocket engine (TRW) using Aerozine 50 and nitrogen tetroxide (N2O4). Provided 10,125 lbf maximum thrust during PDI (Powered Descent Initiation). Following touchdown, tanks were automatically vented through squib valves to prevent explosive pressurization.",
    conditionToday:
      "Structurally intact after 57 years. Outer gold Kapton thermal foil blankets have suffered micrometeorite micro-punctures and UV discoloration. Engine nozzle bell rests firmly embedded in lunar regolith.",
    specs: [
      { label: "Thrust Range", value: "1,050 – 10,125 lbf" },
      { label: "Propellants", value: "Aerozine 50 / N2O4" },
      { label: "Throttle Steps", value: "Continuous 10% - 60%" },
      { label: "Post-Landing State", value: "Vented & inert" },
    ],
  },
  {
    id: "psep",
    name: "Passive Seismic Experiment Package (PSEP)",
    subsystem: "Early Apollo Scientific Experiments Package (EASEP)",
    massKg: 21,
    dimensions: "0.58m × 0.43m × 0.48m",
    status: "Terminated (Aug 25, 1969)",
    statusType: "silent",
    description:
      "First seismometer placed on an extraterrestrial body. Powered by two folding solar arrays generating 46W. Designed to detect natural lunar seismic events, meteorite impacts, and ground vibrations produced by astronaut excursions.",
    conditionToday:
      "Failed on day 21 due to internal overheating during the 2nd lunar daytime cycle (internal temperature exceeded 140°C). Still sitting 16.8 meters south-southwest of the LM descent stage.",
    specs: [
      { label: "Sensors", value: "3 Long-period & 1 Short-period" },
      { label: "Power Source", value: "Solar arrays (46 Watts)" },
      { label: "Active Lifespan", value: "21.0 Earth days" },
      { label: "Signals Recorded", value: "LM ascent vibration + 100+ quakes" },
    ],
  },
  {
    id: "lrrr",
    name: "Lunar Laser Ranging Retroreflector (LRRR)",
    subsystem: "Passive Optical Target Array",
    massKg: 23,
    dimensions: "0.65m × 0.65m × 0.40m aluminum pallet",
    status: "Still Operational (57+ Years)",
    statusType: "functional",
    description:
      "Array of 100 fused silica corner-cube prisms mounted in a lightweight aluminum pallet. Completely passive without wires, transmitters, or batteries. Pulses from laser observatories on Earth (McDonald Obs, Apache Point, Grasse) hit the cubes and reflect directly back to source.",
    conditionToday:
      "100% functional today. Reflectivity has degraded by ~85% due to accumulated electrostatic lunar dust and micrometeorite pitting on front surfaces, but high-power pulsed lasers still regularly acquire ranges down to sub-centimeter accuracy.",
    specs: [
      { label: "Prisms", value: "100 Fused silica corner cubes" },
      { label: "Distance Accuracy", value: "±1 millimeter precision" },
      { label: "Key Science", value: "Moon receding at 3.8 cm/yr" },
      { label: "Test of GR", value: "Verified Equivalence Principle" },
    ],
  },
  {
    id: "mesa",
    name: "Modular Equipment Stowage Assembly (MESA)",
    subsystem: "Descent Stage Quad IV Storage",
    massKg: 120,
    dimensions: "1.2m × 0.9m compartment",
    status: "Deployed / Retained on LM",
    statusType: "intact",
    description:
      "Hinged equipment bay located in Quadrant IV of the descent stage. Neil Armstrong pulled a lanyard while standing on the LM porch to deploy MESA, automatically pointing the Westinghouse Black & White Apollo TV camera at the ladder to record his historic first steps.",
    conditionToday:
      "Hinged tray remains locked open in the down position. Emptied tool brackets and sample collection containers remain in place.",
    specs: [
      { label: "Camera Deployed", value: "Westinghouse B&W TV (10 fps)" },
      { label: "Tools Stowed", value: "Tongs, hammer, scoop, scale" },
      { label: "Deployment Lanyard", value: "Mechanical cable pull" },
      { label: "Preservation", value: "Unchanged since July 1969" },
    ],
  },
  {
    id: "plaque-ladder",
    name: "Lunar Plaque & Descent Ladder",
    subsystem: "Descent Stage Forward Strut",
    massKg: 8.5,
    dimensions: "22.9 cm × 19.4 cm stainless steel plaque",
    status: "Intact Landmark",
    statusType: "intact",
    description:
      "Stainless steel commemorative plaque mounted between the third and fourth rungs of the forward landing gear ladder. Engraved with the Western and Eastern hemispheres of Earth and signatures of Armstrong, Aldrin, Collins, and President Richard Nixon.",
    conditionToday:
      "Plaque is shielded from direct solar radiation while in the shadow of the descent stage strut. Engraving remains perfectly legible beneath micro-dust film.",
    specs: [
      { label: "Inscription", value: "'We came in peace for all mankind'" },
      { label: "Material", value: "304 Stainless Steel" },
      { label: "Mount Location", value: "Forward Strut (Ladder Rung 3-4)" },
      { label: "Preservation", value: "Pristine shielded condition" },
    ],
  },
  {
    id: "probes-pads",
    name: "Landing Gear & Contact Probes",
    subsystem: "4-Leg Cantilever Suspension & Footpads",
    massKg: 215,
    dimensions: "94 cm diameter dish footpads",
    status: "Intact / Probes Bent",
    statusType: "intact",
    description:
      "Four landing gear assemblies with crushable honeycomb aluminum shock absorbers. 1.7-meter long electromechanical contact probes hung from 3 footpads to illuminate the blue 'LUNAR CONTACT' light on the instrument panel upon touching regolith.",
    conditionToday:
      "Footpads settled approximately 2.5 to 5 cm into the lunar dust, demonstrating the bearing strength of the lunar surface. The slender contact probes broke and bent under the footpads during touchdown exactly as engineered.",
    specs: [
      { label: "Shock Absorbers", value: "Crushable aluminum honeycomb" },
      { label: "Footpad Diameter", value: "37 inches (94 cm)" },
      { label: "Probe Length", value: "5.6 feet (1.7 meters)" },
      { label: "Ground Penetration", value: "2.5 cm – 5.0 cm" },
    ],
  },
];

export default function ComponentBreakdown() {
  const [selectedCompId, setSelectedCompId] = useState(COMPONENTS[0].id);
  const activeComp = COMPONENTS.find((c) => c.id === selectedCompId) || COMPONENTS[0];

  return (
    <section className="relative border-b border-slate-800 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <span className="h-px w-8 bg-amber-500/60" />
            Hardware Engineering Analysis
          </p>
          <h2 className="font-['American_Captain'] text-3xl uppercase tracking-wider text-white sm:text-4xl lg:text-5xl">
            Descent Stage & Experiment Breakdown
          </h2>
          <p className="mt-2 font-mono text-xs text-slate-500">
            Interactive schematic of the structural components and scientific packages left behind at Tranquility Base.
          </p>
        </div>

        {/* Component Selector Tabs */}
        <div className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {COMPONENTS.map((comp) => {
            const isSelected = comp.id === selectedCompId;
            return (
              <button
                key={comp.id}
                onClick={() => setSelectedCompId(comp.id)}
                className={`flex flex-col items-start rounded-none border p-3 text-left transition-all duration-75 ${
                  isSelected
                    ? "border-amber-500 bg-slate-900 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                    : "border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/60"
                }`}
              >
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  {comp.id.replace(/-/g, " ")}
                </span>
                <span className="mt-1 line-clamp-1 text-xs font-semibold text-white">
                  {comp.name}
                </span>
                <span
                  className={`mt-2 font-mono text-[9px] uppercase ${
                    comp.statusType === "functional"
                      ? "text-emerald-400"
                      : comp.statusType === "intact"
                      ? "text-cyan-400"
                      : "text-amber-400"
                  }`}
                >
                  {comp.statusType}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Breakdown Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeComp.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.1 }}
            className="rounded-none border border-slate-800 bg-slate-900/40 p-6 sm:p-8 backdrop-blur"
          >
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Column: Subsystem title and description */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-none border border-amber-500/50 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-400">
                    {activeComp.subsystem}
                  </span>
                  <span
                    className={`rounded-none border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      activeComp.statusType === "functional"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                        : activeComp.statusType === "intact"
                        ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-400"
                        : "border-amber-500/40 bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    STATUS: {activeComp.status}
                  </span>
                </div>

                <h3 className="mt-4 font-['American_Captain'] text-3xl uppercase tracking-wider text-white sm:text-4xl">
                  {activeComp.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {activeComp.description}
                </p>

                {/* 57-Year Physical Condition Report */}
                <div className="mt-6 rounded-none border border-slate-800 bg-slate-950/80 p-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-500">
                    <Activity size={14} />
                    <span>Current Condition On The Moon (Present Day)</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {activeComp.conditionToday}
                  </p>
                </div>
              </div>

              {/* Right Column: Technical Specification Matrix */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-none border border-slate-800 bg-slate-950 p-5">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
                    Hardware Specifications
                  </p>

                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex justify-between border-b border-slate-800/80 pb-2">
                      <span className="text-slate-500">Left Behind Mass</span>
                      <span className="text-white font-semibold">{activeComp.massKg} kg</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-800/80 pb-2">
                      <span className="text-slate-500">Dimensions</span>
                      <span className="text-slate-300 text-right max-w-[200px] truncate">{activeComp.dimensions}</span>
                    </div>
                    {activeComp.specs.map((spec, i) => (
                      <div
                        key={i}
                        className="flex justify-between border-b border-slate-800/80 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="text-slate-500">{spec.label}</span>
                        <span className="text-slate-300 text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-none border border-amber-500/20 bg-amber-500/5 p-4">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-amber-400">
                    Preservation Directive · NASA Guidelines (2011)
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                    Tranquility Base is classified under NASA’s recommendations for spacefaring entities as an artifact site with a 75-meter exclusion boundary to prevent exhaust dust scouring.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
