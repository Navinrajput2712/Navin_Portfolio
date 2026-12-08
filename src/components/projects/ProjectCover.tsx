import type { Project } from "@/data/projects";
import { roleVar } from "@/data/roles";

/**
 * A generated 16:9 cover (no image needed): a small interface sketch in the project's role colour.
 * software → terminal output · fullstack → app wireframe · aiml → metrics chart · ai → chat with citations.
 * Replace with a real screenshot by giving the project a `cover` image later if you like.
 */
export default function ProjectCover({ p, className = "" }: { p: Project; className?: string }) {
  const c = roleVar(p.roles[0]);
  const seed = [...p.slug].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  const kind = p.roles[0];
  return (
    <div aria-hidden className={`relative overflow-hidden bg-surface-2 ${className}`} style={{ ["--c" as string]: c }}>
      <div className="dot-grid absolute inset-0 !opacity-60 [mask-image:none]" />
      <div className="absolute -right-1/4 -top-1/3 size-[90%] rounded-full" style={{ background: `radial-gradient(closest-side, color-mix(in oklab, ${c} 22%, transparent), transparent)` }} />
      <div className="absolute inset-x-[9%] bottom-0 top-[14%] overflow-hidden rounded-t-lg border border-b-0 border-line-2 bg-surface shadow-[0_-10px_40px_-20px_rgba(0,0,0,.6)]">
        <div className="flex h-6 items-center gap-1 border-b border-line px-2.5">
          <span className="size-1.5 rounded-full bg-line-2" />
          <span className="size-1.5 rounded-full bg-line-2" />
          <span className="size-1.5 rounded-full bg-line-2" />
          <span className="mono ml-2 truncate text-[9.5px] text-muted">{p.slug}</span>
        </div>
        <div className="p-3 font-mono text-[9.5px] leading-[1.7]">
          {kind === "software" && (
            <>
              <p><span className="text-success">➜</span> <span className="text-text">{p.slug} --start</span></p>
              {["workers: 8 ready", "queue: 2.1k jobs/min", "p95: 41ms", "✓ healthy"].map((l, i) => (
                <p key={l} className={i === 3 ? "text-success" : "text-muted"}>{l}</p>
              ))}
            </>
          )}
          {kind === "fullstack" && (
            <div className="grid grid-cols-[30%_1fr] gap-2">
              <div className="grid gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="h-2 rounded-sm bg-line" style={{ width: `${60 + ((seed + i * 13) % 35)}%` }} />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="aspect-[4/3] rounded-sm border border-line" style={{ background: i === seed % 6 ? `color-mix(in oklab, ${c} 25%, transparent)` : undefined }} />
                ))}
              </div>
            </div>
          )}
          {kind === "aiml" && (
            <div className="flex h-[64px] items-end gap-1.5 border-b border-l border-line pb-px pl-px">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <span key={i} className="flex-1 rounded-t-sm" style={{ height: `${25 + ((seed * (i + 3)) % 70)}%`, background: i > 5 ? c : "var(--color-line-2)" }} />
              ))}
            </div>
          )}
          {kind === "ai" && (
            <div className="grid gap-1.5">
              <span className="ml-auto h-3.5 w-[55%] rounded-md bg-line-2" />
              <span className="h-3.5 w-[80%] rounded-md" style={{ background: `color-mix(in oklab, ${c} 22%, transparent)` }} />
              <span className="h-3.5 w-[64%] rounded-md" style={{ background: `color-mix(in oklab, ${c} 14%, transparent)` }} />
              <span className="flex gap-1">
                <span className="rounded border border-line px-1 text-muted">[1]</span>
                <span className="rounded border border-line px-1 text-muted">[2]</span>
              </span>
            </div>
          )}
        </div>
      </div>
      <span className="mono absolute left-[9%] top-[4%] text-[10px] text-muted">{p.year}</span>
    </div>
  );
}

/** Thin multi-colour bar showing the language mix, with a small legend. */
export function LanguageBar({ langs, legend = true }: { langs: Project["languages"]; legend?: boolean }) {
  return (
    <div>
      <div className="flex h-1.5 gap-[2px] overflow-hidden rounded-full" role="img" aria-label={langs.map((l) => `${l.name} ${l.percent}%`).join(", ")}>
        {langs.map((l) => (
          <span key={l.name} style={{ width: `${l.percent}%`, background: l.color }} />
        ))}
      </div>
      {legend && (
        <ul aria-hidden className="mono mt-2 flex flex-wrap gap-x-3.5 gap-y-1 text-[11.5px] text-muted">
          {langs.map((l) => (
            <li key={l.name} className="flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: l.color }} />
              {l.name} <span className="opacity-70">{l.percent}%</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
