"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";

const POLLEN_PARTICLES = [
  { top: "55%", left: "48%", size: "w-1.5 h-1.5", drift: "16px", duration: "2.2s", delay: "0.4s" },
  { top: "50%", left: "42%", size: "w-2 h-2", drift: "-22px", duration: "2.5s", delay: "0.7s" },
  { top: "48%", left: "56%", size: "w-1 h-1", drift: "28px", duration: "2.1s", delay: "0.9s" },
  { top: "42%", left: "51%", size: "w-1.5 h-1.5", drift: "-14px", duration: "2.4s", delay: "1.1s" },
  { top: "45%", left: "46%", size: "w-2.5 h-2.5", drift: "18px", duration: "2.7s", delay: "1.3s" },
  { top: "38%", left: "54%", size: "w-1 h-1", drift: "-26px", duration: "2.0s", delay: "1.5s" },
  { top: "35%", left: "49%", size: "w-2 h-2", drift: "12px", duration: "2.3s", delay: "1.7s" },
  { top: "30%", left: "44%", size: "w-1.5 h-1.5", drift: "-19px", duration: "2.4s", delay: "1.9s" },
];

export function EtherealSplash() {
  const { isSplashVisible, dismissSplash } = useSanctuary();
  const [fadingOut, setFadingOut] = useState(false);

  const handleDismiss = React.useCallback(() => {
    setFadingOut(true);
    window.setTimeout(() => {
      dismissSplash();
      setFadingOut(false);
    }, 750);
  }, [dismissSplash]);

  useEffect(() => {
    if (!isSplashVisible) return;
    const timer = window.setTimeout(() => {
      handleDismiss();
    }, 3100);
    return () => window.clearTimeout(timer);
  }, [isSplashVisible, handleDismiss]);

  if (!isSplashVisible) return null;

  return (
    <section
      aria-label="Welcome to Maison De Charme"
      onClick={handleDismiss}
      className={`fixed inset-0 z-[9999] bg-milky flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none transition-all duration-700 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Skip Action */}
      <button
        type="button"
        aria-label="Skip intro and enter Maison De Charme"
        onClick={(e) => {
          e.stopPropagation();
          handleDismiss();
        }}
        className="absolute top-6 right-6 z-20 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-champagne/40 text-primary text-xs font-medium tracking-[0.14em] uppercase flex items-center gap-1.5 hover:bg-white/20 hover:border-champagne transition-all shadow-sm"
      >
        <span>Skip</span>
        <ArrowRight className="w-3 h-3 text-champagne" />
      </button>

      {/* Translucent Butterfly 1 */}
      <div
        aria-hidden="true"
        className="butterfly-path-1 absolute top-[24%] left-4 md:left-[28%] w-11 h-11 pointer-events-none opacity-0"
      >
        <svg
          className="butterfly-wings w-full h-full drop-shadow-[0_2px_10px_rgba(210,218,232,0.35)]"
          fill="none"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 50 C40 20, 10 10, 5 35 C0 55, 30 65, 50 50 Z"
            fill="rgba(210, 218, 232, 0.22)"
            stroke="#D2DAE8"
            strokeWidth="1.2"
          />
          <path
            d="M50 50 C38 65, 15 75, 20 90 C25 100, 45 80, 50 50 Z"
            fill="rgba(240, 244, 250, 0.26)"
            stroke="#D2DAE8"
            strokeWidth="1"
          />
          <path
            d="M50 50 C60 20, 90 10, 95 35 C100 55, 70 65, 50 50 Z"
            fill="rgba(210, 218, 232, 0.22)"
            stroke="#D2DAE8"
            strokeWidth="1.2"
          />
          <path
            d="M50 50 C62 65, 85 75, 80 90 C75 100, 55 80, 50 50 Z"
            fill="rgba(240, 244, 250, 0.26)"
            stroke="#D2DAE8"
            strokeWidth="1"
          />
          <ellipse cx="50" cy="50" fill="#E6EAF2" rx="2" ry="12" />
          <path d="M49 40 Q45 32 40 30" stroke="#B8C0CF" strokeWidth="0.8" />
          <path d="M51 40 Q55 32 60 30" stroke="#B8C0CF" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Translucent Butterfly 2 */}
      <div
        aria-hidden="true"
        className="butterfly-path-2 absolute bottom-[28%] right-4 md:right-[28%] w-10 h-10 pointer-events-none opacity-0"
      >
        <svg
          className="butterfly-wings w-full h-full drop-shadow-[0_2px_10px_rgba(210,218,232,0.3)]"
          fill="none"
          viewBox="0 0 100 100"
        >
          <path
            d="M50 50 C40 22, 12 12, 8 36 C4 54, 32 64, 50 50 Z"
            fill="rgba(240, 244, 250, 0.28)"
            stroke="#D2DAE8"
            strokeWidth="1.1"
          />
          <path
            d="M50 50 C40 64, 18 72, 22 86 C26 96, 44 78, 50 50 Z"
            fill="rgba(210, 218, 232, 0.2)"
            stroke="#D2DAE8"
            strokeWidth="0.9"
          />
          <path
            d="M50 50 C60 22, 88 12, 92 36 C96 54, 68 64, 50 50 Z"
            fill="rgba(240, 244, 250, 0.28)"
            stroke="#D2DAE8"
            strokeWidth="1.1"
          />
          <path
            d="M50 50 C60 64, 82 72, 78 86 C74 96, 56 78, 50 50 Z"
            fill="rgba(210, 218, 232, 0.2)"
            stroke="#D2DAE8"
            strokeWidth="0.9"
          />
          <ellipse cx="50" cy="50" fill="#E6EAF2" rx="1.8" ry="11" />
          <path d="M49 41 Q44 33 39 31" stroke="#B8C0CF" strokeWidth="0.8" />
          <path d="M51 41 Q56 33 61 31" stroke="#B8C0CF" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Blooming Lily Centerpiece */}
      <div className="relative flex flex-col items-center justify-center px-6">
        <div className="relative w-60 h-60 sm:w-64 sm:h-64 mb-4">
          <div
            className="lily-glow-backdrop absolute -inset-10 rounded-full opacity-0"
            style={{
              background:
                "radial-gradient(circle, rgba(210, 218, 232, 0.24) 0%, rgba(255, 255, 255, 0.04) 65%, transparent 100%)",
            }}
          />

          {POLLEN_PARTICLES.map((p, idx) => (
            <div
              key={idx}
              className={`pollen-particle absolute rounded-full pointer-events-none opacity-0 ${p.size}`}
              style={
                {
                  top: p.top,
                  left: p.left,
                  background:
                    "radial-gradient(circle, #FFFFFF 20%, #B8C0CF 80%)",
                  boxShadow: "0 0 8px rgba(226, 232, 240, 0.85)",
                  "--drift": p.drift,
                  "--duration": p.duration,
                  "--delay": p.delay,
                } as React.CSSProperties
              }
            />
          ))}

          {/* Closed Pearl Lily Bud */}
          <div className="lily-bud-anim absolute inset-0 [mask-image:radial-gradient(circle,black_46%,transparent_72%)]">
            <Image
              src="/images/lily-bud.jpg"
              alt="Closed pearl lily bud"
              fill
              sizes="256px"
              priority
              className="object-contain grayscale contrast-125 brightness-95 mix-blend-screen"
            />
          </div>

          {/* Luminous Blooming Lily */}
          <div className="lily-bloom-anim absolute inset-0 opacity-0 [mask-image:radial-gradient(circle,black_46%,transparent_72%)]">
            <Image
              src="/images/lily-bloom.jpg"
              alt="Luminous blooming lily radiating starlight"
              fill
              sizes="256px"
              priority
              className="object-contain grayscale contrast-125 brightness-95 mix-blend-screen drop-shadow-[0_0_18px_rgba(220,226,238,0.38)]"
            />
          </div>
        </div>

        {/* Calligraphy Title Reveal */}
        <div className="text-center flex flex-col items-center">
          <h1
            className="brand-title-reveal font-script text-5xl sm:text-6xl text-champagne leading-none opacity-0"
            style={{ textShadow: "0 0 22px rgba(210, 218, 232, 0.4)" }}
          >
            Maison De Charme
          </h1>
          <p className="brand-subtagline font-serif italic tracking-[0.2em] text-cocoa text-xs sm:text-sm uppercase opacity-0 mt-2">
            Boutique Sanctuary • Atelier Des Songes
          </p>
        </div>
      </div>

      {/* 3-second progress indicator */}
      <div className="absolute bottom-8 w-20 h-0.5 bg-champagne/25 rounded-full overflow-hidden">
        <div className="splash-progress-fill h-full bg-champagne rounded-full" />
      </div>
    </section>
  );
}
