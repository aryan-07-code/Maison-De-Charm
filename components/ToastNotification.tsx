"use client";

import React from "react";
import { Check } from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";

export function ToastNotification() {
  const { toastMessage, toastDetail } = useSanctuary();

  return (
    <div
      aria-live="polite"
      className={`fixed top-24 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-2rem)] max-w-md pointer-events-none transition-all duration-500 ${
        toastMessage
          ? "translate-y-0 opacity-100"
          : "-translate-y-8 opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-full bg-surface-container-lowest/95 backdrop-blur-xl border border-champagne/40 shadow-[0_20px_48px_-6px_rgba(200,173,141,0.34)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <span className="text-sm text-primary font-normal truncate">
            {toastMessage}
          </span>
        </div>
        {toastDetail && (
          <span className="text-[11px] font-medium text-secondary uppercase tracking-widest shrink-0">
            {toastDetail}
          </span>
        )}
      </div>
    </div>
  );
}
