import React, { Suspense, useState, useCallback, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, useGLTF, ContactShadows, Center } from "@react-three/drei";


const TELEMETRY_HEIGHT = "h-[500px]";

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || "Unknown error" };
  }

  componentDidCatch(error, info) {
    console.error("CanvasErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[500px] items-center justify-center rounded-2xl bg-lunar/60 p-8 text-center backdrop-blur-xl">
          <div>
            <p className="text-3xl">⚠️</p>
            <h3 className="mt-4 text-lg font-semibold text-white">
              Hardware schematic telemetry feed temporarily offline.
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              The 3D lunar module view could not be rendered. Load the static mission model and
              retry the 3D viewer.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}


export default function LunarModuleTelemetry() {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setHoveredPoint((prev) => {
      const points = ["altitude", "velocity", "attitude", "fuel"];
      return prev === points[points.length - 1] ? points[0] : points[points.indexOf(prev) + 1];
    }), 4200);
    return () => clearInterval(interval);
  }, []);

  const handlePointClick = useCallback((name) => {
    setHoveredPoint((prev) => (prev === name ? null : name));
  }, []);

  return (
    <section
      id="telemetry"
      className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 sm:px-10 lg:px-16"
    >
      <div className="mb-12">
        <TelemetryEyebrow />
      </div>

      <div className="relative grid lg:grid-cols-[1fr_320px] gap-8 lg:gap-12">
        <div className={TELEMETRY_HEIGHT}>
          <CanvasErrorBoundary>
            <Canvas
              shadows
              camera={{ position: [3.2, 1.6, 3.2], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
              className="touch-none"
            >
              <Suspense fallback={<ModelLoader />}>
                <ambientLight intensity={2} />
                <directionalLight
                  position={[10, 10, 10]}
                  intensity={1}
                  castShadow
                  shadow-mapSize={[1024, 1024]}
                />
                <directionalLight position={[-4, 2, -3]} intensity={0.4} color="#ffe9b8" />
                <LunarModule
                  autoRotate={autoRotate}
                  onPointHover={(point) => setHoveredPoint(point)}
                  onPointClick={handlePointClick}
                />
                <OrbitControls
                  makeDefault
                  enableZoom
                  enablePan
                  enableRotate
                  minDistance={2.6}
                  maxDistance={8}
                  rotateSpeed={0.5}
                  zoomSpeed={0.6}
                  panSpeed={0.4}
                  autoRotate={autoRotate}
                  autoRotateSpeed={1.6}
                />
                <Environment preset="night" />
                <ContactShadows
                  position={[0, -0.9, 0]}
                  opacity={0.45}
                  scale={7}
                  blur={1.4}
                  far={4}
                  color="#0b0c11"
                />
              </Suspense>
            </Canvas>
          </CanvasErrorBoundary>
        </div>

        <div className="flex flex-col gap-6">
          <TelemetryPanel hoveredPoint={hoveredPoint} onPointClick={handlePointClick} />
          <TelemetryControls autoRotate={autoRotate} onToggle={() => setAutoRotate((a) => !a)} />
        </div>
      </div>
    </section>
  );
}

function TelemetryEyebrow() {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
      <span className="h-px w-10 bg-gold" />
      Lunar module telemetry
    </p>
  );
}

