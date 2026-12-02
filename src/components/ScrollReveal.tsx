"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

export default function ScrollReveal() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const layers = new Map<HTMLElement, number>();
    let frame = 0;
    let collect = true;

    function clearLayer(layer: HTMLElement) {
      delete layer.dataset.revealState;
      layer.style.removeProperty("--reveal-edge");
      layer.style.removeProperty("--reveal-feather");
    }

    function paint() {
      frame = 0;
      if (preference.matches) return;
      if (collect) {
        for (const layer of layers.keys()) if (!layer.isConnected) layers.delete(layer);
        document.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((layer) => {
          if (!layers.has(layer)) layers.set(layer, 0);
        });
        collect = false;
      }

      const height = window.innerHeight;
      const feather = Math.min(134, Math.max(66, height * .13));
      const remaining = document.documentElement.scrollHeight - (window.scrollY + height) - 1;
      // Let the edge clear the footer even when the document runs out of scroll room.
      const end = Math.max(0, 1 - Math.max(0, remaining) / (height * .32));
      const line = height * .96 + end * (height * .04 + feather + 2);
      const updates = [];

      for (const [layer, previous] of layers) {
        if (previous === 1) continue;
        const rect = layer.getBoundingClientRect();
        if (!rect.height) continue;
        const seen = Math.min(1, Math.max(0, (line - rect.top) / (rect.height + feather)));
        const progress = Math.max(previous, seen);
        if (progress === 0 && layer.dataset.revealState === "waiting") continue;
        updates.push({ layer, progress, distance: rect.height + feather });
      }

      for (const { layer, progress, distance } of updates) {
        layers.set(layer, progress);
        if (progress === 1) {
          clearLayer(layer);
        } else {
          layer.dataset.revealState = progress === 0 ? "waiting" : "partial";
          layer.style.setProperty("--reveal-edge", `${progress * distance}px`);
          layer.style.setProperty("--reveal-feather", `${feather}px`);
        }
      }
    }

    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(paint);
    }

    function updatePreference() {
      if (preference.matches) {
        for (const layer of layers.keys()) clearLayer(layer);
        layers.clear();
        collect = true;
      } else {
        paint();
      }
    }

    const mutations = new MutationObserver(() => { collect = true; schedule(); });
    mutations.observe(document.body, { childList: true, subtree: true });
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", updatePreference);
    paint();

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", updatePreference);
      for (const layer of layers.keys()) clearLayer(layer);
    };
  }, [pathname]);

  return null;
}
