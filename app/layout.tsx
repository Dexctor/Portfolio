import type { Metadata } from "next";
import "./globals.css";
import SpotlightCursor from "@/components/layout/SpotlightCursor";
import GrainOverlay from "@/components/layout/GrainOverlay";
import GSAPProvider from "@/components/layout/GSAPProvider";
import BurgerMenu from "@/components/layout/BurgerMenu";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Bertrand Rose — Réalisateur & Vidéaste",
  description:
    "Portfolio de Bertrand Rose, réalisateur et vidéaste événementiel. Recaps, full sets, clips, photos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={cn("dark", "font-sans", geist.variable)}>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] antialiased">
        <GSAPProvider />
        <SpotlightCursor />
        <GrainOverlay />
        <BurgerMenu />
        {children}
      </body>
    </html>
  );
}
