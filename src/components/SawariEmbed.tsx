"use client";

import { useState } from "react";
import { Play, Maximize2 } from "lucide-react";

// Sawari, playable right on the page. Nothing loads until the visitor asks for it.
export default function SawariEmbed({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative rounded-[22px] overflow-hidden bg-[#0a0c11] ring-1 ring-[#1e2530]/10 dark:ring-white/10 aspect-video">
      {on ? (
        <iframe
          src={src}
          title="Sawari driving simulator"
          className="absolute inset-0 w-full h-full border-0"
          allow="fullscreen; autoplay; gamepad; accelerometer; gyroscope"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          className="group absolute inset-0 w-full h-full cursor-pointer"
          aria-label="Play Sawari here"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt={alt} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0a0c11]/80 via-[#0a0c11]/20 to-transparent" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 text-white">
            <span className="w-16 h-16 rounded-full bg-[#cf3d1d] flex items-center justify-center shadow-[0_0_0_10px_rgba(207,61,29,0.25)] transition-transform group-hover:scale-105">
              <Play className="w-6 h-6 ml-1" fill="currentColor" />
            </span>
            <span className="text-sm font-semibold">Play it here</span>
          </span>
          <span className="absolute left-4 bottom-4 text-xs text-white/70">Loads the full simulator in this frame. Works best on a computer.</span>
        </button>
      )}
      {on && (
        <a
          href={src}
          target="_blank"
          rel="noopener"
          className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-black/60 backdrop-blur px-3 py-1.5 text-xs text-white hover:bg-black/80"
        >
          <Maximize2 className="w-3.5 h-3.5" /> Open full screen
        </a>
      )}
    </div>
  );
}
