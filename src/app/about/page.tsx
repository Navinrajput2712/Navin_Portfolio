import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TbArrowRight, TbCode, TbWorldWww, TbStack2, TbBrain, TbSparkles } from "react-icons/tb";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import { site, socials } from "@/data/site";
import { education } from "@/data/experience";
import { now } from "@/data/now";
import { roleMeta, roleVar, roleImages } from "@/data/roles";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import { StatusDot } from "@/components/ui/primitives";
import TechLogo from "@/components/ui/TechLogo";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import CoverFlow from "@/components/fx/CoverFlow";

const c = pages.about;
const stepIcon = [TbCode, TbWorldWww, TbStack2, TbBrain, TbSparkles];
const stepImage = ["/images/laptop-notes.jpg", "/images/desk.jpg", "/images/desk-setup.jpg", "/images/flatlay.jpg", "/images/hero-galaxy.jpg"]; // TODO: replace

const bold = (s: string) =>
  s.split(/(\*\*[^*]+\*\*)/g).map((x, i) =>
    x.startsWith("**") ? (
      <strong key={i} className="font-semibold text-text">
        {x.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{x}</span>
    ),
  );

export const generateMetadata = (): Metadata => pageMeta("/about", c.meta);

export default function AboutPage() {
  return (
    <>
      <PageHeader image={c.header.image} label={c.header.label} title={c.header.title} text={site.about.lead} />

      {/* portrait + story */}
      <section className="wrap grid gap-10 pb-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16" aria-label={site.name}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <RotateIn side={-1}>
            <TiltCard max={8} className="rounded-[28px]">
              <div className="surface overflow-hidden !rounded-[28px]">
                <div className="on-photo relative aspect-[4/5]">
                  <Image src={site.about.photo} alt={site.name} fill sizes="380px" className="object-cover" priority />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h2 className="text-[30px] leading-tight">{site.name}</h2>
                    <p className="mt-1.5 flex items-center gap-2 text-[14px] text-white/80">
                      <StatusDot /> {site.availability.label}
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <dl className="grid gap-2.5 text-[14px]">
                    {site.about.facts.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 border-b border-[color:var(--glass-line)] pb-2.5 last:border-0 last:pb-0">
                        <dt className="capitalize text-muted">{k}</dt>
                        <dd className="text-right font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {socials().map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-[color:var(--glass-line)] transition-colors hover:border-[color:var(--color-accent)] hover:bg-white/[.05]">
                        <TechLogo name={s.label} variant="icon" size={17} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </RotateIn>
        </div>

        <div className="min-w-0">
          <p className="eyebrow">{c.readme.hi} {site.name.split(" ")[0]}</p>
          <div className="mt-8 grid gap-5 text-[clamp(17px,1.6vw,20px)] leading-relaxed text-text/85">
            {site.about.readme.map((p) => (
              <p key={p}>{bold(p)}</p>
            ))}
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {site.heroStack.map((s) => (
              <li key={s}>
                <TechLogo name={s} variant="chip" colored />
              </li>
            ))}
          </ul>

          {/* what I do: four role photo cards */}
          <section className="section-sm" aria-labelledby="what-title">
            <SectionHead label={c.whatIDo.label} title={c.whatIDo.title} id="what-title" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.about.whatIDo.map((w, i) => (
                <RotateIn key={w.role} side={i % 2 ? 1 : -1}>
                  <TiltCard className="h-full rounded-[var(--radius-card)]">
                    <article className="surface surface-hover h-full overflow-hidden" style={{ ["--tint" as string]: roleVar(w.role) }}>
                      <div className="on-photo relative aspect-[16/8]">
                        <Image src={roleImages[w.role]} alt="" fill sizes="(max-width: 640px) 100vw, 380px" className="object-cover" />
                        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                        <h3 className="absolute bottom-4 left-5 flex items-center gap-2 text-[19px]">
                          <span className="size-2 rounded-full shadow-[0_0_12px_var(--tint)]" style={{ background: roleVar(w.role) }} /> {roleMeta[w.role].label}
                        </h3>
                      </div>
                      <p className="p-5 text-[15.5px] text-muted">{w.text}</p>
                    </article>
                  </TiltCard>
                </RotateIn>
              ))}
            </div>
          </section>

          {/* values */}
          <section aria-labelledby="values-title">
            <SectionHead label={c.values.label} title={c.values.title} id="values-title" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {site.about.values.map((v, i) => (
                <RotateIn key={v.title} side={i % 2 ? 1 : -1} from={28}>
                  <div className="surface surface-hover h-full p-6">
                    <span className="text-grad text-[40px] font-semibold leading-none">0{i + 1}</span>
                    <h3 className="mt-4 text-[19px]">{v.title}</h3>
                    <p className="mt-1.5 text-[15px] text-muted">{v.text}</p>
                  </div>
                </RotateIn>
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* journey: pinned 3D cover-flow */}
      <CoverFlow
        label={c.journey.title}
        heading={
          <div className="wrap">
            <SectionHead label={c.journey.label} title={c.journey.title} />
          </div>
        }
      >
        {site.about.journey.map((s, i) => {
          const Icon = stepIcon[i % stepIcon.length];
          return (
            <article key={s.year} className="surface h-full overflow-hidden" style={{ ["--tint" as string]: roleVar(s.role) }}>
              <div className="on-photo relative aspect-[16/10]">
                <Image src={stepImage[i % stepImage.length]} alt="" fill sizes="440px" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur" style={{ color: roleVar(s.role) }}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="absolute bottom-3 left-5 text-[48px] font-semibold leading-none tracking-tight">{s.year}</p>
              </div>
              <div className="p-6">
                <h3 className="text-[22px]">{s.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{s.text}</p>
              </div>
            </article>
          );
        })}
      </CoverFlow>

      {/* education, beyond code, now */}
      <section className="wrap section grid gap-5 lg:grid-cols-3" aria-label={`${c.education.title} ${c.beyond.title} ${c.now.title}`}>
        <RotateIn side={-1}>
          <div className="surface h-full p-6">
            <p className="eyebrow capitalize">{c.education.label}</p>
            <h2 className="mt-5 text-[22px]">{c.education.title}</h2>
            <ul className="mt-4 grid gap-4">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="font-semibold leading-snug">{e.title}</p>
                  <p className="text-[14.5px] text-muted">{e.place}</p>
                  <p className="mt-0.5 text-[13px] font-medium text-[color:var(--color-accent)]">{e.period}</p>
                </li>
              ))}
            </ul>
          </div>
        </RotateIn>
        <RotateIn>
          <div className="surface h-full p-6">
            <p className="eyebrow capitalize">{c.beyond.label.replace(/-/g, " ")}</p>
            <h2 className="mt-5 text-[22px]">{c.beyond.title}</h2>
            <ul className="mt-4 grid gap-2.5">
              {[...site.about.beyond, ...site.about.funFacts.slice(0, 2)].map((x) => (
                <li key={x} className="flex gap-3 text-[15px] text-muted">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: "var(--grad)" }} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </RotateIn>
        <RotateIn side={1}>
          <div className="surface h-full p-6">
            <p className="eyebrow capitalize">{c.now.label.replace(/-/g, " ")}</p>
            <h2 className="mt-5 text-[22px]">{c.now.title}</h2>
            <dl className="mt-4 grid gap-3">
              {now.items.slice(0, 3).map((x) => (
                <div key={x.label}>
                  <dt className="text-[13px] font-medium text-[color:var(--color-accent)]">{x.label}</dt>
                  <dd className="text-[15px]">{x.text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/now" className="btn btn-sm mt-5">
              {c.now.cta} <TbArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </RotateIn>
      </section>
    </>
  );
}
