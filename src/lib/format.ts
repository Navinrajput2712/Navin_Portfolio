export const formatDate = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Safe JSON for <script type="application/ld+json">
export const jsonLd = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");

export const formatMetric = (m: { value: number; prefix?: string; suffix?: string; decimals?: number }) =>
  `${m.prefix ?? ""}${m.value.toLocaleString("en-US", { minimumFractionDigits: m.decimals ?? 0, maximumFractionDigits: m.decimals ?? 0 })}${m.suffix ?? ""}`;

// "#ff5a36" → "255 90 54" (for rgb(var(--x) / alpha))
export const hexToRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};
