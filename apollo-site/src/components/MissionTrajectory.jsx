const steps = [
  {
    number: "01",
    label: "Liftoff",
    headline: "Saturn V lifts Apollo 11",
    body: "At 9:32 a.m. EDT, the Saturn V vehicle launches from Kennedy Space Center, thrusting the crew toward translunar space.",
  },
  {
    number: "02",
    label: "Translunar Injection",
    headline: "Earth to Moon transfer",
    body: "After Earth orbit checkout, the S-IVB stage reignites for the translunar injection burn, setting the spacecraft on a free-return trajectory.",
  },
  {
    number: "03",
    label: "Lunar Descent",
    headline: "Eagle separates and lands",
    body: "The lunar module Eagle descends from Columbia and touches down in the Sea of Tranquility as Armstrong reports, 'The Eagle has landed.'",
  },
  {
    number: "04",
    label: "Splashdown",
    headline: "Return to Earth",
    body: "The command module Columbia reenters the atmosphere and splashes down in the Pacific, where the crew is recovered by USS Hornet.",
  },
];

export default function MissionTrajectory() {
  return (
    <section
      id="trajectory"
      className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 sm:px-10 lg:px-16"
    >
      <div className="mb-16">
        <TrajectoryEyebrow />
      </div>

      <div className="relative">
        <div className="absolute left-0 top-20 h-[60vh] w-[1px] bg-gradient-to-b from-gold/40 via-gold/10 to-transparent" />
        <div className="absolute right-0 top-28 h-[50vh] w-[1px] bg-gradient-to-b from-gold/20 to-transparent" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <a
              key={step.number}
              href="#trajectory"
              className="group relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-lunar/40 p-6 backdrop-blur-sm transition-colors duration-150 hover:border-amber-400 hover:bg-slate-900 hover:shadow-[0_25px_50px_-12px_rgba(212,175,55,0.25)]"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold/80">
                {step.label}
              </span>
              <span className="text-5xl font-black tracking-tight text-white/5 group-hover:text-gold/20 transition-colors duration-150">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {step.headline}
              </h3>
              <p className="leading-relaxed text-sm text-gray-400">
                {step.body}
              </p>
              <span className="mt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150">
                Explore trajectory
                <span aria-hidden="true" className="h-4 w-4 fill-current">
                  <svg viewBox="0 0 24 24" className="h-full w-full">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrajectoryEyebrow() {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
      <span className="h-px w-10 bg-gold" />
      Mission trajectory
    </p>
  );
}
