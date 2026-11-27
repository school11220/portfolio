import type { Metadata } from "next";
import { IBM_Plex_Mono, JetBrains_Mono } from "next/font/google";
import { siteUrl } from "@/lib/seo";
import PortfolioChat from "@/components/PortfolioChat";
import "./globals.css";

const jetBrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: "400", variable: "--font-plex", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${jetBrains.variable} ${plex.variable}`}><body>{children}<PortfolioChat /></body></html>;
}
