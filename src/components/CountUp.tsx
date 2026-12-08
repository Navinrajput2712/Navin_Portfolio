"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

export default function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 0,
  duration = 1.6,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const reduce = useReduced();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration, delay, ease: ease.outExpo, onUpdate: setV });
    return () => c.stop();
  }, [inView, reduce, to, delay, duration]);
  const shown = reduce ? to : v;
  return (
    <span ref={ref} className="tabular-nums whitespace-nowrap" aria-label={`${prefix}${to.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`}>
      <span aria-hidden>
        {prefix}
        {shown.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
        <span className="text-[color:var(--tint)]">{suffix}</span>
      </span>
    </span>
  );
}
