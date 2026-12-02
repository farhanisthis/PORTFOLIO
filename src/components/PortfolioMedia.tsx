"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { PortfolioLink as Link } from "@/components/PortfolioNavigation";
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, Minus, Plus, X, ZoomIn } from "lucide-react";
import { projects, publicPath, type Artwork } from "@/lib/portfolio";

const previewWidths = [384, 768, 1280];

export function ArtworkImage({
  artwork, sizes = "(max-width: 650px) 92vw, 45vw", priority = false, detail = false,
}: {
  artwork: Artwork; sizes?: string; priority?: boolean; detail?: boolean;
}) {
  const [state, setState] = useState<"loading" | "loaded" | "failed">("loading");
  const path = publicPath(artwork.src);
  const candidates = previewWidths
    .filter((width) => width < artwork.width)
    .map((width) => `${publicPath(`/image-preview${artwork.src.replace(".webp", `-${width}.webp`)}`)} ${width}w`);

  return (
    <div className="image-content" aria-busy={state === "loading"}>
      {state === "failed" ? (
        <div className="media-status" role="status">
          <span>Image unavailable</span>
          <button type="button" className="button" onClick={() => setState("loading")}>Retry</button>
        </div>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- Static responsive variants are bundled with the portfolio. */}
          <img
            src={path} alt={artwork.alt} width={artwork.width} height={artwork.height}
            srcSet={detail ? undefined : [...candidates, `${path} ${artwork.width}w`].join(", ")}
            sizes={detail ? undefined : sizes} loading={priority || detail ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined} decoding="async" draggable={false}
            ref={(image) => {
              if (image?.complete && image.naturalWidth > 0 && state !== "loaded") setState("loaded");
            }}
            onLoad={() => setState("loaded")} onError={() => setState("failed")}
          />
          {state === "loading" && detail && <span className="media-status" role="status">Loading image…</span>}
        </>
      )}
    </div>
  );
}

export function BrandBadge({ artwork }: { artwork: Pick<Artwork, "brand" | "project"> }) {
  const project = projects.find((item) => item.slug === artwork.project);
  const colors = project ? { "--brand-dark": project.accent, "--brand-light": project.accentLight } as CSSProperties : undefined;
  return <span className="brand-badge" style={colors}>{artwork.brand}</span>;
}

function ProjectLink({ artwork }: { artwork: Artwork }) {
  return <Link href={`/work/${artwork.project}`} className="artwork-project-link" aria-label={`${artwork.brand} case study`}><BrandBadge artwork={artwork} /></Link>;
}

function MotionVideo({ artwork, showProject }: { artwork: Artwork; showProject?: boolean }) {
  const [failed, setFailed] = useState(false);
  const descriptionId = useId();

  return (
    <figure className="motion-card">
      {failed ? (
        <div className="video-error">
          <ArtworkImage artwork={artwork} />
          <p role="status">This video couldn’t load.</p>
          <button className="button" type="button" onClick={() => setFailed(false)}>Retry video</button>
        </div>
      ) : (
        <video
          controls playsInline preload="none" poster={publicPath(artwork.src)}
          src={publicPath(artwork.video!)} onError={() => setFailed(true)}
          aria-label={artwork.title} width={artwork.width} height={artwork.height}
          aria-describedby={descriptionId}
          onPlay={(event) => {
            document.querySelectorAll<HTMLVideoElement>(".motion-card video").forEach((video) => {
              if (video !== event.currentTarget && !video.paused) video.pause();
            });
          }}
        />
      )}
      <figcaption>
        <div className="artwork-meta">
          {showProject ? <ProjectLink artwork={artwork} /> : <BrandBadge artwork={artwork} />}
          <span>Motion</span>
        </div>
        <strong>{artwork.title}</strong>
        <span>Silent video preview</span>
        <p id={descriptionId}>{artwork.videoDescription}</p>
      </figcaption>
    </figure>
  );
}

function ArtworkControl({ artwork, note, onOpen, showProject, cover, priority, sizes, productionSize }: {
  artwork: Artwork; note?: string; onOpen: () => void; showProject?: boolean;
  cover?: boolean; priority?: boolean; sizes?: string; productionSize?: string;
}) {
  return (
    <figure className={cover ? "artwork case-cover" : "artwork"} data-portrait={artwork.height > artwork.width || undefined}>
      <div className="artwork-frame" style={cover ? { aspectRatio: artwork.width / artwork.height } : undefined}>
        <ArtworkImage artwork={artwork} key={artwork.src} priority={cover || priority}
          sizes={cover ? "(max-width: 760px) 92vw, 65vw" : sizes} />
        <button type="button" className="artwork-open" onClick={onOpen} aria-label={`View artwork: ${artwork.title} for ${artwork.brand}`}>
          <span><ZoomIn size={17} aria-hidden="true" /><span>View<span className="artwork-open-label"> artwork</span></span></span>
        </button>
      </div>
      <figcaption>
        <div className="artwork-meta">
          {showProject ? <ProjectLink artwork={artwork} /> : <BrandBadge artwork={artwork} />}
          <span>{artwork.format}</span>
        </div>
        <strong>{artwork.title}</strong>
        {artwork.authorship && <span>{artwork.authorship}</span>}
        {productionSize && <span>Original {productionSize} · Web preview {artwork.width} × {artwork.height} px</span>}
        {note && <p className="artwork-note">{note}</p>}
      </figcaption>
    </figure>
  );
}

