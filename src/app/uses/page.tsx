import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import TechLogo from "@/components/ui/TechLogo";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import { uses } from "@/data/uses";
import { pages } from "@/data/pages";

const c = pages.uses;
export const generateMetadata = (): Metadata => pageMeta("/uses", c.meta);

/** The setup as photo-topped glass cards that swing in and tilt toward the pointer. */
export default function UsesPage() {
  return (
    <>
      <PageHeader {...c.header} />
      <section className="wrap grid gap-5 pb-24 md:grid-cols-2" aria-label={c.header.title}>
        {uses.map((g, gi) => (
          <RotateIn key={g.key} side={gi % 2 ? 1 : -1}>
            <TiltCard max={6} className="h-full rounded-[var(--radius-card)]">
              <section className="surface h-full overflow-hidden" aria-labelledby={`uses-${g.key}`}>
                <div className="on-photo relative aspect-[16/7]">
                  <Image src={g.image} alt="" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <h2 id={`uses-${g.key}`} className="absolute bottom-4 left-6 text-[26px]">
                    {g.group}
                  </h2>
                  <span className="absolute right-5 top-4 rounded-full bg-black/45 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">{g.items.length}</span>
                </div>
                <ul className="grid gap-1 p-3">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-white/[.04]">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-[color:var(--glass-line)] bg-white/[.04]">
                        <TechLogo name={it.logo ?? it.name} variant="icon" size={20} colored />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium">{it.name}</span>
                        <span className="block text-[14px] text-muted">{it.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </TiltCard>
          </RotateIn>
        ))}
      </section>
    </>
  );
}
