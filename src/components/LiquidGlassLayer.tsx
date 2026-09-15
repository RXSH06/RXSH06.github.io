"use client";

import { useEffect } from "react";

const SVG_NS = "http://www.w3.org/2000/svg";
// Displacement maps are smooth gradients, so they can be generated small and
// stretched to the element's size by feImage without visible loss.
const MAP_MAX = 320;

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

// Only Chromium renders SVG filters referenced from backdrop-filter.
// Safari/Firefox keep the plain blur material from globals.css.
function supportsRefraction() {
  const ua = navigator.userAgent;
  return /(Chrome|Chromium|Edg)\//.test(ua) && !/(Firefox|FxiOS|CriOS)\//.test(ua);
}

// Encodes, per pixel, which way the backdrop should be sampled so the rim of a
// rounded rect bends light like a convex glass bezel. R = x offset, G = y offset,
// 128 = no displacement.
function buildDisplacementMap(w: number, h: number, radius: number, bezel: number) {
  const k = Math.min(1, MAP_MAX / Math.max(w, h));
  const mw = Math.max(2, Math.round(w * k));
  const mh = Math.max(2, Math.round(h * k));
  const r = Math.min(radius * k, mw / 2, mh / 2);
  const b = Math.max(1, bezel * k);

  const canvas = document.createElement("canvas");
  canvas.width = mw;
  canvas.height = mh;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(mw, mh);
  const data = img.data;
  const hw = mw / 2;
  const hh = mh / 2;

  for (let y = 0; y < mh; y++) {
    for (let x = 0; x < mw; x++) {
      const px = x + 0.5 - hw;
      const py = y + 0.5 - hh;
      const qx = Math.abs(px) - (hw - r);
      const qy = Math.abs(py) - (hh - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const outside = Math.hypot(ox, oy);
      const depth = -(outside + Math.min(Math.max(qx, qy), 0) - r);

      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0 && outside > 0) {
        nx = ox / outside;
        ny = oy / outside;
      } else if (qx > qy) {
        nx = 1;
      } else {
        ny = 1;
      }
      if (px < 0) nx = -nx;
      if (py < 0) ny = -ny;

      const t = depth >= b ? 0 : 1 - Math.max(depth, 0) / b;
      const m = t * t;
      const i = (y * mw + x) * 4;
      // Sample inward so the rim compresses what's behind it (sampling outward
      // would read past the element's box and darken the edge).
      data[i] = 128 - nx * m * 127;
      data[i + 1] = 128 - ny * m * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function createRefractionFilter(
  defs: SVGDefsElement,
  id: string,
  w: number,
  h: number,
  map: string,
  scale: number,
) {
  const el = (tag: string, attrs: Record<string, string | number>) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  };

  const filter = el("filter", {
    id,
    x: 0,
    y: 0,
    width: w,
    height: h,
    filterUnits: "userSpaceOnUse",
    "color-interpolation-filters": "sRGB",
  });

  filter.appendChild(
    el("feImage", { href: map, x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none", result: "map" }),
  );

  // Each colour channel bends by a slightly different amount, giving the faint
  // prismatic fringe real glass shows at its edge. Kept close together so it
  // reads as a hint, not a rainbow.
  const channels: [string, number, string][] = [
    ["r", 1, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],
    ["g", 0.97, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],
    ["b", 0.94, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"],
  ];
  for (const [name, factor, matrix] of channels) {
    filter.appendChild(
      el("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "map",
        scale: (scale * factor).toFixed(2),
        xChannelSelector: "R",
        yChannelSelector: "G",
        result: `d${name}`,
      }),
    );
    filter.appendChild(el("feColorMatrix", { in: `d${name}`, type: "matrix", values: matrix, result: name }));
  }
  filter.appendChild(el("feBlend", { in: "r", in2: "g", mode: "screen", result: "rg" }));
  filter.appendChild(el("feBlend", { in: "rg", in2: "b", mode: "screen" }));

  defs.appendChild(filter);
}

// Watches the page for `.glass` controls and `.panel` cards, including ones React
// adds later or that gain the class (like the nav on scroll). Glass controls get
// a refraction filter sized to them; both get cursor-local coordinates for their
// rim highlight / hover spotlight.
export function LiquidGlassLayer() {
  useEffect(() => {
    const refract = supportsRefraction();

    let defs: SVGDefsElement | null = null;
    let svg: SVGSVGElement | null = null;
    if (refract) {
      svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("width", "0");
      svg.setAttribute("height", "0");
      svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none";
      defs = document.createElementNS(SVG_NS, "defs");
      svg.appendChild(defs);
      document.body.appendChild(svg);
    }

    const filterIds = new Map<string, string>();
    const filterUsers = new Map<string, number>();
    const elementKey = new Map<HTMLElement, string>();
    const known = new Set<HTMLElement>();
    const visible = new Set<HTMLElement>();
    const pendingRefraction = new Set<HTMLElement>();
    let filterCounter = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let rimFrame = 0;
    let scanFrame = 0;
    let refractionTimer = 0;

    const releaseFilter = (key: string) => {
      const users = (filterUsers.get(key) ?? 1) - 1;
      if (users > 0) {
        filterUsers.set(key, users);
        return;
      }
      filterUsers.delete(key);
      const id = filterIds.get(key);
      filterIds.delete(key);
      if (id) defs?.querySelector(`#${id}`)?.remove();
    };

    const applyRefraction = (el: HTMLElement) => {
      if (!defs) return;
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      if (w < 4 || h < 4) return;
      const radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
      const key = `${w}x${h}x${Math.round(radius)}`;
      const previous = elementKey.get(el);
      if (previous === key) return;

      let id = filterIds.get(key);
      if (!id) {
        const bezel = clamp(Math.min(w, h) * 0.3, 8, 30);
        const map = buildDisplacementMap(w, h, radius, bezel);
        if (!map) return;
        id = `liquid-glass-${filterCounter++}`;
        createRefractionFilter(defs, id, w, h, map, bezel * 1.1);
        filterIds.set(key, id);
      }
      filterUsers.set(key, (filterUsers.get(key) ?? 0) + 1);
      if (previous) releaseFilter(previous);
      elementKey.set(el, key);

      // Enough frost to read as a surface, clear enough that the rim's bend shows.
      const blur = clamp(Math.min(w, h) * 0.12, 4, 10).toFixed(1);
      const value = `blur(${blur}px) url(#${id}) saturate(160%)`;
      el.style.backdropFilter = value;
      el.style.setProperty("-webkit-backdrop-filter", value);
    };

    // Resizes arrive in bursts (window drags, fonts loading); rebuilding a map
    // per frame would stall, so wait for them to settle.
    const flushRefraction = () => {
      refractionTimer = 0;
      for (const el of pendingRefraction) if (known.has(el)) applyRefraction(el);
      pendingRefraction.clear();
    };
    const queueRefraction = (el: HTMLElement) => {
      if (!refract || !el.classList.contains("glass")) return;
      pendingRefraction.add(el);
      window.clearTimeout(refractionTimer);
      refractionTimer = window.setTimeout(flushRefraction, 120);
    };

    const updateRims = () => {
      rimFrame = 0;
      for (const el of visible) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--lx", `${pointerX - rect.left}px`);
        el.style.setProperty("--ly", `${pointerY - rect.top}px`);
      }
    };
    const queueRims = () => {
      if (!rimFrame) rimFrame = requestAnimationFrame(updateRims);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) queueRefraction(entry.target as HTMLElement);
    });
    const intersectionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(el);
        else visible.delete(el);
      }
      queueRims();
    });

    const track = (el: HTMLElement) => {
      known.add(el);
      resizeObserver.observe(el);
      intersectionObserver.observe(el);
      queueRefraction(el);
    };

    const forget = (el: HTMLElement) => {
      known.delete(el);
      visible.delete(el);
      pendingRefraction.delete(el);
      resizeObserver.unobserve(el);
      intersectionObserver.unobserve(el);
      const key = elementKey.get(el);
      if (key) releaseFilter(key);
      elementKey.delete(el);
      el.style.removeProperty("backdrop-filter");
      el.style.removeProperty("-webkit-backdrop-filter");
      el.style.removeProperty("--lx");
      el.style.removeProperty("--ly");
    };

    const scan = () => {
      scanFrame = 0;
      const found = new Set(document.querySelectorAll<HTMLElement>(".glass, .panel"));
      for (const el of known) if (!found.has(el)) forget(el);
      for (const el of found) if (!known.has(el)) track(el);
    };
    const queueScan = () => {
      if (!scanFrame) scanFrame = requestAnimationFrame(scan);
    };

    const mutationObserver = new MutationObserver(queueScan);
    mutationObserver.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class"],
    });

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      queueRims();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", queueRims, { passive: true });
    scan();

    return () => {
      cancelAnimationFrame(rimFrame);
      cancelAnimationFrame(scanFrame);
      window.clearTimeout(refractionTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", queueRims);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      for (const el of [...known]) forget(el);
      svg?.remove();
    };
  }, []);

  return null;
}
