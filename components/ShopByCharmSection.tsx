"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Cake,
  Heart,
  Home,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import {
  CHARM_CATEGORIES,
  CharmCategoryId,
  formatINR,
  PRODUCTS,
} from "@/lib/catalog";

const CATEGORY_ICONS: Record<CharmCategoryId, React.ElementType> = {
  all: Sparkles,
  study: BookOpen,
  tech: Smartphone,
  style: Sparkles,
  home: Home,
  sweet: Cake,
};

export function ShopByCharmSection({
  title = "Shop by Charm",
  subtitle = "Discover handcrafted amulets tailored to your daily rituals",
  showAllCategories = false,
}: {
  title?: string;
  subtitle?: string;
  showAllCategories?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useSanctuary();
  const [selectedCategory, setSelectedCategory] =
    useState<CharmCategoryId>("all");

  const charmsCatalog = useMemo(
    () =>
      showAllCategories
        ? PRODUCTS
        : PRODUCTS.filter(
            (p) =>
              p.kind === "charm" ||
              p.slug === "lumiere-pearl-extender" ||
              p.slug === "constellation-key-clasp"
          ),
    [showAllCategories]
  );

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "all") return charmsCatalog;
    return charmsCatalog.filter((p) => p.category === selectedCategory);
  }, [charmsCatalog, selectedCategory]);

  return (
    <section
      id="shop-by-charm"
      aria-labelledby="shop-charm-heading"
      className="flex flex-col scroll-mt-28"
    >
      <div className="flex flex-col text-center items-center">
        <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-secondary">
          Enchanted Categories
        </span>
        <h2
          id="shop-charm-heading"
          className="font-serif text-3xl sm:text-4xl font-normal text-primary mt-1"
        >
          {title}
        </h2>
        <p className="font-serif italic text-sm text-on-surface-variant mt-1 max-w-md">
          {subtitle}
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center sm:justify-center gap-2 overflow-x-auto py-4 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 mt-2">
        {CHARM_CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id];
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium tracking-wider uppercase flex items-center gap-1.5 transition-all ${
                active
                  ? "bg-primary-container text-on-primary shadow-sm"
                  : "glass-card text-primary border border-champagne/35 hover:bg-blush/50"
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 ${
                  active ? "text-primary-fixed" : "text-secondary"
                }`}
              />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5 mt-2">
        {visibleProducts.map((product) => {
          const wishlisted = isWishlisted(product.slug);
          return (
            <article
              key={product.slug}
              className="glass-card halo-hover rounded-2xl p-2.5 sm:p-3.5 flex flex-col justify-between relative group"
            >
              <button
                type="button"
                aria-label={
                  wishlisted
                    ? `Remove ${product.name} from Keepsakes`
                    : `Save ${product.name} to Keepsakes`
                }
                onClick={() => toggleWishlist(product.slug, product.name)}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-milky/85 backdrop-blur-sm border border-champagne/30 flex items-center justify-center text-secondary hover:text-primary transition-colors shadow-xs"
              >
                <Heart
                  className={`w-3.5 h-3.5 ${
                    wishlisted ? "fill-primary text-primary" : ""
                  }`}
                />
              </button>

              <Link
                href={`/product/${product.slug}`}
                className="block relative aspect-square rounded-xl overflow-hidden bg-sand/30 mb-2.5"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>

              <div className="flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-secondary block">
                    {product.categoryLabel}
                  </span>
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-serif text-base text-primary leading-tight truncate mt-0.5 hover:underline">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs sm:text-sm font-medium text-primary mt-0.5">
                    {formatINR(product.price)}
                  </p>
                </div>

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
                  className="mt-3 w-full py-2 rounded-full bg-sand/60 text-[10px] font-sans uppercase tracking-widest text-primary font-medium hover:bg-primary-container hover:text-on-primary transition-colors"
                >
                  Quick Charm +
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