function TelemetryPanel({ hoveredPoint, onPointClick }) {
  const metrics = {
    altitude: { label: "Altitude", value: "110.4 km", status: "Nominal" },
    velocity: { label: "Velocity", value: "7,765 m/s", status: "Nominal" },
    attitude: { label: "Attitude", value: "-9.8° pitch", status: "Stable" },
    fuel: { label: "Fuel Remaining", value: "22.8 %", status: "Critical" },
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-lunar/70 p-6 backdrop-blur-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-colors duration-150 hover:border-amber-400/30">
      <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
        Live telemetry
      </h3>
      <div className="grid gap-3 text-sm">
        {Object.entries(metrics).map(([key, m]) => (
          <button
            key={key}
            type="button"
            onClick={() => onPointClick(key === hoveredPoint ? null : key)}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors duration-150 ${
              hoveredPoint === key
                ? "border-gold/60 bg-gold/10 shadow-[0_0_0_1px_rgba(212,175,55,0.25)]"
                : "border-transparent bg-white/[0.03] hover:border-amber-400 hover:bg-slate-900"
            }`}
          >
            <span className="h-px w-6 bg-gold/40" />
            <div className="text-left">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gray-400">
                {m.label}
              </p>
              <p className="text-base font-semibold tracking-tight text-white">
                {m.value}
              </p>
            </div>
            <span
              className={`ml-auto rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                m.status === "Nominal"
                  ? "text-green-300 bg-green-300/10"
                  : m.status === "Stable"
                    ? "text-gold bg-gold/10"
                    : "text-red-400 bg-red-400/10"
              }`}
            >
              {m.status}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gray-500">
        NAV computer · Apollo Guidance System
      </p>
    </div>
  );
}

function TelemetryControls({ autoRotate, onToggle }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-lunar/70 p-5 backdrop-blur-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] transition-colors duration-150 hover:border-amber-400/30">
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
        Telemetry controls
      </h3>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors duration-150 hover:border-amber-400 hover:bg-slate-900"
        >
          <span className="text-sm font-medium text-white">Auto Rotation</span>
          <span
            className={`inline-block h-5 w-9 rounded-full transition-colors duration-150 ${
              autoRotate ? "bg-gold" : "bg-gray-600"
            }`}
          >
            <span
              className={`block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform duration-150 ${
                autoRotate ? "translate-x-[18px]" : "translate-x-[3px]"
              }`}
            />
          </span>
        </button>
        <p className="text-[10px] uppercase tracking-[0.25em] text-gray-500">
          Drag to orbit · scroll to zoom
        </p>
      </div>
    </div>
  );
}

function ModelLoader() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-lunar/40">
      <div className="flex flex-col items-center gap-3">
        <svg
          className="h-8 w-8 animate-spin text-gold"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        <span className="text-xs uppercase tracking-[0.3em] text-gray-400">
          Loading lunar module model…
        </span>
      </div>
    </div>
  );
}

function LunarModule({ autoRotate, onPointHover, onPointClick }) {
  const { scene } = useGLTF("/apollo-module.glb");
  return (
    <Center>
      <group
        onDoubleClick={() => { }}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <primitive
          object={scene}
          scale={1.1}
          position={[0, 0, 0]}
          rotation={[0.15, -0.5, 0]}
        />
        {TELEMETRY_POINTS.map((point) => (
          <TelemetryPoint
            key={point.key}
            pointKey={point.key}
            position={point.position}
            label={point.label}
            onHover={onPointHover}
            onClick={onPointClick}
          />
        ))}
      </group>
    </Center>
  );
}

const TELEMETRY_POINTS = [
  { key: "altitude", label: "Altitude", position: [0.95, 0.55, 1.1] },
  { key: "velocity", label: "Velocity", position: [-1.05, 0.2, -1.1] },
  { key: "attitude", label: "Attitude", position: [0.2, 1.1, -1.0] },
  { key: "fuel", label: "Fuel", position: [-0.5, 0.0, 1.25] },
];

function TelemetryPoint({ pointKey, label, position, onHover, onClick }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const animateRef = useRef(0);

  useFrame(() => {
    if (!hovered) {
      animateRef.current = 0;
      return;
    }
    animateRef.current = (animateRef.current + 1) % 9999;
    const scale = 1 + Math.sin(animateRef.current * 0.08) * 0.15;
    if (ref.current) {
      ref.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={ref}
        castShadow
        onPointerOver={() => {
          setHovered(true);
          onHover(pointKey);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(pointKey);
        }}
      >
        <octahedronGeometry args={[0.08]} />
        <meshStandardMaterial
          color={hovered ? "#d4af37" : "#9aa3b2"}
          emissive={hovered ? "#d4af37" : "#000000"}
          emissiveIntensity={hovered ? 0.8 : 0}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial
          color="#0b0c11"
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
