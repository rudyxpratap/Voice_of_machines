import { useState, useRef, useCallback } from "react";
import { Eye, MapPin, ZoomIn, ZoomOut, RotateCcw, Crosshair } from "lucide-react";

export default function LROComparisonSlider() {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0-100
  const [activePin, setActivePin] = useState(null);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const onMouseDown = () => {
    isDragging.current = true;
  };

  const onMouseMove = (e) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const onMouseUp = () => {
    isDragging.current = false;
  };

  const onTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const HOTSPOTS = [
    {
      id: "eagle-shadow",
      name: "Descent Stage & Long Shadow",
      x: 48, // % from left
      y: 44, // % from top
      description:
        "The bright central reflection of the LM descent stage and its dramatic 18-meter shadow cast westward during low-sun LROC passes (LROC NAC Image M175427094RE).",
    },
    {
      id: "footpaths",
      name: "Astronaut Footpaths (Dark Halos)",
      x: 52,
      y: 50,
      description:
        "Dark tracks in the regolith caused by boots disturbing the hyper-reflective solar-bleached optical surface layer, exposing darker sub-surface lunar soil beneath.",
    },
    {
      id: "little-west",
      name: "Little West Crater",
      x: 72,
      y: 42,
      description:
        "33-meter diameter crater visited by Neil Armstrong during his unscheduled 60-meter sprint to document boulder field ejecta at the eastern boundary of the landing site.",
    },
    {
      id: "easep-site",
      name: "LRRR & PSEP Scientific Array",
      x: 42,
      y: 64,
      description:
        "Deployed 16.8 meters south of the LM. The LRRR retroreflector array shows as an isolated bright pixel with faint adjacent footpath terminus.",
    },
  ];

  return (
    <section className="relative border-b border-slate-800 bg-slate-950 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <span className="h-px w-8 bg-amber-500/60" />
            Orbital Satellite Telemetry · LRO Before / After
          </p>
          <h2 className="font-['American_Captain'] text-3xl uppercase tracking-wider text-white sm:text-4xl lg:text-5xl">
            LRO Satellite Imagery: Tranquility Base
          </h2>
          <p className="mt-2 font-mono text-xs text-slate-500">
            Drag the divider to compare the pristine lunar surface against NASA Lunar Reconnaissance Orbiter (LROC NAC, 0.5m/pixel resolution) showing astronaut footpaths and abandoned hardware shadows.
          </p>
        </div>

        {/* Comparison Viewer Container */}
        <div
          ref={containerRef}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onTouchMove={onTouchMove}
          className="relative h-[480px] w-full select-none overflow-hidden border border-slate-800 bg-slate-900 sm:h-[540px]"
        >
          {/* Base Layer: AFTER (LRO NAC Image with trails and lander shadow) */}
          <div className="absolute inset-0">
            <img
              src="/Cover_page.jpg"
              alt="LRO Satellite View of Tranquility Base"
              className="h-full w-full object-cover filter contrast-125 brightness-95"
            />
            {/* Dark regolith walking path simulated overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply"
              style={{
                background:
                  "radial-gradient(circle at 48% 44%, rgba(0,0,0,0.8) 0%, rgba(20,20,20,0.5) 15%, transparent 60%)",
              }}
            />
          </div>

          {/* Top Layer: BEFORE (Pristine Lunar Surface, clipped by sliderPos) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="absolute inset-0 h-full w-[100vw] max-w-7xl">
              <img
                src="/Page1.jpg"
                alt="Pristine Lunar Regolith Pre-1969"
                className="h-full w-full object-cover filter contrast-90 brightness-110"
              />
            </div>
            {/* Label Before */}
            <div className="absolute left-4 top-4 z-20 rounded-none border border-slate-700 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300 backdrop-blur">
              Pristine Lunar Regolith (Pre-1969)
            </div>
          </div>

          {/* Label After */}
          <div className="absolute right-4 top-4 z-20 rounded-none border border-amber-500/40 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-400 backdrop-blur">
            NASA LRO NAC (0.5m / pixel)
          </div>

          {/* Interactive Slider Divider Bar */}
          <div
            onMouseDown={onMouseDown}
            onTouchStart={onMouseDown}
            style={{ left: `${sliderPos}%` }}
            className="absolute inset-y-0 z-30 w-1 -translate-x-1/2 cursor-ew-resize bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]"
          >
            {/* Center Handle Button */}
            <div className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-none border border-amber-400 bg-slate-950 text-amber-400 shadow-xl">
              <span className="font-mono text-xs font-bold">⇄</span>
            </div>
          </div>

          {/* Clickable Hotspot Pins on LRO view (only visible when slider reveals them) */}
          {HOTSPOTS.map((pin) => (
            <div
              key={pin.id}
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
              onClick={() => setActivePin(pin)}
              className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-opacity duration-150 ${
                sliderPos < pin.x ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="group relative flex items-center justify-center">
                <span className="h-4 w-4 animate-ping rounded-full bg-amber-400/40" />
                <span className="absolute flex h-5 w-5 items-center justify-center rounded-none border border-amber-400 bg-slate-950 text-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)]">
                  <Crosshair size={11} />
                </span>
                <span className="absolute left-6 whitespace-nowrap rounded-none border border-slate-800 bg-slate-950/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white shadow-lg">
                  {pin.name}
                </span>
              </div>
            </div>
          ))}

          {/* Active Pin Detail Card Drawer */}
          {activePin && (
            <div className="absolute bottom-4 left-4 right-4 z-40 max-w-lg rounded-none border border-amber-500/60 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <Crosshair size={14} className="text-amber-500" />
                  <span className="font-['American_Captain'] text-lg uppercase tracking-wider text-white">
                    {activePin.name}
                  </span>
                </div>
                <button
                  onClick={() => setActivePin(null)}
                  className="font-mono text-xs text-slate-500 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {activePin.description}
              </p>
            </div>
          )}

          {/* HUD Footer Overlay */}
          <div className="pointer-events-none absolute bottom-3 right-4 z-20 font-mono text-[9px] uppercase tracking-widest text-slate-400">
            LROC NAC M175427094RE · ORBIT 11,241
          </div>
        </div>

        {/* Bottom preset comparison buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-3 font-mono text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>Presets:</span>
            <button
              onClick={() => setSliderPos(0)}
              className="rounded-none border border-slate-800 px-2 py-1 text-[10px] uppercase text-slate-400 hover:border-amber-500/40 hover:text-amber-400"
            >
              100% LRO NAC (After)
            </button>
            <button
              onClick={() => setSliderPos(50)}
              className="rounded-none border border-slate-800 px-2 py-1 text-[10px] uppercase text-slate-400 hover:border-amber-500/40 hover:text-amber-400"
            >
              50/50 Split
            </button>
            <button
              onClick={() => setSliderPos(100)}
              className="rounded-none border border-slate-800 px-2 py-1 text-[10px] uppercase text-slate-400 hover:border-amber-500/40 hover:text-amber-400"
            >
              100% Pristine (Before)
            </button>
          </div>

          <span className="text-[10px] text-slate-600">
            Coordinates: 0.67408° N, 23.47297° E
          </span>
        </div>
      </div>
    </section>
  );
}
