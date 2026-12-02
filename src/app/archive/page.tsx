import type { Metadata } from "next";
import { PortfolioLink as Link } from "@/components/PortfolioNavigation";
import ArchiveBrowser from "@/components/ArchiveBrowser";
import PortfolioContact from "@/components/PortfolioContact";
import { profile, projects, publicPath } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Design Library",
  description: "Browse a curated selection of Kashish’s campaign designs, stationery, print, and reels.",
  openGraph: {
    title: "Design Library · Kashish",
    description: "A selection of campaign designs, stationery, print, and reels.",
    images: [publicPath(projects[0].cover.src)],
  },
  twitter: {
    card: "summary_large_image",
    title: "Design Library · Kashish",
    description: "A selection of campaign designs, stationery, print, and reels.",
    images: [publicPath(projects[0].cover.src)],
  },
};

export default function ArchivePage() {
  return (
    <>
      <main id="main-content" tabIndex={-1} className="wrapper archive-page">
        <Link className="text-link" href="/#work">Back to work</Link>
        <div className="page-heading">
          <p className="eyebrow">{profile.experience.dates}</p>
          <h1>Design <em>library</em></h1>
          <p>Browse designs from my Propacity internship by brand or format. Open any design for a closer look.</p>
        </div>
        <ArchiveBrowser />
      </main>
      <PortfolioContact compact />
    </>
  );
}
