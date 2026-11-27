"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  Feather,
  Gift,
  Heart,
  Lock,
  Minus,
  Plus,
  Sparkles,
  Star,
  Verified,
  Wand2,
  Wrench,
} from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, GIFT_TIERS, Product } from "@/lib/catalog";

interface ProductDetailClientProps {
  product: Product;
  companions: Product[];
}

export function ProductDetailClient({
  product,
  companions,
}: ProductDetailClientProps) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    cartSubtotal,
    nextTier,
    amountToNextTier,
    ladderProgressPercent,
  } = useSanctuary();

  const materials = product.materialOptions ?? ["Brushed Brass"];
  const sizes = product.sizeOptions ?? ["Standard"];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedMaterial, setSelectedMaterial] = useState(materials[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[Math.min(1, sizes.length - 1)] ?? sizes[0]);
  const [inscription, setInscription] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [clippedSlugs, setClippedSlugs] = useState<string[]>([]);

  const wishlisted = isWishlisted(product.slug);
  const activeImage = product.gallery[activeImageIdx] ?? product.image;
  const lineTotal = product.price * quantity;

  const unlockedForItem = GIFT_TIERS.filter((t) => lineTotal >= t.threshold);
  const itemTier = unlockedForItem[unlockedForItem.length - 1] ?? null;

  const handleAddMain = (e: React.MouseEvent<HTMLButtonElement>) => {
    launchStardustBurst(e.clientX, e.clientY);
    addToCart({
      slug: product.slug,
      name: product.name,
      subtitle: product.subtitle,
      image: product.image,
      price: product.price,
      quantity,
      material: selectedMaterial,
      size: selectedSize,
      inscription: inscription.trim() || undefined,
    });
  };

  const handleClipCompanion = (
    e: React.MouseEvent<HTMLButtonElement>,
    comp: Product
  ) => {
    launchStardustBurst(e.clientX, e.clientY);
    addToCart({
      slug: comp.slug,
      name: comp.name,
      subtitle: comp.subtitle,
      image: comp.image,
      price: comp.price,
      material: comp.materialOptions?.[0],
      size: comp.sizeOptions?.[0],
    });
    setClippedSlugs((prev) =>
      prev.includes(comp.slug) ? prev : [...prev, comp.slug]
    );
  };

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-5 pb-12 space-y-10">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-on-surface-variant text-[11px] uppercase tracking-widest"
      >
        <Link href="/" className="hover:text-primary transition-colors">
          Maison
        </Link>
        <span className="text-outline-variant text-[9px]">/</span>
        <Link href="/charms" className="hover:text-primary transition-colors">
          {product.categoryLabel}
        </Link>
        <span className="text-outline-variant text-[9px]">/</span>
        <span className="text-primary font-medium truncate">
          {product.name}
        </span>
      </nav>

      {/* Main 2-Column Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Cathedral Arch Showcase & Gallery */}
        <section className="lg:col-span-6 flex flex-col space-y-4">
          <div className="relative w-full rounded-t-[7rem] rounded-b-2xl overflow-hidden bg-surface-container-low shadow-[0_16px_36px_-8px_rgba(200,173,141,0.22)]">
            <div className="absolute inset-0 bg-gradient-to-b from-surface-bright/65 via-transparent to-primary/10 pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-7 sm:top-8 inset-x-7 sm:inset-x-9 flex justify-between items-center z-10 gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span className="text-[10px] uppercase text-secondary tracking-widest font-medium">
                  {product.badge ?? "Handcrafted Run"}
                </span>
              </div>
              {product.vaultCount && (
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-surface-container-lowest/85 backdrop-blur-md shadow-sm">
                  <Lock className="w-3 h-3 text-primary" />
                  <span className="text-[10px] uppercase text-primary tracking-widest font-medium">
                    {product.vaultCount} in Vault
                  </span>
                </div>
              )}
            </div>

            {/* Main Arched Image */}
            <div className="relative aspect-[4/5] w-full p-3">
              <div className="relative w-full h-full rounded-t-[6.5rem] rounded-b-xl overflow-hidden bg-sand/30">
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 94vw, 520px"
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Wishlist Heart Button */}
            <button
              type="button"
              aria-label="Whisper to Keepsakes"
              onClick={() => toggleWishlist(product.slug, product.name)}
              className="absolute bottom-5 right-5 z-10 w-11 h-11 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:scale-105 active:scale-95 transition-transform"
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlisted ? "fill-primary text-primary" : ""
                }`}
              />
            </button>
          </div>

          {/* Thumbnails */}
          {product.gallery.length > 1 && (
            <div className="flex items-center gap-2.5 overflow-x-auto py-1 px-0.5 no-scrollbar">
              {product.gallery.map((img, idx) => {
                const selected = idx === activeImageIdx;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View gallery angle ${idx + 1}`}
                    className={`relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden p-0.5 transition-all duration-300 ${
                      selected
                        ? "bg-secondary-container ring-2 ring-champagne scale-105 shadow-sm"
                        : "bg-surface-container-low opacity-70 hover:opacity-100"
                    }`}
                  >
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <Image
                        src={img}
                        alt={`${product.name} angle ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Right: Details, Customizer, Add to Cart & Accordions */}
        <section className="lg:col-span-6 flex flex-col space-y-6">
          {/* Header Info */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-champagne fill-champagne/40" />
              <span className="text-[10px] text-secondary uppercase tracking-[0.24em] font-medium">
                {product.categoryLabel}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl text-on-surface leading-tight font-normal">
              {product.name}
            </h1>

            <p className="font-serif text-xl sm:text-2xl text-secondary italic leading-snug">
              {product.subtitle}
            </p>

            <div className="flex flex-wrap items-baseline gap-3 pt-2">
              <span className="font-serif text-2xl sm:text-3xl text-primary font-semibold">
                {formatINR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base line-through text-outline-variant">
                  {formatINR(product.originalPrice)}
                </span>
              )}
              <div className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase tracking-wider font-semibold">
                  {itemTier
                    ? `Tier ${itemTier.tierNumber} Gift Unlocked`
                    : "Counts Toward Fairy Gifts"}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-on-surface-variant pt-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Material Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-on-surface uppercase tracking-widest font-medium">
                Trinket Hardware Embellishment
              </span>
              <span className="text-xs text-secondary font-medium">
                {selectedMaterial}
              </span>
            </div>
            <div
              className={`grid gap-2 ${
                materials.length >= 3 ? "grid-cols-3" : "grid-cols-2"
              }`}
            >
              {materials.map((mat) => {
                const selected = mat === selectedMaterial;
                return (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => setSelectedMaterial(mat)}
                    className={`py-3 px-2.5 rounded-xl text-[11px] uppercase tracking-wider flex flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
                      selected
                        ? "bg-secondary-container text-on-secondary-container shadow-md font-medium"
                        : "bg-surface-container-low text-on-surface shadow-xs hover:bg-surface-container"
                    }`}
                  >
                    {mat.toLowerCase().includes("3d") ? (
                      <Box className="w-4 h-4" />
                    ) : selected ? (
                      <Star className="w-4 h-4 fill-current" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-outline" />
                    )}
                    <span className="text-center leading-tight">{mat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[11px] text-on-surface uppercase tracking-widest font-medium">
                Vessel Proportion
              </span>
              <span className="text-[10px] text-outline tracking-wider">
                {product.kind === "vessel"
                  ? "Holds up to 18 Charms"
                  : "Atelier Standard"}
              </span>
            </div>
            <div
              className={`grid gap-2 ${
                sizes.length >= 4
                  ? "grid-cols-4"
                  : sizes.length === 3
                  ? "grid-cols-3"
                  : "grid-cols-2"
              }`}
            >
              {sizes.map((sz) => {
                const selected = sz === selectedSize;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 px-2 rounded-xl text-[11px] uppercase tracking-wider text-center transition-all duration-300 ${
                      selected
                        ? "bg-secondary-container text-on-secondary-container shadow-md font-medium"
                        : "bg-surface-container-low text-on-surface shadow-xs hover:bg-surface-container"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Whispered Inscription */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="custom-engraving"
                className="text-[11px] text-on-surface uppercase tracking-widest font-medium flex items-center gap-1.5"
              >
                <Feather className="w-3.5 h-3.5 text-champagne" />
                <span>Whispered Inscription &amp; Atelier Notes</span>
              </label>
              <span className="text-[10px] text-outline">Optional</span>
            </div>
            <div className="relative rounded-2xl bg-surface-container-lowest/85 border border-champagne/30 p-3.5 shadow-xs">
              <textarea
                id="custom-engraving"
                rows={3}
                value={inscription}
                onChange={(e) => setInscription(e.target.value.slice(0, 120))}
                placeholder="Inscribe your custom dimensions, charm preferences or whispered gift note..."
                className="w-full bg-transparent text-on-surface placeholder:text-outline text-sm outline-none resize-none leading-relaxed"
              />
              <div className="flex justify-between items-center pt-2 border-t border-champagne/15">
                <span className="text-[11px] text-secondary flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  Heirloom Calligraphy Included
                </span>
                <span className="text-[10px] text-outline">
                  {inscription.length} / 120
                </span>
              </div>
            </div>
          </div>

          {/* Quantity & Add to Cart Suite */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-between bg-surface-container-low border border-champagne/25 rounded-full px-3 py-2 w-32 shadow-xs">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-primary active:scale-90 transition-transform"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-serif text-lg text-primary font-medium select-none">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-primary active:scale-90 transition-transform"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddMain}
                className="flex-1 py-4 px-5 rounded-full bg-primary-container hover:bg-primary text-on-primary text-xs uppercase tracking-[0.18em] font-medium shadow-[0_16px_36px_-8px_rgba(122,97,72,0.35)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-4 h-4 text-primary-fixed" />
                <span>Add to Cart — {formatINR(lineTotal)}</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-surface-container-low text-secondary text-center">
              <Verified className="w-4 h-4 text-champagne" />
              <span className="text-[10px] uppercase tracking-wider font-medium">
                Qualifies for Free Fairy Shipping ₹1,499+ &amp; Wax-Sealed Box
              </span>
            </div>
          </div>

          {/* Atelier Accordions */}
          <div className="space-y-3 pt-2">
            <details
              open
              className="group bg-surface-container-lowest rounded-2xl p-4 border border-champagne/20 shadow-xs"
            >
              <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-lg text-on-surface">
                <span className="flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-champagne" />
                  <span>The Atelier Craft &amp; Care</span>
                </span>
                <ChevronDown className="w-4 h-4 text-secondary group-open:rotate-180 transition-transform duration-300" />
              </summary>
              <div className="pt-3 text-sm text-on-surface-variant space-y-2 leading-relaxed">
                <p>{product.craftNotes}</p>
                <p className="text-secondary italic text-xs">
                  Store in your velvet dustbag away from direct steam or
                  perfume sprays to preserve the heirloom champagne finish.
                </p>
              </div>
            </details>

            <details className="group bg-surface-container-lowest rounded-2xl p-4 border border-champagne/20 shadow-xs">
              <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-lg text-on-surface">
                <span className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-champagne" />
                  <span>Fairytale Gift Packaging Included</span>
                </span>
                <ChevronDown className="w-4 h-4 text-secondary group-open:rotate-180 transition-transform duration-300" />
              </summary>
              <div className="pt-3 text-sm text-on-surface-variant space-y-2.5 leading-relaxed">
                <p>
                  Arrives cradled in our keepsake hardboard coffer enveloped in
                  gold-flecked vellum, hand-sealed with custom champagne wax and
                  dried baby&apos;s breath sprigs.
                </p>
                <div className="relative w-full h-36 rounded-xl overflow-hidden bg-surface-container-low">
                  <Image
                    src="/images/wax-sealed-gift-box.jpg"
                    alt="Maison De Charme wax-sealed gift box with silk velvet ribbon"
                    fill
                    sizes="420px"
                    className="object-cover"
                  />
                </div>
              </div>
            </details>

            <details className="group bg-surface-container-lowest rounded-2xl p-4 border border-champagne/20 shadow-xs">
              <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-lg text-on-surface">
                <span className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-champagne" />
                  <span>Celestial Ladder Progress</span>
                </span>
                <ChevronDown className="w-4 h-4 text-secondary group-open:rotate-180 transition-transform duration-300" />
              </summary>
              <div className="pt-3 space-y-3 text-sm text-on-surface-variant">
                <div className="flex justify-between text-[10px] uppercase tracking-widest text-primary font-medium">
                  <span>
                    Current Basket: {formatINR(cartSubtotal)}
                  </span>
                  <span>
                    {nextTier
                      ? `Next Tier: ${formatINR(nextTier.threshold)}`
                      : "All Tiers Unlocked"}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                  <div
                    className="h-full bg-champagne rounded-full transition-all duration-700"
                    style={{ width: `${Math.max(5, ladderProgressPercent)}%` }}
                  />
                </div>
                <p className="text-xs text-secondary leading-normal">
                  {nextTier
                    ? `Add ${formatINR(amountToNextTier)} more to unlock ${nextTier.title} complimentary with your order.`
                    : "All three Fairytale Gift Tiers are unlocked in your basket."}
                </p>
              </div>
            </details>
          </div>
        </section>
      </div>

      {/* Pairs Beautifully With (Companion Charms) */}
      <section className="space-y-4 pt-4 border-t border-champagne/20">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-on-surface">
              Pairs Beautifully With
            </h2>
            <span className="text-[10px] text-secondary uppercase tracking-widest">
              Recommended Companions for this Sanctuary Piece
            </span>
          </div>
          <Wand2 className="w-5 h-5 text-champagne" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
          {companions.map((comp) => {
            const clipped = clippedSlugs.includes(comp.slug);
            return (
              <div
                key={comp.slug}
                className="glass-card rounded-2xl p-3 flex flex-col justify-between shadow-[0_12px_28px_-6px_rgba(200,173,141,0.14)]"
              >
                <div>
                  <Link
                    href={`/product/${comp.slug}`}
                    className="block relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container-low mb-2.5"
                  >
                    <Image
                      src={comp.image}
                      alt={comp.name}
                      fill
                      sizes="(max-width: 640px) 42vw, 220px"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <Link href={`/product/${comp.slug}`}>
                    <h3 className="text-sm font-medium text-on-surface truncate hover:underline">
                      {comp.name}
                    </h3>
                  </Link>
                  <span className="font-serif text-lg text-primary block mt-0.5">
                    {formatINR(comp.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleClipCompanion(e, comp)}
                  className={`mt-3 w-full py-2 rounded-full text-[10px] uppercase tracking-wider font-medium transition-colors flex items-center justify-center gap-1 ${
                    clipped
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-surface-container-low hover:bg-secondary-container text-primary"
                  }`}
                >
                  {clipped ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Clipped</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3" />
                      <span>Add Charm</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
