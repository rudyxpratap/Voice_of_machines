import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const play = () => {
      if (video.paused) video.play().catch(() => {});
    };

    play();
    const onVisChange = () => {
      if (document.visibilityState === "visible") play();
    };
    window.addEventListener("visibilitychange", onVisChange);

    return () => {
      window.removeEventListener("visibilitychange", onVisChange);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-space"
    >
      <video
        ref={videoRef}
        src="/apollo-mission.mp4"
        autoPlay={true}
        loop={true}
        muted={true}
        playsInline={true}
        preload="auto"
        onEnded={(e) => e.target.play()}
        className="absolute inset-0 h-full w-full object-cover"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-space/50 via-space/65 to-space" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center sm:px-10 lg:px-16">
        <p className="mb-6 font-mono text-[11px] font-semibold uppercase tracking-[0.4em] text-amber-400">
          Voices of Machines: Mission Afterlife Atlas · "Abandoned but not forgotten."
        </p>

        <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
          First Men on the Moon.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-relaxed text-gray-300 sm:text-xl md:text-2xl">
          A giant leap for mankind. Tracking the life journeys and hardware outcomes of machines left behind on the Moon & Mars.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#/atlas"
            className="inline-flex items-center gap-3 rounded-none border border-amber-500/60 bg-amber-500/20 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-sm transition-all duration-150 hover:bg-amber-500 hover:text-slate-950"
          >
            Launch Planetary Atlas
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="#trajectory"
            className="inline-flex items-center gap-3 rounded-none border border-white/20 bg-white/5 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all duration-150 hover:border-amber-400/60 hover:bg-amber-400/10 hover:text-amber-400"
          >
            Explore Trajectory
            <span aria-hidden="true" className="h-4 w-4 fill-current">
              <svg viewBox="0 0 24 24" className="h-full w-full">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}

function ScrollIndicator() {
  return (
    <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
      <div className="flex flex-col items-center gap-2">
        <span className="h-px w-5 bg-gold/60" />
        <span className="block h-10 w-1 rounded-full bg-gold/80" />
      </div>
    </div>
  );
}
