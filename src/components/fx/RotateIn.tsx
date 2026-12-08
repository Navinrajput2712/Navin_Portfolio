"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduced } from "@/lib/use-reduced";

/**
 * Scroll-linked 3D entrance: the element starts tilted away (rotateX), lower and smaller,
 * and swings flat as it scrolls up the screen. `side` adds a rotateY swing from the left or right.
 */
export default function RotateIn({ children, className = "", from = 38, side = 0, as = "div" }: { children: React.ReactNode; className?: string; from?: number; side?: -1 | 0 | 1; as?: "div" | "li" | "article" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 62%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [from, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [side * 22, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.15, 1]);
  const M = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  if (reduce) return <M className={className}>{children}</M>;
  return (
    <M ref={ref as React.Ref<never>} className={className} style={{ rotateX, rotateY, y, scale, opacity, transformPerspective: 1200, transformOrigin: "50% 100%" }}>
      {children}
    </M>
  );
}
