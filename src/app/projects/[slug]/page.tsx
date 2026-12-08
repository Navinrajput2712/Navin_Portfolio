import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { TbArrowLeft, TbArrowUpRight, TbBrandGithub, TbPlayerPlay } from "react-icons/tb";
import { projects, getProject, realLink } from "@/data/projects";
import { posts, formatDate } from "@/data/posts";
import { roleMeta, roleVar } from "@/data/roles";
import { site } from "@/data/site";
import { pages } from "@/data/pages";
import { jsonLd } from "@/lib/format";
import CountUp from "@/components/CountUp";
import { LanguageBar } from "@/components/projects/ProjectCover";
import TiltBanner from "@/components/fx/TiltBanner";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import ArchDiagram, { EvalBars } from "@/components/projects/ArchDiagram";
import NextProject from "@/components/projects/NextProject";
import { SectionHead } from "@/components/ui/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Motion";
import { RoleBadge, StatusDot } from "@/components/ui/primitives";
import TechLogo from "@/components/ui/TechLogo";

type Props = { params: Promise<{ slug: string }> };
const c = pages.project;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title} · ${roleMeta[p.roles[0]].label} case study`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} · ${site.name}`, description: p.summary, type: "article", url: `/projects/${p.slug}` },
    twitter: { card: "summary_large_image", title: `${p.title} · ${site.name}`, description: p.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  const tint = roleVar(p.roles[0]);
  const related = posts.filter((x) => p.relatedPosts?.includes(x.slug));
  const links = [
    { href: realLink(p.links.live), label: "Live", Icon: TbArrowUpRight, pri: true },
    { href: realLink(p.links.github), label: "Code", Icon: TbBrandGithub },
    { href: realLink(p.links.video), label: "Video", Icon: TbPlayerPlay },
  ].filter((l) => l.href);
  const ld = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    dateCreated: p.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: p.stack.join(", "),
    url: `${site.url}/projects/${p.slug}`,
  };

  return (
    <article style={{ ["--tint" as string]: tint }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      {/* hero: the cover photo as a 3D banner */}
      <header className="wrap pb-6 pt-4">
        <Link href="/projects" className="rise mb-4 inline-flex min-h-[40px] items-center gap-2 rounded-full px-1 text-[14px] text-muted hover:text-text">
          <TbArrowLeft className="size-4" aria-hidden /> {c.back}
        </Link>
        <TiltBanner image={p.cover} className="min-h-[480px] items-end md:min-h-[600px]">
          <div className="w-full p-6 sm:p-10 md:p-14">
            <div className="rise flex flex-wrap items-center gap-2">
              {p.roles.map((r) => (
                <RoleBadge key={r} role={r} short={false} />
              ))}
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 text-[12px] text-white backdrop-blur">
                <StatusDot pulse={p.status === "live"} color={p.status === "in-progress" ? "#fbbf24" : "#4ade80"} /> {pages.projects.status[p.status]}
              </span>
            </div>
            <h1 className="rise h-page mt-6 max-w-[16ch]" style={{ ["--d" as string]: ".08s" }}>
              {p.title}
            </h1>
            <p className="rise lede mt-5" style={{ ["--d" as string]: ".16s" }}>
              {p.summary}
            </p>
            {links.length > 0 && (
              <div className="rise mt-8 flex flex-wrap gap-2.5" style={{ ["--d" as string]: ".22s" }}>
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${l.pri ? "btn-pri" : ""}`}>
                    <l.Icon className="size-4" aria-hidden /> {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </TiltBanner>
        {/* meta row */}
        <ul className="rise mt-6 flex flex-wrap gap-2" style={{ ["--d" as string]: ".26s" }}>
          {[p.year, p.role, p.team, p.duration, p.client].filter(Boolean).map((x, k) => (
            <li key={k} className="chip">
              {x}
            </li>
          ))}
        </ul>
      </header>

      {/* 3 result metrics, counting up one by one */}
      <section className="wrap section-sm" aria-label={c.results}>
        <dl className="grid gap-4 sm:grid-cols-3">
          {p.metrics.map((m, k) => (
            <RotateIn key={m.label} side={k === 0 ? -1 : k === 2 ? 1 : 0} className="surface flex flex-col-reverse gap-2 p-7">
              <dt className="text-[14px] text-muted">{m.label}</dt>
              <dd className="text-grad text-[clamp(38px,4.6vw,56px)] font-semibold leading-none tracking-tight">
                <CountUp to={m.value} decimals={m.decimals ?? 0} prefix={m.prefix} suffix={m.suffix} delay={k * 0.45} />
              </dd>
            </RotateIn>
          ))}
        </dl>
      </section>

      {/* problem / who it's for / solution */}
      <section className="wrap grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16" aria-labelledby="problem-title">
        <Reveal>
          <p className="eyebrow capitalize">{c.problem.label}</p>
          <h2 id="problem-title" className="mt-5 text-[30px]">
            {c.problem.title}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">{p.problem}</p>
          <p className="mt-6 text-[13px] font-medium text-[color:var(--tint)]">{c.who}</p>
          <p className="mt-1.5 text-[16px]">{p.audience}</p>
        </Reveal>
        <Reveal delay={0.1} className="surface p-7">
          <p className="text-[13px] font-medium text-[color:var(--tint)]">{c.solution}</p>
          <p className="mt-3 text-[17px] leading-relaxed">{p.solution}</p>
          <div className="mt-6">
            <LanguageBar langs={p.languages} />
          </div>
        </Reveal>
      </section>

      {/* architecture */}
      <section className="wrap section-sm" aria-labelledby="arch-title">
        <SectionHead n={2} label={c.architecture.label} title={c.architecture.title} id="arch-title" />
        <div className="surface mt-8 p-4 sm:p-8">
          <ArchDiagram arch={p.architecture} tint={tint} label={c.architecture.title} />
        </div>
      </section>

      {/* features */}
      <section className="wrap" aria-labelledby="features-title">
        <SectionHead n={3} label={c.features.label} title={c.features.title} id="features-title" />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {p.features.map((f, k) => (
            <RotateIn key={f.title} side={k % 2 ? 1 : -1}>
            <TiltCard className="h-full rounded-[var(--radius-card)]">
            <div className="surface relative h-full overflow-hidden">
              {f.image && (
                <div className="relative aspect-video border-b border-line">
                  <Image src={f.image} alt={f.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              )}
              <div className="p-6">
                <span className="grid size-10 place-items-center rounded-full text-[14px] font-semibold text-black" style={{ background: "var(--grad)" }}>{k + 1}</span>
                <h3 className="mt-4 text-[20px]">{f.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{f.text}</p>
              </div>
            </div>
            </TiltCard>
            </RotateIn>
          ))}
        </div>
      </section>

      {/* ML / AI block */}
      {p.ml && (
        <section className="wrap section-sm" aria-labelledby="ml-title">
          <SectionHead n={4} {...(p.ml.kind === "llm" ? c.llm : c.ml)} id="ml-title" />
          <div className="mt-8 grid gap-3 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <dl className="surface grid h-full gap-5 p-6">
                {[
                  ["dataset", p.ml.dataset],
                  ["model", p.ml.model],
                  [p.ml.kind === "llm" ? "tuning" : "training", p.ml.training],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[13px] font-medium capitalize text-[color:var(--tint)]">{k}</dt>
                    <dd className="mt-1 text-[15.5px] text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="surface h-full p-6">
                <p className="text-[13px] font-medium text-muted">{c.evalVs}</p>
                <div className="mt-5">
                  <EvalBars rows={p.ml.eval} tint={tint} labels={[c.baseline, c.ours]} />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* challenges & solutions + impact */}
      <section className={`wrap ${p.ml ? "" : "section-sm"} grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]`} aria-labelledby="challenges-title">
        <div>
          <SectionHead n={p.ml ? 5 : 4} label={c.challenges.label} title={c.challenges.title} id="challenges-title" />
          <Stagger className="mt-8 grid gap-3">
            {p.challenges.map((ch) => (
              <StaggerItem key={ch.title} className="surface surface-hover p-6">
                <p className="text-[17px] font-semibold">{ch.title}</p>
                <p className="mt-2 text-[15.5px] text-muted">{ch.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <div className="grid content-start gap-10 lg:pt-[92px]">
          <div>
            <p className="eyebrow capitalize">{c.impact}</p>
            <ul className="mt-4 grid gap-2.5">
              {p.impact.map((x) => (
                <li key={x} className="flex gap-2.5 text-[16px]">
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full" style={{ background: "var(--grad)" }} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* tech stack */}
      <section className="wrap section-sm" aria-labelledby="stack-title">
        <SectionHead n={p.ml ? 6 : 5} label={c.stack.label} title={c.stack.title} id="stack-title" />
        <Stagger as="ul" className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {p.stack.map((t) => (
            <StaggerItem as="li" key={t} variant="scaleIn" className="surface group flex h-[92px] items-center justify-center px-2">
              <TechLogo name={t} variant="tile" />
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {related.length > 0 && (
        <section className="wrap pb-14" aria-labelledby="related-title">
          <h2 id="related-title" className="text-[22px]">
            {c.related}
          </h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {related.map((x) => (
              <li key={x.slug}>
                <Link href={`/blog/${x.slug}`} className="surface surface-hover block p-5">
                  <p className="text-[12.5px] text-muted">{formatDate(x.date)}</p>
                  <p className="mt-1.5 text-[17px] font-medium">{x.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap pb-24" aria-label={c.next}>
        <NextProject next={next} />
      </section>
    </article>
  );
}
