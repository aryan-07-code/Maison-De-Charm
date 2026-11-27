"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Search, Sparkles } from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import {
  CHARM_CATEGORIES,
  CharmCategoryId,
  formatINR,
  PRODUCTS,
} from "@/lib/catalog";

type SortKey = "featured" | "price-asc" | "price-desc";

export default function CharmsCatalogPage() {
  const { addToCart, toggleWishlist, isWishlisted } = useSanctuary();
  const [category, setCategory] = useState<CharmCategoryId>("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catOk = category === "all" || p.category === category;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    if (sort === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sort === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, search, sort]);

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 space-y-8">
      {/* Header */}
      <header className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-medium">
          The Enchanted Vault
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-normal">
          Charms &amp; Signature Vessels
        </h1>
        <p className="font-serif italic text-base text-on-surface-variant">
          Every talisman, keepsake jar, and velvet pouch handcrafted in small
          celestial batches.
        </p>
      </header>

      {/* Search & Sort Bar */}
      <div className="glass-card rounded-3xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-champagne absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="charms-vault-search"
            name="search"
            aria-label="Filter charms by name, motif, or ritual"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by name, motif, or ritual..."
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-surface-container-lowest border border-champagne/30 text-sm text-primary placeholder:text-outline focus:outline-none focus:border-champagne"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label
            htmlFor="charm-sort"
            className="text-[10px] uppercase tracking-widest text-secondary"
          >
            Sort
          </label>
          <select
            id="charm-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="px-4 py-2.5 rounded-full bg-surface-container-lowest border border-champagne/30 text-xs text-primary focus:outline-none focus:border-champagne"
          >
            <option value="featured">Curated Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center sm:justify-center gap-2 overflow-x-auto pb-2 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        {CHARM_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-all ${
                active
                  ? "bg-primary-container text-on-primary shadow-sm"
                  : "glass-card text-primary border border-champagne/35 hover:bg-blush/50"
              }`}
            >
              <Sparkles
                className={`w-3 h-3 ${
                  active ? "text-primary-fixed" : "text-champagne"
                }`}
              />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Catalog Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center space-y-3">
          <p className="font-serif text-2xl text-primary">
            No treasures matched your search
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setSearch("");
            }}
            className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-widest"
          >
            Reveal All Relics ✦
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((product) => {
            const wishlisted = isWishlisted(product.slug);
            return (
              <article
                key={product.slug}
                className="glass-card halo-hover rounded-2xl p-3 flex flex-col justify-between relative group"
              >
                <button
                  type="button"
                  aria-label={`Save ${product.name} to Keepsakes`}
                  onClick={() => toggleWishlist(product.slug, product.name)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-milky/85 backdrop-blur-sm border border-champagne/30 flex items-center justify-center text-secondary hover:text-primary"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      wishlisted ? "fill-primary text-primary" : ""
                    }`}
                  />
                </button>

                <Link
                  href={`/product/${product.slug}`}
                  className="block relative aspect-square rounded-xl overflow-hidden bg-sand/30 mb-3"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 45vw, 260px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.badge && (
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-milky/90 text-[8px] uppercase tracking-widest text-primary border border-champagne/30">
                      {product.badge}
                    </span>
                  )}
                </Link>

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-secondary block">
                      {product.categoryLabel}
                    </span>
                    <Link href={`/product/${product.slug}`}>
                      <h2 className="font-serif text-base sm:text-lg text-primary leading-tight mt-0.5 hover:underline line-clamp-1">
                        {product.name}
                      </h2>
                    </Link>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-semibold text-primary">
                        {formatINR(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-outline line-through">
                          {formatINR(product.originalPrice)}
                        </span>
                      )}
                    </div>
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
                    className="mt-3 w-full py-2 rounded-full bg-sand/65 text-[10px] uppercase tracking-widest text-primary font-medium hover:bg-primary-container hover:text-on-primary transition-colors"
                  >
                    Quick Charm +
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
