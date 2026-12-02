import { PortfolioLink as Link } from "@/components/PortfolioNavigation";
import { Download, Grid2X2 } from "lucide-react";
import HeroAboutMotion from "@/components/HeroAboutMotion";
import { ArtworkGallery, BrandBadge } from "@/components/PortfolioMedia";
import PortfolioContact from "@/components/PortfolioContact";
import { archive, profile, projects, publicPath, workPeriod } from "@/lib/portfolio";

export default function Home() {
  const [trevoc, kreeva, elevate] = projects;
  const spotlights = [trevoc.cover, kreeva.thumbnail, elevate.cover];

  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <section className="wrapper hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="hero-availability">Open to graphic design roles</p>
            <h1 id="hero-title"><span id="hero-name">Kashish<span className="hero-period">.</span></span></h1>
            <p className="hero-lede">Graphic designer<span>.</span></p>
            <p className="hero-detail">I design for print, digital, and motion. Explore the work I made for client campaigns during my internship with Propacity.</p>
            <div className="action-row">
              <a className="button button-primary" href="#work"><Grid2X2 size={17} aria-hidden="true" /> Browse work</a>
              <a className="button" href={publicPath("/kashish-resume.pdf")} download><Download size={17} aria-hidden="true" /> Résumé</a>
            </div>
            <p className="hero-location">{profile.contact.location} <span aria-hidden="true">·</span> <a href="#contact">Get in touch</a></p>
          </div>
          <div className="hero-art">
            <div className="spotlight-heading">
              <h2>Selected designs</h2>
              <Link className="text-link" href="/archive">All designs</Link>
            </div>
            <ArtworkGallery items={spotlights} name="Selected designs" variant="spotlight" />
          </div>
        </section>

        <section id="about" tabIndex={-1} className="wrapper about-section" aria-labelledby="about-title">
          <div data-scroll-reveal="">
            <h2 id="about-title">About <em id="about-me">Me</em></h2>
            <p className="about-intro">I’m a graphic designer at the start of my career. At Propacity, I adapted campaign ideas into social graphics, printed pieces, and motion for residential and commercial brands.</p>
          </div>
          <div className="about-details">
            <div data-scroll-reveal=""><h3>Experience</h3><p><strong>Graphic Designer Intern</strong><br />Propacity Proptech Pvt. Ltd.<br />{workPeriod}</p></div>
            <div data-scroll-reveal=""><h3>Education</h3><p><strong>{profile.education.degree}</strong><br />{profile.education.institution} · {profile.education.batch}</p></div>
            <div data-scroll-reveal=""><h3>Tools</h3><p>Photoshop, Illustrator, InDesign, After Effects, Canva, Figma, and CorelDRAW.</p></div>
          </div>
        </section>

        <HeroAboutMotion />

        <section id="work" tabIndex={-1} className="work-section" aria-labelledby="work-title">
          <div className="wrapper section">
            <div className="section-header" data-scroll-reveal="">
              <div><h2 id="work-title">Creative <em>Explorations</em></h2><p>Browse by brand to see the designs and my role on each project.</p></div>
              <Link className="button" href="/archive">All {archive.length} designs</Link>
            </div>

            <nav className="brand-index" aria-label="Jump to work by brand" data-scroll-reveal="">
              {projects.map((project) => (
                <a key={project.slug} href={`#work-${project.slug}`}><BrandBadge artwork={project.cover} /></a>
              ))}
            </nav>

            <div className="project-grid">
              {projects.map((project) => {
                const count = project.gallery.length + project.motion.length;
                return (
                  <article key={project.slug} id={`work-${project.slug}`} tabIndex={-1} className="project-card">
                    <ArtworkGallery items={[project.thumbnail]} viewerItems={project.gallery} name={`${project.brand} preview`} variant="project" />
                    <div className="project-copy" data-scroll-reveal="">
                      <p className="eyebrow">{project.kicker}</p>
                      <h3>{project.brand}</h3>
                      <p>{project.description}</p>
                      <div className="project-actions">
                        <Link className="button button-primary" href={`/work/${project.slug}`}>Read case study<span className="sr-only"> for {project.brand}</span></Link>
                        <Link className="text-link" href={`/archive/#project=${project.slug}`}>All {count} designs<span className="sr-only"> for {project.brand}</span></Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section wrapper" aria-labelledby="motion-title">
          <div className="section-header" data-scroll-reveal="">
            <div><h2 id="motion-title">Motion <em>work</em></h2><p>Short campaign reels for Elevate Vanya.</p></div>
            <Link className="button" href="/work/elevate-vanya#motion">Elevate Vanya case study</Link>
          </div>
          <ArtworkGallery items={elevate.motion} name="Elevate Vanya reels" variant="motion" />
        </section>
      </main>
      <PortfolioContact />
    </>
  );
}
