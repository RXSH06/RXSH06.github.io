"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Momentum scrolling: the page eases to a stop instead of halting on each wheel
// tick, and in-page anchor links glide to their section. Touch devices keep
// native scrolling (Lenis only smooths wheel input by default).
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, autoRaf: true });

    // Lenis's own `anchors` option starts a glide but doesn't cancel the
    // browser's native jump, so the page flashes to the target first. Handle
    // same-page links here and cancel the jump ourselves.
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = (e.target as Element | null)?.closest("a")?.getAttribute("href");
      if (!href?.startsWith("#") || href.length < 2) return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target);
    };
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
