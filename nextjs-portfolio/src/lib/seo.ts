import type { Metadata } from "next";
import { personalInfo } from "./data";

// Production serves www directly; the apex redirects here on Vercel.
export const siteUrl = "https://www.justshivamm.in";
export const siteTitle = "Shivam | Full Stack Developer — Python, React & Next.js";
export const siteDescription =
  "Explore Shivam’s full stack development portfolio: web applications built with Python, React and Next.js, open source projects, skills and contact details.";
export const socialImages = {
  home: { title: "SHIVAM_", subtitle: personalInfo.title },
  nexus: { title: "Nexus", subtitle: "Organization-scoped team workspace" },
  securevault: { title: "SecureVault", subtitle: "Browser-encrypted vault" },
  editorial: { title: "Editorial", subtitle: "Collaborative document workspace" },
  "bb84-quantum-messenger": { title: "BB84 Quantum Messenger", subtitle: "Educational messaging prototype" },
  "unix-utility-toolkit": { title: "UNIX System Utility Toolkit", subtitle: "Linux desktop tools and scheduling simulations" },
} as const;

export function pageMetadata(path: string, title: string, description: string, card: keyof typeof socialImages): Metadata {
  const url = new URL(path, siteUrl).href;
  const image = {
    url: `/social/${card}`,
    width: 1200,
    height: 630,
    alt: `${socialImages[card].title} — ${socialImages[card].subtitle}`,
  };
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "Shivam Portfolio", title, description, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profile`,
  url: `${siteUrl}/`,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#shivam`,
    name: personalInfo.name,
    url: `${siteUrl}/`,
    jobTitle: personalInfo.title,
    sameAs: [personalInfo.github, personalInfo.linkedin, personalInfo.leetcode],
  },
};
