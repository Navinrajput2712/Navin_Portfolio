"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "motion/react";
import { TbCheck, TbCopy } from "react-icons/tb";
import { tokenize, tokenClass } from "@/lib/syntax";
import { useTypewriter } from "@/lib/use-typewriter";
import { FileIcon, WindowDots, type FileKind } from "./primitives";

type Props = {
  filename: string;
  code: string;
  lang?: string;
  kind?: FileKind;
  /** type the code out when it scrolls into view */
  typing?: boolean;
  speed?: number;
  delay?: number;
  onDone?: () => void;
  lineNumbers?: boolean;
  copy?: boolean;
  copyLabel?: [string, string];
  className?: string;
  bodyClassName?: string;
  children?: React.ReactNode;
};

/** Editor window: title bar with dots + file tab, line numbers, syntax colours, optional typing. */
export default function CodeWindow({
  filename,
  code,
  lang = "ts",
  kind = "tsx",
  typing = false,
  speed = 22,
  delay = 300,
  onDone,
  lineNumbers = true,
  copy = false,
  copyLabel = ["Copy", "Copied"],
  className = "",
  bodyClassName = "",
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const typed = useTypewriter(code, { start: typing && inView, speed, delay });
  const visible = typing ? typed.text : code;
  const done = !typing || typed.done;
  const lines = code.split("\n").length;
  const [copied, setCopied] = useState(false);

  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    if (typing && typed.done && inView) doneRef.current?.();
  }, [typing, typed.done, inView]);

  const tokens = useMemo(() => tokenize(visible, lang), [visible, lang]);

  return (
    <div ref={ref} className={`surface overflow-hidden ${className}`}>
      <div className="flex h-10 items-center gap-3 border-b border-line bg-surface-2/60 pl-3.5 pr-2">
        <WindowDots />
        <span className="mono -mb-px flex h-full items-center gap-2 border-x border-t-2 border-x-line border-t-[color:var(--tint)] bg-surface px-3 text-[12.5px] text-text">
          <FileIcon kind={kind} />
          {filename}
        </span>
        {copy && (
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(code);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              } catch {}
            }}
            className="mono ml-auto inline-flex min-h-[32px] items-center gap-1.5 rounded-md px-2 text-[12px] text-muted transition-colors hover:bg-surface hover:text-text"
          >
            {copied ? <TbCheck className="size-3.5 text-success" aria-hidden /> : <TbCopy className="size-3.5" aria-hidden />}
            <span aria-live="polite">{copied ? copyLabel[1] : copyLabel[0]}</span>
          </button>
        )}
      </div>
      <div className={`thin-scroll relative overflow-x-auto py-4 font-mono text-[13px] leading-[1.75] ${bodyClassName}`}>
        <div className="flex min-w-max">
          {lineNumbers && (
            <div aria-hidden className="select-none pl-4 pr-4 text-right text-syn-comment">
              {Array.from({ length: lines }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
          )}
          <pre className={`relative flex-1 pr-6 ${lineNumbers ? "" : "pl-5"}`}>
            {/* full text reserves the final size so typing never shifts the layout */}
            <code className="invisible block whitespace-pre" aria-hidden={typing}>
              {code}
            </code>
            <code className="absolute inset-0 block whitespace-pre" aria-label={typing ? code : undefined}>
              {tokens.map((tk, i) => (
                <span key={i} className={tokenClass[tk.t]}>
                  {tk.v}
                </span>
              ))}
              {!done && <span aria-hidden className="ml-px inline-block h-[1.15em] w-[7px] translate-y-[3px] animate-blink bg-[color:var(--tint)]" />}
            </code>
          </pre>
        </div>
      </div>
      {children}
    </div>
  );
}
