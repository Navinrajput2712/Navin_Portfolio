// Small presentational pieces used everywhere: SectionLabel, Kbd, StatusDot, RoleBadge, BorderBeam, FileIcon.
import { SiReact, SiMarkdown, SiJupyter } from "react-icons/si";
import { VscJson } from "react-icons/vsc";
import { TbFolder, TbFileTypePdf, TbTerminal2, TbGitBranch, TbFileText } from "react-icons/tb";
import { roleMeta, roleVar, type Role } from "@/data/roles";

/** Pill label above a heading. */
export function SectionLabel({ children, className = "" }: { n?: number | string; children: React.ReactNode; className?: string }) {
  return <p className={`eyebrow capitalize ${className}`}>{children}</p>;
}

export function Kbd({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd className={`inline-grid h-[20px] min-w-[20px] place-items-center rounded-[5px] border border-line-2 border-b-2 bg-surface-2 px-1.5 font-mono text-[11px] leading-none text-muted ${className}`}>
      {children}
    </kbd>
  );
}

/** A dot with a soft pulse ring ("available", "live", "build passing"). */
export function StatusDot({ color = "var(--color-success)", pulse = true, className = "" }: { color?: string; pulse?: boolean; className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex size-2 shrink-0 ${className}`}>
      {pulse && <span className="absolute inset-0 animate-ping-soft rounded-full opacity-60" style={{ background: color }} />}
      <span className="relative size-2 rounded-full" style={{ background: color }} />
    </span>
  );
}

export function RoleBadge({ role, short = true, className = "" }: { role: Role; short?: boolean; className?: string }) {
  const c = roleVar(role);
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-medium backdrop-blur ${className}`}
      style={{ color: c, borderColor: `color-mix(in oklab, ${c} 35%, transparent)`, background: `color-mix(in oklab, ${c} 9%, transparent)` }}
    >
      <span className="size-1.5 rounded-full" style={{ background: c }} aria-hidden />
      {short ? roleMeta[role].short : roleMeta[role].label}
    </span>
  );
}

/** Put inside a `relative group` element with a border radius: a beam runs once around the border on hover/focus. */
export function BorderBeam({ color }: { color?: string }) {
  return (
    <span aria-hidden className="beam-ring" style={color ? ({ ["--beam" as string]: color } as React.CSSProperties) : undefined}>
      <span className="beam-spin" />
    </span>
  );
}

import type { FileKind } from "@/data/site";
export type { FileKind };

export function FileIcon({ kind, className = "size-3.5" }: { kind: FileKind; className?: string }) {
  switch (kind) {
    case "tsx":
      return <SiReact aria-hidden className={className} style={{ color: "#61DAFB" }} />;
    case "md":
      return <SiMarkdown aria-hidden className={className} style={{ color: "var(--color-role-software)" }} />;
    case "json":
      return <VscJson aria-hidden className={className} style={{ color: "#F5C451" }} />;
    case "dir":
      return <TbFolder aria-hidden className={className} style={{ color: "var(--color-accent)" }} />;
    case "ipynb":
      return <SiJupyter aria-hidden className={className} style={{ color: "#F37626" }} />;
    case "pdf":
      return <TbFileTypePdf aria-hidden className={className} style={{ color: "#F87171" }} />;
    case "sh":
      return <TbTerminal2 aria-hidden className={className} style={{ color: "var(--color-success)" }} />;
    case "git":
      return <TbGitBranch aria-hidden className={className} style={{ color: "#F05032" }} />;
    default:
      return <TbFileText aria-hidden className={className} />;
  }
}

/** Three neutral window dots for editor / terminal title bars. */
export function WindowDots() {
  return (
    <span className="flex gap-1.5" aria-hidden>
      <span className="size-2.5 rounded-full bg-[#ff5f57]/85" />
      <span className="size-2.5 rounded-full bg-[#febc2e]/85" />
      <span className="size-2.5 rounded-full bg-[#28c840]/85" />
    </span>
  );
}
