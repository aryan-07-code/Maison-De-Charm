"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";
import { FREE_SHIPPING_THRESHOLD, formatINR } from "@/lib/catalog";
import { MaisonCrest } from "./MaisonCrest";

const NAV_LINKS = [
  { href: "/", label: "Salon" },
  { href: "/charms", label: "Charms" },
  { href: "/atelier", label: "Atelier" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/keepsakes", label: "Keepsakes" },
];

export function MaisonHeader() {
  const pathname = usePathname();
  const {
    cartCount,
    cartSubtotal,
    wishlistSlugs,
    openCart,
    openSearch,
    openConcierge,
    replaySplash,
  } = useSanctuary();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const amountToShip = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <>
      {/* Persistent Announcement Ribbon */}
      <aside className="sticky top-0 z-50 bg-sand/75 backdrop-blur-xl border-b border-champagne/25 text-center py-1.5 px-4 sm:px-8 text-[9.5px] sm:text-[11px] font-sans tracking-[0.1em] sm:tracking-[0.16em] text-primary uppercase flex items-center justify-center gap-1.5 sm:gap-2">
        <span className="text-champagne font-serif text-xs shrink-0">✦</span>
        <span className="truncate">
          {cartSubtotal > 0 && amountToShip > 0
            ? `Add ${formatINR(amountToShip)} for Free Shipping • Gift Tiers Active`
            : cartSubtotal >= FREE_SHIPPING_THRESHOLD
            ? "Free Fairy Shipping Unlocked • Gift Tiers Active"
            : "Complimentary Gift Tiers • Free Shipping ₹1,499+"}
        </span>
        <span className="text-champagne font-serif text-xs shrink-0">✦</span>
      </aside>

      {/* Main Floating Glassmorphic Top Navbar with Left & Right Padding */}
      <header className="sticky top-[28px] sm:top-[30px] z-40 px-4 sm:px-8 lg:px-12 pt-2 pb-1.5 pointer-events-none bg-gradient-to-b from-surface/85 via-surface/30 to-transparent">
        <div className="pointer-events-auto max-w-6xl mx-auto h-14 sm:h-[4.25rem] px-4 sm:px-7 lg:px-9 rounded-full glass-navbar backdrop-blur-xl flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open Atelier Menu"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-8 h-8 -ml-0.5 flex items-center justify-center text-primary rounded-full hover:bg-white/60 transition-colors shrink-0"
            >
              <Menu className="w-[18px] h-[18px]" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
            >
              <MaisonCrest className="w-7 h-7 sm:w-9 sm:h-9 shrink-0 transition-transform duration-500 group-hover:rotate-6" />
              <div className="flex flex-col min-w-0">
                <span className="font-script text-[1.25rem] sm:text-[1.65rem] text-cocoa leading-none whitespace-nowrap">
                  Maison De Charme
                </span>
                <span className="text-[7px] sm:text-[8.5px] font-sans font-medium uppercase tracking-[0.18em] sm:tracking-[0.24em] text-secondary leading-tight mt-0.5 whitespace-nowrap">
                  Boutique Sanctuary
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Desktop Editorial Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-2 lg:gap-4"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-sans uppercase tracking-[0.18em] transition-all duration-300 ${
                    active
                      ? "bg-white/70 text-primary font-semibold shadow-[0_2px_10px_rgba(200,173,141,0.2)] border border-champagne/30"
                      : "text-on-surface-variant hover:text-primary hover:bg-white/45 font-medium"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Keepsakes, Bag, Concierge */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Search Charms & Vessels"
              onClick={openSearch}
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-primary rounded-full hover:bg-white/60 transition-colors"
            >
              <Search className="w-[17px] h-[17px] text-secondary" />
            </button>

            <Link
              href="/keepsakes"
              aria-label="My Keepsakes Wishlist"
              className="hidden sm:flex relative w-9 h-9 items-center justify-center text-primary rounded-full hover:bg-white/60 transition-colors"
            >
              <Heart className="w-[17px] h-[17px]" />
              {wishlistSlugs.length > 0 && (
                <span className="absolute top-1 right-1 bg-blush text-primary border border-champagne/40 text-[9px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistSlugs.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Open Sanctuary Shopping Bag"
              onClick={openCart}
              className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-primary rounded-full hover:bg-white/60 transition-colors"
            >
              <ShoppingBag className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px]" />
              <span
                className={`absolute top-0.5 right-0.5 sm:top-1 sm:right-1 bg-primary-container text-on-primary text-[9px] font-semibold min-w-[15px] h-[15px] px-1 rounded-full flex items-center justify-center shadow-sm transition-transform ${
                  cartCount > 0 ? "scale-100" : "scale-90 opacity-85"
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              aria-label="Fairytale Concierge & Profile"
              onClick={openConcierge}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-primary text-on-primary flex items-center justify-center ml-0.5 shadow-[0_2px_10px_rgba(96,73,50,0.18)] hover:bg-primary-container transition-colors"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Atelier Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[75] flex md:hidden">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm"
          />
          <aside className="relative w-[82%] max-w-xs h-full bg-milky border-r border-champagne/30 shadow-2xl flex flex-col justify-between p-6 z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-champagne/20">
                <div className="flex items-center gap-2.5">
                  <MaisonCrest className="w-8 h-8" />
                  <div>
                    <p className="font-script text-2xl text-cocoa leading-none">
                      Maison De Charme
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-secondary">
                      Atelier Des Songes
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close Menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-3 rounded-2xl font-serif text-lg flex items-center justify-between transition-colors ${
                        active
                          ? "bg-secondary-container/60 text-primary font-medium"
                          : "text-on-surface-variant hover:bg-surface-container-low"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-champagne text-xs">✦</span>
                    </Link>
                  );
                })}
                <Link
                  href="/care"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-2xl font-serif text-lg text-on-surface-variant hover:bg-surface-container-low flex items-center justify-between"
                >
                  <span>Care & Shipping</span>
                  <span className="text-champagne text-xs">✧</span>
                </Link>
              </nav>
            </div>

            <div className="space-y-3 pt-6 border-t border-champagne/20">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  replaySplash();
                }}
                className="w-full py-2.5 px-4 rounded-full bg-surface-container-low border border-champagne/30 text-xs uppercase tracking-[0.16em] text-primary flex items-center justify-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span>Replay Blooming Lily Intro</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openConcierge();
                }}
                className="w-full py-2.5 px-4 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Fairytale Concierge</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
