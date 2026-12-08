import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const ogSize = { width: 1200, height: 630 };

const C = { bg: "#09090B", surface: "#111114", line: "#26262C", text: "#EDEDEF", muted: "#9A9AA3", success: "#4ADE80" };

// Shared social card in the "developer console" style: an editor window with a file tab,
// a prompt line in the role tint, the title, and a status bar.
export function ogImage({ eyebrow, title, subtitle, tint, file = "home.tsx" }: { eyebrow: string; title: string; subtitle?: string; tint: string; file?: string }) {
  const dots = Array.from({ length: 30 * 16 }, (_, i) => i);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: C.bg, color: C.text, position: "relative", fontFamily: "sans-serif", padding: 48 }}>
        {/* dot grid */}
        <div style={{ position: "absolute", inset: 0, display: "flex", flexWrap: "wrap", gap: 0, opacity: 0.5 }}>
          {dots.map((i) => (
            <div key={i} style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 2, height: 2, borderRadius: 9999, background: "#3a3a42" }} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", right: -200, top: -220, width: 700, height: 700, borderRadius: 9999, background: `radial-gradient(circle, ${tint}33 0%, ${tint}00 70%)` }} />

        {/* window */}
        <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: C.surface, border: `1px solid ${C.line}`, borderRadius: 18, overflow: "hidden", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", height: 56, borderBottom: `1px solid ${C.line}`, padding: "0 22px", gap: 10 }}>
            {["#3a3a42", "#3a3a42", "#3a3a42"].map((c, i) => (
              <div key={i} style={{ width: 13, height: 13, borderRadius: 9999, background: c }} />
            ))}
            <div style={{ display: "flex", marginLeft: 18, height: 56, alignItems: "center", padding: "0 18px", borderTop: `2px solid ${tint}`, background: C.bg, color: C.text, fontSize: 20 }}>{file}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 56px" }}>
            <div style={{ display: "flex", fontSize: 24, color: C.muted }}>
              <span style={{ color: C.success }}>$</span>
              <span style={{ color: tint, marginLeft: 12 }}>~</span>
              <span style={{ marginLeft: 12 }}>{eyebrow}</span>
            </div>
            <div style={{ display: "flex", fontSize: title.length > 52 ? 54 : 68, fontWeight: 700, lineHeight: 1.06, marginTop: 22, letterSpacing: -2, maxWidth: 980 }}>{title}</div>
            {subtitle && <div style={{ display: "flex", fontSize: 26, color: C.muted, marginTop: 22, lineHeight: 1.4, maxWidth: 940 }}>{subtitle.length > 120 ? subtitle.slice(0, 117) + "…" : subtitle}</div>}
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 50, borderTop: `1px solid ${C.line}`, padding: "0 22px", fontSize: 18, color: C.muted }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 10, height: 10, borderRadius: 9999, background: C.success }} />
              <span>{site.name}</span>
              <span style={{ marginLeft: 14 }}>main</span>
            </div>
            <span>{site.url.replace(/^https?:\/\//, "")}</span>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
