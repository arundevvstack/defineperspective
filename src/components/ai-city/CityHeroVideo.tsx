"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface CityHeroVideoProps {
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  videoReady: boolean;
}

export default function CityHeroVideo({
  videoSrc,
  posterSrc,
  posterAlt,
  videoReady,
}: CityHeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  const togglePlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0d1110]">
      {videoReady && !reducedMotion ? (
        <>
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterSrc}
            aria-label={posterAlt}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause hero film" : "Play hero film"}
            className="absolute bottom-6 right-6 z-20 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-mono uppercase tracking-widest text-white backdrop-blur-md transition hover:bg-black/80"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{isPlaying ? "Pause Film" : "Play Film"}</span>
          </button>
        </>
      ) : (
        <Image
          src={posterSrc}
          alt={posterAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d0c] via-black/45 to-black/30" />
    </div>
  );
}
