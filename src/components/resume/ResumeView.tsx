"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { TbDownload, TbPrinter } from "react-icons/tb";
import { useRole } from "../layout/RoleProvider";
import { resume, resumeLabels, resumeKeyForRole, type ResumeKey } from "@/data/resume";
import { site, realHref } from "@/data/site";
import { pages } from "@/data/pages";
import { formatDate } from "@/lib/format";
import { useReduced } from "@/lib/use-reduced";

const c = pages.resume;
const keys: ResumeKey[] = ["general", "fullstack", "aiml", "ai"];
const imageFor: Record<ResumeKey, string> = {
  general: "/images/towers.jpg",
  fullstack: "/images/desk.jpg",
  aiml: "/images/flatlay.jpg",
  ai: "/images/hero-galaxy.jpg",
}; // TODO: replace
const tintFor: Record<ResumeKey, string> = {
  general: "var(--color-role-software)",
  fullstack: "var(--color-role-fullstack)",
  aiml: "var(--color-role-aiml)",
  ai: "var(--color-role-ai)",
};

/** A diff line: added lines flash green, removed lines flash red and collapse (600ms). */
function Line({ children, as = "li", className = "", ref }: { children: React.ReactNode; as?: "li" | "p" | "span"; className?: string; ref?: React.Ref<HTMLElement> }) {
  const reduce = useReduced();
  const M = as === "li" ? motion.li : as === "p" ? motion.p : motion.span;
  // AnimatePresence "popLayout" measures exiting children through their ref
  const r = ref as React.Ref<never>;
  if (reduce)
    return (
      <M ref={r} className={className}>
        {children}
      </M>
    );
  return (
    <M
      ref={r}
      layout="position"
      className={`relative ${className}`}
      initial={{ opacity: 0, backgroundColor: "rgba(74, 222, 128, 0.24)" }}
      animate={{ opacity: 1, backgroundColor: "rgba(74, 222, 128, 0)", transition: { opacity: { duration: 0.2 }, backgroundColor: { duration: 0.6, delay: 0.2 } } }}
      exit={{ opacity: 0, backgroundColor: "rgba(248, 113, 113, 0.28)", transition: { opacity: { duration: 0.6, ease: "easeIn" }, backgroundColor: { duration: 0.15 } } }}
    >
      {children}
    </M>
  );
}

