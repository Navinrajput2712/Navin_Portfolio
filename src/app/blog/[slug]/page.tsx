import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { TbArrowLeft, TbInfoCircle, TbBulb, TbAlertTriangle } from "react-icons/tb";
import TiltBanner from "@/components/fx/TiltBanner";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import { PostCard } from "@/components/cards/Cards";
import CodeWindow from "@/components/ui/CodeWindow";
import { ReadingProgress, Toc, Share } from "@/components/blog/ArticleParts";
import { posts, getPost, categoryRole } from "@/data/posts";
import { roleVar } from "@/data/roles";
import { site } from "@/data/site";
import { pages } from "@/data/pages";
import { formatDate, jsonLd, slugify } from "@/lib/format";
import type { FileKind } from "@/data/site";

const c = pages.blog;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { title: p.title, description: p.excerpt, type: "article", publishedTime: p.date, authors: [site.name], url: `/blog/${p.slug}` },
    twitter: { card: "summary_large_image", title: p.title, description: p.excerpt },
  };
}

const callouts = {
  note: { label: c.callouts.note, color: "var(--color-role-software)", Icon: TbInfoCircle },
  tip: { label: c.callouts.tip, color: "var(--color-success)", Icon: TbBulb },
  warn: { label: c.callouts.warn, color: "#F59E0B", Icon: TbAlertTriangle },
} as const;

const ext: Record<string, string> = { python: "py", py: "py", tsx: "tsx", ts: "ts", typescript: "ts", js: "js", bash: "sh", sh: "sh", json: "json", sql: "sql", yaml: "yml" };
const kindOf = (e: string): FileKind => (e === "sh" ? "sh" : e === "json" ? "json" : e === "md" ? "md" : "tsx");

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const role = categoryRole[post.category];
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category) || b.date.localeCompare(a.date))
    .slice(0, 2);
  const toc = post.content.filter((b) => b.startsWith("## ")).map((b) => ({ id: slugify(b.slice(3)), text: b.slice(3) }));
  const url = `${site.url}/blog/${post.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    url,
    keywords: post.tags.join(", "),
  };
  let codeN = 0;

  return (
    <article style={role ? ({ "--tint": roleVar(role) } as React.CSSProperties) : undefined}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />
      <ReadingProgress />

      <header className="wrap pt-4">
        <Link href="/blog" className="rise mb-4 inline-flex min-h-[40px] items-center gap-2 px-1 text-[14px] text-muted hover:text-text">
          <TbArrowLeft className="size-4" aria-hidden /> {c.back}
        </Link>
        <TiltBanner image={post.cover} className="min-h-[420px] items-end md:min-h-[540px]">
          <div className="w-full p-6 sm:p-10 md:p-14">
            <div className="rise flex flex-wrap gap-2">
              {[...new Set([post.category, ...post.tags])].map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[12.5px] text-white backdrop-blur">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="rise mt-6 max-w-[22ch] text-[clamp(34px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.03em]" style={{ ["--d" as string]: ".08s" }}>
              {post.title}
            </h1>
            <p className="rise lede mt-5" style={{ ["--d" as string]: ".16s" }}>
              {post.excerpt}
            </p>
            <p className="rise mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-muted" style={{ ["--d" as string]: ".22s" }}>
              <span className="font-medium text-text">{site.name}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readTime}</span>
            </p>
          </div>
        </TiltBanner>
      </header>

      <div className="wrap grid gap-12 pb-20 pt-14 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,720px)_1fr]">
        {/* left rail: back + TOC (docs layout) */}
        <aside className="hidden lg:block">
          <div className="surface sticky top-28 p-5">
            <Toc items={toc} />
          </div>
        </aside>

        <div className="min-w-0">

          <div className="prose-post rise" style={{ "--d": "120ms" } as React.CSSProperties}>
            {post.content.map((block, i) => {
              if (block.startsWith("## ")) {
                const text = block.slice(3);
                return (
                  <h2 key={i} id={slugify(text)} className="group">
                    <a href={`#${slugify(text)}`} className="relative">
                      <span aria-hidden className="mono absolute -left-6 top-0 hidden text-muted opacity-0 transition-opacity group-hover:opacity-100 md:inline">
                        #
                      </span>
                      {text}
                    </a>
                  </h2>
                );
              }
              if (block.startsWith("```")) {
                const [first, ...rest] = block.split("\n");
                const lang = first.slice(3).trim() || "ts";
                const e = ext[lang] ?? lang;
                codeN += 1;
                return (
                  <CodeWindow
                    key={i}
                    filename={`snippet-${codeN}.${e}`}
                    kind={kindOf(e)}
                    lang={lang}
                    code={rest.join("\n").replace(/```\s*$/, "").trimEnd()}
                    copy
                    className="!my-7"
                  />
                );
              }
              const m = block.match(/^> (note|tip|warn): ([\s\S]*)/);
              if (m) {
                const k = callouts[m[1] as keyof typeof callouts];
                return (
                  <aside key={i} className="surface relative flex gap-3 overflow-hidden px-5 py-4" aria-label={k.label} style={{ boxShadow: `0 0 40px -18px ${k.color}` }}>
                    <span aria-hidden className="absolute inset-y-0 left-0 w-[3px]" style={{ background: k.color }} />
                    <k.Icon className="mt-1 size-[18px] shrink-0" style={{ color: k.color }} aria-hidden />
                    <div>
                      <p className="!mt-0 text-[13px] font-semibold" style={{ color: k.color }}>
                        {k.label}
                      </p>
                      <p className="!mt-1 !text-[16px]">{m[2]}</p>
                    </div>
                  </aside>
                );
              }
              return <p key={i}>{block}</p>;
            })}
          </div>

          <div className="mt-12 border-t border-[color:var(--glass-line)] pt-8">
            <Share title={post.title} url={url} />
          </div>

          {/* author */}
          <section className="surface mt-10 flex flex-col gap-5 p-6 sm:flex-row sm:items-center" aria-label={c.author}>
            <span className="relative size-16 shrink-0 overflow-hidden rounded-full border border-[color:var(--glass-line)]">
              <Image src={site.about.photo} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] text-muted">{c.writtenBy}</p>
              <p className="mt-1 text-[18px] font-semibold">{site.name}</p>
              <p className="mt-1 text-[14.5px] text-muted">{site.about.lead}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link href="/about" className="btn btn-sm">
                {c.about}
              </Link>
              <Link href="/contact" className="btn btn-sm btn-pri">
                {c.contact}
              </Link>
            </div>
          </section>

          {related.length > 0 && (
            <section className="mt-16" aria-labelledby="keep-reading">
              <h2 id="keep-reading" className="text-[24px]">
                {c.keepReading}
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {related.map((p, k) => (
                  <RotateIn key={p.slug} side={k ? 1 : -1} from={26}>
                    <TiltCard className="h-full rounded-[var(--radius-card)]">
                      <PostCard post={p} />
                    </TiltCard>
                  </RotateIn>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
