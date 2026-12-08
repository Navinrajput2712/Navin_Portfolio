"use client";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { useReduced } from "@/lib/use-reduced";

// Smooth scrolling (off with reduced motion). Lenis is mounted beside the app, not around it,
// so turning it off never remounts the page. MotionConfig makes every motion animation
// respect the user's reduced-motion setting (transforms off, opacity kept).
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReduced();
  return (
    <MotionConfig reducedMotion="user">
      {!reduce && <ReactLenis root options={{ lerp: 0.12, anchors: { offset: -72 } }} />}
      {children}
    </MotionConfig>
  );
}
