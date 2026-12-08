import type { Metadata } from "next";
import { TbArrowUpRight } from "react-icons/tb";
import { pageMeta } from "@/lib/seo";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import Notebook from "@/components/lab/Notebook";
import { models, experiments, evalSteps } from "@/data/lab";
import { pages } from "@/data/pages";
import { realHref } from "@/data/site";

const c = pages.aiLab;

export const generateMetadata = (): Metadata => pageMeta("/ai-lab", c.meta);

export default function AiLab() {
  return (
    <div style={{ "--tint": "var(--color-role-aiml)" } as React.CSSProperties}>
      <PageHeader {...c.header} />

      <section className="wrap pb-24" aria-label={c.header.title}>
        <Notebook />
      </section>

      <section className="section pt-0" aria-labelledby="eval-title">
        <div className="wrap">
          <SectionHead label={c.method.label} title={c.method.title} id="eval-title" />
          <ol className="relative mt-10 grid gap-4 md:grid-cols-5">
            {evalSteps.map((s, i) => (
              <RotateIn as="li" key={s.title} side={i < 2 ? -1 : i > 2 ? 1 : 0} from={34}>
                <TiltCard className="h-full rounded-[var(--radius-card)]">
                  <div className="surface surface-hover h-full p-6">
                    <span className="grid size-11 place-items-center rounded-full text-[15px] font-semibold text-black" style={{ background: "var(--grad)" }}>
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-[18px]">{s.title}</h3>
                    <p className="mt-1.5 text-[14px] text-muted">{s.text}</p>
                  </div>
                </TiltCard>
              </RotateIn>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pt-0" aria-label={`${c.models.title} ${c.experiments.title}`}>
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHead label={c.models.label} title={c.models.title} />
            <ul className="mt-8 grid gap-3">
              {models.map((m) => {
                const href = realHref(m.href);
                return (
                  <RotateIn as="li" key={m.name} side={-1} from={20} className="surface surface-hover flex items-start justify-between gap-4 p-5">
                    <div className="min-w-0">
                      <p className="truncate text-[16px] font-semibold">{m.name}</p>
                      <p className="mt-1 text-[14px] text-muted">{m.note}</p>
                    </div>
                    <span className="flex shrink-0 items-center gap-2">
                      <span className="chip">
                        {m.kind} · {m.where}
                      </span>
                      {href && (
                        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${m.name}`} className="grid size-10 place-items-center rounded-full border border-[color:var(--glass-line)] hover:border-[color:var(--tint)]">
                          <TbArrowUpRight className="size-4" aria-hidden />
                        </a>
                      )}
                    </span>
                  </RotateIn>
                );
              })}
            </ul>
          </div>
          <div>
            <SectionHead label={c.experiments.label} title={c.experiments.title} />
            <div className="mt-8 grid gap-3">
              {experiments.map((x, i) => (
                <RotateIn key={x.title} side={1} from={20 + i * 3}>
                  <div className="surface surface-hover p-6">
                    <h3 className="text-[18px]">{x.title}</h3>
                    <p className="mt-2 flex gap-3 text-[14.5px] leading-relaxed text-muted">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-success shadow-[0_0_8px_var(--color-success)]" />
                      {x.result}
                    </p>
                  </div>
                </RotateIn>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
