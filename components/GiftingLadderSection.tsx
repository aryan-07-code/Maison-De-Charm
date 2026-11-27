"use client";

import React from "react";
import { Check, Gift, Plus, Sparkles } from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, GIFT_TIERS } from "@/lib/catalog";

export function GiftingLadderSection() {
  const {
    cartSubtotal,
    unlockedTiers,
    nextTier,
    amountToNextTier,
    ladderProgressPercent,
    openCart,
  } = useSanctuary();

  const highestTier =
    unlockedTiers.length > 0
      ? unlockedTiers[unlockedTiers.length - 1].tierNumber
      : 0;

  return (
    <section aria-labelledby="gifting-ladder-heading" className="max-w-3xl mx-auto w-full">
      <div className="glass-card rounded-3xl p-5 sm:p-8 border border-champagne/40 relative overflow-hidden ethereal-halo">
        <div className="text-center mb-6">
          <div className="w-10 h-10 rounded-full bg-champagne/20 text-champagne mx-auto flex items-center justify-center mb-2.5">
            <Gift className="w-5 h-5 text-primary" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-sans">
            Fairytale Tier Privileges
          </span>
          <h2
            id="gifting-ladder-heading"
            className="font-serif text-3xl text-primary mt-1 font-normal"
          >
            The Celestial Gifting Ladder
          </h2>
          <p className="font-serif italic text-sm text-on-surface-variant mt-1">
            Unlock enchanted complimentary gifts as you curate your basket
          </p>
        </div>

        {/* Live Basket Progress Bar */}
        <div className="bg-sand/45 rounded-2xl p-4 mb-5 border border-champagne/25">
          <div className="flex justify-between items-center text-xs font-sans mb-2">
            <span className="text-primary font-medium">
              Your Dream Basket:{" "}
              <strong className="font-semibold">
                {formatINR(cartSubtotal)}
              </strong>
            </span>
            <span className="text-secondary font-medium">
              {highestTier === 0
                ? "Tier 1 at ₹999 ✦"
                : highestTier === 3
                ? "All Tiers Crowned ✦"
                : `Tier ${highestTier} Unlocked ✦`}
            </span>
          </div>

          <div className="w-full bg-milky h-2.5 rounded-full overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-champagne to-primary h-full rounded-full transition-all duration-700"
              style={{ width: `${Math.max(4, ladderProgressPercent)}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
            <p className="text-[11px] text-on-surface-variant font-serif italic">
              {nextTier
                ? `Add ${formatINR(amountToNextTier)} for free ${nextTier.title}`
                : "Every complimentary fairytale keepsake is unlocked in your sanctuary."}
            </p>
            <button
              type="button"
              onClick={openCart}
              className="text-[10px] uppercase tracking-widest text-primary font-medium hover:underline whitespace-nowrap shrink-0"
            >
              View Bag →
            </button>
          </div>
        </div>

        {/* Tiers List */}
        <div className="space-y-3">
          {GIFT_TIERS.map((tier) => {
            const unlocked = cartSubtotal >= tier.threshold;
            return (
              <div
                key={tier.id}
                className={`p-3.5 rounded-2xl flex items-center gap-3.5 transition-all ${
                  unlocked
                    ? "bg-milky border border-champagne/45 shadow-xs"
                    : "bg-milky/65 border border-champagne/20"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center ${
                    unlocked
                      ? "bg-primary-container text-on-primary"
                      : "bg-sand/55 text-champagne"
                  }`}
                >
                  {unlocked ? (
                    <Check className="w-4 h-4" />
                  ) : tier.tierNumber === 1 ? (
                    <Plus className="w-4 h-4 text-primary" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-champagne" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-sm sm:text-base font-medium text-primary leading-snug">
                      {tier.title}
                    </h3>
                    <span className="text-xs font-semibold text-primary shrink-0 tabular-nums">
                      {formatINR(tier.threshold)}+
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-snug mt-0.5">
                    {tier.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
