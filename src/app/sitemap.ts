import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";

const routes = ["", "/about", "/projects", "/skills", "/experience", "/ai-lab", "/blog", "/contact", "/resume", "/achievements", "/services", "/uses", "/now"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes.map((p) => ({ url: `${site.url}${p}`, lastModified: site.lastUpdated, changeFrequency: "monthly" as const, priority: p === "" ? 1 : p === "/projects" ? 0.9 : 0.7 })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: `${p.date}-01`, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
