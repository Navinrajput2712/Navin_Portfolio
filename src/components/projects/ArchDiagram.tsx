"use client";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import type { Project } from "@/data/projects";
import { useReduced } from "@/lib/use-reduced";

const W = 1000;
const ROW = 130;

/** Architecture as boxes connected by beams that pulse along the data flow while on screen. */
export default function ArchDiagram({ arch, tint, label }: { arch: Project["architecture"]; tint: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReduced();
  const cols = Math.max(...arch.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...arch.nodes.map((n) => n.row)) + 1;
  const H = rows * ROW;
  const colW = W / cols;
  const bw = colW * 0.74;
  const bh = 62;
  const pos = Object.fromEntries(arch.nodes.map((n) => [n.id, { x: (n.col + 0.5) * colW, y: (n.row + 0.5) * ROW }]));

  const path = (a: string, b: string) => {
    const s = pos[a];
    const t = pos[b];
    if (Math.abs(s.x - t.x) < 1) {
      const dir = t.y > s.y ? 1 : -1;
      const y1 = s.y + (dir * bh) / 2;
      const y2 = t.y - (dir * bh) / 2;
      return `M ${s.x} ${y1} C ${s.x} ${(y1 + y2) / 2}, ${t.x} ${(y1 + y2) / 2}, ${t.x} ${y2}`;
    }
    const dir = t.x > s.x ? 1 : -1;
    const x1 = s.x + (dir * bw) / 2;
    const x2 = t.x - (dir * bw) / 2;
    const mx = (x1 + x2) / 2;
    return `M ${x1} ${s.y} C ${mx} ${s.y}, ${mx} ${t.y}, ${x2} ${t.y}`;
  };

  return (
    <div className="thin-scroll overflow-x-auto" role="img" aria-label={`${label}: ${arch.edges.map(([a, b]) => `${arch.nodes.find((n) => n.id === a)?.label} → ${arch.nodes.find((n) => n.id === b)?.label}`).join("; ")}`}>
      <div ref={ref} className="relative min-w-[680px]" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-line-2)" />
            </marker>
          </defs>
          {arch.edges.map(([a, b], i) => (
            <g key={`${a}-${b}`}>
              <path d={path(a, b)} fill="none" stroke="var(--color-line-2)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" markerEnd="url(#arch-arrow)" />
              {!reduce && (
                <motion.path
                  d={path(a, b)}
                  fill="none"
                  stroke={tint}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength={100}
                  strokeDasharray="12 88"
                  initial={{ strokeDashoffset: 12, opacity: 0 }}
                  animate={inView ? { strokeDashoffset: [12, -100], opacity: [0, 1, 1, 0] } : { opacity: 0 }}
                  transition={{ duration: 1.6, delay: i * 0.35, repeat: inView ? Infinity : 0, repeatDelay: arch.edges.length * 0.35 - 1.2 > 0 ? arch.edges.length * 0.35 - 1.2 : 0.4, ease: "easeInOut", times: [0, 0.1, 0.9, 1] }}
                />
              )}
            </g>
          ))}
        </svg>
        {arch.nodes.map((n, i) => (
          <motion.div
            key={n.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.06 }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col justify-center rounded-lg border border-line-2 bg-surface px-3 text-center"
            style={{ left: `${(pos[n.id].x / W) * 100}%`, top: `${(pos[n.id].y / H) * 100}%`, width: `${(bw / W) * 100}%`, height: bh }}
          >
            <span className="text-[13.5px] font-medium leading-tight">{n.label}</span>
            {n.note && <span className="mono mt-0.5 text-[10.5px] leading-tight text-muted">{n.note}</span>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** Model metrics vs baseline as two bars per row. */
export function EvalBars({ rows, tint, labels }: { rows: NonNullable<Project["ml"]>["eval"]; tint: string; labels: [string, string] }) {
  const reduce = useReduced();
  return (
    <div className="grid gap-5">
      {rows.map((r, i) => {
        const max = Math.max(r.baseline, r.ours, r.unit === "%" ? 100 : 0);
        return (
          <div key={r.metric}>
            <div className="mono flex items-baseline justify-between text-[12.5px]">
              <span className="text-text">{r.metric}</span>
              <span>
                <span className="text-muted">{r.baseline}{r.unit} → </span>
                <span style={{ color: tint }}>
                  {r.ours}
                  {r.unit}
                </span>
              </span>
            </div>
            {[
              { v: r.baseline, c: "var(--color-line-2)", l: labels[0] },
              { v: r.ours, c: tint, l: labels[1] },
            ].map((b, k) => (
              <div key={k} className="mt-1.5 h-2 overflow-hidden rounded-sm bg-surface-2" title={`${b.l}: ${b.v}${r.unit ?? ""}`}>
                <motion.div
                  className="h-full w-full origin-left rounded-sm"
                  style={{ background: b.c }}
                  initial={{ scaleX: reduce ? b.v / max : 0 }}
                  whileInView={{ scaleX: b.v / max }}
                  viewport={{ once: true }}
                  transition={{ duration: reduce ? 0 : 1, delay: reduce ? 0 : i * 0.15 + k * 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            ))}
          </div>
        );
      })}
      <p className="mono flex gap-4 text-[11.5px] text-muted">
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm bg-line-2" />{labels[0]}</span>
        <span className="flex items-center gap-1.5"><span className="size-2 rounded-sm" style={{ background: tint }} />{labels[1]}</span>
      </p>
    </div>
  );
}
