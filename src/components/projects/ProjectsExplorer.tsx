"use client";
import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TbSearch, TbX, TbChevronDown } from "react-icons/tb";
import { RolePills } from "../layout/RoleSwitcher";
import { useRole } from "../layout/RoleProvider";
import TiltCard from "../fx/TiltCard";
import { ProjectTile } from "../cards/Cards";
import { projects, allTags } from "@/data/projects";
import { pages } from "@/data/pages";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const c = pages.projects;

/** Glass filter bar (role, tech, search) over a grid of photo tiles that flip in and tilt toward the pointer. */
export default function ProjectsExplorer() {
  const { role, setRole } = useRole();
  const reduce = useReduced();
  const [tech, setTech] = useState("");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());

  const list = useMemo(
    () =>
      projects
        .filter((p) => role === "all" || p.roles.includes(role))
        .filter((p) => !tech || p.stack.includes(tech))
        .filter((p) => !query || `${p.title} ${p.summary} ${p.stack.join(" ")} ${p.client}`.toLowerCase().includes(query))
        .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date)),
    [role, tech, query],
  );

  return (
    <div>
      <div className="surface flex flex-col gap-3 p-3 lg:flex-row lg:items-center lg:justify-between">
        <RolePills layoutId="projects-role" />
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2 text-[13px] text-muted" aria-live="polite">
            {c.results(list.length)}
          </span>
          <label className="relative">
            <span className="sr-only">{c.tech}</span>
            <select value={tech} onChange={(e) => setTech(e.target.value)} className="input h-10 appearance-none !rounded-full !py-0 pr-9 !text-[13.5px] sm:w-[170px]">
              <option value="">{c.allTech}</option>
              {allTags.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <TbChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          </label>
          <label className="relative flex-1 sm:flex-none">
            <span className="sr-only">{c.search}</span>
            <TbSearch aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.searchPlaceholder} className="input h-10 !rounded-full !py-0 pl-10 !text-[13.5px] sm:w-[220px]" />
          </label>
        </div>
      </div>

      <motion.ul layout={reduce ? false : "position"} className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1400 }}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li
              key={p.slug}
              layout={reduce ? false : true}
              initial={reduce ? { opacity: 0 } : { opacity: 0, rotateX: -40, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 60, scale: 0.85, transition: { duration: 0.25 } }}
              transition={{ duration: 0.7, delay: reduce ? 0 : Math.min(i, 6) * 0.06, ease: ease.outExpo }}
              style={{ transformOrigin: "50% 100%" }}
            >
              <TiltCard className="h-full rounded-[var(--radius-card)]">
                <ProjectTile p={p} />
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {list.length === 0 && (
        <div className="surface mt-8 p-10 text-center">
          <p className="text-[20px] font-semibold">{c.emptyTitle}</p>
          <p className="mt-1 text-muted">{c.emptyText}</p>
          <button
            type="button"
            className="btn btn-sm mt-5"
            onClick={() => {
              setQ("");
              setTech("");
              setRole("all");
            }}
          >
            <TbX className="size-4" aria-hidden /> {c.clear}
          </button>
        </div>
      )}
    </div>
  );
}
