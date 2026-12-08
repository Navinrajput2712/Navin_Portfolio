"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { TbPlayerPlayFilled, TbPlayerStopFilled, TbExternalLink } from "react-icons/tb";
import { RoleBadge, Kbd } from "../ui/primitives";
import RotateIn from "../fx/RotateIn";
import { demos, type LabDemo } from "@/data/lab";
import { getProject } from "@/data/projects";
import { pages } from "@/data/pages";
import { roleVar } from "@/data/roles";
import { useReduced } from "@/lib/use-reduced";

const c = pages.aiLab.cell;

/** Live demos as glass cards: what it is on the left, an input and streamed output on the right. */
export default function Notebook() {
  const [count, setCount] = useState(0);
  const next = () => {
    const n = count + 1;
    setCount(n);
    return n;
  };
  return (
    <div className="grid gap-6">
      {demos.map((d, i) => (
        <RotateIn key={d.slug} side={i % 2 ? 1 : -1} from={24}>
          <Cell demo={d} next={next} />
        </RotateIn>
      ))}
    </div>
  );
}

function Cell({ demo, next }: { demo: LabDemo; next: () => number }) {
  const id = useId();
  const reduce = useReduced();
  const [input, setInput] = useState(demo.sampleInputs[0] ?? "");
  const [out, setOut] = useState("");
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [n, setN] = useState<number | null>(null);
  const [mock, setMock] = useState(false);
  const [ms, setMs] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const abort = useRef<AbortController | null>(null);
  const t0 = useRef(0);
  const project = demo.relatedProject ? getProject(demo.relatedProject) : undefined;
  const tint = roleVar(demo.role);

  // live latency counter while the cell runs
  useEffect(() => {
    if (state !== "running") return;
    let raf = 0;
    const loop = () => {
      setMs(Math.round(performance.now() - t0.current));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  useEffect(() => () => abort.current?.abort(), []);

  const run = async () => {
    if (state === "running") {
      abort.current?.abort();
      return;
    }
    if (!input.trim()) return;
    const ctrl = new AbortController();
    abort.current = ctrl;
    setOut("");
    setState("running");
    t0.current = performance.now();
    setMs(0);
    let text = "";
    try {
      const res = await fetch(demo.endpoint ?? `/api/demos/${demo.slug}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ input }), signal: ctrl.signal });
      if (!res.ok || !res.body) {
        const j = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(j.error ?? c.error);
      }
      setMock(res.headers.get("X-Demo-Mode") === "1");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        text += dec.decode(value, { stream: true });
        setOut(text);
      }
      setMs(Math.round(performance.now() - t0.current));
      setN(next());
      setState("done");
    } catch (e) {
      if (ctrl.signal.aborted) {
        setMs(Math.round(performance.now() - t0.current));
        setState(text ? "done" : "idle");
        return;
      }
      setOut(e instanceof Error ? e.message : c.error);
      setN(next());
      setState("error");
    }
  };


  return (
    <section aria-labelledby={`${id}-t`} className="surface relative overflow-hidden" style={{ "--tint": tint } as React.CSSProperties}>
      <span aria-hidden className="pointer-events-none absolute -right-28 -top-28 size-[320px] rounded-full opacity-25 blur-[90px]" style={{ background: tint }} />
      <div className="relative grid gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
        {/* about the demo */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <RoleBadge role={demo.role} />
            <span className="chip">{demo.model}</span>
          </div>
          <h3 id={`${id}-t`} className="mt-4 text-[clamp(22px,2.4vw,28px)] leading-tight">
            {demo.title}
          </h3>
          <p className="mt-2 text-[15.5px] text-muted">{demo.description}</p>
          {demo.context && <pre className="thin-scroll mt-4 max-h-[180px] overflow-auto whitespace-pre-wrap rounded-2xl border border-[color:var(--glass-line)] bg-white/[.03] p-4 text-[13px] leading-relaxed text-muted">{demo.context}</pre>}
          {project && (
            <Link href={`/projects/${project.slug}`} className="link-u mt-4 inline-block text-[14px] text-muted hover:text-text">
              {c.related}: {project.title}
            </Link>
          )}
        </div>

        {/* try it */}
        {demo.kind === "api" ? (
          <div className="min-w-0">
            <div className={`rounded-2xl border bg-black/20 transition-[border-color,box-shadow] ${state === "running" ? "border-[color:var(--tint)] shadow-[0_0_40px_-14px_var(--tint)]" : "border-[color:var(--glass-line)] focus-within:border-[color:var(--tint)]"}`}>
              <label htmlFor={`${id}-in`} className="block px-4 pt-3 text-[12.5px] font-medium text-muted">
                {c.input}
              </label>
              <textarea
                id={`${id}-in`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.shiftKey || e.metaKey || e.ctrlKey)) {
                    e.preventDefault();
                    run();
                  }
                }}
                rows={Math.min(6, Math.max(3, input.split("\n").length))}
                placeholder={demo.placeholder}
                maxLength={2000}
                className="thin-scroll block w-full resize-y bg-transparent px-4 py-2 text-[15px] leading-relaxed text-text caret-[color:var(--tint)] outline-none placeholder:text-muted"
              />
              <div className="flex flex-wrap items-center gap-2 border-t border-[color:var(--glass-line)] px-3 py-2.5">
                <button type="button" onClick={run} className="btn btn-sm btn-pri" aria-label={state === "running" ? `Stop ${demo.title}` : `${c.run} ${demo.title}`}>
                  {state === "running" ? <TbPlayerStopFilled className="size-3.5" aria-hidden /> : <TbPlayerPlayFilled className="size-3.5" aria-hidden />}
                  {state === "running" ? c.running : c.run}
                </button>
                <span className="hidden text-[11.5px] text-muted md:inline">
                  <Kbd>⇧</Kbd> <Kbd>↵</Kbd>
                </span>
                {demo.sampleInputs.length > 0 && (
                  <span className="ml-auto flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted">
                    {c.sample}:
                    {demo.sampleInputs.map((s, i) => (
                      <button key={i} type="button" onClick={() => setInput(s)} className="chip !py-0.5 hover:text-text" title={s}>
                        {i + 1}
                      </button>
                    ))}
                  </span>
                )}
              </div>
            </div>

            {/* output */}
            <div className="mt-3 min-h-[96px] rounded-2xl border border-[color:var(--glass-line)] bg-white/[.02] p-4" aria-live="polite" aria-busy={state === "running"}>
              {state === "idle" ? (
                <p className="text-[14px] text-muted">{c.output}</p>
              ) : (
                <>
                  {state === "running" && !out ? (
                    <div className="space-y-2 py-1" aria-label={c.running}>
                      {[92, 74, 58].map((w) => (
                        <div key={w} className="relative h-3 overflow-hidden rounded-full bg-white/[.05]" style={{ width: `${w}%` }}>
                          {!reduce && <span className="animate-shimmer absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-[color:var(--tint)]/30 to-transparent" />}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`whitespace-pre-wrap break-words text-[15px] leading-relaxed ${state === "error" ? "text-danger" : "text-text"}`}>
                      {out}
                      {state === "running" && <span aria-hidden className="animate-blink ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[2px] rounded-sm bg-[color:var(--tint)]" />}
                    </motion.p>
                  )}
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-[12px] text-muted">
                    <span className="chip tabular-nums">
                      {c.latency} {ms} ms
                    </span>
                    {state !== "running" && state !== "error" && <span className={`chip ${mock ? "!border-[#F59E0B]/40 !text-[#F59E0B]" : "!border-success/40 !text-success"}`}>{mock ? c.mock : c.live}</span>}
                    {n !== null && <span className="chip">#{n}</span>}
                  </p>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="min-w-0 rounded-2xl border border-[color:var(--glass-line)] bg-black/20 p-5">
            {!demo.embedUrl ? (
              <p className="text-[14px] text-muted">{c.embedMissing}</p>
            ) : loaded ? (
              <iframe src={demo.embedUrl} title={demo.title} loading="lazy" className="aspect-[4/3] w-full rounded-xl border border-[color:var(--glass-line)] bg-bg" allow="clipboard-write" />
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <p className="w-full text-[14px] text-muted">{c.embedNote}</p>
                <button type="button" className="btn btn-sm btn-pri" onClick={() => setLoaded(true)}>
                  <TbPlayerPlayFilled className="size-3.5" aria-hidden /> {c.embedLoad}
                </button>
                <a href={demo.embedUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  <TbExternalLink className="size-3.5" aria-hidden /> Open
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
