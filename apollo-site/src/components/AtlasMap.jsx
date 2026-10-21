import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Search, Filter, ChevronRight, Layers, Clock, Globe, Moon, ExternalLink, X } from "lucide-react";
import missionsData from "../data/missions.json";

/* ── Planetary CRS (Equirectangular) ─────────────────────────────── */
const PLANETARY_CRS = L.CRS.EPSG4326;

/* ── Verified Planetary Tile Layers ─────────────────────────────── */
const TILE_LAYERS = {
  Moon: {
    url: "https://trek.nasa.gov/tiles/Moon/EQ/LRO_WAC_Mosaic_Global_303ppd_v02/1.0.0/default/default028mm/{z}/{y}/{x}.jpg",
    attribution: "© NASA/GSFC/ASU · LRO WAC Mosaic",
    fallback: "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png",
    bg: "#020617",
  },
  Mars: {
    url: "https://trek.nasa.gov/tiles/Mars/EQ/Mars_MGS_MOLA_ClrShade_merge_global_463m/1.0.0/default/default028mm/{z}/{y}/{x}.jpg",
    attribution: "© NASA/JPL/MOLA · Mars MGS Shaded Relief",
    fallback: "https://cartocdn-gusc.global.ssl.fastly.net/opmbuilder/api/v1/map/named/opm-mars-basemap-v0-1/all/{z}/{x}/{y}.png",
    bg: "#180a06",
  },
};

/* ── Custom marker icons ────────────────────────────────────────── */
function createMarkerIcon(color, size = 12) {
  return L.divIcon({
    className: "custom-marker",
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border: 2px solid rgba(255,255,255,0.4);
      box-shadow: 0 0 10px ${color}80, 0 0 20px ${color}40;
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
  });
}

const STATUS_ICON_COLORS = {
  active: "#34d399",
  completed: "#94a3b8",
  silent: "#f59e0b",
  grounded: "#f97316",
  destroyed: "#ef4444",
  ongoing: "#34d399",
};

/* ── Map lifecycle controller ────────────────────────────────────── */
function MapLifecycle({ body, selectedMission }) {
  const map = useMap();

  useEffect(() => {
    // Invalidate size on load/switch to prevent grey/blank tiles
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);
    return () => clearTimeout(timer);
  }, [body, map]);

  return null;
}

