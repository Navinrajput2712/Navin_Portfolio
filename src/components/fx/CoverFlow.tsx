"use client";
import { Children, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReduced } from "@/lib/use-reduced";

/**
 * Pinned 3D carousel driven by vertical scroll: the section sticks, and the cards slide sideways
 * through a cover-flow — the centre card faces you, neighbours turn away and recede.
 */
export default function CoverFlow({ children, label, heading, className = "" }: { children: React.ReactNode; label: string; heading?: React.ReactNode; className?: string }) {
  const items = Children.toArray(children);
  const n = items.length;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pos = useTransform(scrollYProgress, [0.05, 0.95], [0, n - 1], { clamp: true });
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1], { clamp: true });

  if (reduce) {
    return (
      <section ref={ref} aria-label={label} className={className}>
        {heading}
        <div className="wrap mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {items.map((c, i) => (
            <div key={i} className="w-[min(80vw,420px)] shrink-0 snap-center">
              {c}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} aria-label={label} className={`relative ${className}`} style={{ height: `${100 + (n - 1) * 42}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        {heading}
        <div className="relative mt-8 h-[min(62svh,540px)] w-full [perspective:1500px]" style={{ ["--cw" as string]: "min(78vw, 440px)" }}>
          <div className="absolute inset-0 [transform-style:preserve-3d]">
            {items.map((c, i) => (
              <FlowCard key={i} i={i} pos={pos}>
                {c}
              </FlowCard>
            ))}
          </div>
        </div>
        <div className="wrap mt-8">
          <div className="mx-auto h-[3px] max-w-[240px] overflow-hidden rounded-full bg-[color:var(--glass-line)]">
            <motion.div className="h-full origin-left rounded-full" style={{ scaleX: bar, background: "var(--grad)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowCard({ i, pos, children }: { i: number; pos: MotionValue<number>; children: React.ReactNode }) {
  const d = useTransform(pos, (p) => i - p);
  const x = useTransform(d, (v) => `${v * 78}%`);
  const rotateY = useTransform(d, (v) => Math.max(-62, Math.min(62, v * -38)));
  const z = useTransform(d, (v) => -Math.min(Math.abs(v), 3) * 170);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 3) * 0.06);
  const opacity = useTransform(d, (v) => Math.max(0, 1 - Math.max(0, Math.abs(v) - 1.4) * 0.6));
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  return (
    <motion.div className="absolute left-1/2 top-0 h-full will-change-transform" style={{ width: "var(--cw)", marginLeft: "calc(var(--cw) / -2)", x, rotateY, z, scale, opacity, zIndex }}>
      {children}
    </motion.div>
  );
}
