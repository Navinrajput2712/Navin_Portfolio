"use client";
import { useEffect, useRef } from "react";
import { useScroll, useVelocity } from "motion/react";
import TechLogo from "../ui/TechLogo";
import { skills } from "@/data/skills";
import { useReduced } from "@/lib/use-reduced";

const half = Math.ceil(skills.length / 2);
const rows = [skills.slice(0, half), skills.slice(half)];

/** Two infinite rows of logos moving in opposite directions; faster while you scroll; hover pauses a row. */
export default function LogoMarquee({ label }: { label: string }) {
  const reduce = useReduced();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const paused = useRef<[boolean, boolean]>([false, false]);

  useEffect(() => {
    if (reduce) return;
    const x = [0, 0];
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      const boost = 1 + Math.min(4, Math.abs(velocity.get()) / 600);
      tracks.current.forEach((el, i) => {
        if (!el || paused.current[i]) return;
        const w = el.scrollWidth / 2;
        x[i] = (x[i] - (i === 0 ? 1 : -1) * 36 * boost * dt) % w;
        if (x[i] > 0) x[i] -= w;
        el.style.transform = `translate3d(${x[i]}px,0,0)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce, velocity]);

  return (
    <div className="mask-x grid gap-3 overflow-hidden py-2" role="region" aria-label={label}>
      {rows.map((row, i) => (
        <div
          key={i}
          className="overflow-hidden"
          onPointerEnter={() => (paused.current[i] = true)}
          onPointerLeave={() => (paused.current[i] = false)}
        >
          <div
            ref={(el) => {
              tracks.current[i] = el;
            }}
            className={`flex w-max gap-3 will-change-transform ${reduce ? "flex-wrap justify-center !w-full" : ""}`}
          >
            {(reduce ? row : [...row, ...row]).map((s, k) => (
              <span key={`${s.name}-${k}`} aria-hidden={k >= row.length} className="group flex h-12 items-center gap-2.5 rounded-lg border border-line bg-surface/70 px-4">
                <TechLogo name={s.icon} color={s.brandColor} variant="icon" size={20} />
                <span className="text-[14px] font-medium text-muted transition-colors group-hover:text-text">{s.name}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