export default function ResumeView() {
  const { role } = useRole();
  const reduce = useReduced();
  const [picked, setPicked] = useState<ResumeKey | null>(null);
  const k = picked ?? resumeKeyForRole(role);
  const pdf = realHref(site.resumes[k]);
  const jobs = resume.experience.map((j) => ({ ...j, bullets: j.bullets.filter((b) => b.for.includes(k)) })).filter((j) => j.bullets.length);
  const projects = resume.projects.filter((p) => p.for.includes(k));

  return (
    <div style={{ "--tint": tintFor[k] } as React.CSSProperties}>
      {/* version picker: four photo cards */}
      <section className="wrap no-print pb-8" aria-label={c.selector}>
        <div role="radiogroup" aria-label={c.selector} className="grid grid-cols-2 gap-3 lg:grid-cols-4" style={{ perspective: 1200 }}>
          {keys.map((x, i) => {
            const on = x === k;
            return (
              <motion.button
                key={x}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setPicked(x)}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const next = keys[(i + d + keys.length) % keys.length];
                  setPicked(next);
                  (e.currentTarget.parentElement?.children[keys.indexOf(next)] as HTMLElement | undefined)?.focus();
                }}
                tabIndex={on ? 0 : -1}
                animate={reduce ? undefined : { rotateX: on ? 0 : 8, scale: on ? 1 : 0.96, y: on ? -4 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={`on-photo relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-[var(--radius-card)] border p-4 text-left transition-[border-color,box-shadow] duration-300 sm:aspect-[16/10] ${on ? "border-[color:var(--tint)] shadow-[0_20px_60px_-20px_var(--tint)]" : "border-white/10"}`}
                style={{ ["--tint" as string]: tintFor[x], transformOrigin: "50% 100%" }}
              >
                <Image src={imageFor[x]} alt="" fill sizes="(max-width: 1024px) 50vw, 300px" className={`-z-10 object-cover transition-[transform,filter] duration-700 ${on ? "scale-105" : "grayscale-[60%]"}`} />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <span>
                  <span className="flex items-center gap-2 text-[16px] font-semibold">
                    <span className="size-2 rounded-full" style={{ background: tintFor[x], boxShadow: `0 0 10px ${tintFor[x]}` }} />
                    {resumeLabels[x]}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>
        <div className="surface mt-4 flex flex-wrap items-center gap-2 p-3">
          {pdf && (
            <a href={pdf} download className="btn btn-sm btn-pri">
              <TbDownload className="size-4" aria-hidden /> {c.download}
            </a>
          )}
          <button type="button" onClick={() => window.print()} className="btn btn-sm">
            <TbPrinter className="size-4" aria-hidden /> {c.print}
          </button>
          <span className="ml-auto px-2 text-[13px] text-muted">
            {c.updated}: <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time>
          </span>
        </div>
      </section>

      {/* the résumé: plain semantic HTML so ATS parsers and printers read it cleanly */}
      <section className="wrap pb-24 print:px-0 print:pb-0" aria-label={`${resumeLabels[k]} résumé`}>
        <article className="print-plain surface mx-auto max-w-[860px] p-6 sm:p-10 print:max-w-none print:border-0 print:p-0">
          <header className="border-b border-[color:var(--glass-line)] pb-6">
            <h2 className="text-[clamp(26px,3.4vw,36px)]">{site.name}</h2>
            <p className="mt-1 text-[17px] text-[color:var(--tint)]">
              <AnimatePresence mode="popLayout" initial={false}>
                <Line as="span" key={k} className="inline-block rounded px-0.5">
                  {resumeLabels[k]}
                </Line>
              </AnimatePresence>
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13.5px] text-muted">
              <a href={`mailto:${site.email}`} className="link-u">
                {site.email}
              </a>
              <span>{site.location}</span>
              <a href={site.url} className="link-u">
                {site.url.replace(/^https?:\/\//, "")}
              </a>
            </p>
          </header>

          <Block title={c.sections.summary}>
            <AnimatePresence mode="popLayout" initial={false}>
              <Line as="p" key={k} className="rounded px-1 text-[15.5px] leading-relaxed">
                {resume.summary[k]}
              </Line>
            </AnimatePresence>
          </Block>

          <Block title={c.sections.skills}>
            <ul className="flex flex-wrap gap-1.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {resume.skills[k].map((s) => (
                  <Line key={s} className="chip">
                    {s}
                  </Line>
                ))}
              </AnimatePresence>
            </ul>
          </Block>

          <Block title={c.sections.experience}>
            <div className="grid gap-6">
              {jobs.map((j) => (
                <div key={j.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h4 className="text-[16.5px]">
                      {j.role} · <span className="text-muted">{j.company}</span>
                    </h4>
                    <span className="text-[13px] text-muted">{j.period}</span>
                  </div>
                  <ul className="mt-2 grid gap-1">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {j.bullets.map((b) => (
                        <Line key={b.text} className="rounded py-0.5 pl-5 text-[15px] leading-relaxed before:absolute before:left-1.5 before:text-muted before:content-['–']">
                          {b.text}
                        </Line>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              ))}
            </div>
          </Block>

          <Block title={c.sections.projects}>
            <ul className="grid gap-1.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {projects.map((p) => (
                  <Line key={p.name} className="rounded px-1 py-0.5 text-[15px]">
                    <strong className="font-semibold">{p.name}</strong> <span className="text-muted">— {p.text}</span>
                  </Line>
                ))}
              </AnimatePresence>
            </ul>
          </Block>

          <Block title={c.sections.education}>
            <p className="text-[15px]">{resume.education}</p>
          </Block>

          <Block title={c.sections.certifications}>
            <p className="text-[15px]">{resume.certifications}</p>
          </Block>
        </article>
      </section>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h3 className="mb-3 flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-[color:var(--tint)]">{title}<span aria-hidden className="h-px flex-1 bg-[color:var(--glass-line)]" /></h3>
      {children}
    </section>
  );
}
