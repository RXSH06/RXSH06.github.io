"use client";

import type { RefObject } from "react";

// Subtly pulls an element toward the cursor while hovered, snapping back on leave.
// Takes an existing ref (created with useRef at the call site) so this hook never
// hands back a ref through an indirection, which the react-hooks/refs rule disallows.
// A few pixels reads as responsive; more starts to feel like a gimmick.
const MAX_PULL = 4;
const clampPull = (v: number) => Math.max(-MAX_PULL, Math.min(MAX_PULL, v));

export function useMagnetic<T extends HTMLElement>(elementRef: RefObject<T | null>, strength = 0.25) {
  const onMouseMove = (e: React.MouseEvent<T>) => {
    const el = elementRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${clampPull(x * strength)}px, ${clampPull(y * strength)}px)`;
  };

  const onMouseLeave = () => {
    const el = elementRef.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  return { onMouseMove, onMouseLeave };
}
