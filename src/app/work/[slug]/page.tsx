import { PortfolioLink as Link } from "@/components/PortfolioNavigation";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArtworkGallery, CaseArtwork } from "@/components/PortfolioMedia";
import PortfolioContact from "@/components/PortfolioContact";
import { artworkNotes, projects, publicPath, workPeriod } from "@/lib/portfolio";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project unavailable" };
  const title = `${project.brand} · Kashish`;
  const description = project.description;
  const image = publicPath(project.thumbnail.src);
  return {
    title: project.brand,
    description,
    openGraph: {
      title, description, type: "article", images: [{ url: image, alt: project.thumbnail.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function WorkPage({ params }: PageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index + projects.length - 1) % projects.length];
  const supportingArtwork = project.gallery.slice(1);
  const comparison = supportingArtwork.filter((item) => project.comparison.images.includes(item.id));
  const remaining = supportingArtwork.filter((item) => !project.comparison.images.includes(item.id));

  return (
    <>
      <main id="main-content" tabIndex={-1} className={`project-page project-${project.layout}`}
        style={{ "--project-accent-dark": project.accent, "--project-accent-light": project.accentLight } as CSSProperties}>
        <div className="wrapper">
          <div className="case-breadcrumb"><Link className="text-link" href={`/#work-${project.slug}`}>Back to work</Link></div>
          <section className="case-hero" aria-labelledby="case-title">
            <div className="case-intro">
              <p className="eyebrow">{project.kicker}</p>
              <h1 id="case-title">{project.brand}</h1>
              <p className="case-lede">{project.description}</p>
              <div className="case-jumps">
                <a className="button" href="#artwork">Browse artwork</a>
                {project.motion.length > 0 && <a className="text-link" href="#motion">Watch reels</a>}
              </div>
            </div>
            <CaseArtwork images={project.gallery} productionSize={project.productionSize} coverNote={artworkNotes[project.cover.id]} />
            <dl className="case-facts" data-scroll-reveal="">
              <div><dt>My contribution</dt><dd>{project.role}</dd></div>
              <div><dt>Agency work period</dt><dd>{workPeriod}</dd></div>
            </dl>
          </section>
          <section className="case-story" aria-label="Project overview">
            <div data-scroll-reveal=""><h2>The brief</h2><p>{project.brief}</p></div>
            <div data-scroll-reveal=""><h2>Design approach</h2><p>{project.approach}</p></div>
            <div data-scroll-reveal=""><h2>Across formats</h2><p>{project.application}</p></div>
          </section>
          <section id="artwork" tabIndex={-1} className="section case-gallery" aria-labelledby="artwork-title">
            <div className="section-header" data-scroll-reveal="">
              <div>
                <h2 id="artwork-title">{project.comparison.title}</h2>
              </div>
              <Link className="text-link" href={`/archive/#project=${project.slug}`}>View in design library</Link>
            </div>
            <ArtworkGallery items={comparison} viewerItems={project.gallery} name={`${project.brand} design comparison`} notes={artworkNotes} variant="editorial" />
            {remaining.length > 0 && (
              <div className="case-more-artwork">
                <h3 data-scroll-reveal="">More campaign artwork</h3>
                <ArtworkGallery items={remaining} viewerItems={project.gallery} name={`${project.brand} artwork`} notes={artworkNotes}
                  variant="related" />
              </div>
            )}
          </section>
          {project.motion.length > 0 && (
            <section id="motion" className="section" tabIndex={-1} aria-labelledby="case-motion-title">
              <div className="section-header" data-scroll-reveal=""><h2 id="case-motion-title">Campaign <em>reels</em></h2></div>
              <ArtworkGallery items={project.motion} name={`${project.brand} reels`} variant="motion" />
            </section>
          )}
          <p className="project-credit" data-scroll-reveal="">Design work shown was produced during Kashish’s internship with the Propacity creative and marketing team. Artwork may incorporate client imagery, renderings, and copy.</p>
          <nav className="project-pagination" aria-label="More case studies" data-scroll-reveal="">
            <Link href={`/work/${previous.slug}`}><span>Previous project</span><strong>{previous.brand}</strong></Link>
            <Link href={`/work/${next.slug}`}><span>Next project</span><strong>{next.brand}</strong></Link>
          </nav>
        </div>
      </main>
      <PortfolioContact compact />
    </>
  );
}
