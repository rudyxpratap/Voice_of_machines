import { useMemo, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Layers, Compass, ArrowRight, Clock, Sliders } from "lucide-react";
import missionsData from "../data/missions.json";

/* ── Colour helpers ────────────────────────────────────────────────── */
const BODY_COLORS = {
  Moon: { bg: "bg-cyan-500", text: "text-cyan-400", border: "border-cyan-500/40", hex: "#22d3ee" },
  Mars: { bg: "bg-orange-500", text: "text-orange-400", border: "border-orange-500/40", hex: "#fb923c" },
  Interstellar: { bg: "bg-purple-500", text: "text-purple-400", border: "border-purple-500/40", hex: "#a855f7" },
};

const STATUS_COLORS = {
  active: { dot: "bg-emerald-400", label: "text-emerald-400" },
  completed: { dot: "bg-slate-400", label: "text-slate-400" },
  silent: { dot: "bg-amber-500", label: "text-amber-400" },
  grounded: { dot: "bg-amber-600", label: "text-amber-500" },
  destroyed: { dot: "bg-red-500", label: "text-red-400" },
  ongoing: { dot: "bg-emerald-400", label: "text-emerald-400" },
};

const NOW = Date.now();

function yearsBetween(d1, d2) {
  return Math.abs(d2 - d1) / (365.25 * 24 * 3600 * 1000);
}

function formatDuration(years) {
  if (years < 1) return `${Math.round(years * 365)} days`;
  if (years < 2) return `${years.toFixed(1)} yr`;
  return `${Math.round(years)} yrs`;
}

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

