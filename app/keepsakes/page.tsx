"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Sparkles, Trash2 } from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, getProductBySlug } from "@/lib/catalog";

export default function KeepsakesPage() {
  const {
    wishlistSlugs,
    savedCreations,
    toggleWishlist,
    removeCreation,
    addToCart,
  } = useSanctuary();

  const savedProducts = wishlistSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 space-y-10">
      <header className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-medium">
          Personal Sanctuary Vault
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-normal">
          My Keepsakes
        </h1>
        <p className="font-serif italic text-base text-on-surface-variant">
          Your cherished charms and saved bespoke charm bag compositions.
        </p>
      </header>

      {/* Saved Wishlist Relics */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-champagne/20 pb-2">
          <h2 className="font-serif text-2xl text-primary flex items-center gap-2">
            <Heart className="w-5 h-5 text-champagne fill-champagne/40" />
            <span>Whispered Wishlist ({savedProducts.length})</span>
          </h2>
          <Link
            href="/charms"
            className="text-xs uppercase tracking-wider text-secondary hover:text-primary"
          >
            Browse Vault →
          </Link>
        </div>

        {savedProducts.length === 0 ? (
          <div className="glass-card rounded-3xl p-8 text-center space-y-3">
            <p className="font-serif text-xl text-primary">
              No keepsakes saved yet
            </p>
            <p className="text-xs text-on-surface-variant max-w-md mx-auto">
              Tap the heart icon on any charm, velvet pouch, or cookie jar to
              keep it waiting safely in your sanctuary.
            </p>
            <Link
              href="/charms"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-widest"
            >
              <span>Discover Charms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {savedProducts.map((product) => (
              <article
                key={product.slug}
                className="glass-card rounded-2xl p-3 flex flex-col justify-between relative"
              >
                <button
                  type="button"
                  aria-label={`Remove ${product.name} from Keepsakes`}
                  onClick={() => toggleWishlist(product.slug, product.name)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-milky/90 border border-champagne/30 flex items-center justify-center text-primary"
                >
                  <Heart className="w-3.5 h-3.5 fill-primary text-primary" />
                </button>
                <Link
                  href={`/product/${product.slug}`}
                  className="block relative aspect-square rounded-xl overflow-hidden bg-sand/30 mb-2.5"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </Link>
                <div>
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-serif text-base text-primary truncate hover:underline">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm font-semibold text-primary mt-0.5">
                    {formatINR(product.price)}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      launchStardustBurst(e.clientX, e.clientY);
                      addToCart({
                        slug: product.slug,
                        name: product.name,
                        subtitle: product.subtitle,
                        image: product.image,
                        price: product.price,
                        material: product.materialOptions?.[0],
                        size: product.sizeOptions?.[0],
                      });
                    }}
                    className="mt-2.5 w-full py-2 rounded-full bg-primary-container text-on-primary text-[10px] uppercase tracking-widest flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Saved Bespoke Creations */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-champagne/20 pb-2">
          <h2 className="font-serif text-2xl text-primary flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-champagne" />
            <span>Saved Bespoke Bags ({savedCreations.length})</span>
          </h2>
          <Link
            href="/atelier"
            className="text-xs uppercase tracking-wider text-secondary hover:text-primary"
          >
            Open Builder →
          </Link>
        </div>

        {savedCreations.length === 0 ? (
          <div className="glass-card rounded-3xl p-8 text-center space-y-3">
            <p className="font-serif text-xl text-primary">
              No custom charm bags saved yet
            </p>
            <p className="text-xs text-on-surface-variant max-w-md mx-auto">
              Visit the Bespoke Atelier Builder to pair your favorite pouch with
              pinned charms and save your design here.
            </p>
            <Link
              href="/atelier"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-surface-container border border-champagne/40 text-primary text-xs uppercase tracking-widest"
            >
              <span>Enter Bespoke Atelier</span>
              <ArrowRight className="w-3.5 h-3.5 text-champagne" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savedCreations.map((creation) => (
              <div
                key={creation.id}
                className="glass-card rounded-2xl p-4 flex gap-4 items-center"
              >
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-sand/30">
                  <Image
                    src={creation.image}
                    alt={creation.vesselName}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg text-primary truncate">
                      Bespoke {creation.vesselName}
                    </h3>
                    <button
                      type="button"
                      aria-label="Delete saved creation"
                      onClick={() => removeCreation(creation.id)}
                      className="text-outline hover:text-error"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-on-surface-variant truncate">
                    {creation.charmNames.length > 0
                      ? creation.charmNames.join(" • ")
                      : "Vessel Only"}
                  </p>
                  <div className="flex items-center justify-between mt-2.5 gap-2">
                    <span className="font-serif text-base font-semibold text-primary">
                      {formatINR(creation.totalPrice)}
                    </span>
                    <div className="flex gap-2">
                      <Link
                        href={`/atelier?vessel=${creation.vesselId}&charms=${creation.charmIds.join(",")}`}
                        className="px-3 py-1.5 rounded-full bg-surface-container text-[10px] uppercase tracking-wider text-primary"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => {
                          launchStardustBurst(e.clientX, e.clientY);
                          addToCart({
                            slug: "celestial-velours-charm-bag",
                            name: `Bespoke ${creation.vesselName}`,
                            subtitle: `${creation.charmNames.length} Pinned Charms`,
                            image: creation.image,
                            price: creation.totalPrice,
                            material: "Bespoke Atelier Assembly",
                            size: `${creation.charmNames.length} Charms Affixed`,
                            bespokeCharms: creation.charmNames,
                          });
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary text-[10px] uppercase tracking-wider"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
