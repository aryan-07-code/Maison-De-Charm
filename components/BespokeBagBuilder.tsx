"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Bookmark,
  Check,
  CheckCircle2,
  Circle,
  Gift,
  Palette,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import {
  BUILDER_CHARMS,
  BUILDER_VESSELS,
  formatINR,
  GIFT_TIERS,
} from "@/lib/catalog";

interface BespokeBagBuilderProps {
  initialVesselId?: string;
  initialCharmIds?: string[];
}

export function BespokeBagBuilder({
  initialVesselId,
  initialCharmIds,
}: BespokeBagBuilderProps) {
  const { addToCart, saveCreation, showToast } = useSanctuary();

  const [selectedVesselId, setSelectedVesselId] = useState<string>(() => {
    if (
      initialVesselId &&
      BUILDER_VESSELS.some((v) => v.id === initialVesselId)
    ) {
      return initialVesselId;
    }
    return BUILDER_VESSELS[0].id;
  });

  const [selectedCharmIds, setSelectedCharmIds] = useState<string[]>(() => {
    if (initialCharmIds && initialCharmIds.length > 0) {
      const valid = initialCharmIds.filter((id) =>
        BUILDER_CHARMS.some((c) => c.id === id)
      );
      if (valid.length > 0) return valid;
    }
    return ["gilded-spine", "celestial-strap"];
  });

  const [addedToBag, setAddedToBag] = useState(false);

  const activeVessel = useMemo(
    () =>
      BUILDER_VESSELS.find((v) => v.id === selectedVesselId) ??
      BUILDER_VESSELS[0],
    [selectedVesselId]
  );

  const activeCharms = useMemo(
    () => BUILDER_CHARMS.filter((c) => selectedCharmIds.includes(c.id)),
    [selectedCharmIds]
  );

  const totalPrice = useMemo(
    () =>
      activeVessel.price +
      activeCharms.reduce((sum, charm) => sum + charm.price, 0),
    [activeVessel, activeCharms]
  );

  const unlockedTier = useMemo(() => {
    const unlocked = GIFT_TIERS.filter((t) => totalPrice >= t.threshold);
    return unlocked[unlocked.length - 1] ?? null;
  }, [totalPrice]);

  const toggleCharm = (id: string) => {
    setSelectedCharmIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleShare = async () => {
    const params = new URLSearchParams({
      vessel: activeVessel.id,
      charms: selectedCharmIds.join(","),
    });
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/atelier?${params.toString()}`
        : `/atelier?${params.toString()}`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Clipboard may be restricted
    }
    showToast("Fairytale link copied to clipboard & parchment! ✦");
  };

  const handleSave = () => {
    saveCreation({
      vesselId: activeVessel.id,
      vesselName: activeVessel.name,
      charmIds: selectedCharmIds,
      charmNames: activeCharms.map((c) => c.name),
      totalPrice,
      image: activeVessel.image,
    });
  };

  const handleAddBespokeToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    launchStardustBurst(e.clientX, e.clientY);
    addToCart({
      slug: activeVessel.slug,
      name: `Bespoke ${activeVessel.name}`,
      subtitle: `${activeCharms.length} Pinned Charms • Hand-assembled`,
      image: activeVessel.image,
      price: totalPrice,
      material: "Bespoke Atelier Assembly",
      size: `${activeCharms.length} Charms Affixed`,
      bespokeCharms: activeCharms.map((c) => c.name),
    });
    setAddedToBag(true);
    window.setTimeout(() => setAddedToBag(false), 2200);
  };

  return (
    <section
      id="bespoke-atelier-section"
      aria-labelledby="builder-heading"
      className="flex flex-col gap-5 scroll-mt-24"
    >
      <div className="flex flex-col text-center items-center">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-sans">
          Bespoke Atelier Builder
        </span>
        <h2
          id="builder-heading"
          className="font-serif text-3xl sm:text-4xl text-primary mt-1 font-normal"
        >
          Design Your Charm Bag
        </h2>
        <p className="font-serif italic text-sm text-on-surface-variant mt-0.5">
          Craft your bespoke talisman vessel in real time
        </p>
      </div>

      <div className="glass-card rounded-3xl p-5 sm:p-8 ethereal-halo max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Real-Time Bag Sanctuary Arched Preview */}
        <div className="lg:col-span-6 relative w-full aspect-[4/3] sm:aspect-[5/4] rounded-t-full rounded-b-2xl overflow-hidden bg-gradient-to-b from-surface-container-low to-secondary-container/25 border border-outline-variant/35 flex items-center justify-center p-3 shadow-inner">
          <div className="relative w-full h-full rounded-t-full rounded-b-xl overflow-hidden">
            <Image
              src={activeVessel.image}
              alt={activeVessel.name}
              fill
              sizes="(max-width: 1024px) 92vw, 480px"
              className="object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Top Vessel Pill (centered safely below arch peak so curve never clips) */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-surface-container-lowest/92 backdrop-blur-md px-3.5 py-1.5 rounded-full text-secondary shadow-sm flex items-center gap-1.5 border border-champagne/30 whitespace-nowrap z-10">
            <Palette className="w-3.5 h-3.5 text-champagne" />
            <span className="text-[10px] uppercase tracking-widest font-medium text-primary">
              {activeVessel.name}
            </span>
          </div>

          {/* Floating Pinned Charm Medallions */}
          {activeCharms.map((charm) => (
            <div
              key={charm.id}
              title={charm.name}
              style={{
                top: charm.pinPosition.top,
                left: charm.pinPosition.left,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-surface-container-lowest/95 shadow-[0_6px_18px_rgba(96,73,50,0.28)] border-2 border-white p-0.5 transition-all duration-300 animate-in fade-in zoom-in-75"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src={charm.image}
                  alt={charm.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
            </div>
          ))}

          {/* Bottom Affixed Count Pill */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-surface-container-lowest/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm border border-champagne/30 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
            <span className="text-[10px] text-primary uppercase tracking-widest font-medium">
              {activeCharms.length}{" "}
              {activeCharms.length === 1 ? "Charm Affixed" : "Charms Affixed"}
            </span>
          </div>
        </div>

        {/* Right: Step-by-Step Controls */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* Step 1: Vessel Selection */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-secondary uppercase tracking-[0.2em] font-medium">
                Step 1 · Choose Your Vessel
              </span>
              <span className="text-xs text-on-surface-variant font-medium">
                Base: {formatINR(activeVessel.price)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
              {BUILDER_VESSELS.map((vessel) => {
                const selected = vessel.id === activeVessel.id;
                return (
                  <button
                    key={vessel.id}
                    type="button"
                    onClick={() => setSelectedVesselId(vessel.id)}
                    className={`flex flex-col items-center gap-1.5 p-2.5 rounded-2xl text-center transition-all ${
                      selected
                        ? "bg-secondary-container/55 border-2 border-primary/45 shadow-sm"
                        : "bg-surface-container border border-outline-variant/25 hover:border-champagne/60"
                    }`}
                  >
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border border-outline-variant/30 shadow-xs">
                      <Image
                        src={vessel.image}
                        alt={vessel.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <span className="text-[10px] text-primary leading-tight font-medium">
                      {vessel.shortName}
                    </span>
                    <span className="text-[9px] text-secondary">
                      {formatINR(vessel.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Affix Bespoke Charms */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-secondary uppercase tracking-[0.2em] font-medium">
                Step 2 · Affix Bespoke Charms
              </span>
              <span className="text-[10px] text-secondary">
                Tap to pin or detach
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {BUILDER_CHARMS.map((charm) => {
                const selected = selectedCharmIds.includes(charm.id);
                return (
                  <button
                    key={charm.id}
                    type="button"
                    onClick={() => toggleCharm(charm.id)}
                    className={`flex items-center gap-2 p-2.5 rounded-2xl text-left transition-all ${
                      selected
                        ? "bg-surface-container-low border border-primary/45 shadow-xs"
                        : "bg-surface-container-low/60 border border-outline-variant/25 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-outline-variant/30 shrink-0">
                      <Image
                        src={charm.image}
                        alt={charm.name}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="text-xs text-primary truncate font-medium">
                        {charm.name}
                      </span>
                      <span className="text-[10px] text-secondary">
                        +{formatINR(charm.price)}
                      </span>
                    </div>
                    {selected ? (
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-outline-variant shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Running Subtotal Calculation */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container/70 border border-outline-variant/25">
            <div className="flex flex-col">
              <span className="text-[9px] text-secondary uppercase tracking-widest">
                Bespoke Talisman Total
              </span>
              <span className="font-serif text-2xl text-primary font-semibold">
                {formatINR(totalPrice)}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-on-surface-variant bg-surface-container-lowest px-3 py-1.5 rounded-full border border-champagne/25">
              <Gift className="w-3.5 h-3.5 text-champagne" />
              <span>
                {unlockedTier
                  ? `Tier ${unlockedTier.tierNumber} Unlocked!`
                  : "Near Tier 1"}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5">
            <div className="grid grid-cols-5 gap-2">
              <button
                type="button"
                onClick={handleShare}
                className="col-span-4 h-11 rounded-full bg-surface-container text-primary text-xs tracking-[0.16em] uppercase font-medium flex items-center justify-center gap-1.5 hover:bg-secondary-container transition-colors shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span>Share My Creation ✦</span>
              </button>
              <button
                type="button"
                aria-label="Save Creation to Keepsakes"
                onClick={handleSave}
                className="col-span-1 h-11 rounded-full bg-surface-container-lowest border border-champagne/35 text-primary flex items-center justify-center hover:bg-blush transition-colors"
                title="Save to Keepsakes"
              >
                <Bookmark className="w-4 h-4 text-champagne" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddBespokeToCart}
              className={`w-full h-12 rounded-full text-xs tracking-[0.18em] uppercase font-medium flex items-center justify-center gap-2 shadow-[0_12px_24px_-6px_rgba(122,97,72,0.32)] active:scale-95 transition-all ${
                addedToBag
                  ? "bg-secondary text-on-secondary"
                  : "bg-primary-container text-on-primary hover:bg-primary"
              }`}
            >
              {addedToBag ? (
                <>
                  <span>Bespoke Bag Added ✦</span>
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Add Bespoke Bag to Cart</span>
                  <ShoppingBag className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