export function CaseArtwork({ images, productionSize, coverNote }: {
  images: Artwork[]; productionSize?: string; coverNote?: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const id = useId();
  return (
    <>
      <ArtworkControl artwork={images[0]} note={coverNote} onOpen={() => setSelected(0)} cover productionSize={productionSize} />
      {selected !== null && <ImageDialog items={images} selected={selected} onSelect={setSelected}
        onClose={() => setSelected(null)} dialogId={id} />}
    </>
  );
}

const origin = { x: 0, y: 0 };

function ImageDialog({
  items, selected, onSelect, onClose, dialogId,
}: {
  items: Artwork[]; selected: number; onSelect: (index: number) => void;
  onClose: () => void; dialogId: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState(origin);
  const [fullscreen, setFullscreen] = useState(false);
  const artwork = items[selected];

  useEffect(() => {
    const element = dialog.current!;
    const opener = document.activeElement;
    element.showModal();
    const sync = () => setFullscreen(document.fullscreenElement === element);
    document.addEventListener("fullscreenchange", sync);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      if (document.fullscreenElement === element) void document.exitFullscreen().catch(() => {});
      if (element.open) element.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  function clampPan(value: typeof origin, scale: number) {
    const box = stage.current?.getBoundingClientRect();
    if (!box) return origin;
    const fit = Math.min(box.width / artwork.width, box.height / artwork.height);
    const xLimit = Math.max(0, (artwork.width * fit * scale - box.width) / 2);
    const yLimit = Math.max(0, (artwork.height * fit * scale - box.height) / 2);
    return {
      x: Math.max(-xLimit, Math.min(xLimit, value.x)),
      y: Math.max(-yLimit, Math.min(yLimit, value.y)),
    };
  }

  function scaleTo(value: number) {
    const next = Math.max(1, Math.min(5, Math.round(value * 100) / 100));
    setZoom(next);
    setOffset(next === 1 ? origin : clampPan(offset, next));
  }

  function step(delta: number) {
    if (items.length < 2) return;
    setZoom(1);
    setOffset(origin);
    pointers.current.clear();
    onSelect((selected + delta + items.length) % items.length);
  }

  function dismiss() {
    const element = dialog.current;
    if (!element || element.dataset.closing) return;
    element.dataset.closing = "true";
    void Promise.allSettled(element.getAnimations().map((animation) => animation.finished)).then(() => {
      if (element.isConnected) onClose();
    });
  }

  function keyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case "+": case "=": scaleTo(zoom + 0.25); break;
      case "-": scaleTo(zoom - 0.25); break;
      case "0": scaleTo(1); break;
      case "ArrowLeft": case "ArrowRight": {
        const direction = event.key === "ArrowLeft" ? -1 : 1;
        if (zoom > 1) setOffset(clampPan({ ...offset, x: offset.x - direction * 80 }, zoom));
        else step(direction);
        break;
      }
      case "ArrowUp": case "ArrowDown":
        if (zoom === 1) return;
        setOffset(clampPan({ ...offset, y: offset.y + (event.key === "ArrowUp" ? 80 : -80) }, zoom));
        break;
      default: return;
    }
    event.preventDefault();
  }

  function startPointer(event: PointerEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest("button") || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function movePointer(event: PointerEvent<HTMLDivElement>) {
    const old = pointers.current.get(event.pointerId);
    if (!old) return;
    const point = { x: event.clientX, y: event.clientY };
    const other = [...pointers.current.entries()].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, point);
    if (other) {
      const before = Math.hypot(other.x - old.x, other.y - old.y);
      if (before > 0) scaleTo(zoom * Math.hypot(other.x - point.x, other.y - point.y) / before);
    } else if (zoom > 1) {
      setOffset((current) => clampPan({ x: current.x + point.x - old.x, y: current.y + point.y - old.y }, zoom));
    }
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === dialog.current) await document.exitFullscreen();
      else await dialog.current?.requestFullscreen();
    } catch {
      // The open viewer remains usable when the browser denies fullscreen.
    }
  }

  return (
    <dialog
      id={dialogId} ref={dialog} className="image-dialog" aria-labelledby={`${dialogId}-title`}
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onKeyDown={keyDown}
    >
      <header className="viewer-header">
        <div>
          <div className="artwork-meta"><BrandBadge artwork={artwork} /><span>{artwork.format}</span></div>
          <h2 id={`${dialogId}-title`}>{artwork.title}</h2>
          <p>{artwork.width} × {artwork.height} px preview{items.length > 1 && ` · ${selected + 1} of ${items.length}`}</p>
        </div>
        <div className="viewer-actions">
          {typeof document !== "undefined" && document.fullscreenEnabled && (
            <button type="button" className="icon-button fullscreen-button" onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
              {fullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
            </button>
          )}
          <button type="button" className="icon-button" aria-label="Close image viewer" onClick={dismiss} autoFocus>
            <X size={21} />
          </button>
        </div>
      </header>
      <div className={`viewer-stage${zoom > 1 ? " is-zoomed" : ""}`} ref={stage}
        onPointerDown={startPointer} onPointerMove={movePointer}
        onLostPointerCapture={(event) => pointers.current.delete(event.pointerId)}
        onDoubleClick={(event) => { if (!(event.target as HTMLElement).closest("button")) scaleTo(zoom > 1 ? 1 : 2); }}
      >
        <div className="viewer-image" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}>
          <div className="viewer-art" key={artwork.src}><ArtworkImage artwork={artwork} detail /></div>
        </div>
      </div>
      <footer className="viewer-toolbar" aria-label="Image viewer controls">
        {items.length > 1 && <button className="icon-button" type="button" aria-label="Previous artwork" onClick={() => step(-1)}><ArrowLeft size={18} /></button>}
        <div className="zoom-tools">
          <button className="icon-button" type="button" aria-label="Zoom out" disabled={zoom <= 1} onClick={() => scaleTo(zoom - 0.25)}><Minus size={18} /></button>
          <button className="button" type="button" onClick={() => scaleTo(1)} aria-label="Fit image to screen">Fit</button>
          <button className="icon-button" type="button" aria-label="Zoom in" disabled={zoom >= 5} onClick={() => scaleTo(zoom + 0.25)}><Plus size={18} /></button>
          <span className="zoom-value" aria-live="polite">{Math.round(zoom * 100)}%</span>
        </div>
        {items.length > 1 && <button className="icon-button" type="button" aria-label="Next artwork" onClick={() => step(1)}><ArrowRight size={18} /></button>}
      </footer>
    </dialog>
  );
}

