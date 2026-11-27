"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Sparkles } from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";

const IG_GALLERY = [
  {
    src: "/images/lookbook-crystal-bowl.jpg",
    alt: "Vintage crystal glass bowl filled with shimmering charms",
  },
  {
    src: "/images/water-lily-ribbon-charm.jpg",
    alt: "Miniature water lily charm beside blush satin ribbon",
  },
  {
    src: "/images/lookbook-artisan-bench.jpg",
    alt: "Artisan hands assembling a gold charm bracelet at the salon table",
  },
  {
    src: "/images/waffle-charm-journal.jpg",
    alt: "Sweet glazed waffle charm clipped onto a leather journal",
  },
];

export function MaisonFooter() {
  const { showToast, openConcierge, replaySplash } = useSanctuary();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
    showToast("Welcome to the Fairy Circle ✨", "Private dispatches unlocked");
  };

  return (
    <footer className="relative z-10 border-t border-champagne/20 bg-surface-container-low/50 pt-12 pb-28 md:pb-14 px-4 sm:px-6 mt-12">
      <div className="max-w-5xl mx-auto flex flex-col gap-10">
        {/* Newsletter: Join the Fairy Circle */}
        <section className="glass-card rounded-3xl p-6 sm:p-8 text-center border border-champagne/30 shadow-[0_16px_36px_-8px_rgba(200,173,141,0.16)] max-w-2xl mx-auto w-full">
          <Sparkles className="w-6 h-6 text-champagne mx-auto mb-2" />
          <h3 className="font-serif text-2xl sm:text-3xl text-primary font-normal">
            Join the Fairy Circle
          </h3>
          <p className="font-serif italic text-sm text-on-surface-variant max-w-md mx-auto mt-1.5 mb-5">
            Receive private atelier dispatches, secret dawn charm drops, and
            gentle celestial notes.
          </p>

          {joined ? (
            <div className="py-3 px-5 rounded-full bg-secondary-container/70 text-on-secondary-container text-xs uppercase tracking-[0.16em] inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Your name is inscribed in the Fairy Circle ✦</span>
            </div>
          ) : (
            <form
              onSubmit={handleJoin}
              className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
            >
              <input
                id="fairy-circle-email"
                name="email"
                aria-label="Email address for Fairy Circle"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for fairy dust..."
                className="flex-1 h-12 px-5 rounded-full bg-surface-container-lowest border border-champagne/35 text-xs sm:text-sm text-primary placeholder:text-outline focus:outline-none focus:border-champagne"
              />
              <button
                type="submit"
                className="h-12 px-7 rounded-full bg-primary-container text-on-primary text-xs font-medium tracking-[0.18em] uppercase hover:bg-primary transition-colors shadow-sm shrink-0"
              >
                Join ✦
              </button>
            </form>
          )}
          <p className="text-[10px] uppercase tracking-[0.2em] text-secondary/75 mt-3">
            Poetry only • Never spam
          </p>
        </section>

        {/* Instagram & Lookbook Preview */}
        <section>
          <div className="flex items-center justify-between mb-3.5">
            <span className="font-serif text-base sm:text-lg text-primary">
              @maisondecharme.atelier
            </span>
            <Link
              href="/lookbook"
              className="text-[10px] sm:text-xs font-sans tracking-[0.18em] uppercase text-secondary hover:text-primary transition-colors"
            >
              Follow Sanctuary →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {IG_GALLERY.map((item, idx) => (
              <Link
                key={idx}
                href="/lookbook"
                className="relative aspect-square rounded-2xl overflow-hidden bg-sand/30 border border-champagne/20 group"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* Concierge Quick Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={openConcierge}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full glass-card border border-champagne/35 flex items-center justify-center gap-2.5 text-xs font-sans tracking-[0.16em] uppercase text-primary hover:bg-surface-container-lowest transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4 text-champagne" />
            <span>Chat with Our Fairytale Concierge</span>
          </button>
          <button
            type="button"
            onClick={replaySplash}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-surface-container-lowest/70 border border-champagne/25 text-xs font-sans tracking-[0.16em] uppercase text-secondary hover:text-primary transition-colors"
          >
            Replay Blooming Lily ✦
          </button>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-champagne/20 text-left">
          <div>
            <h4 className="font-serif text-xs text-primary uppercase tracking-[0.16em] mb-2.5 font-medium">
              Boutique Sanctuary
            </h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <Link href="/care" className="hover:text-primary transition-colors">
                  Customer Care
                </Link>
              </li>
              <li>
                <Link href="/care#shipping" className="hover:text-primary transition-colors">
                  Shipping to Your Sanctuary
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs text-primary uppercase tracking-[0.16em] mb-2.5 font-medium">
              Keepsake Support
            </h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <Link href="/care#charm-care" className="hover:text-primary transition-colors">
                  Charm Care Guide
                </Link>
              </li>
              <li>
                <Link href="/care#returns" className="hover:text-primary transition-colors">
                  Return Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs text-primary uppercase tracking-[0.16em] mb-2.5 font-medium">
              Curated Worlds
            </h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <Link href="/charms" className="hover:text-primary transition-colors">
                  Shop by Charm
                </Link>
              </li>
              <li>
                <Link href="/atelier" className="hover:text-primary transition-colors">
                  Bespoke Bag Builder
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs text-primary uppercase tracking-[0.16em] mb-2.5 font-medium">
              Atelier Notes
            </h4>
            <ul className="space-y-1.5 text-xs text-on-surface-variant">
              <li>
                <Link href="/lookbook" className="hover:text-primary transition-colors">
                  Fairytale Lookbook
                </Link>
              </li>
              <li>
                <Link href="/keepsakes" className="hover:text-primary transition-colors">
                  My Keepsakes
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-2">
          <p className="font-serif italic text-sm text-primary">
            Maison De Charme Atelier
          </p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-secondary/75 mt-1">
            Paris • Kyoto • Celestial Realms — All magic lovingly handcrafted
          </p>
        </div>
      </div>
    </footer>
  );
}