/* ── Main AtlasMap component ─────────────────────────────────────── */
export default function AtlasMap({ body = "Moon", onBodyChange }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedMission, setSelectedMission] = useState(null);
  const [timeYear, setTimeYear] = useState(2026);
  const [useFallbackTiles, setUseFallbackTiles] = useState(false);
  const mapRef = useRef(null);

  const isMars = body === "Mars";

  const missions = useMemo(() => {
    return missionsData.missions.filter((m) => {
      if (m.body !== body) return false;
      if (m.site?.lat == null || m.site?.lng == null) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !m.name.toLowerCase().includes(q) &&
          !m.site.name.toLowerCase().includes(q) &&
          !m.agency.toLowerCase().includes(q)
        )
          return false;
      }
      if (statusFilter !== "all" && m.status !== statusFilter) return false;
      return true;
    });
  }, [body, search, statusFilter]);

  const timeFiltered = useMemo(() => {
    return missions.filter((m) => {
      const launchYear = new Date(m.dates.launch).getFullYear();
      return launchYear <= timeYear;
    });
  }, [missions, timeYear]);

  const flyToMission = useCallback((mission) => {
    setSelectedMission(mission);
    const map = mapRef.current;
    if (map && mission.site?.lat != null && mission.site?.lng != null) {
      map.flyTo([mission.site.lat, mission.site.lng], 5, {
        duration: 0.8,
      });
    }
  }, []);

  const tileConfig = TILE_LAYERS[body] || TILE_LAYERS.Moon;
  const tileUrl = useFallbackTiles ? tileConfig.fallback : tileConfig.url;

  const minYear = isMars ? 1971 : 1966;
  const maxYear = 2026;

  return (
    <div className="flex h-[calc(100vh-2.75rem)] w-full bg-slate-950 pt-11 select-none">
      {/* Sidebar */}
      <div className="flex w-80 shrink-0 flex-col border-r border-slate-800 bg-slate-950 lg:w-96">
        {/* Sidebar Header with Direct Moon/Mars Toggle */}
        <div className="border-b border-slate-800 p-3">
          <div className="flex items-center justify-between mb-3">
            <p className="font-['American_Captain'] text-xl uppercase tracking-wider text-white">
              {body === "Moon" ? "Lunar" : "Martian"} Atlas
            </p>

            {/* In-sidebar Body Switcher */}
            <div className="flex items-center gap-1 border border-slate-800 bg-slate-900/80 p-0.5">
              <button
                onClick={() => onBodyChange?.("Moon")}
                className={`flex items-center gap-1 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                  body === "Moon"
                    ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/50"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Moon size={10} />
                Moon
              </button>
              <button
                onClick={() => onBodyChange?.("Mars")}
                className={`flex items-center gap-1 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors ${
                  body === "Mars"
                    ? "bg-orange-500/20 text-orange-300 font-bold border border-orange-500/50"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Globe size={10} />
                Mars
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search
              size={13}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search ${body} missions...`}
              className="w-full rounded-none border border-slate-800 bg-slate-900/60 py-1.5 pl-8 pr-3 font-mono text-[11px] text-slate-300 placeholder-slate-600 outline-none transition-colors focus:border-amber-500/50"
            />
          </div>

          {/* Status Filter Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1">
            <Filter size={11} className="text-slate-600 mr-1" />
            {["all", "active", "silent", "completed"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`rounded-none border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-all duration-75 ${
                  statusFilter === s
                    ? "border-amber-500/50 bg-amber-500/15 text-amber-400 font-semibold"
                    : "border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slider */}
        <div className="border-b border-slate-800 px-3 py-2.5 bg-slate-900/20">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-slate-500 uppercase tracking-wider">
              <Clock size={11} className="text-amber-500" />
              Time Filter
            </span>
            <span className="text-amber-400 font-semibold">{timeYear} A.D.</span>
          </div>
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={timeYear}
            onChange={(e) => setTimeYear(parseInt(e.target.value))}
            className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-none bg-slate-800 accent-amber-500"
          />
          <div className="flex justify-between font-mono text-[9px] text-slate-600 mt-0.5">
            <span>{minYear}</span>
            <span>{maxYear}</span>
          </div>
        </div>

        {/* Mission List with Imagery Thumbnails */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/40">
          {timeFiltered.length === 0 && (
            <div className="p-6 text-center font-mono text-[11px] text-slate-500">
              No missions found matching filters
            </div>
          )}
          {timeFiltered.map((m) => {
            const isSelected = selectedMission?.id === m.id;
            const launchYear = new Date(m.dates.launch).getFullYear();
            const statusColor = STATUS_ICON_COLORS[m.status] || "#94a3b8";

            return (
              <button
                key={m.id}
                onClick={() => flyToMission(m)}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-all duration-75 ${
                  isSelected
                    ? "border-l-2 border-l-amber-500 bg-slate-900/90"
                    : "hover:bg-slate-900/50"
                }`}
              >
                {/* Mission Image Thumbnail */}
                <div className="relative h-11 w-11 shrink-0 overflow-hidden border border-slate-700 bg-slate-900">
                  {m.imagery?.thumbnail ? (
                    <img
                      src={m.imagery.thumbnail}
                      alt={m.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-[9px] text-slate-500">
                      {m.agency}
                    </div>
                  )}
                  <span
                    className="absolute bottom-0 right-0 h-2 w-2"
                    style={{ backgroundColor: statusColor }}
                  />
                </div>

                {/* Mission Info */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {m.name}
                  </p>
                  <p className="truncate font-mono text-[10px] text-slate-400">
                    {m.site.name}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                    {m.agency} · {launchYear} · {m.status}
                  </p>
                </div>

                <ChevronRight size={13} className="shrink-0 text-slate-600" />
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer with Tile Toggle */}
        <div className="border-t border-slate-800 px-3 py-2 bg-slate-950">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
              {timeFiltered.length} {body} Mission{timeFiltered.length !== 1 ? "s" : ""}
            </span>
            <div className="flex items-center gap-1.5">
              <Layers size={10} className="text-slate-500" />
              <button
                onClick={() => setUseFallbackTiles((f) => !f)}
                className="font-mono text-[9px] text-slate-400 hover:text-amber-400"
              >
                {useFallbackTiles ? "NASA Tiles" : "Carto Basemap"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="relative flex-1">
        <MapContainer
          key={body}
          center={[0, 0]}
          zoom={2}
          minZoom={1}
          maxZoom={8}
          crs={PLANETARY_CRS}
          className="h-full w-full"
          ref={mapRef}
          style={{ background: tileConfig.bg }}
          attributionControl={true}
        >
          <TileLayer
            key={`${body}-${tileUrl}`}
            url={tileUrl}
            attribution={tileConfig.attribution}
            maxZoom={8}
            minZoom={1}
            tileSize={256}
          />
          <MapLifecycle body={body} selectedMission={selectedMission} />

          {/* Mission Markers */}
          {timeFiltered.map((m) => {
            if (m.site?.lat == null || m.site?.lng == null) return null;
            const iconColor = STATUS_ICON_COLORS[m.status] || "#94a3b8";
            const isSelected = selectedMission?.id === m.id;

            return (
              <Marker
                key={m.id}
                position={[m.site.lat, m.site.lng]}
                icon={createMarkerIcon(iconColor, isSelected ? 16 : 11)}
                eventHandlers={{
                  click: () => setSelectedMission(m),
                }}
              >
                <Popup className="atlas-popup" maxWidth={300}>
                  <div className="rounded-none bg-slate-950 p-0 font-sans text-slate-200 overflow-hidden border border-slate-800 shadow-2xl">
                    {/* Mission Image Header inside Popup */}
                    {m.imagery?.thumbnail && (
                      <div className="relative h-32 w-full overflow-hidden bg-slate-900 border-b border-slate-800">
                        <img
                          src={m.imagery.thumbnail}
                          alt={m.name}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                        <span className="absolute bottom-2 left-3 font-mono text-[9px] uppercase tracking-wider text-amber-400 bg-slate-950/80 px-1.5 py-0.5">
                          {m.agency} · {m.body}
                        </span>
                      </div>
                    )}

                    <div className="p-3">
                      <p className="font-['American_Captain'] text-xl uppercase tracking-wider text-white">
                        {m.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                        {m.site.name} · {m.site.lat.toFixed(2)}°, {m.site.lng.toFixed(2)}°
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {m.statusDetail?.slice(0, 140)}...
                      </p>

                      {m.assets && m.assets.length > 0 && (
                        <p className="mt-2 font-mono text-[10px] text-amber-400">
                          Hardware items: {m.assets.length} on surface
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2">
                        <a
                          href={`#/mission/${m.id}`}
                          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-amber-400 hover:text-amber-300"
                        >
                          Dossier →
                        </a>
                        {m.id === "apollo11" && (
                          <a
                            href="#/apollo#telemetry"
                            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan-400 hover:text-cyan-300"
                          >
                            3D Telemetry →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}

          {/* Micro-pins for assets of selected mission */}
          {selectedMission?.assets?.map((asset) => {
            if (asset.lat == null || asset.lng == null) return null;
            return (
              <Marker
                key={asset.id}
                position={[asset.lat, asset.lng]}
                icon={createMarkerIcon("#f59e0b", 8)}
              >
                <Popup maxWidth={220}>
                  <div className="rounded-none bg-slate-950 p-2 font-sans border border-slate-800">
                    <p className="text-xs font-semibold text-white">{asset.name}</p>
                    <p className="mt-1 font-mono text-[9px] text-amber-400">
                      {asset.massKg} kg · {asset.status}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400 leading-normal">
                      {asset.description}
                    </p>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        {/* Selected Mission Inspector Card (Bottom-Right Overlay) */}
        {selectedMission && (
          <div className="absolute bottom-4 right-4 z-[1000] max-w-sm rounded-none border border-slate-700 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-md">
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="font-['American_Captain'] text-xl uppercase tracking-wider text-white">
                  {selectedMission.name}
                </span>
              </div>
              <button
                onClick={() => setSelectedMission(null)}
                className="text-slate-500 hover:text-white"
                aria-label="Close Inspector"
              >
                <X size={14} />
              </button>
            </div>

            {selectedMission.imagery?.thumbnail && (
              <div className="mt-3 relative h-28 w-full overflow-hidden border border-slate-800 bg-slate-900">
                <img
                  src={selectedMission.imagery.thumbnail}
                  alt={selectedMission.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="mt-2.5 space-y-1 font-mono text-[10px] text-slate-400">
              <div className="flex justify-between">
                <span>Landing Site:</span>
                <span className="text-slate-200">{selectedMission.site?.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Coordinates:</span>
                <span className="text-amber-400">
                  {selectedMission.site?.lat?.toFixed(3)}°, {selectedMission.site?.lng?.toFixed(3)}°
                </span>
              </div>
              <div className="flex justify-between">
                <span>Status:</span>
                <span className="uppercase text-slate-200">{selectedMission.status}</span>
              </div>
            </div>

            <div className="mt-3 flex gap-2">
              <a
                href={`#/mission/${selectedMission.id}`}
                className="flex-1 flex items-center justify-center gap-1.5 rounded-none border border-amber-500/80 bg-amber-500/20 py-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-300 transition-colors hover:bg-amber-500 hover:text-slate-950"
              >
                <span>Dossier</span>
                <ExternalLink size={11} />
              </a>
              {selectedMission.id === "apollo11" && (
                <a
                  href="#/apollo#telemetry"
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-none border border-cyan-500/80 bg-cyan-500/20 py-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300 transition-colors hover:bg-cyan-500 hover:text-slate-950"
                >
                  <span>3D Telemetry</span>
                  <ExternalLink size={11} />
                </a>
              )}
            </div>
          </div>
        )}

        {/* Map Projection Badge (Bottom-Left) */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-[1000]">
          <div className="pointer-events-auto rounded-none border border-slate-800 bg-slate-950/90 px-3 py-1.5 backdrop-blur-sm font-mono text-[9px] uppercase tracking-wider text-slate-400">
            {body === "Moon" ? "Lunar" : "Martian"} Surface · NASA WMTS Equirectangular
          </div>
        </div>
      </div>
    </div>
  );
}
