import type { Metadata } from "next";
import Image from "next/image";
import { TbArrowUpRight } from "react-icons/tb";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import { education, certifications } from "@/data/experience";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import ExperienceView from "@/components/experience/ExperienceView";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import TechLogo from "@/components/ui/TechLogo";

const c = pages.experience;

export const generateMetadata = (): Metadata => pageMeta("/experience", c.meta);

export default function ExperiencePage() {
  return (
    <>
      <PageHeader image={c.header.image} label={c.header.label} title={c.header.title} text={c.header.text} />

      <section className="wrap pb-16" aria-label={c.header.title}>
        <ExperienceView />
      </section>

      <section className="wrap section grid gap-14 lg:grid-cols-2" aria-label={`${c.education.title} ${c.certifications.title}`}>
        <div>
          <SectionHead label={c.education.label} title={c.education.title} />
          {education.map((e) => (
            <RotateIn key={e.title} side={-1} className="mt-8">
              <TiltCard max={6} className="rounded-[var(--radius-card)]">
                <article className="surface overflow-hidden">
                  <div className="on-photo relative aspect-[16/6] overflow-hidden">
                    <Image src="/images/architecture.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                    <span className="absolute bottom-4 left-5 rounded-full bg-black/45 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">{e.period}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-[21px]">{e.title}</h3>
                    <p className="text-muted">{e.place}</p>
                    <p className="mt-3 text-[15.5px] text-muted">{e.text}</p>
                    {e.coursework.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {e.coursework.map((x) => (
                          <li key={x} className="chip">
                            {x}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </TiltCard>
            </RotateIn>
          ))}
        </div>
        <div>
          <SectionHead label={c.certifications.label} title={c.certifications.title} />
          <ul className="mt-8 grid gap-3">
            {certifications.map((x, i) => (
              <RotateIn as="li" key={x.title} side={1} from={20 + i * 4}>
                <div className="surface surface-hover relative flex items-center gap-4 p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[color:var(--glass-line)] bg-white/[.04]">
                    <TechLogo name={x.logo} variant="icon" colored size={22} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium leading-snug">{x.title}</p>
                    <p className="mt-0.5 text-[13px] text-muted">
                      {x.issuer}
                      {x.year && ` · ${x.year}`}
                    </p>
                  </div>
                  {x.url && (
                    <a href={x.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm relative">
                      {c.certifications.verify} <TbArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </RotateIn>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
