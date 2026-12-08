"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

// Skip the transition on the first page load (keeps LCP fast); play it on every navigation after.
let booted = false;

/**
 * Page transition: a gradient bar sweeps across the top and the new page swings up
 * from a slight 3D tilt while it fades and un-blurs in.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReduced();
  // read (not set) during render so server, hydration and StrictMode's double render all agree
  const [first] = useState(() => typeof window === "undefined" || !booted);
  useEffect(() => {
    booted = true;
  }, []);

  if (first) return <>{children}</>;

  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className="no-print pointer-events-none fixed inset-x-0 top-0 z-[75] h-[3px] origin-left"
          style={{ background: "var(--grad)" }}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{ scaleX: { duration: 0.5, ease: ease.inOut }, opacity: { duration: 0.75, times: [0, 0.7, 1] } }}
        />
      )}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, rotateX: 7, filter: "blur(8px)" }}
        // end with no transform/filter so fixed and sticky children behave normally
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transitionEnd: { filter: "none", transform: "none" } }}
        transition={{ duration: reduce ? 0.2 : 0.75, ease: ease.outExpo }}
        style={{ transformPerspective: 1600, transformOrigin: "50% 0%" }}
      >
        {children}
      </motion.div>
    </>
  );
}
