"use client";
import Link from "next/link";
import { useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useRole } from "../layout/RoleProvider";
import { RolePills } from "../layout/RoleSwitcher";
import TechLogo from "../ui/TechLogo";
import TiltCard from "../fx/TiltCard";
import { skills, skillCategories, categoryInfo, levelRank, levelSteps, levelLabel, type Skill, type SkillCategory } from "@/data/skills";
import { getProject } from "@/data/projects";
import { roleMeta } from "@/data/roles";
import { pages } from "@/data/pages";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const c = pages.skills.bento;

/** Role filter, then one section per category: sticky title on the left, 3D skill cards on the right. */
export default function SkillsExplorer() {
  const { role } = useRole();
  const flag = role === "all" ? "all" : roleMeta[role].flag;
  const visible = useMemo(() => skills.filter((s) => role === "all" || s.roles.includes(role)).sort((a, b) => levelRank[a.level] - levelRank[b.level]), [role]);

  return (
    <div>
      <div className="surface z-20 flex sm:sticky sm:top-[88px] flex-col gap-3 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
        <RolePills layoutId="skills-role" />
        <p className="px-2 text-[13.5px] text-muted" aria-live="polite">
          <span className="text-grad font-semibold">{visible.length}</span> {c.results}
        </p>
      </div>
      <div className="mt-10 grid gap-16 sm:gap-20">
        {skillCategories.map((cat, i) => (
          <Category key={cat} n={i + 1} cat={cat} items={visible.filter((s) => s.category === cat)} total={skills.filter((s) => s.category === cat).length} flag={flag} />
        ))}
      </div>
    </div>
  );
}

function Category({ n, cat, items, total, flag }: { n: number; cat: SkillCategory; items: Skill[]; total: number; flag: string }) {
  const reduce = useReduced();
  const { id, text } = categoryInfo[cat];
  return (
    <section aria-labelledby={`cat-${id}`} className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
      <motion.div
        className="lg:sticky lg:top-44 lg:self-start"
        initial={reduce ? { opacity: 0 } : { opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.8, ease: ease.outExpo }}
      >
        <p aria-hidden className="text-grad text-[56px] font-semibold leading-none tracking-tight sm:text-[72px]">
          {String(n).padStart(2, "0")}
        </p>
        <h3 id={`cat-${id}`} className="mt-3 text-[24px] font-semibold">
          {cat}
        </h3>
        <p className="mt-2 max-w-[34ch] text-[14.5px] text-muted">{text}</p>
        <p className="mt-4">
          <span className="chip !text-[12px]">
            {items.length} of {total} skills
          </span>
        </p>
      </motion.div>

      <div>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" style={{ perspective: 1400 }}>
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((s, i) => (
              <SkillCard key={s.name} s={s} i={i} />
            ))}
          </AnimatePresence>
        </ul>
        {items.length === 0 && <p className="surface p-5 text-[14px] text-muted">{c.none.replace("{role}", flag)}</p>}
      </div>
    </section>
  );
}

function SkillCard({ s, i }: { s: Skill; i: number }) {
  const reduce = useReduced();
  const related = s.relatedProjects.map(getProject).filter((p): p is NonNullable<typeof p> => !!p);
  const steps = levelSteps[s.level];

  return (
    <motion.li
      layout={reduce ? false : "position"}
      initial={reduce ? { opacity: 0 } : { opacity: 0, rotateX: -28, y: 40, scale: 0.94 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.8, delay: reduce ? 0 : (i % 3) * 0.08, ease: ease.outExpo }}
      style={{ transformOrigin: "50% 100%" }}
    >
      <TiltCard max={8} className="h-full rounded-[var(--radius-card)]">
        <article className="surface surface-hover relative flex h-full flex-col overflow-hidden p-5" style={{ ["--brand" as string]: s.brandColor }}>
          <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: s.brandColor }} />
          <div className="relative flex items-center gap-3.5">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-2xl border"
              style={{ borderColor: `color-mix(in oklab, ${s.brandColor} 40%, transparent)`, background: `color-mix(in oklab, ${s.brandColor} 12%, transparent)` }}
            >
              <TechLogo name={s.icon} color={s.brandColor} variant="icon" colored size={24} />
            </span>
            <div className="min-w-0">
              <h4 className="truncate text-[16.5px] font-semibold leading-tight">{s.name}</h4>
              <p className="mt-0.5 text-[12.5px] text-muted">{levelLabel[s.level]}</p>
            </div>
          </div>

          {/* 5-step meter */}
          <div className="relative mt-4 flex gap-1" role="img" aria-label={`${levelLabel[s.level]}: ${steps} of 5`}>
            {Array.from({ length: 5 }, (_, k) => (
              <motion.span
                key={k}
                className="h-1.5 flex-1 origin-left rounded-full"
                style={{ background: k < steps ? s.brandColor : "var(--glass-line)", boxShadow: k < steps ? `0 0 10px -2px ${s.brandColor}` : undefined }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 0.3 + k * 0.07, ease: ease.outExpo }}
              />
            ))}
          </div>

          <p className="relative mt-4 text-[14px] leading-relaxed text-muted">{s.note}</p>

          {related.length > 0 && (
            <div className="relative mt-auto pt-4">
              <p className="sr-only">{c.usedIn}</p>
              <ul className="flex flex-wrap gap-1.5">
                {related.slice(0, 3).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/projects/${p.slug}`} className="chip !text-[11.5px] transition-colors hover:text-text" title={p.title}>
                      {p.title.split(":")[0]}
                    </Link>
                  </li>
                ))}
                {related.length > 3 && (
                  <li className="chip !text-[11.5px]" title={related.slice(3).map((p) => p.title).join(", ")}>
                    +{related.length - 3}
                  </li>
                )}
              </ul>
            </div>
          )}
        </article>
      </TiltCard>
    </motion.li>
  );
}
