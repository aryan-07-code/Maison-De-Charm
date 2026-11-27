"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Clock,
  Heart,
  MousePointerClick,
  Music,
  Sparkles,
  Star,
  VolumeX,
} from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, getProductBySlug } from "@/lib/catalog";

function getCountdownLabel() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diffMs = Math.max(0, midnight.getTime() - now.getTime());
  const hrs = Math.floor(diffMs / 3_600_000);
  const mins = Math.floor((diffMs % 3_600_000) / 60_000);
  return `${hrs}h ${String(mins).padStart(2, "0")}m left today`;
}

export function TodaysCharmCloche() {
  const { soundEnabled, toggleSound, triggerChime, addToCart } =
    useSanctuary();

  const [isLifted, setIsLifted] = useState(false);
  const [rippleActive, setRippleActive] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [showSoundBadge, setShowSoundBadge] = useState(false);
  const [countdown, setCountdown] = useState("14h 28m left today");

  const dailyProduct = getProductBySlug("astral-dragonfly-pin")!;

  useEffect(() => {
    const initTimer = window.setTimeout(() => {
      setCountdown(getCountdownLabel());
    }, 0);
    const id = window.setInterval(() => {
      setCountdown(getCountdownLabel());
    }, 30_000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, []);

  const triggerVisualRipples = () => {
    setRippleActive(true);
    window.setTimeout(() => setRippleActive(false), 1600);
  };

  const handleToggleCloche = () => {
    setIsLifted((prev) => {
      const next = !prev;
      if (next) {
        triggerChime();
        triggerVisualRipples();
      }
      return next;
    });
  };

  const handleSoundToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const willEnable = !soundEnabled;
    toggleSound();
    if (willEnable) {
      triggerVisualRipples();
      setShowSoundBadge(true);
      window.setTimeout(() => setShowSoundBadge(false), 2600);
    } else {
      setShowSoundBadge(false);
    }
  };

  const handleClaim = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerChime();
    triggerVisualRipples();
    launchStardustBurst(e.clientX, e.clientY);
    addToCart({
      slug: dailyProduct.slug,
      name: dailyProduct.name,
      subtitle: dailyProduct.subtitle,
      image: dailyProduct.image,
      price: dailyProduct.price,
      material: dailyProduct.materialOptions?.[0],
      size: dailyProduct.sizeOptions?.[0],
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <section
      aria-labelledby="todays-charm-heading"
      className="flex flex-col gap-5"
    >
      <div className="flex flex-col text-center items-center">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-sans">
          L&apos;Amulette du Jour
        </span>
        <h2
          id="todays-charm-heading"
          className="font-serif text-3xl sm:text-4xl text-primary mt-1 font-normal"
        >
          Today&apos;s Charm
        </h2>
        <p className="font-serif italic text-sm text-on-surface-variant mt-0.5">
          Revealed at dawn beneath the starlight cloche
        </p>
      </div>

      <div className="glass-card rounded-3xl p-5 sm:p-8 ethereal-halo relative overflow-hidden max-w-4xl mx-auto w-full">
        {/* Top Control Bar: Vault badge & Fairy Chimes toggle */}
        <div className="w-full flex items-center justify-between mb-6 gap-2">
          <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-secondary tracking-[0.16em] uppercase font-medium">
            <Clock className="w-3.5 h-3.5 text-champagne animate-pulse" />
            <span>Dawn Relic Vault</span>
          </div>

          <button
            type="button"
            aria-label="Toggle Fairy Sound Melody"
            onClick={handleSoundToggle}
            className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low hover:bg-secondary-container/50 border border-outline-variant/40 text-primary transition-all duration-300 shadow-xs active:scale-95 ${
              !soundEnabled ? "opacity-65" : ""
            }`}
          >
            <span className="relative flex h-2 w-2">
              {soundEnabled && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-champagne opacity-75" />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  soundEnabled ? "bg-champagne" : "bg-outline-variant"
                }`}
              />
            </span>
            {soundEnabled ? (
              <Music className="w-3.5 h-3.5 text-secondary transition-transform group-hover:rotate-12" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-outline" />
            )}
            <span className="text-[10px] uppercase tracking-wider font-medium">
              {soundEnabled ? "Fairy Chimes: On" : "Fairy Chimes: Muted"}
            </span>
          </button>
        </div>

        {/* Desktop 2-col / Mobile 1-col layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Interactive Glass Cloche Dome */}
          <div className="relative flex flex-col items-center pt-2">
            {/* Soundwave Ripple Rings */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-champagne/40 pointer-events-none transition-opacity duration-500 ${
                rippleActive ? "opacity-100 animate-ripple" : "opacity-0"
              }`}
            />
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-primary-fixed-dim/50 pointer-events-none transition-opacity duration-700 ${
                rippleActive ? "opacity-100 animate-ripple" : "opacity-0"
              }`}
              style={{ animationDelay: "180ms" }}
            />

            {/* Floating Sparkles */}
            <span className="absolute -top-1 left-8 text-champagne animate-sparkle pointer-events-none text-xs">
              ✦
            </span>
            <span
              className="absolute top-10 right-8 text-primary-fixed-dim animate-sparkle pointer-events-none text-sm"
              style={{ animationDelay: "0.8s" }}
            >
              ✧
            </span>
            <span
              className="absolute bottom-16 left-6 text-champagne animate-sparkle pointer-events-none text-xs"
              style={{ animationDelay: "1.4s" }}
            >
              ✦
            </span>

            {/* Ambient Halo */}
            <div
              className={`absolute top-2 w-48 h-48 bg-secondary-container/45 rounded-full blur-2xl pointer-events-none transition-all duration-700 ${
                isLifted ? "opacity-100 scale-125" : "opacity-55 scale-100"
              }`}
            />

            {/* Cloche Dome */}
            <button
              type="button"
              onClick={handleToggleCloche}
              title="Tap to lift glass cloche and hear celestial chimes"
              className={`relative w-56 h-72 rounded-t-full rounded-b-xl border-2 border-outline-variant/35 bg-gradient-to-b from-surface-container-lowest/80 via-surface-container-lowest/45 to-surface-container-low/75 backdrop-blur-md flex flex-col items-center justify-center p-3 transition-all duration-700 ease-out overflow-hidden cursor-pointer select-none group ${
                isLifted
                  ? "-translate-y-6 scale-[1.03] shadow-[0_24px_48px_-8px_rgba(200,173,141,0.45)]"
                  : "shadow-[0_12px_28px_-6px_rgba(200,173,141,0.25)]"
              }`}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full border border-outline-variant/40 bg-surface-container-lowest shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Star className="w-3.5 h-3.5 text-champagne fill-champagne/40" />
              </div>
              <div className="absolute inset-2 rounded-t-full border border-white/60 pointer-events-none" />

              <div className="relative w-36 h-36 rounded-full overflow-hidden shadow-[0_8px_20px_-4px_rgba(200,173,141,0.25)] bg-surface-container-low">
                <Image
                  src={dailyProduct.image}
                  alt={dailyProduct.name}
                  fill
                  sizes="144px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="mt-3 flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-surface-container-lowest/90 border border-outline-variant/25 shadow-xs">
                <Clock className="w-3 h-3 text-secondary animate-pulse" />
                <span className="text-[9px] text-secondary tracking-widest uppercase font-medium">
                  {countdown}
                </span>
              </div>

              <div className="mt-2 opacity-75 text-[9px] text-secondary uppercase tracking-widest flex items-center gap-1">
                <MousePointerClick className="w-3 h-3" />
                <span>{isLifted ? "Cloche Lifted" : "Tap Dome"}</span>
              </div>
            </button>

            {/* Pedestal Base */}
            <div className="w-64 h-3 bg-gradient-to-r from-outline-variant/20 via-primary-container/45 to-outline-variant/20 rounded-full shadow-[0_4px_12px_rgba(96,73,50,0.16)] -mt-1 z-10" />
            <div className="w-72 h-1.5 bg-outline-variant/30 rounded-full -mt-0.5" />
          </div>

          {/* Relic Details & Blessing */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="text-[10px] text-secondary uppercase tracking-[0.2em] bg-secondary-container/45 px-3 py-0.5 rounded-full font-medium">
                {dailyProduct.categoryLabel}
              </span>
              {showSoundBadge && (
                <span className="text-[10px] text-primary uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-surface-container border border-champagne/40">
                  ✨ Chimes Active
                </span>
              )}
            </div>

            <Link
              href={`/product/${dailyProduct.slug}`}
              className="hover:underline mt-2"
            >
              <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal">
                {dailyProduct.name}
              </h3>
            </Link>

            <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
              {dailyProduct.description}
            </p>

            {/* Secret Blessing Parchment */}
            <div
              className={`mt-3.5 w-full px-4 py-2.5 rounded-xl border transition-all duration-500 text-xs italic ${
                isLifted
                  ? "bg-blush/60 border-champagne/45 text-primary shadow-xs"
                  : "bg-surface-container-low/90 border-outline-variant/25 text-on-surface-variant"
              }`}
            >
              {dailyProduct.blessing}
            </div>

            {/* Price & Lift Cloche Trigger */}
            <div className="mt-4 flex items-center justify-between w-full">
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-secondary uppercase tracking-wider">
                  Sanctuary Price
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-2xl text-primary font-semibold">
                    {formatINR(dailyProduct.price)}
                  </span>
                  {dailyProduct.originalPrice && (
                    <span className="text-xs text-outline line-through">
                      {formatINR(dailyProduct.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleToggleCloche}
                className="px-4 py-2 rounded-full bg-surface-container hover:bg-secondary-container text-primary text-[11px] tracking-[0.16em] uppercase font-medium flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span>{isLifted ? "Lower Cloche" : "Lift Cloche"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleClaim}
              className={`mt-4 w-full h-12 rounded-full font-medium text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2 shadow-[0_12px_24px_-6px_rgba(122,97,72,0.3)] active:scale-95 transition-all ${
                justAdded
                  ? "bg-secondary text-on-secondary"
                  : "bg-primary-container text-on-primary hover:bg-primary"
              }`}
            >
              {justAdded ? (
                <>
                  <span>Added to Sanctuary ✨</span>
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Add Today&apos;s Charm to Sanctuary</span>
                  <Heart className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
