import type { Metadata } from "next";
import Link from "next/link";
import { TbArrowRight } from "react-icons/tb";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import { projects } from "@/data/projects";
import { jobs } from "@/data/experience";
import { posts } from "@/data/posts";
import Hero from "@/components/home/Hero";
import { RoleCards, AiTeaser, SeeAll } from "@/components/home/HomeSections";
import { SectionHead } from "@/components/ui/PageHeader";
import CoreStack from "@/components/skills/CoreStack";
import LogoMarquee from "@/components/skills/LogoMarquee";
import StackCards from "@/components/fx/StackCards";
import RotateIn from "@/components/fx/RotateIn";
import CoverFlow from "@/components/fx/CoverFlow";
import TiltCard from "@/components/fx/TiltCard";
import { ProjectStackCard, PostCard, JobCard } from "@/components/cards/Cards";

const c = pages.home;

export const generateMetadata = (): Metadata => pageMeta("/", c.meta);

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const recent = [...jobs].sort((a, b) => b.start.localeCompare(a.start)).slice(0, 3);
  return (
    <>
      <Hero />

      {/* the four roles, as photo cards */}
      <section className="section" aria-labelledby="roles-title">
        <div className="wrap">
          <SectionHead label={c.roles.label} title={c.roles.title} text={c.roles.text} id="roles-title" />
          <RoleCards />
        </div>
      </section>

      {/* featured projects: 3D stacking cards */}
      <section className="pt-10" aria-labelledby="work-title">
        <div className="wrap">
          <SectionHead label={c.work.label} title={c.work.title} id="work-title" action={<SeeAll href="/projects">{c.work.cta}</SeeAll>} />
          <StackCards className="mt-4">
            {featured.map((p, i) => (
              <ProjectStackCard key={p.slug} p={p} i={i} />
            ))}
          </StackCards>
        </div>
      </section>

      {/* skills: core stack + marquee */}
      <section className="section" aria-labelledby="skills-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <SectionHead label={c.skills.label} title={c.skills.title} text={c.skills.text} id="skills-title" />
            <Link href="/skills" className="btn mt-8">
              {c.skills.cta} <TbArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <CoreStack compact />
        </div>
        <div className="mt-14">
          <LogoMarquee label={pages.skills.marquee.label} />
        </div>
      </section>

      {/* experience: cards swing up in 3D */}
      <section className="section pt-0" aria-labelledby="exp-title">
        <div className="wrap">
          <SectionHead label={c.experience.label} title={c.experience.title} id="exp-title" action={<SeeAll href="/experience">{c.experience.cta}</SeeAll>} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {recent.map((j, i) => (
              <RotateIn key={j.company} side={i === 0 ? -1 : i === 2 ? 1 : 0}>
                <TiltCard className="h-full rounded-[var(--radius-card)]">
                  <JobCard j={j} compact />
                </TiltCard>
              </RotateIn>
            ))}
          </div>
        </div>
      </section>

      {/* AI teaser */}
      <section className="section pt-0" aria-label={c.ai.title}>
        <div className="wrap">
          <AiTeaser />
        </div>
      </section>

      {/* latest writing: pinned 3D cover-flow */}
      <CoverFlow
        label={c.writing.title}
        heading={
          <div className="wrap">
            <SectionHead label={c.writing.label} title={c.writing.title} action={<SeeAll href="/blog">{c.writing.cta}</SeeAll>} />
          </div>
        }
      >
        {latest.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </CoverFlow>
    </>
  );
}
