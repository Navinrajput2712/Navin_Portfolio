import { ogImage, ogSize } from "@/lib/og";
import { getPost, posts, categoryRole } from "@/data/posts";
import { roleMeta, DEFAULT_TINT } from "@/data/roles";

export const alt = "Article";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug);
  if (!p) return ogImage({ eyebrow: "Article", title: "Not found", tint: DEFAULT_TINT });
  const role = categoryRole[p.category];
  return ogImage({ eyebrow: `cat blog/${p.slug}.md  # ${p.readTime}`, title: p.title, subtitle: p.excerpt, tint: role ? roleMeta[role].tint : DEFAULT_TINT, file: `${p.slug}.md` });
}
