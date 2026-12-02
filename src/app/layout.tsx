import type { Metadata } from "next";
import localFont from "next/font/local";
import PortfolioHeader from "@/components/PortfolioHeader";
import { PortfolioNavigation } from "@/components/PortfolioNavigation";
import ScrollReveal from "@/components/ScrollReveal";
import { projects, publicPath } from "@/lib/portfolio";
import { themeInitialization } from "@/lib/theme";
import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces-latin.woff2", weight: "100 900", variable: "--font-fraunces", display: "swap",
  adjustFontFallback: "Times New Roman",
});
const ibmPlexSans = localFont({
  src: "./fonts/ibm-plex-sans-latin.woff2", weight: "100 700", variable: "--font-ibm-plex-sans", display: "swap",
});

const title = "Kashish · Graphic Designer";
const description = "Graphic design for screen, print, and motion. Selected agency work by Kashish from May–September 2026.";
const shareImage = publicPath(projects[0].cover.src);

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_ORIGIN ?? "http://localhost:3001"),
  title: { default: title, template: "%s · Kashish" },
  description,
  openGraph: { title, description, type: "website", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${ibmPlexSans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitialization }} /></head>
      <body><PortfolioNavigation><PortfolioHeader />{children}<ScrollReveal /></PortfolioNavigation></body>
    </html>
  );
}
