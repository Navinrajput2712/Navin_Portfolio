import type { Metadata } from "next";
import { site } from "@/data/site";

// Page metadata with a canonical URL and Open Graph/Twitter fields filled in.
export function pageMeta(path: string, { title, description }: { title: string; description: string }): Metadata {
  const desc = description || site.description;
  const full = title ? `${title} · ${site.name}` : site.name;
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: { canonical: path },
    openGraph: { title: full, description: desc, url: path, siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title: full, description: desc },
  };
}
