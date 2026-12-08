"use client";
import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TbSearch } from "react-icons/tb";
import FilterPills from "../ui/FilterPills";
import TiltCard from "../fx/TiltCard";
import RotateIn from "../fx/RotateIn";
import { PostCard } from "../cards/Cards";
import { posts, postCategories, type PostCategory } from "@/data/posts";
import { pages } from "@/data/pages";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const c = pages.blog;

/** Glass filter bar, a big featured photo card, then a grid of photo cards that flip in and tilt. */
export default function BlogList() {
  const reduce = useReduced();
  const [cat, setCat] = useState<PostCategory | "all">("all");
  const [q, setQ] = useState("");
  const query = useDeferredValue(q.trim().toLowerCase());
  const sorted = useMemo(() => [...posts].sort((a, b) => b.date.localeCompare(a.date)), []);
  const list = sorted.filter((p) => (cat === "all" || p.category === cat) && (!query || `${p.title} ${p.excerpt} ${p.tags.join(" ")}`.toLowerCase().includes(query)));
  const featured = cat === "all" && !query ? sorted.find((p) => p.featured) : undefined;
  const rest = list.filter((p) => p !== featured);

  return (
    <div>
      <div className="surface flex flex-col gap-3 p-3 lg:flex-row lg:items-center lg:justify-between">
        <FilterPills
          label={c.filter}
          layoutId="blog-cat"
          value={cat}
          onChange={setCat}
          options={[{ id: "all" as const, label: c.all, count: posts.length }, ...postCategories.map((x) => ({ id: x, label: x, count: posts.filter((p) => p.category === x).length }))]}
        />
        <label className="relative">
          <span className="sr-only">{c.search}</span>
          <TbSearch aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={c.searchPlaceholder} className="input h-10 !rounded-full !py-0 pl-10 !text-[13.5px] lg:w-[240px]" />
        </label>
      </div>

      {featured && (
        <RotateIn className="mt-10" from={26}>
          <TiltCard max={5} className="rounded-[var(--radius-card)]">
            <PostCard post={featured} big />
          </TiltCard>
        </RotateIn>
      )}

      <motion.ul layout={reduce ? false : "position"} className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1400 }}>
        <AnimatePresence mode="popLayout">
          {rest.map((p, i) => (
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
                <PostCard post={p} />
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="surface mt-6 p-10 text-center text-muted">{c.empty}</p>}
    </div>
  );
}
