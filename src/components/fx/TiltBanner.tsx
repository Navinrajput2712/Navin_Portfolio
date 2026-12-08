"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduced } from "@/lib/use-reduced";

/** Big rounded photo banner: the photo zooms out as the page loads, and the card tilts back in 3D as you scroll past it. */
export default function TiltBanner({ image, children, className = "" }: { image?: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 96px", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div ref={ref} className="[perspective:1600px]">
      <motion.div
        className={`on-photo relative isolate flex overflow-hidden rounded-[32px] border border-white/10 shadow-[0_40px_100px_-40px_rgba(0,0,0,.8)] ${className}`}
        style={reduce ? undefined : { rotateX, scale, transformOrigin: "50% 0%" }}
      >
        <div aria-hidden className="absolute inset-0 -z-10 bg-[#0b0b14]" />
        {image && (
          <motion.div className="absolute inset-[-6%] -z-10" style={reduce ? undefined : { y: imgY }} initial={reduce ? false : { scale: 1.18 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}>
            <Image src={image} alt="" fill priority sizes="(max-width: 1240px) 100vw, 1240px" className="object-cover" />
          </motion.div>
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05050a] via-[#05050a]/70 to-[#05050a]/10" />
        <div aria-hidden className="absolute -left-20 -top-28 -z-10 size-[380px] rounded-full opacity-40 blur-[90px]" style={{ background: "var(--grad)" }} />
        {children}
      </motion.div>
    </div>
  );
}
