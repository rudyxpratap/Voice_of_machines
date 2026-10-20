import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Compass, Eye, ShieldAlert, Sparkles, Crosshair } from "lucide-react";

export default function ParallaxLayers() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[560px] w-full overflow-hidden border-b border-slate-800 bg-slate-950"
    >
      {/* Layer 1: Deep Space Starfield (-15px shift) */}
      <motion.div
        animate={{
          x: mousePos.x * -25,
          y: mousePos.y * -25,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 25 }}
        className="pointer-events-none absolute inset-[-30px] opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20px 30px, #ffffff, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 140px 70px, #ffd700, rgba(0,0,0,0)), radial-gradient(1px 1px at 260px 180px, #ffffff, rgba(0,0,0,0)), radial-gradient(2px 2px at 420px 120px, #38bdf8, rgba(0,0,0,0)), radial-gradient(1px 1px at 580px 240px, #ffffff, rgba(0,0,0,0)), radial-gradient(1.5px 1.5px at 740px 80px, #ffffff, rgba(0,0,0,0))",
          backgroundSize: "400px 300px",
        }}
      />

      {/* Layer 2: Distant Earthrise + Lunar Horizon (-45px shift) */}
      <motion.div
        animate={{
          x: mousePos.x * -45,
          y: mousePos.y * -35,
        }}
        transition={{ type: "spring", stiffness: 90, damping: 22 }}
        className="pointer-events-none absolute inset-x-0 top-12 flex justify-center"
      >
        <div className="relative">
          {/* Earth disc glow */}
          <div className="h-28 w-28 rounded-full border border-cyan-400/30 bg-gradient-to-tr from-blue-900 via-cyan-600 to-emerald-300 shadow-[0_0_60px_rgba(34,211,238,0.3)] sm:h-36 sm:w-36" />
          <div className="absolute inset-0 rounded-full bg-slate-950/40 mix-blend-multiply" />
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.3em] text-cyan-400/80">
            Earth · 384,400 KM
          </div>
        </div>
      </motion.div>

      {/* Layer 3: Lunar Surface Silhouette & Craters (-70px shift) */}
      <motion.div
        animate={{
          x: mousePos.x * -70,
          y: mousePos.y * -45,
        }}
        transition={{ type: "spring", stiffness: 85, damping: 20 }}
        className="pointer-events-none absolute inset-x-[-40px] bottom-0 h-44"
      >
        <svg
          viewBox="0 0 1440 240"
          className="h-full w-full fill-slate-900 stroke-slate-800"
          preserveAspectRatio="none"
        >
          <path d="M0,140 Q240,90 480,130 T960,110 Q1200,80 1440,120 L1440,240 L0,240 Z" />
          <path
            d="M0,165 Q360,135 720,160 T1440,150 L1440,240 L0,240 Z"
            className="fill-slate-950/70"
          />
        </svg>
      </motion.div>

      {/* Layer 4: Foreground Hardware Silhouette & Depth Objects (-100px shift) */}
      <motion.div
        animate={{
          x: mousePos.x * -110,
          y: mousePos.y * -60,
        }}
        transition={{ type: "spring", stiffness: 75, damping: 18 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 flex items-end justify-center px-6"
      >
        <div className="relative flex w-full max-w-4xl items-end justify-between">
          {/* Left: Scientific Instruments Silhouette */}
          <div className="space-y-1 font-mono text-[10px] text-slate-500">
            <div className="flex items-center gap-2 text-amber-400">
              <Crosshair size={12} />
              <span>LRRR / PSEP ARRAY</span>
            </div>
            <p className="text-[9px] text-slate-600">DIST: 16.8M FROM DESCENT STAGE</p>
          </div>

          {/* Center: LM Descent Stage Graphic representation */}
          <div className="relative flex flex-col items-center">
            <div className="mb-2 rounded-none border border-amber-500/50 bg-slate-900/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-400 shadow-lg backdrop-blur">
              LM-5 "EAGLE" DESCENT STAGE · TRANQUILITY BASE
            </div>
            <div className="relative h-24 w-32 border-b-2 border-amber-500/70">
              {/* Descent Stage geometric profile */}
              <div className="absolute inset-x-3 bottom-0 h-16 border-t-2 border-x-2 border-amber-500/50 bg-amber-500/10" />
              <div className="absolute -left-3 bottom-0 h-10 w-4 border-l-2 border-amber-500/40" />
              <div className="absolute -right-3 bottom-0 h-10 w-4 border-r-2 border-amber-500/40" />
              <div className="absolute left-1/2 top-4 h-6 w-8 -translate-x-1/2 border border-slate-700 bg-slate-800" />
            </div>
          </div>

          {/* Right: Flag silhouette annotation */}
          <div className="space-y-1 text-right font-mono text-[10px] text-slate-500">
            <div className="flex items-center justify-end gap-2 text-red-400">
              <span>U.S. LUNAR FLAG</span>
              <span className="h-2 w-2 rounded-full bg-red-400/80" />
            </div>
            <p className="text-[9px] text-slate-600">BEARING 082° · 8.2M FROM LM</p>
          </div>
        </div>
      </motion.div>

      {/* Layer 5: Parallax HUD Overlays (Fixed / Subtly tracked) */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>DEPTH PARALLAX SENSOR // OPTICAL DEPTH ENGINE</span>
          </div>
          <span className="text-amber-500">
            VECTOR: [{(mousePos.x * 100).toFixed(1)}, {(mousePos.y * 100).toFixed(1)}]
          </span>
        </div>

        <div className="flex items-end justify-between font-mono text-[9px] uppercase tracking-wider text-slate-600">
          <div>
            <span>SITE: 0.6875° N, 23.4333° E</span>
            <span className="ml-4">ELEV: -2,570 M</span>
          </div>
          <div className="text-right">
            <span>SURFACE TEMP: +118°C (LUNAR NOON)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
