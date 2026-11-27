import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AtelierClient } from "@/components/AtelierClient";
import { TodaysCharmCloche } from "@/components/TodaysCharmCloche";
import { CelestialDivider } from "@/components/CelestialDivider";

export const metadata: Metadata = {
  title: "Bespoke Atelier Customizer — Maison De Charme",
  description:
    "Design your bespoke velvet or organza charm bag and lift the dawn cloche for Today's Charm.",
};

export default function AtelierPage() {
  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-8 pb-14 flex flex-col">
      <Suspense
        fallback={
          <div className="glass-card rounded-3xl p-10 text-center font-serif text-xl text-primary">
            Preparing your bespoke atelier workbench...
          </div>
        }
      >
        <AtelierClient />
      </Suspense>

      <CelestialDivider />

      <TodaysCharmCloche />
    </main>
  );
}
