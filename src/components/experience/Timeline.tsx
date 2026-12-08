"use client";
import Image from "next/image";
import { useRef } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import RotateIn from "../fx/RotateIn";
import TiltCard from "../fx/TiltCard";
import { RoleBadge } from "../ui/primitives";
import { LogoRow } from "../ui/TechLogo";
import { jobTypeLabel, type Job } from "@/data/experience";
import { roleVar } from "@/data/roles";
import { useReduced } from "@/lib/use-reduced";

/** `**71%**` → tinted numbers */
export function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <span key={i} className="font-semibold text-[color:var(--tint)]">
            {part.slice(2, -2)}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function JobPanel({ j }: { j: Job }) {
  return (
    <article className="surface relative overflow-hidden">
      <div className="relative aspect-[16/7] overflow-hidden">
        <Image src={j.image} alt="" fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/20 bg-black/40 text-[16px] font-bold text-white backdrop-blur">{j.logo}</span>
          <div className="min-w-0 text-white">
            <h3 className="text-[21px] leading-tight">{j.role}</h3>
            <p className="text-[14px] text-white/75">
              {j.company} · {j.location}
            </p>
          </div>
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">{jobTypeLabel[j.type]}</span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap gap-1.5">
          {j.roles.map((r) => (
            <RoleBadge key={r} role={r} />
          ))}
        </div>
        <p className="mt-4 text-[15.5px]">{j.summary}</p>
        <ul className="mt-4 grid gap-2.5">
          {j.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[14.5px] text-muted">
              <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[color:var(--tint)]" />
              <span>
                <Highlight text={h} />
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 border-t border-[color:var(--glass-line)] pt-4">
          <LogoRow names={j.stack} size={17} />
        </div>
      </div>
    </article>
  );
}

/** Vertical 3D timeline: a glowing spine fills as you scroll; job cards swing in from alternating sides. */
export default function Timeline({ jobs, label }: { jobs: Job[]; label: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} aria-label={label} className="relative grid gap-12 lg:gap-6">
      <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] rounded-full bg-[color:var(--glass-line)] lg:left-1/2 lg:-ml-px" />
      <motion.span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top rounded-full lg:left-1/2 lg:-ml-px" style={{ background: "var(--grad)", scaleY: reduce ? 1 : fill, boxShadow: "0 0 18px var(--color-accent)" }} />
      <AnimatePresence initial={false}>
        {jobs.map((j, i) => {
          const left = i % 2 === 0;
          return (
            <motion.li
              key={j.company + j.start}
              layout={!reduce}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="relative grid pl-14 lg:grid-cols-2 lg:gap-16 lg:pl-0"
              style={{ ["--tint" as string]: roleVar(j.roles[0]) }}
            >
              {/* node + date */}
              <span aria-hidden className="absolute left-[10px] top-7 grid size-5 place-items-center rounded-full border border-white/30 bg-[color:var(--color-bg)] lg:left-1/2 lg:-ml-2.5">
                <span className="size-2.5 rounded-full bg-[color:var(--tint)] shadow-[0_0_14px_var(--tint)]" />
              </span>
              <p className={`mb-3 text-[14px] font-semibold text-[color:var(--tint)] lg:mb-0 lg:pt-6 ${left ? "lg:order-2" : "lg:text-right"}`}>{j.period}</p>
              <RotateIn side={left ? -1 : 1} from={30} className={left ? "lg:order-1" : ""}>
                <TiltCard max={6} className="rounded-[var(--radius-card)]">
                  <JobPanel j={j} />
                </TiltCard>
              </RotateIn>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ol>
  );
}