export function ArtworkGallery({
  items, name, variant = "grid", notes, showProject, viewerItems,
}: {
  items: Artwork[];
  name: string;
  variant?: "grid" | "print" | "panorama" | "strip" | "spotlight" | "project";
  notes?: Record<string, string>;
  showProject?: boolean;
  viewerItems?: Artwork[];
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const images = (viewerItems ?? items).filter((item) => !item.video);

  function syncActive() {
    const rail = strip.current;
    if (!rail) return;
    const left = rail.getBoundingClientRect().left;
    const cards = Array.from(rail.children);
    if (!cards.length) return;
    const nearest = cards.reduce((best, card, index) =>
      Math.abs(card.getBoundingClientRect().left - left) < Math.abs(cards[best].getBoundingClientRect().left - left)
        ? index : best, 0);
    setActive(nearest);
  }

  function slideTo(index: number) {
    const rail = strip.current;
    const child = rail?.children.item(index);
    if (!rail || !child) return;
    const left = child.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
    rail.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div className="gallery" key={name}>
      {variant === "strip" && (
        <div className="strip-controls">
          <p>Swipe or use the controls to browse</p>
          <div>
            <button type="button" className="icon-button" aria-label="Previous preview" disabled={active === 0} onClick={() => slideTo(active - 1)}><ArrowLeft size={17} /></button>
            <button type="button" className="icon-button" aria-label="Next preview" disabled={active >= items.length - 1} onClick={() => slideTo(active + 1)}><ArrowRight size={17} /></button>
          </div>
        </div>
      )}
      <div className={`artwork-grid gallery-${variant}`}
        ref={variant === "strip" ? strip : undefined}
        onScroll={variant === "strip" ? syncActive : undefined}
        aria-label={variant === "strip" ? name : undefined}
        role={variant === "strip" ? "region" : undefined}
      >
        {items.map((artwork, index) => artwork.video ? (
          <MotionVideo key={artwork.id} artwork={artwork} showProject={showProject} />
        ) : (
          <ArtworkControl key={artwork.id} artwork={artwork} note={notes?.[artwork.id]} showProject={showProject}
            priority={variant === "spotlight" && index === 0}
            sizes={variant === "spotlight" && index > 0 ? "(max-width: 760px) 44vw, 28vw"
              : variant === "spotlight" || variant === "project" || variant === "strip" ? "(max-width: 760px) 92vw, 58vw"
              : variant === "grid" ? "(max-width: 540px) 92vw, (max-width: 760px) 45vw, 30vw" : undefined}
            onOpen={() => setSelected(images.findIndex((image) => image.id === artwork.id))} />
        ))}
      </div>
      {variant === "strip" && (
        <div className="gallery-dots" role="group" aria-label="Choose artwork preview">
          {items.map((item, index) => (
            <button key={item.id} type="button" aria-label={item.title} aria-current={index === active ? "true" : undefined}
              onClick={() => slideTo(index)} />
          ))}
        </div>
      )}
      {selected !== null && (
        <ImageDialog items={images} selected={selected} onSelect={setSelected}
          onClose={() => setSelected(null)} dialogId={`${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-viewer`} />
      )}
    </div>
  );
}
