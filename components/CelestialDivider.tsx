import React from "react";
import { Star } from "lucide-react";

export function CelestialDivider() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3 my-8 sm:my-12 text-champagne/60"
    >
      <span className="h-px w-14 sm:w-20 bg-outline-variant/60" />
      <Star className="w-3.5 h-3.5 text-champagne fill-champagne/30" />
      <span className="h-px w-14 sm:w-20 bg-outline-variant/60" />
    </div>
  );
}
