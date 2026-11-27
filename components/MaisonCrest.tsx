import React from "react";

export function MaisonCrest({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="#C8AD8D"
        strokeWidth="1.4"
        strokeDasharray="2 3"
      />
      <circle
        cx="32"
        cy="32"
        r="24"
        fill="#F7EBE8"
        fillOpacity="0.45"
        stroke="#C8AD8D"
        strokeWidth="1"
      />
      {/* Delicate Butterfly & Crescent Lily Crest */}
      <path
        d="M32 33C26 21 13 18 11 27C9 35 22 39 32 33Z"
        fill="#C8AD8D"
        fillOpacity="0.32"
        stroke="#7A6148"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C38 21 51 18 53 27C55 35 42 39 32 33Z"
        fill="#C8AD8D"
        fillOpacity="0.32"
        stroke="#7A6148"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C27 39 17 43 19 49C21 53 29 44 32 33Z"
        fill="#FBDEBB"
        fillOpacity="0.55"
        stroke="#7A6148"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M32 33C37 39 47 43 45 49C43 53 35 44 32 33Z"
        fill="#FBDEBB"
        fillOpacity="0.55"
        stroke="#7A6148"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="34" rx="1.6" ry="7.5" fill="#604932" />
      {/* Crown Starlight */}
      <path
        d="M32 13L33.2 16.8L37 18L33.2 19.2L32 23L30.8 19.2L27 18L30.8 16.8L32 13Z"
        fill="#C8AD8D"
      />
    </svg>
  );
}
