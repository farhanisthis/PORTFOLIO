"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
const mix = (from: number, to: number, progress: number) => from + (to - from) * progress;

export default function HeroAboutMotion() {
  const overlay = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const source = document.getElementById("hero-name");
    const target = document.getElementById("about-me");
    const title = document.getElementById("about-title");
    const header = document.querySelector(".site-header");
    const preview = document.querySelector(".hero-art");
    const movingWord = overlay.current;
    const faces = card.current;
    if (!source || !target || !title || !header || !preview || !movingWord || !faces) return;

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = matchMedia("(max-width: 760px)");
    let frame = 0;

    const reset = () => {
      source.style.removeProperty("opacity");
      target.style.removeProperty("opacity");
      movingWord.hidden = true;
    };

    const draw = () => {
      frame = 0;
      if (preference.matches) {
        reset();
        return;
      }

      const from = source.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const headerHeight = header.getBoundingClientRect().height;
      const mobile = narrow.matches;
      const previewBottom = preview.getBoundingClientRect().bottom;
      // On narrow screens the name re-enters in the gap after the artwork and calls to action.
      const startOffset = mobile
        ? Math.max(from.bottom - headerHeight, previewBottom - innerHeight * 0.70)
        : from.top - headerHeight - 40;
      const endY = Math.max(headerHeight + 36, innerHeight * (mobile ? 0.36 : 0.46));
      const start = Math.max(0, window.scrollY + startOffset);
      const end = Math.max(start + 120, window.scrollY + to.top - endY);
      const progress = clamp((window.scrollY - start) / (end - start));
      if (progress === 0 || progress === 1 || from.width === 0 || to.width === 0) {
        reset();
        return;
      }

      const travel = ease(progress);
      const flip = ease(clamp((progress - 0.53) / 0.39));
      const sourceStyle = getComputedStyle(source);
      const targetStyle = getComputedStyle(target);
      const targetSize = parseFloat(targetStyle.fontSize);
      const startSize = mobile ? targetSize * 1.16 : parseFloat(sourceStyle.fontSize);
      const size = mix(startSize, targetSize, travel);
      const track = mix(parseFloat(sourceStyle.letterSpacing), parseFloat(targetStyle.letterSpacing), travel);
      const arc = mobile ? 0 : Math.sin(progress * Math.PI) * Math.min(160, innerWidth * 0.1);
      const left = mix(from.left, to.left, travel) + arc;
      const lineHeight = mix(mobile ? startSize : from.height, to.height, travel);
      const gapTop = previewBottom + 6;
      const gapTravel = mix(gapTop, Math.max(gapTop, to.top - lineHeight), travel);
      const top = mobile
        ? mix(gapTravel, to.top, ease(clamp((progress - 0.72) / 0.28)))
        : mix(from.top, to.top, travel);

      movingWord.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      movingWord.style.opacity = mobile ? String(ease(clamp(progress / 0.18))) : "1";
      movingWord.style.fontSize = `${size}px`;
      movingWord.style.letterSpacing = `${track}px`;
      movingWord.style.lineHeight = `${lineHeight}px`;
      faces.style.transform = `rotateX(${180 * flip}deg)`;
      source.style.opacity = "0";
      target.style.opacity = String(1 - clamp(progress / 0.12));
      movingWord.hidden = false;
    };

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(source);
    resize.observe(title);
    resize.observe(preview);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    document.fonts.addEventListener("loadingdone", schedule);
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", schedule);
      document.fonts.removeEventListener("loadingdone", schedule);
      reset();
    };
  }, []);

  return (
    <div ref={overlay} className="hero-about-motion" aria-hidden="true" hidden>
      <div ref={card} className="hero-about-motion-card">
        <span>Kashish<span className="hero-period">.</span></span>
        <span>Me</span>
      </div>
    </div>
  );
}
