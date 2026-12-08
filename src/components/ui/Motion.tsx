"use client";
// Scroll-triggered entrances and the cursor spotlight for cards.
import { useRef } from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { blurIn, fadeOnly, fadeUp, maskReveal, scaleIn, container } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const variants = { fadeUp, blurIn, scaleIn, maskReveal } as const;

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; variant?: keyof typeof variants; i?: number };

/** Fades its children in (once) when they scroll into view. */
export function Reveal({ delay = 0, variant = "fadeUp", i = 0, children, ...rest }: RevealProps) {
  const reduce = useReduced();
  return (
    <motion.div
      variants={reduce ? fadeOnly : variants[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      custom={i + delay / 0.05}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** A list whose children (StaggerItem) enter one after another. */
export function Stagger({ children, className, as = "div", gap = 0.05, delay = 0 }: { children: React.ReactNode; className?: string; as?: "div" | "ul" | "ol" | "dl"; gap?: number; delay?: number }) {
  const C = motion[as];
  return (
    <C className={className} variants={container(gap, delay)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }}>
      {children}
    </C>
  );
}

export function StaggerItem({ children, className, as = "div", variant = "fadeUp", ...rest }: HTMLMotionProps<"div"> & { as?: "div" | "li"; variant?: keyof typeof variants }) {
  const reduce = useReduced();
  const C = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <C className={className} variants={reduce ? fadeOnly : variants[variant]} {...rest}>
      {children}
    </C>
  );
}

/**
 * A card with a soft glow that follows the pointer (transform only).
 * Put content inside; give it `group` so a BorderBeam can run on hover.
 */
export function SpotlightCard({ children, className = "", glow = "var(--tint)", size = 360, ...rest }: React.HTMLAttributes<HTMLDivElement> & { glow?: string; size?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLSpanElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current || !spot.current) return;
        const r = ref.current.getBoundingClientRect();
        spot.current.style.transform = `translate(${e.clientX - r.left - size / 2}px, ${e.clientY - r.top - size / 2}px)`;
      }}
      className={`group relative overflow-hidden ${className}`}
      {...rest}
    >
      <span
        ref={spot}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ width: size, height: size, background: `radial-gradient(closest-side, color-mix(in oklab, ${glow} 14%, transparent), transparent)` }}
      />
      {children}
    </div>
  );
}
