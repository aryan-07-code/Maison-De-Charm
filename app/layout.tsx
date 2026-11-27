import type { Metadata } from "next";
import { EB_Garamond, Outfit, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { SanctuaryProvider } from "@/context/SanctuaryContext";
import { EtherealSplash } from "@/components/EtherealSplash";
import { MaisonHeader } from "@/components/MaisonHeader";
import { BottomTabBar } from "@/components/BottomTabBar";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ConciergeModal } from "@/components/ConciergeModal";
import { MaisonFooter } from "@/components/MaisonFooter";
import { ToastNotification } from "@/components/ToastNotification";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon-script",
});

export const metadata: Metadata = {
  title: "Maison De Charme — Handcrafted Atelier of Ethereal Charms",
  description:
    "An angelic celestial boutique sanctuary for handcrafted charm jewelry, velvet charm bags, bespoke keepsake jars, and fairytale talismans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${outfit.variable} ${pinyonScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
        <SanctuaryProvider>
          <EtherealSplash />
          <MaisonHeader />
          <ToastNotification />
          <div className="flex-1 flex flex-col relative">{children}</div>
          <MaisonFooter />
          <BottomTabBar />
          <CartDrawer />
          <SearchModal />
          <ConciergeModal />
        </SanctuaryProvider>
      </body>
    </html>
  );
}
