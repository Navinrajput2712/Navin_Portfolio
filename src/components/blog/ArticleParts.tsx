"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { TbCheck, TbCopy, TbBrandX, TbBrandLinkedin } from "react-icons/tb";
import { pages } from "@/data/pages";
import { ui } from "@/data/ui";
import { useReduced } from "@/lib/use-reduced";

/** Reading progress bar under the header. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return <motion.div aria-hidden className="no-print fixed inset-x-0 top-12 z-40 h-[2px] origin-left bg-[color:var(--tint)]" style={{ scaleX: x }} />;
}

/** Sticky table of contents; a marker slides to the heading you're reading. */
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const reduce = useReduced();
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  if (!items.length) return null;
  return (
    <nav aria-label={pages.blog.toc} className="sticky top-20">
      <p className="text-[13px] font-semibold">{pages.blog.toc}</p>
      <ul className="relative mt-3 border-l border-line">
        {items.map((i) => (
          <li key={i.id} className="relative">
            {active === i.id && <motion.span layoutId="toc-marker" className="absolute -left-px top-0 h-full w-[2px] bg-[color:var(--tint)]" transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }} />}
            <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined} className={`block py-1.5 pl-4 text-[13.5px] leading-snug transition-colors ${active === i.id ? "text-text" : "text-muted hover:text-text"}`}>
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Share({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[13.5px] text-muted">{ui.text.share}</span>
      <a className="btn btn-sm" target="_blank" rel="noopener noreferrer" href={`https://x.com/intent/post?text=${enc(title)}&url=${enc(url)}`}>
        <TbBrandX className="size-4" aria-hidden /> X
      </a>
      <a className="btn btn-sm" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>
        <TbBrandLinkedin className="size-4" aria-hidden /> LinkedIn
      </a>
      <button
        type="button"
        className="btn btn-sm"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          } catch {}
        }}
      >
        {copied ? <TbCheck className="size-4 text-success" aria-hidden /> : <TbCopy className="size-4" aria-hidden />} <span aria-live="polite">{copied ? ui.text.copied : ui.text.copyLink}</span>
      </button>
    </div>
  );
}
