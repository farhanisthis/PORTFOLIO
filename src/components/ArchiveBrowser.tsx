"use client";

import { useRef, useSyncExternalStore } from "react";
import { ArtworkGallery, BrandBadge } from "@/components/PortfolioMedia";
import { archive, categories, projects } from "@/lib/portfolio";

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

function setFilters(category: string, brand: string) {
  const params = new URLSearchParams();
  if (category !== "All") params.set("format", category);
  if (brand !== "All") params.set("project", brand);
  const hash = params.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${hash ? `#${hash}` : ""}`);
  window.dispatchEvent(new Event("hashchange"));
}

export default function ArchiveBrowser() {
  const allBrands = useRef<HTMLButtonElement>(null);
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const params = new URLSearchParams(hash);
  let category = params.get("format") ?? (hash && !hash.includes("=") ? params.keys().next().value : undefined) ?? "All";
  if (category === "Branding") category = "Stationery";
  if (!categories.some((item) => item === category)) category = "All";
  let brand = params.get("project") ?? "All";
  if (!projects.some((project) => project.slug === brand)) brand = "All";

  const items = archive.filter((item) =>
    (category === "All" || item.category === category) && (brand === "All" || item.project === brand));
  const isFiltered = category !== "All" || brand !== "All";

  function clearFilters() {
    setFilters("All", "All");
    allBrands.current?.focus();
  }

  return (
    <>
      <div className="filter-bar">
        <div role="group" aria-labelledby="brand-filter-label" className="filter-group">
          <p className="filter-label" id="brand-filter-label">Brand</p>
          <div className="filters">
            <button ref={allBrands} type="button" className="button filter" aria-pressed={brand === "All"}
              onClick={() => setFilters(category, "All")}>All brands</button>
            {projects.map((project) => (
              <button key={project.slug} type="button" className="button filter brand-option"
                aria-pressed={brand === project.slug} onClick={() => setFilters(category, project.slug)}>
                <BrandBadge artwork={project.cover} />
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-labelledby="format-filter-label" className="filter-group">
          <p className="filter-label" id="format-filter-label">Format</p>
          <div className="filters">
            {["All", ...categories].map((item) => (
              <button key={item} type="button" className="button filter"
                aria-pressed={item === category} onClick={() => setFilters(item, brand)}>{item === "All" ? "All formats" : item}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="results-bar">
        <p role="status">{items.length} {items.length === 1 ? "design" : "designs"} {isFiltered && `of ${archive.length}`}</p>
        {isFiltered && <button type="button" className="button" onClick={clearFilters}>Clear filters</button>}
      </div>
      <div className="filter-results" key={`${category}/${brand}`}>
        {items.length ? (
          <ArtworkGallery items={items} name="Design library results" showProject />
        ) : (
          <div className="empty-state">
            <h2>No pieces match these filters.</h2>
            <p>Choose another brand or format to keep browsing.</p>
          </div>
        )}
      </div>
    </>
  );
}
