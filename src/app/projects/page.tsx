import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import { projects } from "@/data/projects";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import StackCards from "@/components/fx/StackCards";
import { ProjectStackCard } from "@/components/cards/Cards";

const c = pages.projects;

export const generateMetadata = (): Metadata => pageMeta("/projects", c.meta);

export default function ProjectsPage() {
  const featured = projects.filter((p) => p.featured).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHeader {...c.header} />
      <section className="pt-6" aria-labelledby="featured-title">
        <div className="wrap">
          <SectionHead label={c.featured} title={c.featuredTitle} id="featured-title" />
          <StackCards className="mt-4">
            {featured.map((p, i) => (
              <ProjectStackCard key={p.slug} p={p} i={i} />
            ))}
          </StackCards>
        </div>
      </section>
      <section className="wrap section pt-10" aria-labelledby="all-title">
        <SectionHead label={c.all} title={c.allTitle} text={c.header.text} id="all-title" />
        <div className="mt-10">
          <ProjectsExplorer />
        </div>
      </section>
    </>
  );
}
