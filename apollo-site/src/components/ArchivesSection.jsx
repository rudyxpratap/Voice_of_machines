import React from "react";

export default function ArchivesSection() {
  return (
    <section
      id="archives"
      className="relative mx-auto max-w-7xl px-6 pb-28 pt-24 sm:px-10 lg:px-16"
    >
      <div className="mb-12">
        <ArchivesEyebrow />
      </div>

      <div className="relative flex flex-col items-center">
        <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-150 hover:ring-amber-400/30">
          <div className="aspect-video w-full overflow-hidden rounded-3xl">
            <iframe
              src="https://www.youtube.com/embed/cwZb2mqId0A?rel=0&modestbranding=1&controls=1"
              title="Apollo 11 Mission Archives"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div className="absolute inset-0 rounded-3xl ring-inset pointer-events-none ring-1 ring-white/10 ring-inset" />
        </div>

        <p className="mt-6 text-center text-sm font-medium uppercase tracking-[0.22em] text-gray-400">
          Restored footage from Mission Control and onboard cameras
        </p>
      </div>
    </section>
  );
}

function ArchivesEyebrow() {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
      <span className="h-px w-10 bg-gold" />
      Mission archives
    </p>
  );
}
