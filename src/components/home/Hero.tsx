"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TbArrowRight, TbDownload } from "react-icons/tb";
import HeroDeck from "../fx/HeroDeck";
import RollingNumber from "../RollingNumber";
import { StatusDot } from "../ui/primitives";
import { useRole } from "../layout/RoleProvider";
import { site, realHref } from "@/data/site";
import { projects } from "@/data/projects";
import { roleMeta } from "@/data/roles";
import { resumeKeyForRole } from "@/data/resume";
import { pages } from "@/data/pages";
import { useReduced } from "@/lib/use-reduced";

const c = pages.home.hero;
const deck = projects
  .filter((p) => p.featured)
  .concat(projects.filter((p) => !p.featured))
  .slice(0, 5)
  .map((p) => ({ src: p.cover, title: p.title, tag: roleMeta[p.roles[0]].short, href: `/projects/${p.slug}` }));
// put the strongest card in the middle of the fan
const fan = [deck[3], deck[1], deck[0], deck[2], deck[4]].filter(Boolean);

/** Role names flip over in 3D, one after another. */
function RoleFlip() {
  const reduce = useReduced();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % site.roles.length), 2600);
    return () => clearInterval(id);
  }, [reduce]);
  return (
    <span className="relative inline-grid [perspective:600px]" aria-live="off">
      {/* sizing layer: the longest role keeps the line width stable */}
      <span className="invisible col-start-1 row-start-1" aria-hidden>
        an {site.roles.reduce((a, b) => (b.length > a.length ? b : a))}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={site.roles[i]}
          className="col-start-1 row-start-1 whitespace-nowrap"
          initial={{ rotateX: -90, opacity: 0, y: "40%" }}
          animate={{ rotateX: 0, opacity: 1, y: "0%" }}
          exit={{ rotateX: 90, opacity: 0, y: "-40%" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "50% 50% -20px" }}
        >
          <span className="text-muted">{/^[aeiou]/i.test(site.roles[i]) ? "an" : "a"} </span>
          <span className="text-grad">{site.roles[i]}</span>
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const { role } = useRole();
  const pdf = realHref(site.resumes[resumeKeyForRole(role)]);
  return (
    <section className="wrap relative grid items-center gap-14 pb-16 pt-10 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-24" aria-labelledby="hero-title">
      <div>
        <p className="rise eyebrow">
          <StatusDot className="-ml-0.5" /> {site.availability.label}
        </p>
        <h1 id="hero-title" className="rise h-display mt-7" style={{ ["--d" as string]: ".06s" }}>
          {site.name}
        </h1>
        <p className="rise mt-5 text-[clamp(22px,2.6vw,34px)] font-semibold leading-tight tracking-tight" style={{ ["--d" as string]: ".14s" }}>
          <span className="text-muted">I&apos;m </span>
          <RoleFlip />
        </p>
        <p className="rise lede mt-5" style={{ ["--d" as string]: ".22s" }}>
          {site.identity}
        </p>
        <div className="rise mt-9 flex flex-wrap gap-3" style={{ ["--d" as string]: ".3s" }}>
          <Link href="/projects" className="btn btn-pri">
            {c.projects} <TbArrowRight className="size-4" aria-hidden />
          </Link>
          {pdf && (
            <a href={pdf} download className="btn">
              <TbDownload className="size-4" aria-hidden /> {c.resume}
            </a>
          )}
        </div>
        <dl className="rise mt-12 grid max-w-[520px] grid-cols-2 gap-3 sm:grid-cols-4" style={{ ["--d" as string]: ".38s" }}>
          {site.stats.map((s, i) => (
            <div key={s.label} className="surface flex flex-col-reverse !rounded-2xl px-4 py-3.5">
              <dt className="mt-1.5 text-[12px] leading-tight text-muted">{s.label}</dt>
              <dd className="text-[26px] font-semibold leading-none tracking-tight">
                <RollingNumber value={s.value} suffix={s.suffix} delay={0.4 + i * 0.1} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <HeroDeck cards={fan} />
    </section>
  );
}
