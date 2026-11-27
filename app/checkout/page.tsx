"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Feather,
  Gift,
  Lock,
  Sparkles,
  Verified,
} from "lucide-react";
import { launchStardustBurst, useSanctuary } from "@/context/SanctuaryContext";
import { formatINR } from "@/lib/catalog";

export default function CheckoutPage() {
  const {
    cartItems,
    cartSubtotal,
    unlockedTiers,
    freeShippingUnlocked,
    waxSealEnabled,
    waxSealMessage,
    setWaxSealMessage,
    clearCart,
    showToast,
  } = useSanctuary();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const shippingFee =
    cartSubtotal === 0 || freeShippingUnlocked ? 0 : 99;
  const grandTotal = cartSubtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    launchStardustBurst(window.innerWidth / 2, window.innerHeight / 2);
    const ref = `MDC-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    clearCart();
    showToast("Your Fairytale Order is Sealed ✨", ref);
  };

  if (orderRef) {
    return (
      <main className="max-w-2xl mx-auto w-full px-4 sm:px-6 py-12">
        <div className="glass-card rounded-3xl p-8 sm:p-10 text-center space-y-5 border border-champagne/40 ethereal-halo">
          <div className="w-16 h-16 rounded-full bg-secondary-container mx-auto flex items-center justify-center text-primary">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.25em] text-secondary block">
            Order Sealed in Champagne Wax
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-primary font-normal">
            Merci, {fullName || "Dear Dreamer"}
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-md mx-auto">
            Our artisans have received your keepsake commission{" "}
            <strong className="text-primary">{orderRef}</strong>. Your bespoke
            pieces are being hand-pinned, nestled in vellum, and sealed with our
            butterfly crest.
          </p>
          <div className="relative w-full h-44 rounded-2xl overflow-hidden max-w-md mx-auto">
            <Image
              src="/images/wax-sealed-gift-box.jpg"
              alt="Wax-sealed gift box"
              fill
              sizes="448px"
              className="object-cover"
            />
          </div>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="px-7 py-3 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-[0.18em] font-medium"
            >
              Return to the Salon ✦
            </Link>
            <Link
              href="/charms"
              className="px-6 py-3 rounded-full glass-card border border-champagne/40 text-primary text-xs uppercase tracking-[0.18em] font-medium"
            >
              Explore More Charms
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 space-y-8">
      <header className="text-center space-y-1.5">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary">
          Atelier Dispatch
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-primary font-normal">
          Sanctuary Checkout
        </h1>
      </header>

      {cartItems.length === 0 ? (
        <div className="glass-card rounded-3xl p-10 text-center space-y-4 max-w-xl mx-auto">
          <p className="font-serif text-2xl text-primary">
            Your sanctuary basket is empty
          </p>
          <p className="text-sm text-on-surface-variant">
            Select a handcrafted charm bag, cookie jar, or daily talisman before
            completing your dispatch.
          </p>
          <Link
            href="/charms"
            className="inline-flex px-7 py-3 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-widest"
          >
            Enter the Vault ✦
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left: Shipping & Payment */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 space-y-6">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-primary">
                Sanctuary Destination
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="checkout-full-name"
                    className="block text-[10px] uppercase tracking-widest text-secondary mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="checkout-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-champagne/35 text-sm text-primary focus:outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-[10px] uppercase tracking-widest text-secondary mb-1"
                  >
                    Email for Fairytale Dispatch
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@sanctuary.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-champagne/35 text-sm text-primary focus:outline-none focus:border-champagne"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-[10px] uppercase tracking-widest text-secondary mb-1"
                >
                  Street Address &amp; Apartment
                </label>
                <input
                  id="checkout-address"
                  name="address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="14 Rosewater Lane, Bandra West"
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-champagne/35 text-sm text-primary focus:outline-none focus:border-champagne"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-[10px] uppercase tracking-widest text-secondary mb-1"
                  >
                    City
                  </label>
                  <input
                    id="checkout-city"
                    name="city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Mumbai"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-champagne/35 text-sm text-primary focus:outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label
                    htmlFor="checkout-pin"
                    className="block text-[10px] uppercase tracking-widest text-secondary mb-1"
                  >
                    PIN Code
                  </label>
                  <input
                    id="checkout-pin"
                    name="postalCode"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="400050"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-champagne/35 text-sm text-primary focus:outline-none focus:border-champagne"
                  />
                </div>
              </div>
            </div>

            {waxSealEnabled && (
              <div className="p-4 rounded-2xl bg-surface-container-low border border-champagne/25 space-y-2">
                <label
                  htmlFor="checkout-wax-note"
                  className="flex items-center gap-2 text-primary font-serif text-base"
                >
                  <Feather className="w-4 h-4 text-champagne" />
                  <span>Wax-Sealed Parchment Message</span>
                </label>
                <textarea
                  id="checkout-wax-note"
                  name="waxSealMessage"
                  rows={2}
                  value={waxSealMessage}
                  onChange={(e) =>
                    setWaxSealMessage(e.target.value.slice(0, 140))
                  }
                  placeholder="Optional dedication written by hand on cotton paper..."
                  className="w-full rounded-xl bg-surface-container-lowest border border-champagne/30 px-3 py-2 text-xs text-primary focus:outline-none focus:border-champagne resize-none"
                />
              </div>
            )}

            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-primary">
                Payment Ritual
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "upi", label: "UPI / Instant" },
                  { id: "card", label: "Card" },
                  { id: "cod", label: "Cash on Post" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`py-3 px-3 rounded-xl text-xs uppercase tracking-wider font-medium transition-all ${
                      paymentMethod === opt.id
                        ? "bg-secondary-container text-on-secondary-container border border-champagne shadow-xs"
                        : "bg-surface-container-low text-on-surface-variant border border-champagne/20"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-full bg-primary-container hover:bg-primary text-on-primary text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 shadow-[0_14px_30px_-8px_rgba(122,97,72,0.4)] transition-all active:scale-95"
            >
              <Lock className="w-4 h-4 text-primary-fixed" />
              <span>Complete Fairytale Order — {formatINR(grandTotal)}</span>
            </button>
          </div>

          {/* Right: Summary & Unlocked Fairy Gifts */}
          <aside className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-4">
            <h2 className="font-serif text-2xl text-primary flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-champagne" />
              <span>Order Sanctuary</span>
            </h2>

            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-sand/30">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-base text-primary truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-secondary">
                      Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-primary">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}

              {unlockedTiers.map((gift) => (
                <div
                  key={gift.id}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-secondary-container/35 border border-champagne/30"
                >
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                    <Image
                      src={gift.image}
                      alt={gift.title}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] uppercase tracking-wider text-secondary flex items-center gap-1">
                      <Gift className="w-3 h-3" /> Free Fairy Gift
                    </span>
                    <p className="font-serif text-sm text-primary truncate">
                      {gift.title}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-secondary">
                    ₹0
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-champagne/20 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="text-primary font-medium">
                  {formatINR(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Fairytale Post</span>
                <span className="text-primary font-medium">
                  {shippingFee === 0 ? "Complimentary" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-serif font-semibold text-primary pt-2 border-t border-champagne/20">
                <span>Total</span>
                <span>{formatINR(grandTotal)}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-[10px] text-secondary pt-1">
              <Verified className="w-3.5 h-3.5 text-champagne" />
              <span>Wax-Sealed Coffer &amp; Satin Dustbag Included</span>
            </div>
          </aside>
        </form>
      )}
    </main>
  );
}
