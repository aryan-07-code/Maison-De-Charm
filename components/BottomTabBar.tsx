"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Gem, Heart, Home, Sparkles } from "lucide-react";
import { useSanctuary } from "@/context/SanctuaryContext";

const TABS = [
  { href: "/", label: "Salon", icon: Home },
  { href: "/charms", label: "Charms", icon: Sparkles },
  { href: "/atelier", label: "Atelier", icon: Gem },
  { href: "/lookbook", label: "Lookbook", icon: BookOpen },
  { href: "/keepsakes", label: "Keepsakes", icon: Heart },
];

export function BottomTabBar() {
  const pathname = usePathname();
  const { wishlistSlugs } = useSanctuary();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-3 pb-safe pointer-events-none">
      <nav
        aria-label="Mobile Boutique Navigation"
        className="pointer-events-auto mx-auto max-w-md rounded-full glass-navbar backdrop-blur-xl px-4 h-14 flex justify-around items-center"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.href === "/"
              ? pathname === "/"
              : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[52px] h-11 rounded-full transition-colors duration-300 ${
                active
                  ? "text-primary font-medium"
                  : "text-on-surface-variant/75 hover:text-primary"
              }`}
            >
              <Icon
                className={`w-[18px] h-[18px] ${
                  active ? "text-primary" : "text-on-surface-variant/75"
                }`}
              />
              <span className="text-[8.5px] tracking-wider uppercase font-sans">
                {tab.label}
              </span>
              {tab.href === "/keepsakes" && wishlistSlugs.length > 0 && (
                <span className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-champagne" />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
