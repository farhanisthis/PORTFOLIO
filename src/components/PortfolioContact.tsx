import { Download, Mail } from "lucide-react";
import { profile, publicPath } from "@/lib/portfolio";

export default function PortfolioContact({ compact = false }: { compact?: boolean }) {
  return (
    <footer id="contact" tabIndex={-1} className={`contact${compact ? " contact-compact" : ""}`}>
      <div className="wrapper">
        <div className="contact-row" data-scroll-reveal="">
          <div>
            <p className="eyebrow">Contact · {profile.contact.location}</p>
            <h2>Let’s work together.</h2>
          </div>
          <div className="contact-links">
            <a className="button button-primary" href={`mailto:${profile.contact.email}`}><Mail size={17} /> Email Kashish</a>
            <a className="button" href={profile.contact.linkedin}>LinkedIn</a>
            <a className="button" href={publicPath("/kashish-resume.pdf")} download><Download size={16} /> Résumé PDF</a>
          </div>
        </div>
        <div className="footer-line" data-scroll-reveal="">
          <span>© 2026 Kashish</span>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
