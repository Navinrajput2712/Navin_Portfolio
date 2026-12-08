import type { Metadata } from "next";
import Link from "next/link";
import { TbWorldWww, TbApi, TbBrain, TbMessageChatbot, TbRobot, TbCalendarEvent, TbArrowRight } from "react-icons/tb";
import { pageMeta } from "@/lib/seo";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import Image from "next/image";
import StackCards from "@/components/fx/StackCards";
import RotateIn from "@/components/fx/RotateIn";
import { RoleBadge } from "@/components/ui/primitives";
import { LogoRow } from "@/components/ui/TechLogo";
import Pipeline from "@/components/services/Pipeline";
import { services, servicesFaq, type ServiceIcon } from "@/data/services";
import { getProject } from "@/data/projects";
import { roleVar } from "@/data/roles";
import { site, realHref } from "@/data/site";
import { pages } from "@/data/pages";

const c = pages.services;
export const generateMetadata = (): Metadata => pageMeta("/services", c.meta);

const icons: Record<ServiceIcon, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  web: TbWorldWww,
  api: TbApi,
  ml: TbBrain,
  rag: TbMessageChatbot,
  automation: TbRobot,
};

export default function ServicesPage() {
  const booking = realHref(site.bookingUrl);
  return (
    <>
      <PageHeader {...c.header} />

      <section className="pt-4" aria-labelledby="offer-title">
        <div className="wrap">
          <SectionHead label={c.offer.label} title={c.offer.title} id="offer-title" />
          <StackCards className="mt-4">
            {services.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <article key={s.title} className="surface relative grid overflow-hidden !rounded-[28px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" style={{ "--tint": roleVar(s.role) } as React.CSSProperties}>
                  <div className="on-photo relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[420px]">
                    <Image src={s.image} alt="" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/10 to-transparent" />
                    <span className="absolute left-5 top-5 grid size-14 place-items-center rounded-2xl border border-white/20 bg-black/40 backdrop-blur" style={{ color: roleVar(s.role) }}>
                      <Icon className="size-7" aria-hidden />
                    </span>
                    <span className="absolute bottom-5 left-5 text-[64px] font-semibold leading-none tracking-tight text-white/90">0{i + 1}</span>
                  </div>
                  <div className="flex flex-col p-6 sm:p-9">
                    <div>
                      <RoleBadge role={s.role} />
                    </div>
                    <h3 className="mt-4 text-[clamp(24px,2.6vw,34px)] leading-tight">{s.title}</h3>
                    <p className="mt-2 text-[16px] text-muted">{s.text}</p>
                    <ul className="mt-5 grid gap-2 text-[15px]">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex gap-3">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[color:var(--tint)] shadow-[0_0_10px_var(--tint)]" /> {d}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                      <LogoRow names={s.stack} size={18} />
                      <span className="flex flex-wrap gap-2">
                        {s.relatedProjects
                          .map((slug) => getProject(slug))
                          .filter((p) => !!p)
                          .slice(0, 2)
                          .map((p) => (
                            <Link key={p.slug} href={`/projects/${p.slug}`} className="chip hover:text-text">
                              {p.title}
                            </Link>
                          ))}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </StackCards>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <SectionHead label={c.pipeline.label} title={c.pipeline.title} id="process-title" />
          <div className="mt-10">
            <Pipeline />
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <SectionHead label={c.faq.label} title={c.faq.title} id="faq-title" />
          <div className="grid gap-3">
            {servicesFaq.map((f) => (
              <details key={f.q} className="surface surface-hover group px-6 py-1">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 text-[16.5px] font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-[color:var(--glass-line)] text-[18px] text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0" aria-labelledby="cta-title">
        <div className="wrap">
          <RotateIn from={30}>
            <div className="on-photo relative isolate overflow-hidden rounded-[32px] border border-white/10 p-8 text-center sm:p-16">
              <Image src="/images/star-trails.jpg" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" className="-z-10 object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-[#05050a]/60" />
              <p className="eyebrow mx-auto">{c.cta.book}</p>
              <h2 id="cta-title" className="h-section mx-auto mt-6 max-w-[20ch]">
                {c.cta.title}
              </h2>
              <p className="lede mx-auto mt-4">{c.cta.text}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {booking && (
                  <a href={booking} target="_blank" rel="noopener noreferrer" className="btn btn-pri">
                    <TbCalendarEvent className="size-4" aria-hidden /> {c.cta.book}
                  </a>
                )}
                <Link href="/contact" className="btn">
                  {c.cta.write} <TbArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </RotateIn>
        </div>
      </section>
    </>
  );
}
