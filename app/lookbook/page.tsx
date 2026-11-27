import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { formatINR, getProductBySlug, LOOKBOOK_ENTRIES } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Fairytale Lookbook — Maison De Charme",
  description:
    "Editorial chapters from our Parisian & Kyoto charm salon featuring handcrafted velvet bags, pearl chains, and water lily keepsakes.",
};

export default function LookbookPage() {
  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 space-y-10">
      <header className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary font-medium">
          Édition Céleste • Salon Editorial
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-normal">
          The Fairytale Lookbook
        </h1>
        <p className="font-serif italic text-base text-on-surface-variant">
          A curated gallery of sunlit velvet cushions, crystal charm bowls, and
          quiet atelier rituals.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {LOOKBOOK_ENTRIES.map((entry) => {
          const featured = getProductBySlug(entry.featuredSlug);
          return (
            <article
              key={entry.id}
              className="glass-card halo-hover rounded-3xl p-4 sm:p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="relative w-full aspect-[16/10] rounded-t-[3.5rem] rounded-b-2xl overflow-hidden bg-sand/30 mb-4">
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 540px"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-secondary font-medium">
                  {entry.chapter}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-primary mt-1 font-normal">
                  {entry.title}
                </h2>
                <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                  {entry.caption}
                </p>
              </div>

              {featured && (
                <Link
                  href={`/product/${featured.slug}`}
                  className="p-3 rounded-2xl bg-surface-container-low/90 border border-champagne/25 flex items-center gap-3 hover:border-champagne transition-colors group"
                >
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0">
                    <Image
                      src={featured.image}
                      alt={featured.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] uppercase tracking-widest text-secondary flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 text-champagne" />
                      Featured Relic
                    </span>
                    <p className="font-serif text-base text-primary truncate">
                      {featured.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-primary">
                      {formatINR(featured.price)}
                    </span>
                    <ArrowRight className="w-4 h-4 text-champagne group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
