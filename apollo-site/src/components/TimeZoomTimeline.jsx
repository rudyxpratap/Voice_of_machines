import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

const VIDEO_EXTENSIONS = ["mp4", "webm", "ogg", "ogv", "mov", "m4v"];

const isVideoAsset = (url = "") => {
  const clean = url.split("?")[0].split("#")[0];
  const ext = clean.includes(".") ? clean.split(".").pop().toLowerCase() : "";
  return VIDEO_EXTENSIONS.includes(ext);
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Z-axis chronological zoom slider.
 *
 * @param {Object[]} missionData - [{ year, title, assetUrl, depth }]
 * @param {number} [zoomRate=0.35] - Exponential rate for scale changes.
 * @param {number} [fadeInRange] - Negative-distance span over which an item fades in. Defaults to 15% of depth span.
 * @param {number} [fadeOutRange] - Positive-distance span over which an item fades out. Defaults to 10% of depth span.
 * @param {string} [className] - Extra classes for the root element.
 */
export default function TimeZoomTimeline({
  missionData = [],
  zoomRate = 0.35,
  fadeInRange,
  fadeOutRange,
  className = "",
}) {
  const { minDepth, maxDepth } = useMemo(() => {
    if (!missionData.length) return { minDepth: 0, maxDepth: 100 };
    const depths = missionData.map((item) => item.depth);
    return { minDepth: Math.min(...depths), maxDepth: Math.max(...depths) };
  }, [missionData]);

  const span = Math.max(maxDepth - minDepth, 1);
  const inRange = fadeInRange ?? span * 0.15;
  const outRange = fadeOutRange ?? span * 0.1;
  // Scale distance into "units" so zoomRate behaves consistently regardless of depth range.
  const unit = span / 10;

  const [cameraDepth, setCameraDepth] = useState(minDepth);

  // Arrow key navigation for chronological cameraDepth slider
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target?.tagName) && e.target?.type !== "range") {
        return;
      }
      const step = span / 50;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        setCameraDepth((prev) => Math.max(minDepth, prev - (e.shiftKey ? step * 3 : step)));
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        setCameraDepth((prev) => Math.min(maxDepth, prev + (e.shiftKey ? step * 3 : step)));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [minDepth, maxDepth, span]);

  const sorted = useMemo(
    () => [...missionData].sort((a, b) => a.depth - b.depth),
    [missionData]
  );

  const activeItem = useMemo(() => {
    if (!sorted.length) return null;
    return sorted.reduce((closest, item) =>
      Math.abs(cameraDepth - item.depth) < Math.abs(cameraDepth - closest.depth)
        ? item
        : closest
    );
  }, [sorted, cameraDepth]);

  const progress = ((cameraDepth - minDepth) / span) * 100;

  return (
    <div
      className={`relative h-screen w-full overflow-hidden bg-slate-950 text-slate-200 ${className}`}
    >
      {/* Industrial grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#020617_100%)]"
      />

      {/* Top HUD */}
      <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500 backdrop-blur">
        <span>Z-Axis // Chronology</span>
        <span className="text-amber-500">
          Depth {cameraDepth.toFixed(1).padStart(6, "0")}
        </span>
      </div>

      {/* Z-space stage */}
      <div className="absolute inset-0 flex items-center justify-center [perspective:1200px]">
        {missionData.map((item, index) => {
          const distance = cameraDepth - item.depth;

          let scale;
          let opacity;

          if (distance >= 0) {
            // Camera has passed the item: grows exponentially, fades out.
            scale = Math.exp((distance / unit) * zoomRate * 3);
            opacity = clamp(1 - distance / outRange, 0, 1);
          } else {
            // Camera is far away: shrinks, fades out.
            scale = Math.exp((distance / unit) * zoomRate);
            opacity = clamp(1 + distance / inRange, 0, 1);
          }

          return (
            <TimelineItem
              key={`${item.year}-${item.title}-${index}`}
              item={item}
              index={index}
              scale={scale}
              opacity={opacity}
              visible={opacity > 0.01}
            />
          );
        })}
      </div>

      {/* Bottom control panel */}
      <div className="absolute inset-x-0 bottom-0 z-30 border-t border-slate-800 bg-slate-950/85 px-6 pb-6 pt-4 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-col gap-3">
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
            <span>{sorted[0]?.year ?? "—"}</span>
            <span className="text-slate-300">{activeItem?.title ?? ""}</span>
            <span>{sorted[sorted.length - 1]?.year ?? "—"}</span>
          </div>

          <div className="relative">
            {/* Tick marks for each mission entry */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 h-0 -translate-y-1/2">
              {sorted.map((item, i) => (
                <span
                  key={`tick-${i}`}
                  className="absolute h-3 w-px -translate-y-1/2 bg-slate-600"
                  style={{ left: `${((item.depth - minDepth) / span) * 100}%` }}
                />
              ))}
            </div>

            <input
              type="range"
              min={minDepth}
              max={maxDepth}
              step={span / 1000}
              value={cameraDepth}
              onChange={(e) => setCameraDepth(parseFloat(e.target.value))}
              aria-label="Camera depth"
              className="relative h-2 w-full cursor-pointer appearance-none rounded-none bg-slate-800 accent-amber-500 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-amber-500 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-none [&::-webkit-slider-thumb]:bg-amber-500"
              style={{
                background: `linear-gradient(to right, #f59e0b ${progress}%, #1e293b ${progress}%)`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ item, index, scale, opacity, visible }) {
  const videoRef = useRef(null);
  const isVideo = isVideoAsset(item.assetUrl);

  // Only decode/play media that is actually in the focus band —
  // far away or passed-over items pause instead of blocking the thread.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) {
      if (video.paused) video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [visible]);

  // Clean unmounting: stop playback and free decoder time even if the
  // browser keeps the element alive briefly (StrictMode-safe: pause only,
  // never mutate the src, since a simulated remount reuses the node).
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      video?.pause();
    };
  }, []);

  return (
    <motion.figure
      initial={false}
      animate={{ scale, opacity }}
      transition={{ type: "spring", stiffness: 140, damping: 24, mass: 0.6 }}
      style={{
        zIndex: Math.round(item.depth * 10) || index,
        pointerEvents: "none",
        visibility: visible ? "visible" : "hidden",
        willChange: "transform, opacity",
      }}
      className="absolute flex w-[min(80vw,900px)] flex-col items-center gap-6 px-4"
      aria-hidden={!visible}
    >
      <div className="relative w-full overflow-hidden border border-slate-700 bg-slate-900 shadow-[0_0_80px_-20px_rgba(245,158,11,0.35)]">
        {/* Corner brackets */}
        <span className="absolute left-0 top-0 z-10 h-4 w-4 border-l-2 border-t-2 border-amber-500" />
        <span className="absolute right-0 top-0 z-10 h-4 w-4 border-r-2 border-t-2 border-amber-500" />
        <span className="absolute bottom-0 left-0 z-10 h-4 w-4 border-b-2 border-l-2 border-amber-500" />
        <span className="absolute bottom-0 right-0 z-10 h-4 w-4 border-b-2 border-r-2 border-amber-500" />

        {item.assetUrl ? (
          isVideo ? (
            <video
              ref={videoRef}
              src={item.assetUrl}
              loop
              muted
              playsInline
              preload="metadata"
              className="aspect-video w-full object-cover"
            />
          ) : (
            <img
              src={item.assetUrl}
              alt={item.title}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover"
            />
          )
        ) : (
          <div className="relative flex aspect-video w-full flex-col items-center justify-center bg-slate-950 p-8 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #f59e0b 1px, transparent 1px), linear-gradient(to bottom, #f59e0b 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
              Telemetry Record // Chronology Depth {item.depth}
            </span>
            <span className="mt-2 font-['American_Captain'] text-4xl uppercase tracking-wider text-white">
              {item.title}
            </span>
            <span className="mt-1 font-mono text-xs text-slate-400">
              {item.date || item.year}
            </span>
            {item.description && (
              <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-300">
                {item.description}
              </p>
            )}
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
      </div>

      <figcaption className="flex flex-col items-center text-center">
        <span className="font-['American_Captain'] text-7xl leading-none tracking-wider text-amber-500 md:text-9xl">
          {item.year}
        </span>
        <span className="mt-3 font-mono text-xs uppercase tracking-[0.35em] text-slate-300 md:text-sm">
          {item.title}
        </span>
        {item.description && (
          <p className="mt-2 max-w-lg font-mono text-xs text-slate-400">
            {item.description}
          </p>
        )}
      </figcaption>
    </motion.figure>
  );
}