/* ── Main component ────────────────────────────────────────────────── */
export default function ScaleOfTime({ body = null }) {
  const [mode, setMode] = useState("active"); // "active" | "abandoned"
  const [viewMode, setViewMode] = useState("depth"); // "depth" | "bars"
  const [hoveredId, setHoveredId] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const missions = useMemo(() => {
    let list = missionsData.missions;
    if (body) list = list.filter((m) => m.body === body);
    return list
      .map((m, idx) => {
        const launch = new Date(m.dates.launch).getTime();
        const lastContact = m.dates.lastContact
          ? new Date(m.dates.lastContact).getTime()
          : NOW;
        const activeYears = yearsBetween(launch, lastContact);
        const abandonedYears =
          m.status === "active" || m.status === "completed"
            ? 0
            : yearsBetween(lastContact, NOW);

        const launchYear = new Date(m.dates.launch).getFullYear();
        // Depth mapped from year (1966 = 10, 2026 = 100)
        const depth = 10 + ((launchYear - 1966) / (2026 - 1966)) * 90;

        return {
          ...m,
          activeYears,
          abandonedYears,
          scaleValue: mode === "active" ? activeYears : abandonedYears,
          launchYear,
          depth,
          index: idx,
        };
      })
      .sort((a, b) => b.scaleValue - a.scaleValue);
  }, [body, mode]);

  const sortedByYear = useMemo(() => {
    return [...missions].sort((a, b) => a.launchYear - b.launchYear);
  }, [missions]);

  const [scrubDepth, setScrubDepth] = useState(25); // initial depth

  // Arrow key navigation for ScaleOfTime depth scrubber
  useEffect(() => {
    if (viewMode !== "depth") return;
    const handleKeyDown = (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target?.tagName) && e.target?.type !== "range") {
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setScrubDepth((prev) => Math.max(10, parseFloat((prev - (e.shiftKey ? 5 : 1)).toFixed(1))));
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setScrubDepth((prev) => Math.min(100, parseFloat((prev + (e.shiftKey ? 5 : 1)).toFixed(1))));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode]);

  const handleMouseMove = useCallback((e) => {
    setTooltipPos({ x: e.clientX, y: e.clientY });
  }, []);

  const hoveredMission = hoveredId
    ? missions.find((m) => m.id === hoveredId)
    : null;

  return (
    <section className="relative bg-slate-950 py-16 sm:py-20 border-b border-slate-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
              <span className="h-px w-8 bg-amber-500/60" />
              Scale of Time · Machine Life Journeys
            </p>
            <h2 className="font-['American_Captain'] text-3xl uppercase tracking-wider text-white sm:text-4xl lg:text-5xl">
              Chronological Scale of Time
            </h2>
            <p className="mt-2 max-w-xl font-mono text-xs leading-relaxed text-slate-500">
              {mode === "active"
                ? "Scrub through missions as objects to compare active mission operational spans."
                : "Scrub through missions to visualize decades of silence sitting on the lunar and Martian regolith."}
            </p>
          </div>

          {/* View Mode Toggle: 3D Depth vs Comparative Bars */}
          <div className="flex items-center gap-1 self-start rounded-none border border-slate-800 bg-slate-900/60 p-1">
            <button
              onClick={() => setViewMode("depth")}
              className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all duration-75 ${
                viewMode === "depth"
                  ? "bg-amber-500 text-slate-950 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Eye size={12} />
              Z-Axis Zoom
            </button>
            <button
              onClick={() => setViewMode("bars")}
              className={`flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all duration-75 ${
                viewMode === "bars"
                  ? "bg-amber-500 text-slate-950 font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Layers size={12} />
              Timeline Bars
            </button>
          </div>
        </div>

        {/* Metric mode toggle: Active Life vs Time Since Abandonment */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setMode("active")}
            className={`rounded-none border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-75 ${
              mode === "active"
                ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                : "border-slate-800 bg-slate-900/40 text-slate-500 hover:border-slate-700 hover:text-slate-400"
            }`}
          >
            Active Life Duration
          </button>
          <button
            onClick={() => setMode("abandoned")}
            className={`rounded-none border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-75 ${
              mode === "abandoned"
                ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                : "border-slate-800 bg-slate-900/40 text-slate-500 hover:border-slate-700 hover:text-slate-400"
            }`}
          >
            Time Since Abandonment
          </button>
        </div>

        {/* ── VIEW 1: Z-AXIS DEPTH ZOOM (Inspired by TimeZoomTimeline) ── */}
        {viewMode === "depth" && (
          <div className="relative mb-6 h-[460px] w-full overflow-hidden border border-slate-800 bg-slate-950">
            {/* Grid background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#020617_90%)]"
            />

            {/* Depth HUD */}
            <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-slate-500 backdrop-blur">
              <span>Time-Scale Z-Axis // Mission Object Scrub</span>
              <span className="text-amber-500">
                Temporal Index: {(1966 + (scrubDepth - 10) * ((2026 - 1966) / 90)).toFixed(0)} A.D.
              </span>
            </div>

            {/* 3D Perspective Stage */}
            <div className="absolute inset-0 flex items-center justify-center [perspective:1000px]">
              {sortedByYear.map((m, index) => {
                const distance = scrubDepth - m.depth;
                const inRange = 16;
                const outRange = 10;
                let scale;
                let opacity;

                if (distance >= 0) {
                  scale = Math.exp((distance / 12) * 0.3 * 3);
                  opacity = clamp(1 - distance / outRange, 0, 1);
                } else {
                  scale = Math.exp((distance / 12) * 0.3);
                  opacity = clamp(1 + distance / inRange, 0, 1);
                }

                if (opacity < 0.02) return null;

                const bodyColor = BODY_COLORS[m.body] || BODY_COLORS.Moon;
                const statusColor = STATUS_COLORS[m.status] || STATUS_COLORS.silent;

                return (
                  <motion.div
                    key={m.id}
                    animate={{ scale, opacity }}
                    transition={{ type: "spring", stiffness: 140, damping: 24, mass: 0.6 }}
                    style={{
                      zIndex: Math.round(m.depth * 10),
                      visibility: opacity > 0.02 ? "visible" : "hidden",
                    }}
                    className="absolute flex w-[min(85vw,480px)] flex-col items-center"
                  >
                    <a
                      href={`#/mission/${m.id}`}
                      className="group block w-full rounded-none border border-slate-700 bg-slate-900/95 p-5 shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all hover:border-amber-500"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <span className={`rounded-none border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${bodyColor.border} ${bodyColor.text}`}>
                          {m.body} · {m.agency}
                        </span>
                        <span className={`font-mono text-[9px] uppercase tracking-wider ${statusColor.label}`}>
                          ● {m.status}
                        </span>
                      </div>

                      <h3 className="font-['American_Captain'] text-3xl uppercase tracking-wider text-white group-hover:text-amber-400">
                        {m.name}
                      </h3>

                      <p className="mt-1 font-mono text-[10px] text-slate-500">
                        Launch: {m.launchYear} · Site: {m.site?.name || "Deep Space"}
                      </p>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2 font-mono text-[10px]">
                        <span className="text-slate-400">
                          {mode === "active" ? "Active Life" : "Silent on Surface"}:
                        </span>
                        <span className="font-semibold text-amber-400">
                          {formatDuration(m.scaleValue)}
                        </span>
                      </div>

                      <div className="mt-2 text-right font-mono text-[9px] uppercase tracking-wider text-slate-600 group-hover:text-amber-500">
                        Open Dossier →
                      </div>
                    </a>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Scrubber Slider */}
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-slate-800 bg-slate-950/90 px-6 py-3 backdrop-blur">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500 mb-1">
                <span>1966 (Surveyor 1)</span>
                <span className="text-amber-400">Scrub Time Continuum</span>
                <span>2026 (Voyager / Present)</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={0.1}
                value={scrubDepth}
                onChange={(e) => setScrubDepth(parseFloat(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-none bg-slate-800 accent-amber-500"
              />
            </div>
          </div>
        )}

        {/* ── VIEW 2: COMPARATIVE HORIZONTAL BARS ── */}
        {viewMode === "bars" && (
          <div className="space-y-1" onMouseMove={handleMouseMove}>
            {missions.map((m) => {
              const pct = maxScale > 0 ? (m.scaleValue / maxScale) * 100 : 0;
              const bodyColor = BODY_COLORS[m.body] || BODY_COLORS.Moon;
              const statusColor = STATUS_COLORS[m.status] || STATUS_COLORS.silent;

              return (
                <a
                  key={m.id}
                  href={`#/mission/${m.id}`}
                  className="group flex items-center gap-3 rounded-none border border-transparent px-2 py-1.5 transition-all duration-75 hover:border-slate-800 hover:bg-slate-900/50"
                  onMouseEnter={() => setHoveredId(m.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Mission name */}
                  <div className="flex w-36 shrink-0 items-center gap-2 sm:w-44">
                    <span className={`h-1.5 w-1.5 rounded-full ${statusColor.dot}`} />
                    <span className="truncate font-mono text-[11px] uppercase tracking-wider text-slate-300 group-hover:text-white">
                      {m.name}
                    </span>
                  </div>

                  {/* Body tag */}
                  <span
                    className={`hidden shrink-0 rounded-none border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider sm:block ${bodyColor.border} ${bodyColor.text}`}
                  >
                    {m.body}
                  </span>

                  {/* Bar */}
                  <div className="relative flex h-5 flex-1 items-center">
                    <div className="absolute inset-0 border border-slate-800/50 bg-slate-900/30" />
                    <motion.div
                      className="relative h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(pct, 0.5)}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      style={{
                        background: `linear-gradient(90deg, ${bodyColor.hex}18, ${bodyColor.hex}40)`,
                        borderRight: `2px solid ${bodyColor.hex}`,
                      }}
                    />
                    <span className="absolute right-2 font-mono text-[10px] text-slate-500 group-hover:text-slate-300">
                      {formatDuration(m.scaleValue)}
                    </span>
                  </div>

                  {/* Launch year */}
                  <span className="hidden w-10 shrink-0 text-right font-mono text-[10px] text-slate-600 sm:block">
                    {m.launchYear}
                  </span>
                </a>
              );
            })}
          </div>
        )}

        {/* Legend */}
        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800/50 pt-4">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">
            Body:
          </span>
          {Object.entries(BODY_COLORS).map(([key, c]) => (
            <div key={key} className="flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${c.bg}`} />
              <span className={`font-mono text-[9px] uppercase tracking-wider ${c.text}`}>
                {key}
              </span>
            </div>
          ))}
          <span className="ml-4 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-600">
            Status:
          </span>
          {Object.entries(STATUS_COLORS)
            .filter(([k]) => ["active", "silent", "destroyed"].includes(k))
            .map(([key, c]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-full ${c.dot}`} />
                <span className={`font-mono text-[9px] uppercase tracking-wider ${c.label}`}>
                  {key}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Floating tooltip for bars view */}
      <AnimatePresence>
        {viewMode === "bars" && hoveredMission && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.07 }}
            className="pointer-events-none fixed z-[100] w-64 rounded-none border border-slate-700 bg-slate-950 p-3 shadow-[0_8px_32px_rgba(0,0,0,0.8)]"
            style={{
              left: tooltipPos.x + 16,
              top: tooltipPos.y - 8,
            }}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-['American_Captain'] text-sm uppercase tracking-wider text-white">
                {hoveredMission.name}
              </span>
              <span
                className={`font-mono text-[9px] uppercase ${
                  (STATUS_COLORS[hoveredMission.status] || STATUS_COLORS.silent).label
                }`}
              >
                {hoveredMission.status}
              </span>
            </div>
            <div className="space-y-1 font-mono text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Agency</span>
                <span className="text-slate-300">{hoveredMission.agency}</span>
              </div>
              <div className="flex justify-between">
                <span>Body</span>
                <span className={(BODY_COLORS[hoveredMission.body] || BODY_COLORS.Moon).text}>
                  {hoveredMission.body}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Active</span>
                <span className="text-slate-300">
                  {formatDuration(hoveredMission.activeYears)}
                </span>
              </div>
              {hoveredMission.abandonedYears > 0 && (
                <div className="flex justify-between">
                  <span>Silent</span>
                  <span className="text-amber-400">
                    {formatDuration(hoveredMission.abandonedYears)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Site</span>
                <span className="max-w-[120px] truncate text-slate-300">
                  {hoveredMission.site?.name || "—"}
                </span>
              </div>
            </div>
            <div className="mt-2 border-t border-slate-800 pt-1.5 text-center font-mono text-[9px] uppercase tracking-wider text-amber-500">
              Click to view mission →
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
