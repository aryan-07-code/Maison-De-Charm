"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Feather, Plus, Sparkles } from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, PRODUCTS } from "@/lib/catalog";
import { CelestialDivider } from "@/components/CelestialDivider";
import { HeroLilyShowcase } from "@/components/HeroLilyShowcase";
import { TodaysCharmCloche } from "@/components/TodaysCharmCloche";
import { BespokeBagBuilder } from "@/components/BespokeBagBuilder";
import { ShopByCharmSection } from "@/components/ShopByCharmSection";
import { GiftingLadderSection } from "@/components/GiftingLadderSection";

export default function HomePage() {
  const { addToCart } = useSanctuary();

  const spotlightProducts = PRODUCTS.filter((p) => p.featuredInSpotlight);
  const addonProducts = PRODUCTS.filter(
    (p) =>
      p.featuredInAddons ||
      p.slug === "lumiere-pearl-extender" ||
      p.slug === "constellation-key-clasp"
  );

  return (
    <main className="relative z-10 w-full flex flex-col">
      {/* 1. FULL-SCREEN HERO SECTION WITH BLOOMING LILIES VIDEO */}
      <HeroLilyShowcase>
        <div className="flex flex-col items-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 sm:gap-2.5 mb-1.5 sm:mb-2.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
            <span className="text-[#e5cfa9] text-xs">✦</span>
            <span className="font-script text-3xl sm:text-4xl lg:text-[44px] text-[#edd8b4]">
              Maison De Charme
            </span>
            <span className="text-[#e5cfa9] text-xs">✦</span>
          </div>

          <h1 className="font-serif text-[34px] sm:text-5xl lg:text-[62px] font-normal leading-[1.08] text-[#fffcf7] tracking-tight drop-shadow-[0_4px_26px_rgba(14,10,7,0.75)]">
            Handcrafted Atelier of Ethereal Charms
          </h1>

          <p className="font-serif italic text-base sm:text-2xl text-[#f5ead8] mt-2.5 sm:mt-3.5 drop-shadow-[0_2px_14px_rgba(14,10,7,0.72)]">
            “A little magic for everything you love”
          </p>

          <p className="text-xs sm:text-base text-[#f0e5d6]/95 mt-2.5 sm:mt-3.5 leading-relaxed max-w-xl drop-shadow-[0_2px_12px_rgba(14,10,7,0.75)]">
            Welcome to an antique Parisian salon filtered through celestial dawn
            light—velvet charm vessels, heirloom glass keepsakes, and
            hand-sculpted trinkets made in small batches.
          </p>

          <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto">
            <a
              href="#shop-by-charm"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#fffcf7] text-[#3d2e1e] px-8 py-3 sm:py-3.5 rounded-full text-xs font-semibold tracking-[0.18em] uppercase shadow-[0_12px_32px_rgba(0,0,0,0.38)] hover:bg-[#f7ebe8] transition-all active:scale-95"
            >
              <span>Enter the Maison</span>
              <span className="text-[#c8ad8d]">✦</span>
            </a>

            <Link
              href="/atelier"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#231b15]/60 backdrop-blur-md border border-[#e5cfa9]/55 text-[#fffcf7] px-7 py-3 sm:py-3.5 rounded-full text-xs font-medium tracking-[0.16em] uppercase shadow-[0_10px_28px_rgba(0,0,0,0.28)] hover:bg-[#33261d]/75 transition-all"
            >
              <span>Design Charm Bag</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#e5cfa9]" />
            </Link>
          </div>

          {/* High-Contrast Frosted Micro-Cues Above Video */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3.5 mt-5 sm:mt-8 w-full max-w-2xl">
            {[
              { icon: Sparkles, title: "Fairytale Made", subtitle: "Small Batches" },
              { icon: Feather, title: "Wax Sealed", subtitle: "Hand-Inscribed" },
              { icon: CheckCircle2, title: "Lifetime Halo", subtitle: "Heirloom Finish" },
            ].map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="bg-[#231b15]/58 backdrop-blur-md border border-[#e5cfa9]/30 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 flex flex-col items-center justify-center text-center shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
              >
                <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e5cfa9] shrink-0 mb-1" />
                <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-[#fffcf7] leading-tight">
                  {title}
                </span>
                <span className="text-[10px] sm:text-[11px] text-[#e5d9c7]/90 leading-tight mt-0.5">
                  {subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </HeroLilyShowcase>

      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 sm:pt-10 pb-8 flex flex-col">
      <CelestialDivider />

      {/* 2. FEATURED ATELIER SPOTLIGHT: CHARM BAGS & AESTHETIC COOKIE JAR */}
      <section aria-labelledby="curated-wonders-heading" className="py-2">
        <div className="text-center mb-7">
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-secondary">
            Atelier Spotlight
          </span>
          <h2
            id="curated-wonders-heading"
            className="font-serif text-3xl sm:text-4xl font-normal text-primary mt-1"
          >
            Curated Wonders
          </h2>
          <p className="font-serif italic text-sm text-on-surface-variant mt-1">
            Handcrafted Treasures for Dreamers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {spotlightProducts.map((item) => (
            <article
              key={item.slug}
              className="glass-card halo-hover rounded-3xl p-4 sm:p-5 relative overflow-hidden group flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/product/${item.slug}`}
                  className="block relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-4 bg-blush/20"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 92vw, 520px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {item.badge && (
                    <span className="absolute top-3 right-3 bg-milky/90 backdrop-blur-sm text-primary text-[9px] font-sans tracking-widest uppercase px-3 py-1 rounded-full border border-champagne/35 shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </Link>

                <div className="flex items-baseline justify-between gap-2">
                  <Link href={`/product/${item.slug}`}>
                    <h3 className="font-serif text-2xl text-primary hover:underline">
                      {item.name}
                    </h3>
                  </Link>
                  <span className="font-sans text-sm sm:text-base text-primary font-semibold shrink-0">
                    From {formatINR(item.price)}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-on-surface-variant mt-1 font-serif">
                  {item.subtitle}
                </p>
              </div>

              <Link
                href={`/product/${item.slug}`}
                className="mt-4 w-full py-3 px-4 rounded-full border border-champagne/40 bg-milky/70 hover:bg-secondary-container/70 text-primary text-xs font-medium tracking-[0.16em] uppercase flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {item.slug === "aesthetic-cookie-jar"
                    ? "View Keepsake Jars"
                    : "Explore Charm Bags"}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-champagne" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <CelestialDivider />

      {/* 3. TODAY'S CHARM CLOCHE REVEAL WITH FAIRY CHIMES */}
      <TodaysCharmCloche />

      <CelestialDivider />

      {/* 4. BESPOKE CHARM BAG BUILDER */}
      <BespokeBagBuilder />

      <CelestialDivider />

      {/* 5. SHOP BY CHARM COLLECTIONS */}
      <ShopByCharmSection />

      <CelestialDivider />

      {/* 6. ETHEREAL ADD-ONS CAROUSEL */}
      <section aria-labelledby="ethereal-addons-heading" className="py-2">
        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-secondary block">
            Atelier Layering
          </span>
          <h2
            id="ethereal-addons-heading"
            className="font-serif text-3xl sm:text-4xl font-normal text-primary mt-1"
          >
            Ethereal Add-ons
          </h2>
          <p className="font-serif italic text-sm text-on-surface-variant mt-1">
            Layer Your Fairytale with Bespoke Accents
          </p>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
          {addonProducts.map((addon) => (
            <article
              key={addon.slug}
              className="w-60 sm:w-64 shrink-0 glass-card halo-hover rounded-3xl p-3.5 border border-champagne/30 flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/product/${addon.slug}`}
                  className="block relative h-44 rounded-2xl overflow-hidden mb-3 bg-blush/20"
                >
                  <Image
                    src={addon.image}
                    alt={addon.name}
                    fill
                    sizes="256px"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  {addon.badge && (
                    <span className="absolute top-2.5 left-2.5 bg-milky/90 backdrop-blur-sm text-[9px] uppercase tracking-widest text-primary px-2.5 py-0.5 rounded-full border border-champagne/30">
                      {addon.badge}
                    </span>
                  )}
                </Link>
                <Link href={`/product/${addon.slug}`}>
                  <h3 className="font-serif text-lg text-primary leading-tight hover:underline truncate">
                    {addon.name}
                  </h3>
                </Link>
                <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-1">
                  {addon.subtitle}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-champagne/20 flex items-center justify-between">
                <span className="text-sm font-semibold text-primary">
                  {formatINR(addon.price)}
                </span>
                <button
                  type="button"
                  aria-label={`Add ${addon.name} to cart`}
                  onClick={(e) => {
                    launchStardustBurst(e.clientX, e.clientY);
                    addToCart({
                      slug: addon.slug,
                      name: addon.name,
                      subtitle: addon.subtitle,
                      image: addon.image,
                      price: addon.price,
                      material: addon.materialOptions?.[0],
                      size: addon.sizeOptions?.[0],
                    });
                  }}
                  className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:bg-primary active:scale-90 transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CelestialDivider />

      {/* 7. THE CELESTIAL GIFTING LADDER */}
      <GiftingLadderSection />
      </div>
    </main>
  );
}
