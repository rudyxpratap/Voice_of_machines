import { useMemo, useState } from "react";
import { Rocket, Shield, ArrowRight, ArrowLeft } from "lucide-react";
import missionsData from "../data/missions.json";
import TimeZoomTimeline from "./TimeZoomTimeline";
import SectionHeading from "./SectionHeading";

/* ── Existing full-page components for reference-quality missions ── */
import ApolloMission from "./ApolloMission";
import VoyagerMission from "./VoyagerMission";

import Hero from "./Hero";
import MissionStatsBanner from "./MissionStatsBanner";
import MissionTrajectory from "./MissionTrajectory";
import LunarModuleTelemetry from "./LunarModuleTelemetry";
import ArchivesSection from "./ArchivesSection";
import MissionComicSlider from "./MissionComicSlider";
import CrewHoverRoster from "./CrewHoverRoster";
import ParallaxLayers from "./ParallaxLayers";
import ComponentBreakdown from "./ComponentBreakdown";
import LROComparisonSlider from "./LROComparisonSlider";
import Guestbook from "./Guestbook";

/* ── Status / body styling maps ────────────────────────────────── */
const STATUS_META = {
  active: { label: "ACTIVE", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/30" },
  completed: { label: "COMPLETED", color: "text-slate-300", bg: "bg-slate-400/10", border: "border-slate-400/30" },
  silent: { label: "SILENT", color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/30" },
  grounded: { label: "GROUNDED", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/30" },
  destroyed: { label: "DESTROYED", color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/30" },
};

const BODY_COLORS = {
  Moon: "text-cyan-400",
  Mars: "text-orange-400",
  Interstellar: "text-purple-400",
};

/**
 * Reusable mission detail page, driven by missions.json data.
 * Special-cases apollo11 and voyager1 to render their existing
 * bespoke components alongside the shared template.
 */
export default function MissionDetail({ missionId, initialMode = "dossier" }) {
  const mission = useMemo(
    () => missionsData.missions.find((m) => m.id === missionId),
    [missionId]
  );

  if (!mission) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-8">
        <div className="max-w-md rounded-none border border-red-500/30 bg-slate-900 p-8 text-center">
          <p className="font-['American_Captain'] text-2xl uppercase tracking-wider text-red-400">
            Mission Not Found
          </p>
          <p className="mt-2 font-mono text-xs text-slate-500">
            No data for mission ID: "{missionId}"
          </p>
          <a
            href="#/"
            className="mt-4 inline-block rounded-none border border-slate-700 px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-400 transition-colors hover:border-amber-500/50 hover:text-amber-400"
          >
            ← Return to Base
          </a>
        </div>
      </div>
    );
  }

  /* ── Apollo 11: render toggleable Afterlife Dossier or Original Webpage ── */
  if (missionId === "apollo11") {
    return <Apollo11DetailView mission={mission} initialMode={initialMode} />;
  }

  /* ── Voyager 1: render existing bespoke timeline ── */
  if (missionId === "voyager1") {
    return (
      <div className="pt-11">
        <MissionHeroBanner mission={mission} />
        <MissionStatsGrid mission={mission} />
        <VoyagerMission />
      </div>
    );
  }

  /* ── Generic template for all other missions ── */
  return (
    <div className="pt-11">
      <MissionHeroBanner mission={mission} />
      <MissionStatsGrid mission={mission} />

      {/* Crew section if applicable */}
      {mission.crew && mission.crew.length > 0 && (
        <CrewSection crew={mission.crew} />
      )}

      {/* Timeline (Z-axis slider) */}
      {mission.timeline && mission.timeline.length > 0 && (
        <div className="border-t border-slate-800">
          <TimeZoomTimeline missionData={mission.timeline} />
        </div>
      )}

      {/* Hardware left behind */}
      {mission.assets && mission.assets.length > 0 && (
        <HardwareOutcome mission={mission} />
      )}
    </div>
  );
}


/* ── Sub-components ─────────────────────────────────────────────── */

function Apollo11DetailView({ mission, initialMode = "dossier" }) {
  const [viewMode, setViewMode] = useState(initialMode); // "dossier" | "original"

  return (
    <div className="pt-11">
      {/* Prominent Header Mode Switcher Bar */}
      <div className="sticky top-11 z-40 flex items-center justify-between border-b border-slate-800 bg-slate-950/95 px-4 py-2.5 backdrop-blur-md sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
            {viewMode === "dossier"
              ? "Apollo 11 // Afterlife Atlas Dossier"
              : "Apollo 11 // Original 1969 Mission Webpage"}
          </span>
        </div>

        <button
          onClick={() => {
            setViewMode((prev) => (prev === "dossier" ? "original" : "dossier"));
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 rounded-none border border-amber-500 bg-amber-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-400 transition-all hover:bg-amber-500 hover:text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.25)]"
        >
          {viewMode === "dossier" ? (
            <>
              <Rocket size={13} />
              <span>View Original Apollo 11 Webpage</span>
              <span aria-hidden="true">→</span>
            </>
          ) : (
            <>
              <span aria-hidden="true">←</span>
              <Shield size={13} />
              <span>Back to Afterlife Dossier</span>
            </>
          )}
        </button>
      </div>

      {viewMode === "original" ? (
        /* The Complete Original Apollo 11 Mission Webpage */
        <div>
          <Hero />
          <MissionStatsBanner />
          <MissionTrajectory />
          <LunarModuleTelemetry />
          <ArchivesSection />
          <MissionComicSlider />
          <Guestbook />
          <div className="border-t border-slate-800">
            <ApolloMission />
          </div>
        </div>
      ) : (
        /* The Apollo 11 Afterlife Atlas Hardware Dossier */
        <div>
          <Hero />
          <ParallaxLayers />
          <MissionStatsBanner />
          <CrewHoverRoster />
          <ComponentBreakdown />
          <LunarModuleTelemetry />
          <LROComparisonSlider />
          <HardwareOutcome mission={mission} />

          {/* Direct CTA card to switch to the original webpage */}
          <div className="border-t border-slate-800 bg-slate-950/80 py-12 px-6 text-center">
            <div className="mx-auto max-w-xl rounded-none border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
                Full-Fidelity Historical Webpage
              </span>
              <h3 className="mt-2 font-['American_Captain'] text-3xl uppercase tracking-wider text-white">
                Launch the Original Apollo 11 Webpage
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Explore the original landing presentation including the 3D Lunar Module hardware viewer, trajectory timeline, NASA archives, and the live guestbook.
              </p>
              <button
                onClick={() => {
                  setViewMode("original");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-none border border-amber-500 bg-amber-500/20 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300 transition-all hover:bg-amber-500 hover:text-slate-950"
              >
                <Rocket size={14} />
                <span>Open Original Webpage Now</span>
                <span>→</span>
              </button>
            </div>
          </div>

          <div className="border-t border-slate-800">
            <ApolloMission />
          </div>
        </div>
      )}
    </div>
  );
}

function MissionHeroBanner({ mission }) {
  const statusMeta = STATUS_META[mission.status] || STATUS_META.silent;
  const bodyColor = BODY_COLORS[mission.body] || "text-slate-400";
  const launchDate = mission.dates.launch
    ? new Date(mission.dates.launch).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950">
      {/* Grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_20%,#020617_80%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-3">
          <span className={`font-mono text-[10px] uppercase tracking-[0.3em] ${bodyColor}`}>
            {mission.agency} · {mission.program || mission.body}
          </span>
          <span
            className={`rounded-none border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${statusMeta.color} ${statusMeta.bg} ${statusMeta.border}`}
          >
            {statusMeta.label}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-['American_Captain'] text-5xl uppercase tracking-wider text-white sm:text-6xl md:text-7xl lg:text-8xl">
          {mission.name}
        </h1>

        {/* Subtitle info */}
        <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-500">
          <span>
            Launch: <span className="text-slate-300">{launchDate}</span>
          </span>
          {mission.site?.name && (
            <span>
              Site: <span className="text-slate-300">{mission.site.name}</span>
            </span>
          )}
        </div>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-400">
          {mission.statusDetail}
        </p>
      </div>
    </section>
  );
}


function MissionStatsGrid({ mission }) {
  const stats = [];

  if (mission.durations?.missionDays) {
    stats.push({
      label: "Mission Duration",
      value: `${mission.durations.missionDays.toLocaleString()} days`,
    });
  }
  if (mission.durations?.surfaceHours) {
    stats.push({
      label: "Surface Time",
      value: `${mission.durations.surfaceHours.toLocaleString()} hrs`,
    });
  }
  if (mission.durations?.evaHours) {
    stats.push({
      label: "EVA Time",
      value: `${mission.durations.evaHours} hrs`,
    });
  }
  if (mission.assets?.length) {
    const totalMass = mission.assets.reduce((sum, a) => sum + (a.massKg || 0), 0);
    stats.push({
      label: "Hardware Left Behind",
      value: `${totalMass.toLocaleString()} kg`,
    });
  }
  if (mission.crew?.length) {
    stats.push({
      label: "Crew",
      value: `${mission.crew.length}`,
    });
  }
  const launchYear = mission.dates.launch
    ? new Date(mission.dates.launch).getFullYear()
    : null;
  if (launchYear) {
    stats.push({ label: "Launch Year", value: String(launchYear) });
  }

  if (stats.length === 0) return null;

  return (
    <section className="border-b border-slate-800 bg-slate-950 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-px border border-slate-800 bg-slate-800 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-center bg-slate-950 px-4 py-5"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-500">
                {s.label}
              </span>
              <span className="mt-1 font-['American_Captain'] text-xl tracking-wider text-white">
                {s.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function CrewSection({ crew }) {
  return (
    <section className="border-b border-slate-800 bg-slate-950 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
          <span className="h-px w-8 bg-amber-500/60" />
          Flight Crew
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {crew.map((member) => (
            <div
              key={member.name}
              className="flex items-center gap-3 rounded-none border border-slate-800 bg-slate-900/40 px-4 py-3 transition-colors duration-75 hover:border-slate-700"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-slate-700 bg-slate-800 font-mono text-xs text-amber-500">
                {member.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{member.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


function HardwareOutcome({ mission }) {
  if (!mission.assets || mission.assets.length === 0) return null;

  const totalMass = mission.assets.reduce((s, a) => s + (a.massKg || 0), 0);

  return (
    <section className="border-t border-slate-800 bg-slate-950 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-amber-500">
            <span className="h-px w-8 bg-amber-500/60" />
            Abandoned Hardware
          </p>
          <h2 className="font-['American_Captain'] text-2xl uppercase tracking-wider text-white sm:text-3xl">
            Equipment Left Behind
          </h2>
          <p className="mt-2 font-mono text-xs text-slate-500">
            {mission.assets.length} item{mission.assets.length !== 1 ? "s" : ""} ·{" "}
            {totalMass.toLocaleString()} kg total mass on{" "}
            {mission.body === "Moon" ? "the lunar surface" : "the Martian surface"}
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          {mission.assets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      </div>
    </section>
  );
}


function AssetCard({ asset }) {
  const statusStyle = (() => {
    switch (asset.status) {
      case "still-functional":
        return "text-emerald-400 bg-emerald-400/10 border-emerald-400/30";
      case "intact":
        return "text-cyan-400 bg-cyan-400/10 border-cyan-400/30";
      case "non-functional":
      case "silent":
        return "text-amber-400 bg-amber-400/10 border-amber-400/30";
      case "destroyed":
        return "text-red-400 bg-red-400/10 border-red-400/30";
      default:
        return "text-slate-400 bg-slate-400/10 border-slate-400/30";
    }
  })();

  return (
    <div className="group rounded-none border border-slate-800 bg-slate-900/30 p-4 transition-all duration-75 hover:border-slate-700 hover:bg-slate-900/50">
      <div className="mb-2 flex items-start justify-between gap-3">
        <h3 className="text-sm font-medium text-white group-hover:text-amber-400">
          {asset.name}
        </h3>
        <span
          className={`shrink-0 rounded-none border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${statusStyle}`}
        >
          {asset.status.replace(/-/g, " ")}
        </span>
      </div>
      <p className="text-xs leading-relaxed text-slate-400">{asset.description}</p>
      <div className="mt-3 flex items-center gap-4 font-mono text-[10px] text-slate-600">
        <span>
          Mass: <span className="text-slate-400">{asset.massKg} kg</span>
        </span>
        {asset.lat != null && (
          <span>
            Coords: <span className="text-slate-400">{asset.lat.toFixed(3)}°, {asset.lng.toFixed(3)}°</span>
          </span>
        )}
      </div>
    </div>
  );
}
