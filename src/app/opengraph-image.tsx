import { ogImage, ogSize } from "@/lib/og";
import { site } from "@/data/site";
import { DEFAULT_TINT } from "@/data/roles";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "npm run build  # " + site.roles.join(" · "), title: site.headline, subtitle: site.identity, tint: DEFAULT_TINT, file: "home.tsx" });
}
