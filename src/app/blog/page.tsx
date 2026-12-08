import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import PageHeader from "@/components/ui/PageHeader";
import BlogList from "@/components/blog/BlogList";

const c = pages.blog;

export const generateMetadata = (): Metadata => pageMeta("/blog", c.meta);

export default function BlogPage() {
  return (
    <>
      <PageHeader {...c.header} />
      <section className="wrap pb-28" aria-label={c.header.title}>
        <BlogList />
      </section>
    </>
  );
}
