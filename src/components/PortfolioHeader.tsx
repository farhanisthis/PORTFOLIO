"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { publicPath } from "@/lib/portfolio";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/archive", label: "All designs" },
  { href: "/#contact", label: "Contact" },
];

export default function PortfolioHeader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function openMenu() {
    dialog.current?.showModal();
    setMenuOpen(true);
  }

  function closeMenu() {
    dialog.current?.close();
  }

  return (
    <header className="site-header">
      <div className="wrapper site-bar">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Link className="wordmark" href="/">Kashish<span aria-hidden="true">.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="site-actions">
          <ThemeToggle />
          <button
            type="button" className="button mobile-menu" onClick={openMenu}
            aria-expanded={menuOpen} aria-controls="portfolio-navigation"
          >
            <Menu size={17} aria-hidden="true" /> Menu
          </button>
        </div>
      </div>
      <dialog
        ref={dialog} id="portfolio-navigation" className="navigation-dialog"
        aria-labelledby="navigation-title" onClose={() => setMenuOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}
      >
        <div className="navigation-panel">
          <div className="navigation-top">
            <span className="wordmark" id="navigation-title">Explore</span>
            <button type="button" className="button" onClick={closeMenu} autoFocus>
              <X size={17} aria-hidden="true" /> Close
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {links.map(({ href, label }) => (
              <Link key={href} href={href} onClick={closeMenu}>{label}</Link>
            ))}
            <a href={publicPath("/kashish-resume.pdf")} download onClick={closeMenu}>Download résumé</a>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
