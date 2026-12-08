"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import Image from "next/image";
import { TbArrowRight, TbHome } from "react-icons/tb";
import { allPages } from "@/data/site";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { pages } from "@/data/pages";

const c = pages.notFound;

function distance(a: string, b: string) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return d[b.length];
}

const candidates = [
  ...allPages.map((p) => ({ href: p.href, label: p.label })),
  ...projects.map((p) => ({ href: `/projects/${p.slug}`, label: p.title })),
  ...posts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title })),
];

/** 404 photo card: big gradient number, the closest three pages as pills, and a way home. */
export default function NotFoundTerminal() {
  const path = usePathname() || "/wrong-path";
  const suggestions = useMemo(() => {
    const q = path.toLowerCase();
    const last = q.split("/").filter(Boolean).pop() ?? q;
    return candidates
      .map((x) => {
        const h = x.href.toLowerCase();
        const tail = h.split("/").filter(Boolean).pop() ?? h;
        const score = Math.min(distance(q, h), distance(last, tail) + 1) - (h.includes(last) && last.length > 2 ? 3 : 0);
        return { ...x, score };
      })
      .sort((a, b) => a.score - b.score)
      .filter((x, i, arr) => arr.findIndex((y) => y.href === x.href) === i)
      .slice(0, 3);
  }, [path]);

  return (
    <section className="wrap grid min-h-[calc(100svh-96px)] place-items-center py-10" aria-labelledby="nf-title">
      <div className="[perspective:1600px] w-full max-w-[920px]">
        <div className="on-photo rise relative isolate overflow-hidden rounded-[32px] border border-white/10 p-8 text-center sm:p-14">
          <Image src="/images/island.jpg" alt="" fill priority sizes="(max-width: 920px) 100vw, 920px" className="-z-10 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05050a] via-[#05050a]/70 to-[#05050a]/30" />
          <p className="text-grad text-[clamp(96px,18vw,200px)] font-semibold leading-none tracking-[-0.05em]" aria-hidden>
            404
          </p>
          <h1 id="nf-title" className="mt-2 text-[clamp(26px,3.4vw,40px)] font-semibold">
            {c.title}
          </h1>
          <p className="mx-auto mt-3 max-w-[48ch] break-all text-muted">
            <span className="rounded-full border border-white/15 bg-black/30 px-3 py-0.5 text-[14px] text-white/85">{path}</span>
          </p>
          <p className="mt-8 text-[14px] font-medium text-white/80">{c.didYouMean}</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2">
            {suggestions.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="btn btn-sm">
                  {s.label} <TbArrowRight className="size-3.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/" className="btn btn-pri mt-8">
            <TbHome className="size-4" aria-hidden /> {c.home}
          </Link>
        </div>
      </div>
    </section>
  );
}
