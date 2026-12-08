import type { Metadata } from "next";
import { TbArrowUpRight, TbRosetteDiscountCheck, TbTrophy, TbMicrophone, TbFileText, TbAward } from "react-icons/tb";
import { pageMeta } from "@/lib/seo";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import Image from "next/image";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import TechLogo from "@/components/ui/TechLogo";
import CountUp from "@/components/CountUp";
import { achievementStats, achievements, codingProfiles, achievementTypeLabel } from "@/data/achievements";
import { certifications } from "@/data/experience";
import { realHref } from "@/data/site";
import { pages } from "@/data/pages";

const c = pages.achievements;
export const generateMetadata = (): Metadata => pageMeta("/achievements", c.meta);

const icons = { award: TbAward, competition: TbTrophy, talk: TbMicrophone, publication: TbFileText, certificate: TbRosetteDiscountCheck } as const;

export default function AchievementsPage() {
  const wins = achievements.filter((a) => a.type === "competition" || a.type === "award");
  const talks = achievements.filter((a) => a.type === "talk" || a.type === "publication");

  return (
    <>
      <PageHeader {...c.header} />

      <section className="wrap" aria-label={c.header.label}>
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {achievementStats.map((s, i) => (
            <RotateIn key={s.label} side={i < 2 ? -1 : 1} from={30} className="surface flex flex-col-reverse p-5 md:p-6">
              <dt className="mt-2 text-[14px] text-muted">{s.label}</dt>
              <dd className="text-grad text-[clamp(32px,4vw,48px)] font-semibold leading-none tracking-tight">
                <CountUp to={s.value} suffix={s.suffix ?? ""} delay={i * 0.08} />
              </dd>
            </RotateIn>
          ))}
        </dl>
      </section>

      <section className="section" aria-labelledby="certs-title">
        <div className="wrap">
          <SectionHead id="certs-title" label={c.certs.label} title={c.certs.title} />
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {certifications.map((x, i) => {
              const href = realHref(x.url);
              return (
                <RotateIn key={x.title} side={i % 3 === 0 ? -1 : i % 3 === 2 ? 1 : 0} className="h-full">
                  <TiltCard className="h-full rounded-[var(--radius-card)]">
                  <article className="surface surface-hover relative flex h-full flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <TechLogo name={x.logo} variant="tile" colored size={22} />
                      {x.year && <span className="chip">{x.year}</span>}
                    </div>
                    <h3 className="mt-4 text-[16.5px] leading-snug">{x.title}</h3>
                    <p className="mt-1 text-[14px] text-muted">{x.issuer}</p>
                    <div className="mt-auto pt-5">
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[color:var(--color-accent)] hover:underline">
                          <TbRosetteDiscountCheck className="size-4" aria-hidden /> {c.certs.verify} <TbArrowUpRight className="size-3.5" aria-hidden />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-success">
                          <TbRosetteDiscountCheck className="size-4" aria-hidden /> verified
                        </span>
                      )}
                    </div>
                  </article>
                  </TiltCard>
                </RotateIn>
              );
            })}
          </div>
        </div>
      </section>

      {(wins.length > 0 || talks.length > 0) && (
      <section className="section pt-0" aria-label={`${c.hackathons.title} ${c.talks.title}`}>
        <div className="wrap grid gap-14 lg:grid-cols-2">
          {[
            { head: c.hackathons, items: wins, id: "wins", image: "/images/pyramid.jpg" },
            { head: c.talks, items: talks, id: "talks", image: "/images/crowd.jpg" },
          ].map((col) => (
            <div key={col.id}>
              <SectionHead label={col.head.label} title={col.head.title} />
              <RotateIn side={col.id === "wins" ? -1 : 1} from={22} className="on-photo relative mt-8 aspect-[16/6] overflow-hidden rounded-[var(--radius-card)] border border-white/10">
                <Image src={col.image} alt="" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </RotateIn>
              <ul className="mt-3 grid gap-3">
                {col.items.map((a) => {
                  const Icon = icons[a.type];
                  return (
                    <RotateIn as="li" key={a.title} from={20} className="surface surface-hover grid grid-cols-[auto_minmax(0,1fr)_auto] gap-4 p-5">
                      <span className="mt-0.5 grid size-11 place-items-center rounded-full text-black" style={{ background: "var(--grad)" }}>
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-[16px]">{a.title}</h3>
                        <p className="mt-0.5 text-[14px] text-muted">{a.text}</p>
                        <p className="mt-1.5 text-[12.5px] font-medium text-[color:var(--color-accent)]">
                          {achievementTypeLabel[a.type]} · {a.issuer}
                        </p>
                      </div>
                      <span className="text-[13px] text-muted">{a.year}</span>
                    </RotateIn>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
      )}

      <section className="section pt-0" aria-labelledby="profiles-title">
        <div className="wrap">
          <SectionHead id="profiles-title" label={c.profiles.label} title={c.profiles.title} />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {codingProfiles.map((p, i) => {
              const href = realHref(p.href);
              const body = (
                <>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2.5 text-[15px]">
                      <TechLogo name={p.label} variant="icon" colored size={18} /> {p.label}
                    </span>
                    {href && <TbArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />}
                  </div>
                  <p className="text-grad mt-5 text-[26px] font-semibold tracking-tight">{p.stat}</p>
                  <p className="mt-1 text-[13px] text-muted">{p.detail}</p>
                </>
              );
              return (
                <RotateIn key={p.label} side={i < 2 ? -1 : 1} className="h-full">
                  <TiltCard className="h-full rounded-[var(--radius-card)]">
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className="surface surface-hover block h-full p-6">
                        {body}
                      </a>
                    ) : (
                      <div className="surface surface-hover h-full p-6">{body}</div>
                    )}
                  </TiltCard>
                </RotateIn>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
