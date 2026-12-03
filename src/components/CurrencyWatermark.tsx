"use client";

import { useEffect, useRef } from "react";

/**
 * Decorative background: faint currency symbols, tone-on-tone with the silver
 * page background, drifting slower than the page as you scroll (parallax).
 *
 * - Two identical tiles stacked vertically; the offset wraps at one tile height,
 *   so the pattern loops seamlessly on pages of any length.
 * - Positions are fixed (not random) so server and client render the same markup.
 * - Transform-only updates inside requestAnimationFrame; disabled when the
 *   visitor prefers reduced motion.
 */

const SYMBOLS: { c: string; x: number; y: number; size: number; rot: number }[] = [
  { c: "₹", x: 6, y: 6, size: 120, rot: -12 },
  { c: "$", x: 78, y: 4, size: 96, rot: 10 },
  { c: "€", x: 42, y: 16, size: 72, rot: -6 },
  { c: "£", x: 88, y: 28, size: 110, rot: 14 },
  { c: "¥", x: 18, y: 34, size: 88, rot: 8 },
  { c: "₩", x: 60, y: 40, size: 64, rot: -14 },
  { c: "₹", x: 32, y: 54, size: 140, rot: 6 },
  { c: "€", x: 82, y: 58, size: 84, rot: -10 },
  { c: "$", x: 4, y: 68, size: 70, rot: 16 },
  { c: "£", x: 52, y: 74, size: 60, rot: -4 },
  { c: "¥", x: 70, y: 86, size: 104, rot: 12 },
  { c: "₹", x: 14, y: 90, size: 76, rot: -8 },
];

/** How fast the symbols move relative to the page scroll (0 = fixed, 1 = with the page). */
const PARALLAX = 0.18;

function Tile() {
  return (
    <div className="relative h-screen w-full">
      {SYMBOLS.map((s, i) => (
        <span
          key={i}
          className="absolute select-none font-display font-bold leading-none"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            fontSize: `clamp(${Math.round(s.size * 0.55)}px, ${(s.size / 14).toFixed(2)}vw, ${s.size}px)`,
            transform: `rotate(${s.rot}deg)`,
          }}
        >
          {s.c}
        </span>
      ))}
    </div>
  );
}

export function CurrencyWatermark() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        el.style.transform = "translate3d(0,0,0)";
        return;
      }
      const tile = window.innerHeight;
      const offset = (window.scrollY * PARALLAX) % tile;
      el.style.transform = `translate3d(0, ${-offset}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener?.("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener?.("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="watermark pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={layer} className="will-change-transform">
        <Tile />
        <Tile />
      </div>
    </div>
  );
}
