"use client";
import { motion } from "motion/react";
import RotateIn from "../fx/RotateIn";
import { learning } from "@/data/skills";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const R = 30;
const C = 2 * Math.PI * R;

/** "Currently learning" as glass cards with a gradient progress ring that draws in when seen. */
export default function LearningTerminal({ title }: { title: string }) {
  const reduce = useReduced();
  return (
    <ul className="grid gap-3" aria-label={title}>
      {learning.map((l, i) => (
        <RotateIn as="li" key={l.name} side={-1} from={24 + i * 6}>
          <div className="surface surface-hover flex items-center gap-5 p-5">
            <svg viewBox="0 0 72 72" className="size-[72px] shrink-0 -rotate-90" role="img" aria-label={`${Math.round(l.progress * 100)}%`}>
              <defs>
                <linearGradient id={`lg-${i}`} x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="55%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
              </defs>
              <circle cx="36" cy="36" r={R} fill="none" stroke="var(--glass-line)" strokeWidth="6" />
              <motion.circle
                cx="36"
                cy="36"
                r={R}
                fill="none"
                stroke={`url(#lg-${i})`}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={C}
                initial={{ strokeDashoffset: reduce ? C * (1 - l.progress) : C }}
                whileInView={{ strokeDashoffset: C * (1 - l.progress) }}
                viewport={{ once: true }}
                transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : 0.2 + i * 0.15, ease: ease.outExpo }}
              />
            </svg>
            <div className="min-w-0">
              <p className="text-[19px] font-semibold">
                {l.name} <span className="text-[14px] font-medium text-muted">{Math.round(l.progress * 100)}%</span>
              </p>
              <p className="mt-0.5 text-[14.5px] text-muted">{l.note}</p>
            </div>
          </div>
        </RotateIn>
      ))}
    </ul>
  );
}
