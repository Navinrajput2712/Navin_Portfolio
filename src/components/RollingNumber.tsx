"use client";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

// Each digit is a column of 0–9 that rolls into place (transform only, no layout shift).
export default function RollingNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 0,
  className = "",
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const reduce = useReduced();
  const text = value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const chars = [...text];
  return (
    <span ref={ref} className={`inline-flex whitespace-nowrap tabular-nums ${className}`}>
      <span className="sr-only">{`${prefix}${text}${suffix}`}</span>
      {prefix && <span aria-hidden className="text-[color:var(--tint)]">{prefix}</span>}
      {chars.map((ch, i) => {
        const d = Number(ch);
        if (Number.isNaN(d))
          return (
            <span key={i} aria-hidden>
              {ch}
            </span>
          );
        return (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden leading-none">
            <span className="invisible">0</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col"
              initial={reduce ? false : { y: "0em" }}
              animate={inView || reduce ? { y: `${-d}em` } : undefined}
              transition={{ duration: 1.4, delay: delay + (chars.length - i) * 0.07, ease: ease.outExpo }}
            >
              {Array.from({ length: 10 }, (_, k) => (
                <span key={k} className="block h-[1em] leading-none">
                  {k}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
      {suffix && <span aria-hidden className="text-[color:var(--tint)]">{suffix}</span>}
    </span>
  );
}
