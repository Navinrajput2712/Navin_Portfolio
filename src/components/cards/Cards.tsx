// Photo cards shared across pages. Server components: safe to pass as children to the 3D scroll wrappers.
import Image from "next/image";
import Link from "next/link";
import { TbArrowUpRight, TbClock } from "react-icons/tb";
import { RoleBadge } from "../ui/primitives";
import { LogoRow } from "../ui/TechLogo";
import type { Project } from "@/data/projects";
import { statusLabel } from "@/data/projects";
import type { Post } from "@/data/posts";
import { formatDate } from "@/data/posts";
import type { Job } from "@/data/experience";
import { jobTypeLabel } from "@/data/experience";
import { roleVar } from "@/data/roles";
import { formatMetric } from "@/lib/format";

/** Wide project card for the 3D stack: big photo on one side, story and metrics on the other. */
export function ProjectStackCard({ p, i }: { p: Project; i: number }) {
  const tint = roleVar(p.roles[0]);
  return (
    <article className="surface group relative grid overflow-hidden !rounded-[28px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" style={{ ["--tint" as string]: tint }}>
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[440px]">
        <Image src={p.cover} alt={`${p.title} cover`} fill sizes="(max-width: 768px) 100vw, 640px" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">0{i + 1}</span>
      </div>
      <div className="flex flex-col p-6 sm:p-9">
        <div className="flex flex-wrap items-center gap-2">
          {p.roles.slice(0, 2).map((r) => (
            <RoleBadge key={r} role={r} />
          ))}
          <span className="text-[12.5px] text-muted">· {p.year}</span>
        </div>
        <h3 className="mt-4 text-[clamp(26px,3vw,38px)] leading-[1.05]">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {p.title}
          </Link>
        </h3>
        <p className="mt-3 text-[16px] text-muted">{p.summary}</p>
        <dl className="mt-6 grid grid-cols-3 gap-3">
          {p.metrics.slice(0, 3).map((m) => (
            <div key={m.label} className="flex flex-col-reverse rounded-2xl border border-[color:var(--glass-line)] bg-white/[.03] p-3">
              <dt className="mt-1 text-[11.5px] leading-tight text-muted">{m.label}</dt>
              <dd className="text-[20px] font-semibold tracking-tight" style={{ color: tint }}>
                {formatMetric(m)}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex items-center justify-between gap-4 pt-7">
          <LogoRow names={p.stack.slice(0, 5)} size={18} />
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[color:var(--glass-line)] transition-all duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[color:var(--tint)] group-hover:text-black">
            <TbArrowUpRight className="size-5" aria-hidden />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Tall photo card for grids and carousels. */
export function ProjectTile({ p }: { p: Project }) {
  const tint = roleVar(p.roles[0]);
  return (
    <article className="surface surface-hover group relative flex h-full flex-col overflow-hidden" style={{ ["--tint" as string]: tint }}>
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image src={p.cover} alt={`${p.title} cover`} fill sizes="(max-width: 768px) 100vw, 420px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[11.5px] font-medium text-white backdrop-blur">
          <span className="size-1.5 rounded-full" style={{ background: p.status === "live" || p.status === "shipped" ? "#4ade80" : "#fbbf24" }} />
          {statusLabel[p.status]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <RoleBadge role={p.roles[0]} />
          <span className="text-[12.5px] text-muted">{p.year}</span>
        </div>
        <h3 className="mt-3 text-[21px] leading-tight">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[14.5px] text-muted">{p.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <LogoRow names={p.stack.slice(0, 4)} size={16} />
          <TbArrowUpRight className="size-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--tint)]" aria-hidden />
        </div>
      </div>
    </article>
  );
}

/** Article card with a cover photo. */
export function PostCard({ post, big = false }: { post: Post; big?: boolean }) {
  return (
    <article className="surface surface-hover group relative flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden ${big ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        <Image src={post.cover} alt="" fill sizes={big ? "(max-width: 1024px) 100vw, 800px" : "(max-width: 768px) 100vw, 440px"} className="object-cover transition-transform duration-700 group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11.5px] font-medium text-white backdrop-blur">{post.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className={`${big ? "text-[clamp(22px,2.6vw,32px)]" : "text-[19px]"} leading-snug`}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-2 text-muted ${big ? "text-[16px]" : "line-clamp-2 text-[14.5px]"}`}>{post.excerpt}</p>
        <p className="mt-auto flex items-center gap-3 pt-5 text-[12.5px] text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="flex items-center gap-1">
            <TbClock className="size-3.5" aria-hidden /> {post.readTime}
          </span>
        </p>
      </div>
    </article>
  );
}

/** Job card with a photo strip on top. */
export function JobCard({ j, compact = false }: { j: Job; compact?: boolean }) {
  const tint = roleVar(j.roles[0]);
  return (
    <article className="surface group relative flex h-full flex-col overflow-hidden" style={{ ["--tint" as string]: tint }}>
      <div className="relative aspect-[16/7] overflow-hidden">
        <Image src={j.image} alt="" fill sizes="(max-width: 768px) 100vw, 560px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <span className="grid size-11 place-items-center rounded-xl border border-white/20 bg-black/40 text-[14px] font-bold text-white backdrop-blur">{j.logo}</span>
          <span className="rounded-full bg-black/45 px-2.5 py-1 text-[11.5px] font-medium text-white backdrop-blur">{j.period}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[13px] font-medium" style={{ color: tint }}>
          {jobTypeLabel[j.type]} · {j.location}
        </p>
        <h3 className="mt-1.5 text-[20px] leading-tight">{j.role}</h3>
        <p className="text-[15px] text-muted">{j.company}</p>
        {!compact && <p className="mt-3 text-[15px] text-muted">{j.summary}</p>}
        <div className="mt-auto pt-5">
          <LogoRow names={j.stack.slice(0, 6)} size={16} />
        </div>
      </div>
    </article>
  );
}
