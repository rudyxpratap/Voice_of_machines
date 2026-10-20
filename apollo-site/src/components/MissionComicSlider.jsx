import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  "/Cover_page.jpg",
  "/Page1.jpg",
  "/Page2.jpg",
  "/Page3.jpg",
  "/Page4.jpg",
  "/Page5.jpg",
  "/Page6.jpg",
  "/Page8.jpg",
  "/Page9.jpg",
  "/Page10.jpg",
  "/Page11.jpg",
  "/Page12.jpg",
  "/ghibli.mp4"
];

export default function MissionComicSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const currentMedia = slides[currentIndex];
  const isVideo = currentMedia.endsWith(".mp4");

  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-28 pt-24 sm:px-10 lg:px-16">
      <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-2">
        <h2 className="font-['American_Captain'] text-3xl uppercase tracking-widest text-white">
          Mission Briefing Logs
        </h2>
      </div>

      <div className="relative w-full aspect-[3/4] sm:aspect-video overflow-hidden border border-slate-800 bg-slate-950 rounded-none">
        {isVideo ? (
          <video
            src={currentMedia}
            autoPlay={true}
            playsInline={true}
            controls={true}
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={currentMedia}
            alt={`Slide ${currentIndex + 1}`}
            className="h-full w-full object-cover sm:object-contain"
          />
        )}

        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className="absolute top-1/2 left-4 -translate-y-1/2 rounded-none border border-slate-700 bg-slate-950/80 p-2 text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-20"
          aria-label="Previous slide"
        >
          <ChevronLeft size={32} />
        </button>

        <button
          onClick={nextSlide}
          disabled={currentIndex === slides.length - 1}
          className="absolute top-1/2 right-4 -translate-y-1/2 rounded-none border border-slate-700 bg-slate-950/80 p-2 text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-20"
          aria-label="Next slide"
        >
          <ChevronRight size={32} />
        </button>
      </div>

      <div className="mt-4 flex justify-end">
        <span className="font-['American_Captain'] border border-slate-800 bg-slate-900 px-4 py-1 text-xl uppercase tracking-widest text-gray-400">
          SLIDE {currentIndex + 1} OF {slides.length}
        </span>
      </div>
    </section>
  );
}
