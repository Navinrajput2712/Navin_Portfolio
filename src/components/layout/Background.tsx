"use client";
import { useEffect, useRef } from "react";

const R = 520; // pointer glow radius in px

/** Slow drifting aurora glows, a faint grid at the top, film grain, and a soft glow that follows the mouse. */
export default function Background() {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    let x = innerWidth / 2;
    let y = innerHeight / 3;
    let raf = 0;
    const paint = () => {
      raf = 0;
      if (spot.current) spot.current.style.transform = `translate3d(${x - R}px, ${y - R}px, 0)`;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (spot.current) spot.current.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div data-bg aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora-blob animate-aurora left-[-10vw] top-[-20vh] h-[60vh] w-[55vw]" style={{ background: "var(--color-accent)", opacity: 0.32 }} />
      <div className="aurora-blob animate-aurora right-[-12vw] top-[10vh] h-[55vh] w-[45vw]" style={{ background: "var(--color-accent-2)", opacity: 0.2, animationDelay: "-8s" }} />
      <div className="aurora-blob animate-aurora bottom-[-25vh] left-[25vw] h-[55vh] w-[50vw]" style={{ background: "var(--color-accent-3)", opacity: 0.16, animationDelay: "-15s" }} />
      <div className="grid-fade absolute inset-x-0 top-0 h-[90vh]" />
      <div ref={spot} className="absolute left-0 top-0 rounded-full opacity-0 transition-opacity duration-700" style={{ width: R * 2, height: R * 2, background: "radial-gradient(closest-side, color-mix(in oklab, var(--tint) 14%, transparent), transparent)" }} />
      <div className="grain absolute inset-0" />
    </div>
  );
}
