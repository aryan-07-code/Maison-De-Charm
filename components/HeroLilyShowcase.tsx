"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Sparkles, Volume2, VolumeX } from "lucide-react";

export function HeroLilyShowcase({ children }: { children: React.ReactNode }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      video.pause();
      const timer = window.setTimeout(() => setIsPlaying(false), 0);
      return () => window.clearTimeout(timer);
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback if browser blocks autoplay
      });
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play();
      setIsPlaying(true);
    }
  };

  return (
    <section
      aria-label="Maison De Charme Hero Showcase"
      className="relative -mt-[70px] sm:-mt-[82px] w-full min-h-[calc(100dvh-28px)] sm:min-h-[calc(100dvh-30px)] flex flex-col justify-center overflow-hidden bg-[#1a130e] border-b border-champagne/35"
    >
      {/* Full-Screen Blooming Lilies Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          src="/videos/lilies-blooming.mp4"
          poster="/images/hero-water-lily.jpg"
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          aria-label="Luminous white lilies blooming in golden starlight"
          className="w-full h-full object-cover object-center scale-[1.16]"
        />
      </div>

      {/* Multi-Layer Protective Scrims for Continuous Contrast Over Dark & Bright Video Frames */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#16100b]/72 via-[#1d150f]/42 to-[#140e09]/82 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_70%_at_50%_48%,rgba(22,15,10,0.62)_0%,rgba(22,15,10,0.32)_58%,rgba(22,15,10,0.12)_100%)] pointer-events-none" />

      {/* Centered Editorial Content Layered Above Full-Screen Video */}
      <div className="z-10 w-full max-w-4xl mx-auto px-4 sm:px-8 pt-22 sm:pt-32 lg:pt-36 pb-24 md:pb-16 flex flex-col items-center text-center">
        <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#231b15]/60 backdrop-blur-md border border-[#e5cfa9]/45 shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
          <Sparkles className="w-3.5 h-3.5 text-[#e5cfa9]" />
          <span className="text-[10px] tracking-[0.22em] uppercase font-serif text-[#fffcf7]">
            Sanctuaire de Pureté
          </span>
        </div>

        {children}

        {/* Subtle Frosted Video Controls: inline below CTAs/cues on mobile, bottom-right on desktop */}
        <div className="mt-4 md:mt-0 md:absolute md:bottom-7 md:right-8 z-20 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause hero bloom video" : "Play hero bloom video"}
            className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#231b15]/65 backdrop-blur-md border border-[#e5cfa9]/40 text-[#fffcf7] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.3)] hover:bg-[#33261b]/80 hover:scale-105 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute hero ambient audio" : "Mute hero ambient audio"}
            className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#231b15]/65 backdrop-blur-md border border-[#e5cfa9]/40 text-[#fffcf7] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.3)] hover:bg-[#33261b]/80 hover:scale-105 transition-all"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
