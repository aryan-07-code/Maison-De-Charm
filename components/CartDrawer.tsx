"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Cookie,
  Feather,
  Gift,
  Lock,
  LockOpen,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Verified,
  Wand2,
  X,
} from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, GIFT_TIERS, GiftTier, PRODUCTS } from "@/lib/catalog";

export function CartDrawer() {
  const {
    isCartOpen,
    closeCart,
    cartItems,
    cartCount,
    cartSubtotal,
    unlockedTiers,
    nextTier,
    amountToNextTier,
    ladderProgressPercent,
    freeShippingUnlocked,
    amountToFreeShipping,
    waxSealEnabled,
    setWaxSealEnabled,
    waxSealMessage,
    setWaxSealMessage,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    loadSampleBasket,
    showToast,
  } = useSanctuary();

  const [activeTierInfo, setActiveTierInfo] = useState<GiftTier | null>(null);

  if (!isCartOpen) return null;

  const quickCharmProduct =
    PRODUCTS.find((p) => p.slug === "gilded-spine-charm") ?? PRODUCTS[3];

  const handleQuickAddNudge = (e: React.MouseEvent<HTMLButtonElement>) => {
    launchStardustBurst(e.clientX, e.clientY);
    addToCart({
      slug: quickCharmProduct.slug,
      name: quickCharmProduct.name,
      subtitle: quickCharmProduct.subtitle,
      image: quickCharmProduct.image,
      price: quickCharmProduct.price,
      material: quickCharmProduct.materialOptions?.[0],
      size: quickCharmProduct.sizeOptions?.[0],
    });
  };

  const highestTierNumber =
    unlockedTiers.length > 0
      ? unlockedTiers[unlockedTiers.length - 1].tierNumber
      : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Fairytale Sanctuary Cart"
      className="fixed inset-0 z-[70] flex flex-col justify-end md:flex-row md:justify-end bg-inverse-surface/45 backdrop-blur-md transition-opacity"
    >
      {/* Backdrop click */}
      <div className="flex-1" onClick={closeCart} />

      {/* Drawer Shell Panel */}
      <div className="relative w-full md:w-[460px] max-h-[90vh] md:max-h-full md:h-full flex flex-col bg-surface-container-lowest rounded-t-[2.25rem] md:rounded-t-none md:rounded-l-[2.25rem] shadow-[0_-12px_44px_rgba(200,173,141,0.3)] overflow-hidden">
        {/* Top Decorative Pull Pill (Mobile) */}
        <div className="w-full pt-3 pb-1 flex flex-col items-center justify-center relative md:hidden">
          <div className="w-12 h-1 rounded-full bg-outline-variant/60" />
          <div className="absolute top-0 inset-x-12 h-1 bg-gradient-to-r from-transparent via-secondary-container to-transparent opacity-70" />
        </div>

        {/* Drawer Header */}
        <div className="px-5 py-3.5 flex items-center justify-between border-b border-champagne/15 bg-surface-container-lowest">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-2xl text-primary tracking-tight">
                Your Fairytale Sanctuary
              </h2>
              <Sparkles className="w-4 h-4 text-champagne animate-pulse" />
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container">
                {cartCount + unlockedTiers.length}{" "}
                {cartCount + unlockedTiers.length === 1
                  ? "Bespoke Keepsake"
                  : "Bespoke Keepsakes"}
              </span>
              <span className="text-[10px] text-secondary uppercase tracking-[0.2em]">
                • Atelier Paris
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close Cart Sanctuary"
            onClick={closeCart}
            className="w-9 h-9 rounded-full bg-surface-container-low text-primary flex items-center justify-center hover:bg-surface-container transition-all shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Cart Core */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 flex flex-col gap-5">
          {/* FAIRY GIFT PATH: Gamified Tier Sanctuary */}
          <section className="shrink-0 relative w-full p-4 bg-gradient-to-b from-surface-container-low via-surface-container to-surface-container-low rounded-2xl border border-champagne/25 shadow-[0_8px_24px_-6px_rgba(200,173,141,0.22)] overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-secondary-container/40 blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between mb-2.5 relative z-10">
              <div className="flex items-center gap-1.5">
                <Wand2 className="w-4 h-4 text-champagne" />
                <h3 className="font-serif text-lg text-primary font-medium">
                  Fairy Gift Path
                </h3>
              </div>
              <span className="text-[10px] text-secondary px-2.5 py-0.5 rounded-full bg-surface-container-lowest shadow-sm uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-ping" />
                {highestTierNumber === 0
                  ? "Tier 1 Awaits"
                  : highestTierNumber === 3
                  ? "All 3 Tiers Crowned ✨"
                  : `Tier ${highestTierNumber} Crowned`}
              </span>
            </div>

            {/* Dynamic Milestone Nudge Banner */}
            <div className="relative z-10 w-full py-2 px-3 rounded-xl bg-surface-container-lowest/85 backdrop-blur-sm shadow-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Gift className="w-4 h-4 text-primary shrink-0" />
                <p className="text-xs text-on-surface truncate">
                  {nextTier ? (
                    <>
                      Add{" "}
                      <span className="font-semibold text-primary">
                        {formatINR(amountToNextTier)}
                      </span>{" "}
                      to unlock{" "}
                      <span className="text-primary font-medium">
                        {nextTier.shortTitle}
                      </span>
                      ! ✨
                    </>
                  ) : (
                    <span className="text-primary font-medium">
                      🎉 Every Fairy Gift Tier is crowned in your sanctuary!
                    </span>
                  )}
                </p>
              </div>
              {nextTier && (
                <button
                  type="button"
                  onClick={handleQuickAddNudge}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-primary-container text-on-primary text-[10px] font-medium uppercase tracking-wider hover:opacity-95 active:scale-95 transition-all"
                >
                  +₹499 Charm
                </button>
              )}
            </div>

            {/* Interactive 3-Node Track */}
            <div className="relative mt-4 mb-1 px-2 pt-5 pb-1">
              <div className="absolute left-6 right-6 top-9 h-1.5 bg-surface-variant rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-fixed via-champagne to-primary transition-all duration-700 rounded-full"
                  style={{ width: `${Math.max(6, ladderProgressPercent)}%` }}
                />
              </div>

              <div className="relative z-10 flex justify-between items-start text-center">
                {GIFT_TIERS.map((tier) => {
                  const unlocked = cartSubtotal >= tier.threshold;
                  const isNext = nextTier?.id === tier.id;
                  const remaining = Math.max(0, tier.threshold - cartSubtotal);

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() =>
                        setActiveTierInfo(
                          activeTierInfo?.id === tier.id ? null : tier
                        )
                      }
                      className={`flex flex-col items-center group cursor-pointer transition-opacity ${
                        unlocked || isNext ? "opacity-100" : "opacity-65"
                      }`}
                    >
                      <div className="relative flex items-center justify-center">
                        {isNext && (
                          <div className="absolute -inset-1.5 rounded-full bg-primary-fixed/60 animate-ping opacity-60" />
                        )}
                        <div
                          className={`relative w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-colors ${
                            unlocked
                              ? "bg-primary text-on-primary"
                              : isNext
                              ? "bg-surface-container-lowest text-primary ring-2 ring-champagne/60"
                              : "bg-surface-variant text-tertiary"
                          }`}
                        >
                          {unlocked ? (
                            <Check className="w-4 h-4" />
                          ) : tier.id === "jar" ? (
                            <Cookie className="w-4 h-4" />
                          ) : tier.id === "pouch" ? (
                            <Sparkles className="w-4 h-4" />
                          ) : (
                            <Lock className="w-3.5 h-3.5" />
                          )}
                        </div>
                        {(unlocked || isNext) && (
                          <span
                            className={`absolute -top-5 px-1.5 py-0.5 rounded-full text-[8px] uppercase tracking-wider shadow-xs whitespace-nowrap ${
                              unlocked
                                ? "bg-primary text-on-primary"
                                : "bg-secondary-container text-on-secondary-container"
                            }`}
                          >
                            {unlocked
                              ? "Unlocked ✨"
                              : `-${formatINR(remaining)}`}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-primary mt-2 font-medium">
                        {tier.shortTitle}
                      </span>
                      <span className="text-[10px] text-secondary">
                        {formatINR(tier.threshold)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {activeTierInfo && (
              <div className="mt-3 p-3 rounded-xl bg-surface-container-lowest/90 border border-champagne/30 flex items-start justify-between gap-2 text-left">
                <div>
                  <p className="font-serif text-sm font-medium text-primary">
                    Tier {activeTierInfo.tierNumber}: {activeTierInfo.title} (
                    {formatINR(activeTierInfo.threshold)}+)
                  </p>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 leading-relaxed">
                    {activeTierInfo.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTierInfo(null)}
                  className="text-outline hover:text-primary"
                  aria-label="Close tier detail"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </section>

          {/* CART ITEMS */}
          {cartItems.length === 0 ? (
            <div className="rounded-2xl bg-surface-container-low/70 border border-champagne/25 p-6 text-center flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest border border-champagne/30 flex items-center justify-center text-champagne shadow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-primary">
                  Your sanctuary basket awaits
                </h3>
                <p className="text-xs text-on-surface-variant mt-1 max-w-xs mx-auto leading-relaxed">
                  Explore handcrafted charms, design a bespoke velvet bag, or
                  preview our signature Dream Basket.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={loadSampleBasket}
                  className="px-4 py-2 rounded-full bg-primary-container text-on-primary text-[11px] uppercase tracking-wider font-medium shadow-sm hover:opacity-95 transition-opacity"
                >
                  Curate Dream Basket ✨
                </button>
                <Link
                  href="/charms"
                  onClick={closeCart}
                  className="px-4 py-2 rounded-full bg-surface-container-lowest border border-champagne/40 text-primary text-[11px] uppercase tracking-wider font-medium"
                >
                  Browse Charms
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.16em] text-secondary font-medium">
                  Enchanted Keepsakes in Bag
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-[11px] text-outline hover:text-primary transition-colors"
                >
                  Clear All
                </button>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="relative p-3 rounded-2xl bg-surface-container-low flex gap-3 items-center shadow-xs border border-champagne/15"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCart}
                    className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-surface-variant"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeCart}
                        className="font-serif text-base font-medium text-primary truncate leading-tight hover:underline"
                      >
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => removeFromCart(item.id)}
                        className="text-outline hover:text-error transition-colors p-0.5 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                      {item.material || item.size
                        ? [item.material, item.size].filter(Boolean).join(" • ")
                        : item.subtitle}
                    </p>

                    {item.bespokeCharms && item.bespokeCharms.length > 0 && (
                      <p className="text-[10px] text-secondary mt-0.5 truncate">
                        Pinned: {item.bespokeCharms.join(", ")}
                      </p>
                    )}

                    {item.inscription && (
                      <p className="text-[10px] italic text-primary/80 mt-0.5 truncate">
                        “{item.inscription}”
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-serif text-base font-semibold text-primary">
                        {formatINR(item.price * item.quantity)}
                      </span>

                      <div className="flex items-center bg-surface-container-lowest rounded-full px-1.5 py-0.5 shadow-xs gap-2 border border-champagne/20">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-5 h-5 rounded-full flex items-center justify-center text-secondary hover:text-primary active:scale-90 transition-transform"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs text-primary font-medium w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-5 h-5 rounded-full flex items-center justify-center text-secondary hover:text-primary active:scale-90 transition-transform"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Complimentary Unlocked Fairy Gifts */}
              {unlockedTiers.map((gift) => (
                <div
                  key={gift.id}
                  className="relative p-3 rounded-2xl bg-gradient-to-r from-surface-container-low to-secondary-container/35 border border-champagne/30 flex gap-3 items-center shadow-[0_4px_16px_rgba(200,173,141,0.18)]"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-surface-variant">
                    <Image
                      src={gift.image}
                      alt={gift.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[9px] uppercase tracking-wider font-medium mb-0.5">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>✦ Free Fairy Gift</span>
                    </div>
                    <h4 className="font-serif text-base font-medium text-primary truncate leading-tight">
                      {gift.title}
                    </h4>
                    <p className="text-xs text-secondary truncate">
                      Complimentary Keepsake Tier {gift.tierNumber}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-serif text-base text-secondary font-semibold">
                        ₹0
                      </span>
                      <span className="text-xs text-outline line-through">
                        {formatINR(gift.retailValue)}
                      </span>
                      <span className="text-[10px] text-secondary uppercase font-medium ml-auto">
                        1 Included
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* WAX-SEALED GIFT LETTER TOGGLE */}
          <div className="shrink-0 w-full p-3.5 rounded-2xl bg-surface-container-low border border-champagne/20 flex flex-col gap-2.5">
            <label
              htmlFor="cart-wax-seal-toggle"
              className="flex items-center justify-between gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
                  <Feather className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-base text-primary leading-tight">
                    Add Wax-Sealed Gift Letter
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    Calligraphy parchment on handmade cotton paper
                  </span>
                </div>
              </div>
              <input
                id="cart-wax-seal-toggle"
                name="waxSealEnabled"
                type="checkbox"
                checked={waxSealEnabled}
                onChange={(e) => {
                  setWaxSealEnabled(e.target.checked);
                  if (e.target.checked) {
                    showToast("Wax-sealed calligraphy letter included ✦");
                  }
                }}
                className="w-5 h-5 accent-[#7A6148] rounded cursor-pointer shrink-0"
              />
            </label>

            {waxSealEnabled && (
              <textarea
                id="cart-wax-seal-message"
                name="waxSealMessage"
                aria-label="Wax-sealed gift dedication message"
                rows={2}
                value={waxSealMessage}
                onChange={(e) => setWaxSealMessage(e.target.value.slice(0, 140))}
                placeholder="Write a whispered dedication for our Parisian calligrapher..."
                className="w-full rounded-xl bg-surface-container-lowest border border-champagne/30 px-3 py-2 text-xs text-primary placeholder:text-outline focus:outline-none focus:border-champagne resize-none"
              />
            )}
          </div>
        </div>

        {/* DRAWER STICKY FOOTER */}
        <div className="px-5 pt-3.5 pb-5 pb-safe bg-surface-container-lowest border-t border-champagne/15 shadow-[0_-8px_24px_rgba(200,173,141,0.12)] flex flex-col gap-2.5">
          <div className="flex flex-col gap-1 text-xs">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span>
                Subtotal of {cartCount}{" "}
                {cartCount === 1 ? "Piece" : "Pieces"}
              </span>
              <span className="text-primary font-semibold">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="flex items-center gap-1">
                Complimentary Fairy Gifting
                <Verified className="w-3.5 h-3.5 text-champagne" />
              </span>
              <span className="text-secondary uppercase tracking-wider text-[11px] font-medium">
                {unlockedTiers.length > 0 ? "Complimentary" : "At ₹999+"}
              </span>
            </div>
            <div className="flex justify-between items-center text-on-surface-variant">
              <span>Fairytale Delivery Sanctuary</span>
              <span className="text-primary font-medium">
                {cartSubtotal === 0
                  ? "Free ₹1,499+"
                  : freeShippingUnlocked
                  ? "Free Fairy Post"
                  : `₹99 (Free in ${formatINR(amountToFreeShipping)})`}
              </span>
            </div>
          </div>

          {cartItems.length > 0 ? (
            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full py-3.5 px-5 rounded-full bg-primary-container text-on-primary flex items-center justify-between shadow-[0_12px_28px_-6px_rgba(122,97,72,0.38)] hover:opacity-95 active:scale-[0.98] transition-all group"
            >
              <div className="flex items-center gap-2">
                <LockOpen className="w-4 h-4 text-primary-fixed group-hover:rotate-12 transition-transform" />
                <span className="text-xs tracking-[0.16em] uppercase font-medium">
                  Proceed to Atelier Checkout
                </span>
              </div>
              <span className="font-serif text-lg tracking-wide text-primary-fixed">
                {formatINR(cartSubtotal)}
              </span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={closeCart}
              className="w-full py-3.5 px-5 rounded-full bg-surface-container text-primary text-xs tracking-[0.16em] uppercase font-medium hover:bg-secondary-container transition-colors"
            >
              Continue Exploring the Salon
            </button>
          )}

          <div className="flex items-center justify-center gap-2 text-center text-outline text-[10px] pt-0.5">
            <span className="flex items-center gap-1">
              <Verified className="w-3 h-3" /> Handcrafted in Paris &amp; Kyoto
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Gift className="w-3 h-3" /> Wax-Sealed Keepsake
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
