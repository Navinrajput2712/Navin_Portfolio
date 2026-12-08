"use client";
import { motion } from "motion/react";
import { useReduced } from "@/lib/use-reduced";

export type PillOption<T extends string> = { id: T; label: string; color?: string; count?: number };

/** Segmented filter buttons; the active background slides between them (shared layout). */
export default function FilterPills<T extends string>({
  options,
  value,
  onChange,
  label,
  layoutId,
  className = "",
}: {
  options: PillOption<T>[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  layoutId: string;
  className?: string;
}) {
  const reduce = useReduced();
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-1.5 ${className}`}>
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button key={o.id} type="button" aria-pressed={on} onClick={() => onChange(o.id)} className="pill">
            {on && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-10 rounded-full border bg-white/[.08]"
                style={{ borderColor: o.color ? `color-mix(in oklab, ${o.color} 55%, transparent)` : "var(--color-line-2)" }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            {o.color && <span className="size-1.5 rounded-full" style={{ background: o.color }} aria-hidden />}
            {o.label}
            {o.count !== undefined && <span className="text-[11px] opacity-60">{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
