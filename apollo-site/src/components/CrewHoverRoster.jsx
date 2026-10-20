import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Award, Clock, Compass, Radio, Shield } from "lucide-react";

const APOLLO_11_CREW = [
  {
    id: "armstrong",
    name: "Neil A. Armstrong",
    role: "Commander (CDR)",
    callSign: "Eagle / Columbia",
    evaTime: "2h 31m 40s",
    distanceWalked: "1.1 km",
    image: "/Cover_page.jpg",
    portraitBadge: "CDR",
    status: "Returned to Earth · Deceased (1930–2012)",
    quote: "That's one small step for [a] man, one giant leap for mankind.",
    tasks: [
      "Piloted LM Eagle to manual landing past boulder field",
      "First human footprint on lunar soil at 02:56 UTC",
      "Collected contingency sample within 5 minutes of egress",
      "Explored Little West Crater (~60 m east of LM)",
      "Co-deployed PSEP and LRRR experiments",
    ],
    hardwareLeft: [
      "Hasselblad 500EL camera body #1",
      "Apollo Lunar Surface Journal documentation",
      "PLSS Backpack #1 (Apollo Snoopy cap, overshoes)",
      "Commemorative Apollo 1 patch & Soviet medals",
    ],
  },
  {
    id: "aldrin",
    name: "Edwin E. 'Buzz' Aldrin Jr.",
    role: "Lunar Module Pilot (LMP)",
    callSign: "Eagle",
    evaTime: "1h 50m 15s",
    distanceWalked: "0.8 km",
    image: "/Page4.jpg",
    portraitBadge: "LMP",
    status: "Returned to Earth · Living (b. 1930)",
    quote: "Magnificent desolation. The contrast of the black sky and the stark white horizons.",
    tasks: [
      "Egressed LM 19 minutes after Armstrong",
      "Carried out mobility and kangaroo-hop evaluations",
      "Deployed Solar Wind Composition experiment (aluminum foil)",
      "Assembled and planted the U.S. Lunar Flag",
      "Documented soil mechanics and footpad penetrations",
    ],
    hardwareLeft: [
      "Hasselblad 500EL camera body #2",
      "PLSS Backpack #2",
      "Silicon disc with goodwill messages from 73 world leaders",
      "Gold olive branch replica (peace symbol)",
    ],
  },
  {
    id: "collins",
    name: "Michael Collins",
    role: "Command Module Pilot (CMP)",
    callSign: "Columbia (CSM-107)",
    evaTime: "0h (Solo Orbit)",
    distanceWalked: "N/A (Orbit)",
    image: "/Page3.jpg",
    portraitBadge: "CMP",
    status: "Returned to Earth · Deceased (1930–2021)",
    quote: "I am alone now, truly alone, and absolutely isolated from any known life. I feel not fear or loneliness, but awareness, anticipation, satisfaction.",
    tasks: [
      "Maintained Columbia in circular 110-km lunar orbit",
      "30 solo revolutions around the Moon (48 min per orbit out of radio contact)",
      "Photographed future Apollo landing sites with mapping camera",
      "Executed critical rendezvous and docking maneuvers with Eagle ascent stage",
      "Prepared transposition, docking, and extraction burn",
    ],
    hardwareLeft: [
      "Transferred hardware to LM ascent stage prior to jettison",
      "Ascent stage deliberately crashed into Moon after crew return",
    ],
  },
];

export default function CrewHoverRoster() {
  const [selectedId, setSelectedId] = useState(APOLLO_11_CREW[0].id);
  const activeMember = APOLLO_11_CREW.find((c) => c.id === selectedId) || APOLLO_11_CREW[0];

  return (
    <section className="relative border-b border-slate-800 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <span className="h-px w-8 bg-amber-500/60" />
            Flight Crew Roster · Side-Hover Dossier
          </p>
          <h2 className="font-['American_Captain'] text-3xl uppercase tracking-wider text-white sm:text-4xl lg:text-5xl">
            The Apollo 11 Astronauts
          </h2>
          <p className="mt-2 font-mono text-xs text-slate-500">
            Hover or select an astronaut to inspect flight profile, surface telemetry, and equipment left behind.
          </p>
        </div>

        {/* Dual Column Layout: Roster Selector (Left) + Detail Dossier (Right) */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Astronaut List */}
          <div className="space-y-3 lg:col-span-5">
            {APOLLO_11_CREW.map((member) => {
              const isSelected = member.id === selectedId;
              return (
                <div
                  key={member.id}
                  onMouseEnter={() => setSelectedId(member.id)}
                  onClick={() => setSelectedId(member.id)}
                  className={`group relative cursor-pointer rounded-none border p-4 transition-all duration-75 ${
                    isSelected
                      ? "border-amber-500/80 bg-slate-900/80 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                      : "border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50"
                  }`}
                >
                  {/* Left accent bar */}
                  {isSelected && (
                    <span className="absolute inset-y-0 left-0 w-1 bg-amber-500" />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-none border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-400">
                          {member.portraitBadge}
                        </span>
                        <h3 className="text-base font-semibold text-white group-hover:text-amber-400">
                          {member.name}
                        </h3>
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {member.role}
                      </p>
                    </div>

                    <span className="font-mono text-[10px] text-slate-600">
                      {member.evaTime !== "0h (Solo Orbit)" ? `EVA ${member.evaTime}` : "SOLO ORBIT"}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs italic text-slate-500">
                    "{member.quote}"
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Rich Hover Reveal Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMember.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.1 }}
                className="rounded-none border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-sm"
              >
                {/* Header with portrait preview and telemetry */}
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative h-32 w-32 shrink-0 overflow-hidden border border-slate-700 bg-slate-800">
                    <img
                      src={activeMember.image}
                      alt={activeMember.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                    <span className="absolute bottom-1.5 left-2 font-mono text-[9px] uppercase tracking-wider text-amber-400">
                      NASA · 1969
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-amber-500">
                        {activeMember.callSign}
                      </span>
                    </div>
                    <h3 className="font-['American_Captain'] text-2xl uppercase tracking-wider text-white sm:text-3xl">
                      {activeMember.name}
                    </h3>
                    <p className="font-mono text-xs text-slate-400">
                      {activeMember.role}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-slate-500">
                      Status: <span className="text-slate-300">{activeMember.status}</span>
                    </p>
                  </div>
                </div>

                {/* Key Quote */}
                <div className="mt-5 border-l-2 border-amber-500/60 bg-slate-950/80 p-3">
                  <p className="text-xs italic leading-relaxed text-amber-200/90">
                    "{activeMember.quote}"
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="mt-5 grid grid-cols-2 gap-2 border-y border-slate-800 py-3 sm:grid-cols-3">
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                      Lunar EVA Time
                    </span>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                      {activeMember.evaTime}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                      Distance Covered
                    </span>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                      {activeMember.distanceWalked}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                      Spacecraft Assigned
                    </span>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                      {activeMember.callSign}
                    </p>
                  </div>
                </div>

                {/* Surface Tasks */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Key Surface / Flight Operations
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeMember.tasks.map((task, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-300"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-amber-500" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Hardware Abandoned / Outcome */}
                <div className="mt-5 rounded-none border border-slate-800/80 bg-slate-950/60 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-500">
                    Equipment Left Behind By Astronaut
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {activeMember.hardwareLeft.map((hw, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 font-mono text-[11px] text-slate-400"
                      >
                        <span className="text-slate-600">▸</span>
                        <span>{hw}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
