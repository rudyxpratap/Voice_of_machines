import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, Crosshair, ArrowRight, Compass, Shield, Eye } from "lucide-react";

export default function Home() {
  const [timeScale, setTimeScale] = useState(1969);

  // Arrow key navigation for temporal slider
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target?.tagName) && e.target?.type !== "range") {
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setTimeScale((prev) => Math.max(1950, parseFloat((prev - (e.shiftKey ? 5 : 1)).toFixed(2))));
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setTimeScale((prev) => Math.min(2050, parseFloat((prev + (e.shiftKey ? 5 : 1)).toFixed(2))));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Delta calculation relative to Apollo 11 (1969)
  const apolloDelta = Math.abs(timeScale - 1969);
  const isApolloFocused = apolloDelta <= 3;

  // Other contextual milestone nodes along the temporal canvas
  const milestones = useMemo(
    () => [
      { year: 1957, name: "Sputnik 1", tag: "First Satellite", body: "Earth Orbit" },
      { year: 1961, name: "Vostok 1", tag: "First Human in Space", body: "Earth Orbit" },
      { year: 1969, name: "Apollo 11", tag: "First Crewed Lunar Landing", body: "Moon", isPrimary: true },
      { year: 1977, name: "Voyager 1", tag: "Interstellar Spacecraft", body: "Interstellar" },
      { year: 1997, name: "Pathfinder", tag: "First Mars Rover (Sojourner)", body: "Mars" },
      { year: 2012, name: "Curiosity", tag: "Mars Science Laboratory", body: "Mars" },
      { year: 2026, name: "Present Day", tag: "Afterlife Atlas Epoch", body: "Deep Space" },
    ],
    []
  );

  const handleApolloClick = () => {
    if (isApolloFocused) {
      window.location.hash = "#/apollo";
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950 text-slate-200 select-none flex flex-col justify-between">
      {/* Background Military Grid & Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#020617_90%)]"
      />

      {/* Top HUD Header */}
      <header className="relative z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <Radio size={14} className="text-amber-500 animate-pulse" />
          <span className="font-['American_Captain'] text-lg tracking-[0.15em] text-white">
            Scale of Time // Portal
          </span>
          <span className="hidden sm:inline border-l border-slate-800 pl-3 text-slate-600">
            Temporal Zoom Canvas
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-slate-400">
            Year Index: <strong className="text-amber-400 font-mono text-xs">{Math.round(timeScale)}</strong>
          </span>
          <a
            href="#/atlas"
            className="hidden md:inline-block border border-slate-800 px-2 py-0.5 text-[10px] text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            Atlas Map ↗
          </a>
        </div>
      </header>

      {/* Main Interactive Temporal Canvas Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center [perspective:1000px] overflow-hidden px-4">
        {/* Background Temporal Ruler Lines */}
        <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center">
          <div className="h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        </div>

        {/* Dynamic Canvas Objects */}
        <div className="relative flex items-center justify-center w-full max-w-4xl h-full">
          {milestones.map((node) => {
            const delta = Math.abs(timeScale - node.year);
            const inRange = 25;
            const isTarget = node.isPrimary;

            // Compute exponential scale & focus
            let scale = Math.max(0.3, 1 - (delta / inRange) * 0.7);
            let opacity = Math.max(0.04, 1 - (delta / inRange) * 0.95);
            let zIndex = Math.round((1 - delta / 100) * 50);

            // Special handling for the Apollo 11 Target Object
            if (isTarget) {
              scale = isApolloFocused
                ? 1 + (1 - apolloDelta / 3) * 0.15
                : Math.max(0.35, 1 - (apolloDelta / inRange) * 0.65);
              opacity = isApolloFocused ? 1 : Math.max(0.12, 1 - (apolloDelta / 20) * 0.9);
              zIndex = isApolloFocused ? 100 : 40;
            }

            if (opacity < 0.05) return null;

            if (isTarget) {
              return (
                <motion.div
                  key={node.year}
                  animate={{
                    scale,
                    opacity,
                  }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  style={{ zIndex }}
                  onClick={handleApolloClick}
                  className={`absolute flex flex-col items-center select-none transition-all duration-75 ${
                    isApolloFocused
                      ? "cursor-pointer pointer-events-auto"
                      : "pointer-events-none"
                  }`}
                >
                  <div
                    className={`relative w-[min(90vw,440px)] rounded-none border p-6 transition-all duration-100 ${
                      isApolloFocused
                        ? "border-amber-500 bg-slate-900/95 shadow-[0_0_60px_-10px_rgba(245,158,11,0.5),inset_0_0_20px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/50"
                        : "border-slate-800 bg-slate-950/70 shadow-none filter blur-[1px]"
                    }`}
                  >
                    {/* Industrial Corner Brackets */}
                    <span
                      className={`absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 ${
                        isApolloFocused ? "border-amber-400" : "border-slate-700"
                      }`}
                    />
                    <span
                      className={`absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 ${
                        isApolloFocused ? "border-amber-400" : "border-slate-700"
                      }`}
                    />
                    <span
                      className={`absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 ${
                        isApolloFocused ? "border-amber-400" : "border-slate-700"
                      }`}
                    />
                    <span
                      className={`absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 ${
                        isApolloFocused ? "border-amber-400" : "border-slate-700"
                      }`}
                    />

                    {/* Card Top Metadata */}
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isApolloFocused
                              ? "bg-amber-400 animate-ping"
                              : "bg-slate-600"
                          }`}
                        />
                        <span className={isApolloFocused ? "text-amber-400" : "text-slate-500"}>
                          {node.body} // TARGET LOCK
                        </span>
                      </div>
                      <span
                        className={`rounded-none border px-1.5 py-0.5 ${
                          isApolloFocused
                            ? "border-amber-500/50 bg-amber-500/10 text-amber-300"
                            : "border-slate-800 text-slate-600"
                        }`}
                      >
                        {isApolloFocused ? "IN FOCUS" : "OUT OF FOCUS"}
                      </span>
                    </div>

                    {/* Mission Name & Year */}
                    <div className="mt-4 flex items-baseline justify-between">
                      <h2
                        className={`font-['American_Captain'] text-5xl uppercase tracking-wider transition-colors sm:text-6xl ${
                          isApolloFocused ? "text-white" : "text-slate-500"
                        }`}
                      >
                        {node.name}
                      </h2>
                      <span className="font-['American_Captain'] text-4xl text-amber-500 sm:text-5xl">
                        1969
                      </span>
                    </div>

                    <p className="mt-1 font-mono text-xs text-slate-400">
                      Mare Tranquillitatis · First Crewed Lunar Landing
                    </p>

                    {/* Interactive Telemetry Details */}
                    {isApolloFocused ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-5 border-t border-slate-800 pt-4"
                      >
                        <div className="grid grid-cols-2 gap-2 font-mono text-[10px] text-slate-400">
                          <div>
                            <span className="text-slate-600">COMMANDER:</span> N. Armstrong
                          </div>
                          <div>
                            <span className="text-slate-600">LMP:</span> B. Aldrin
                          </div>
                          <div>
                            <span className="text-slate-600">HARDWARE:</span> LM-5 Eagle
                          </div>
                          <div>
                            <span className="text-slate-600">STATUS:</span> Preserved
                          </div>
                        </div>

                        {/* Direct CTA Button */}
                        <div className="mt-5 flex items-center justify-between rounded-none border border-amber-500/70 bg-amber-500/20 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 transition-all hover:bg-amber-500 hover:text-slate-950">
                          <span>Enter Mission Dossier</span>
                          <ArrowRight size={14} />
                        </div>
                      </motion.div>
                    ) : (
                      <div className="mt-4 border-t border-slate-800/60 pt-3 font-mono text-[10px] text-slate-600">
                        Scrub slider to 1969 to lock coordinates
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            }

            // Secondary Timeline Milestones in background
            const xOffset = (node.year - 1969) * 28;
            return (
              <motion.div
                key={node.year}
                animate={{
                  x: xOffset,
                  scale,
                  opacity,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 22 }}
                style={{ zIndex }}
                className="pointer-events-none absolute flex flex-col items-center"
              >
                <div className="rounded-none border border-slate-800/80 bg-slate-950/80 px-4 py-3 text-center backdrop-blur-sm min-w-[160px]">
                  <span className="font-['American_Captain'] text-2xl tracking-wider text-slate-400">
                    {node.year}
                  </span>
                  <p className="mt-0.5 text-xs font-semibold text-slate-300 truncate">
                    {node.name}
                  </p>
                  <span className="mt-1 block font-mono text-[9px] uppercase tracking-wider text-slate-600">
                    {node.body}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>

      {/* Bottom Timeline Control Panel */}
      <footer className="relative z-20 border-t border-slate-800 bg-slate-950/90 px-6 py-6 backdrop-blur-md">
        <div className="mx-auto max-w-4xl flex flex-col gap-3">
          {/* Timeline Metadata */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
            <span>1950 // DAWN</span>
            <div className="flex items-center gap-2">
              <Compass size={12} className="text-amber-500" />
              <span className="text-white font-semibold">TEMPORAL SCALE CHRONOLOGY</span>
            </div>
            <span>2050 // HORIZON</span>
          </div>

          {/* Range Slider Container with Custom Ticks */}
          <div className="relative py-2">
            {/* Year Tick Marks */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-0 -translate-y-1/2 flex justify-between px-1">
              {[1950, 1960, 1969, 1980, 2000, 2026, 2050].map((tick) => (
                <div key={tick} className="flex flex-col items-center -translate-x-1/2">
                  <span
                    className={`h-2.5 w-px ${
                      tick === 1969 ? "h-4 bg-amber-400 w-[2px]" : "bg-slate-700"
                    }`}
                  />
                  <span
                    className={`mt-1 font-mono text-[9px] ${
                      tick === 1969 ? "text-amber-400 font-bold" : "text-slate-600"
                    }`}
                  >
                    {tick}
                  </span>
                </div>
              ))}
            </div>

            {/* Slider */}
            <input
              type="range"
              min={1950}
              max={2050}
              step={0.25}
              value={timeScale}
              onChange={(e) => setTimeScale(parseFloat(e.target.value))}
              aria-label="Scale of Time Zoom Slider"
              className="relative z-10 h-2 w-full cursor-pointer appearance-none rounded-none bg-slate-800 accent-amber-500 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:bg-amber-500"
            />
          </div>

          {/* Instructions Footer */}
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-[9px] text-amber-400">←</span>
              <span className="border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-[9px] text-amber-400">→</span>
              <span>ARROW KEYS OR DRAG SLIDER</span>
            </span>
            <span className="text-amber-500/80">TARGET APOLLO 11: 1969.0</span>
            <button
              onClick={() => setTimeScale(1969)}
              className="border border-slate-800 px-2 py-0.5 uppercase tracking-wider text-slate-400 hover:border-amber-500 hover:text-amber-400"
            >
              Snap to 1969
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
