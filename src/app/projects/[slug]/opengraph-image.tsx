import { ogImage, ogSize } from "@/lib/og";
import { getProject, projects } from "@/data/projects";
import { roleMeta, DEFAULT_TINT } from "@/data/roles";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) return ogImage({ eyebrow: "Project", title: "Not found", tint: DEFAULT_TINT });
  const r = roleMeta[p.roles[0]];
  return ogImage({ eyebrow: `open projects/${p.slug}  # ${r.label} · ${p.year}`, title: p.title, subtitle: p.summary, tint: r.tint, file: `projects/${p.slug}` });
}
