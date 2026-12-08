"use client";
import { Children, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReduced } from "@/lib/use-reduced";

/**
 * 3D stacking cards: each card pins near the top while the next one slides up over it.
 * Cards underneath tilt back in 3D, shrink and darken, so the pile reads as a deck.
 * Pass the cards as children (server-rendered nodes are fine).
 */
export default function StackCards({ children, top = 110, gap = 26, className = "" }: { children: React.ReactNode; top?: number; gap?: number; className?: string }) {
  const items = Children.toArray(children);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  if (reduce) {
    return (
      <div ref={ref} className={`grid gap-6 ${className}`}>
        {items.map((c, i) => (
          <div key={i}>{c}</div>
        ))}
      </div>
    );
  }
  return (
    <div ref={ref} className={className}>
      {items.map((c, i) => (
        <StackItem key={i} i={i} n={items.length} progress={scrollYProgress} top={top} gap={gap}>
          {c}
        </StackItem>
      ))}
    </div>
  );
}

function StackItem({ i, n, progress, top, gap, children }: { i: number; n: number; progress: MotionValue<number>; top: number; gap: number; children: React.ReactNode }) {
  const self = useRef<HTMLDivElement>(null);
  const last = i === n - 1;
  const range = [i / n, 1];
  const scale = useTransform(progress, range, [1, last ? 1 : 1 - (n - 1 - i) * 0.045]);
  const back = useTransform(progress, range, [0, last ? 0 : 12]);
  const shade = useTransform(progress, range, [0, last ? 0 : 0.55]);
  // entrance: the card swings up from a steep tilt as it scrolls in from below
  const { scrollYProgress: enter } = useScroll({ target: self, offset: ["start end", "start start"] });
  const tiltIn = useTransform(enter, [0, 0.85], [-32, 0]);
  const rotateX = useTransform(() => tiltIn.get() + back.get());
  const y = useTransform(enter, [0, 0.85], [90, 0]);

  return (
    <div ref={self} className="sticky top-0 flex h-[100svh] items-start justify-center [perspective:1400px]" style={{ paddingTop: top + i * gap }}>
      <motion.div className="relative w-full will-change-transform" style={{ scale, rotateX, y, transformOrigin: "50% 0%" }}>
        {children}
        <motion.span aria-hidden className="pointer-events-none absolute inset-0 rounded-[var(--radius-card)] bg-black" style={{ opacity: shade }} />
      </motion.div>
    </div>
  );
}
