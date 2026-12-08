import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import { tools } from "@/data/skills";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import CoreStack from "@/components/skills/CoreStack";
import SkillsExplorer from "@/components/skills/SkillsExplorer";
import LogoMarquee from "@/components/skills/LogoMarquee";
import LearningTerminal from "@/components/skills/LearningTerminal";
import RotateIn from "@/components/fx/RotateIn";
import TiltCard from "@/components/fx/TiltCard";
import TechLogo from "@/components/ui/TechLogo";

const c = pages.skills;

export const generateMetadata = (): Metadata => pageMeta("/skills", c.meta);

export default function SkillsPage() {
  return (
    <>
      <PageHeader {...c.header} />

      {/* core stack: six big 3D cards */}
      <section className="wrap section-sm pt-0" aria-labelledby="core-title">
        <SectionHead n={1} label={c.core.label} title={c.core.title} id="core-title" />
        <div className="mt-8">
          <CoreStack />
        </div>
      </section>

      {/* role filter + category sections */}
      <section className="wrap section-sm" aria-labelledby="bento-title">
        <SectionHead n={2} label={c.bento.label} title={c.bento.title} id="bento-title" />
        <div className="mt-8">
          <SkillsExplorer />
        </div>
      </section>

      {/* 4.4 double marquee */}
      <section className="pb-8" aria-label={c.marquee.label}>
        <LogoMarquee label={c.marquee.label} />
      </section>

      {/* learning + daily tools */}
      <section className="wrap section-sm grid gap-12 lg:grid-cols-2" aria-label={`${c.learning.title} ${c.tools.title}`}>
        <div>
          <SectionHead n={3} label={c.learning.label} title={c.learning.title} />
          <div className="mt-8">
            <LearningTerminal title={c.learning.title} />
          </div>
        </div>
        <div>
          <SectionHead n={4} label={c.tools.label} title={c.tools.title} />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {tools.map((t, i) => (
              <RotateIn as="li" key={t} side={i % 3 === 0 ? -1 : i % 3 === 2 ? 1 : 0} from={30}>
                <TiltCard max={14} className="rounded-[var(--radius-card)]">
                  <div className="surface surface-hover flex h-[100px] items-center justify-center">
                    <TechLogo name={t} variant="tile" size={28} />
                  </div>
                </TiltCard>
              </RotateIn>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
