"use client";
import { motion } from "motion/react";
import TechLogo from "../ui/TechLogo";
import TiltCard from "../fx/TiltCard";
import { skills, coreStack, levelLabel } from "@/data/skills";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

/** The six main skills as big 3D glass cards: glowing logo, name, what it's for, projects count. */
export default function CoreStack({ compact = false }: { compact?: boolean }) {
  const reduce = useReduced();
  const items = coreStack.map((c) => ({ ...c, s: skills.find((s) => s.name === c.name) })).filter((c) => c.s);

  return (
    <ul className={`grid gap-3 sm:gap-4 ${compact ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2 md:grid-cols-3 xl:grid-cols-6"}`} style={{ perspective: 1200 }}>
      {items.map(({ name, tag, s }, i) => {
        const skill = s!;
        const n = skill.relatedProjects.length;
        return (
          <motion.li
            key={name}
            initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: i % 2 ? 40 : -40, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: reduce ? 0.3 : 0.9, delay: reduce ? 0 : i * 0.07, ease: ease.outExpo }}
          >
            <TiltCard max={14} className="h-full rounded-[var(--radius-card)]">
              <div className={`surface surface-hover relative flex h-full flex-col items-center overflow-hidden text-center ${compact ? "px-3 py-6" : "px-4 py-8"}`} style={{ ["--brand" as string]: skill.brandColor }}>
                {/* brand-coloured light from the top */}
                <span aria-hidden className="pointer-events-none absolute -top-16 left-1/2 size-40 -translate-x-1/2 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80" style={{ background: skill.brandColor }} />
                <span aria-hidden className={`relative grid place-items-center rounded-full border [transform:translateZ(40px)] ${compact ? "size-16" : "size-20"}`} style={{ borderColor: `color-mix(in oklab, ${skill.brandColor} 45%, transparent)`, background: `radial-gradient(circle at 50% 35%, color-mix(in oklab, ${skill.brandColor} 28%, transparent), color-mix(in oklab, ${skill.brandColor} 6%, transparent) 70%)`, boxShadow: `0 0 40px -8px color-mix(in oklab, ${skill.brandColor} 60%, transparent)` }}>
                  <TechLogo name={skill.icon} color={skill.brandColor} variant="icon" colored size={compact ? 30 : 36} />
                </span>
                <p className={`relative mt-4 font-semibold [transform:translateZ(24px)] ${compact ? "text-[16px]" : "text-[18px]"}`}>{name}</p>
                <p className="relative mt-0.5 text-[13px] text-muted">{tag}</p>
                {!compact && (
                  <p className="relative mt-4 flex flex-wrap items-center justify-center gap-1.5 text-[12px]">
                    <span className="chip !text-[11.5px]">{levelLabel[skill.level]}</span>
                    {n > 0 && <span className="chip !text-[11.5px]">{n} project{n === 1 ? "" : "s"}</span>}
                  </p>
                )}
              </div>
            </TiltCard>
          </motion.li>
        );
      })}
    </ul>
  );
}
