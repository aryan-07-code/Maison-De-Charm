"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  Send,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";
import { MaisonCrest } from "./MaisonCrest";

export function ConciergeModal() {
  const {
    isConciergeOpen,
    closeConcierge,
    wishlistSlugs,
    savedCreations,
    replaySplash,
    showToast,
  } = useSanctuary();

  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  if (!isConciergeOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setSent(true);
    showToast("Your whisper has reached our Atelier Concierge ✦");
    setNote("");
    window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Fairytale Concierge & Collector Profile"
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-inverse-surface/45 backdrop-blur-md"
    >
      <div className="fixed inset-0" onClick={closeConcierge} />
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-milky border border-champagne/35 shadow-[0_24px_60px_rgba(96,73,50,0.28)] p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <MaisonCrest className="w-10 h-10" />
            <div>
              <h2 className="font-serif text-2xl text-primary leading-tight">
                Fairytale Concierge
              </h2>
              <p className="text-[10px] uppercase tracking-[0.2em] text-secondary">
                Paris • Kyoto • Personal Atelier
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close Concierge"
            onClick={closeConcierge}
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/keepsakes"
            onClick={closeConcierge}
            className="p-3.5 rounded-2xl bg-surface-container-low border border-champagne/25 hover:border-champagne transition-colors"
          >
            <div className="flex items-center gap-1.5 text-secondary text-xs">
              <Heart className="w-3.5 h-3.5 text-champagne" />
              <span>Keepsakes</span>
            </div>
            <p className="font-serif text-xl text-primary mt-1">
              {wishlistSlugs.length} Saved
            </p>
          </Link>
          <Link
            href="/atelier"
            onClick={closeConcierge}
            className="p-3.5 rounded-2xl bg-surface-container-low border border-champagne/25 hover:border-champagne transition-colors"
          >
            <div className="flex items-center gap-1.5 text-secondary text-xs">
              <Wand2 className="w-3.5 h-3.5 text-champagne" />
              <span>Bespoke Bags</span>
            </div>
            <p className="font-serif text-xl text-primary mt-1">
              {savedCreations.length} Crafted
            </p>
          </Link>
        </div>

        <form onSubmit={handleSend} className="space-y-2.5">
          <label
            htmlFor="concierge-request-note"
            className="block text-[11px] uppercase tracking-[0.16em] text-secondary font-medium"
          >
            Whisper a Custom Request or Gift Note
          </label>
          <textarea
            id="concierge-request-note"
            name="conciergeNote"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ask about bespoke charm pairings, rush gifting, or custom velvet engravings..."
            className="w-full rounded-2xl bg-surface-container-lowest border border-champagne/35 px-3.5 py-2.5 text-sm text-primary placeholder:text-outline focus:outline-none focus:border-champagne resize-none"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-primary-container text-on-primary text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{sent ? "Note Dispatched ✦" : "Send to Salon Concierge"}</span>
          </button>
        </form>

        <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-champagne/20">
          <a
            href="https://wa.me/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 px-3 rounded-full bg-surface-container-lowest border border-champagne/35 text-primary text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-surface-container-low"
          >
            <MessageCircle className="w-3.5 h-3.5 text-champagne" />
            <span>WhatsApp Salon</span>
          </a>
          <button
            type="button"
            onClick={() => {
              closeConcierge();
              replaySplash();
            }}
            className="flex-1 py-2.5 px-3 rounded-full bg-surface-container-lowest border border-champagne/35 text-primary text-[11px] uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-surface-container-low"
          >
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
            <span>Replay Bloom</span>
          </button>
        </div>
      </div>
    </div>
  );
}
