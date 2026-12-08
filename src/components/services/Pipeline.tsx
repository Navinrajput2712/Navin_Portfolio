"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { TbCheck, TbLoader2 } from "react-icons/tb";
import { process } from "@/data/services";
import { useReduced } from "@/lib/use-reduced";

type S = "queued" | "running" | "passed";

/** Process steps: as you scroll, each step goes waiting → in progress (spinner) → done (✓). */
export default function Pipeline() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));
  useEffect(() => {
    if (reduce) setP(1); // eslint-disable-line react-hooks/set-state-in-effect
  }, [reduce]);

  const n = process.length;
  const state = (i: number): S => {
    const at = p * n; // 0..n
    if (at >= i + 0.9) return "passed";
    if (at >= i + 0.15) return "running";
    return "queued";
  };
  const done = process.filter((_, i) => state(i) === "passed").length;

  return (
    <div className="surface overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--glass-line)] px-5 py-4">
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[.06]" aria-hidden>
          <span className="block h-full origin-left rounded-full transition-transform duration-500" style={{ background: "var(--grad)", transform: `scaleX(${done / n})` }} />
        </span>
        <span aria-live="polite" className={`text-[13.5px] font-medium ${done === n ? "text-success" : "text-muted"}`}>
          {done === n ? "✓ Ready to ship" : `${done} of ${n} steps`}
        </span>
      </div>
      <ol ref={ref} className="relative grid gap-0 p-4 sm:p-6 lg:grid-cols-5 lg:gap-4">
        {process.map((s, i) => {
          const st = state(i);
          return (
            <li key={s.id} className="relative flex gap-4 py-3 lg:flex-col lg:items-center lg:text-center">
              {i < n - 1 && (
                <span aria-hidden className="absolute left-[23.5px] top-[60px] -bottom-3 w-px bg-[color:var(--glass-line)] lg:left-[calc(50%+24px)] lg:top-9 lg:bottom-auto lg:h-px lg:w-[calc(100%-48px+16px)]">
                  <span className={`absolute inset-0 origin-top bg-[color:var(--tint)] transition-transform duration-500 lg:origin-left ${st === "passed" ? "scale-100" : "max-lg:scale-y-0 lg:scale-x-0"}`} />
                </span>
              )}
              <span
                className={`relative z-10 grid size-12 shrink-0 place-items-center rounded-full border bg-[color:var(--color-bg)] transition-[color,border-color,box-shadow] duration-300 ${st === "passed" ? "border-success/50 text-success shadow-[0_0_24px_-6px_var(--color-success)]" : st === "running" ? "border-[color:var(--tint)] text-[color:var(--tint)]" : "border-line text-muted"}`}
              >
                {st === "passed" ? (
                  <motion.span initial={reduce ? false : { scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}>
                    <TbCheck className="size-5" aria-hidden />
                  </motion.span>
                ) : st === "running" ? (
                  <TbLoader2 className="size-5 animate-spin" aria-hidden />
                ) : (
                  <span className="text-[13px] font-semibold">{i + 1}</span>
                )}
              </span>
              <div className="min-w-0 pt-1 lg:pt-0">

                <h3 className="mt-1 text-[16.5px]">{s.title}</h3>
                <p className="mt-1 text-[13.5px] text-muted">{s.text}</p>
                <p className="mt-2 inline-block rounded-full border border-[color:var(--glass-line)] px-2.5 py-0.5 text-[11.5px] text-muted">{s.time}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
