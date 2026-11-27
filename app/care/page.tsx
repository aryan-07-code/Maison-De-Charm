import type { Metadata } from "next";
import Link from "next/link";
import { Feather, Gift, ShieldCheck, Sparkles, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Care Guide & Sanctuary Support — Maison De Charme",
  description:
    "Charm care ritual, shipping to your sanctuary, complimentary gift tiers, and return policy.",
};

export default function CarePage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 space-y-8">
      <header className="text-center space-y-2">
        <span className="text-[10px] uppercase tracking-[0.25em] text-secondary">
          Keepsake Support
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-normal">
          Boutique Sanctuary Care
        </h1>
        <p className="font-serif italic text-base text-on-surface-variant">
          Preserving the luminous patina of your handcrafted charms and velvet
          vessels.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section
          id="charm-care"
          className="glass-card rounded-3xl p-6 space-y-3 scroll-mt-28"
        >
          <Sparkles className="w-5 h-5 text-champagne" />
          <h2 className="font-serif text-2xl text-primary">Charm Care Guide</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Our 18k champagne-dipped charms, freshwater pearls, and glazed
            resin patisserie pieces are sealed for daily wear. Gently buff brass
            clasps with a dry microfiber cloth, keep glazed charms away from
            direct perfume sprays, and store velvet pouches flat inside their
            complimentary dustbag.
          </p>
        </section>

        <section
          id="shipping"
          className="glass-card rounded-3xl p-6 space-y-3 scroll-mt-28"
        >
          <Truck className="w-5 h-5 text-champagne" />
          <h2 className="font-serif text-2xl text-primary">
            Shipping to Your Sanctuary
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Orders above ₹1,499 qualify automatically for complimentary Free
            Fairy Post across India. Each piece is packed in gold-flecked vellum
            with dried baby&apos;s breath sprigs and dispatched within 24–48
            hours of assembly.
          </p>
        </section>

        <section
          id="gifting"
          className="glass-card rounded-3xl p-6 space-y-3 scroll-mt-28"
        >
          <Gift className="w-5 h-5 text-champagne" />
          <h2 className="font-serif text-2xl text-primary">
            The Celestial Gifting Ladder
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Every basket unlocks complimentary fairytale keepsakes automatically:
            Embroidered Velvet Pouch at ₹999+, Aesthetic Cookie Jar + Charms at
            ₹2,999+, and our Fairytale Tumbler &amp; Cameo Box at ₹4,999+.
          </p>
        </section>

        <section
          id="returns"
          className="glass-card rounded-3xl p-6 space-y-3 scroll-mt-28"
        >
          <ShieldCheck className="w-5 h-5 text-champagne" />
          <h2 className="font-serif text-2xl text-primary">
            Return &amp; Halo Policy
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Unworn standard charms and vessels may be exchanged or returned in
            their wax-sealed box within 14 days of arrival. Custom-inscribed
            bespoke bags are eligible for complimentary clasp &amp; charm
            re-pinning for life.
          </p>
        </section>
      </div>

      <div className="text-center pt-2">
        <Link
          href="/charms"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-[0.18em] font-medium"
        >
          <Feather className="w-4 h-4 text-primary-fixed" />
          <span>Return to the Charm Vault</span>
        </Link>
      </div>
    </main>
  );
}
