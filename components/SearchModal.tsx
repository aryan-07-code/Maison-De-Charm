"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Sparkles, X } from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";
import { formatINR, PRODUCTS } from "@/lib/catalog";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useSanctuary();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Maison De Charme"
      className="fixed inset-0 z-[75] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-inverse-surface/45 backdrop-blur-md"
    >
      <div className="fixed inset-0" onClick={closeSearch} />
      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-milky/95 backdrop-blur-xl border border-champagne/35 shadow-[0_24px_60px_rgba(96,73,50,0.28)] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-champagne/20 flex items-center gap-3">
          <Search className="w-5 h-5 text-champagne shrink-0" />
          <input
            id="sanctuary-modal-search"
            name="q"
            aria-label="Search charms and vessels"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search velvet bags, cookie jars, pearl straps, waffles..."
            className="flex-1 bg-transparent text-sm sm:text-base text-primary placeholder:text-outline focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close Search"
            onClick={closeSearch}
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary hover:bg-surface-container"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-medium flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-champagne" />
              {query.trim()
                ? `${results.length} Curated ${results.length === 1 ? "Match" : "Matches"}`
                : "Suggested Salon Relics"}
            </span>
          </div>

          {results.length === 0 ? (
            <p className="text-sm text-on-surface-variant italic py-8 text-center">
              No charms whispered to that query — try “velours”, “lily”, “pearl”, or “jar”.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((product) => (
                <Link
                  key={product.slug}
                  href={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-container-lowest/90 border border-champagne/20 hover:border-champagne transition-all group"
                >
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-surface-container-low shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="56px"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] uppercase tracking-wider text-secondary truncate">
                      {product.categoryLabel}
                    </p>
                    <p className="font-serif text-base text-primary truncate leading-tight">
                      {product.name}
                    </p>
                    <p className="text-xs font-medium text-primary/80">
                      {formatINR(product.price)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-champagne shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
