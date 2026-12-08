"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { TbCheck, TbChevronDown } from "react-icons/tb";
import { useRole } from "./RoleProvider";
import { roleIds, roleMeta, roleVar, type RoleOrAll } from "@/data/roles";
import { ui } from "@/data/ui";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";

const opts: RoleOrAll[] = ["all", ...roleIds];
const label = (r: RoleOrAll) => (r === "all" ? ui.role.all : roleMeta[r].label);
const color = (r: RoleOrAll) => (r === "all" ? "var(--color-text)" : roleVar(r));

/** Header role picker: `role: All ▾`. Arrow keys move, Enter picks, Esc closes. */
export default function RoleSwitcher({ compact = false }: { compact?: boolean }) {
  const { role, setRole } = useRole();
  const reduce = useReduced();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    items.current[opts.indexOf(role)]?.focus();
    const out = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
  }, [open, role]);

  const onKey = (e: React.KeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement);
    if (e.key === "Escape") {
      setOpen(false);
      btn.current?.focus();
    } else if (open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      items.current[(i + (e.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length]?.focus();
    } else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={wrap} className="relative" onKeyDown={onKey}>
      <button
        ref={btn}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${ui.role.button}: ${label(role)}`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-2 rounded-full border border-[color:var(--glass-line)] px-3.5 text-[13px] font-medium text-muted transition-colors hover:border-line-2 hover:text-text"
      >
        <span className="size-2 rounded-full" style={{ background: color(role) }} aria-hidden />
        {!compact && <span className="hidden xl:inline">View as</span>}
        <span className={compact ? "" : "hidden sm:inline"}>{role === "all" ? ui.role.allShort : roleMeta[role].short}</span>
        <TbChevronDown aria-hidden className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            role="group"
            aria-label={ui.role.label}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: ease.outExpo }}
            style={{ transformOrigin: "top right" }}
            className="surface absolute right-0 top-[calc(100%+10px)] z-50 w-[260px] !rounded-2xl p-2"
          >
            <p className="px-2.5 pb-1.5 pt-1 text-[12px] font-medium text-muted">{ui.role.label}</p>
            {opts.map((r, i) => {
              const on = role === r;
              return (
                <button
                  key={r}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setRole(r);
                    setOpen(false);
                    btn.current?.focus();
                  }}
                  className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-[14px] transition-colors focus-visible:outline-offset-[-2px] ${on ? "bg-surface-2 text-text" : "text-muted hover:bg-surface-2 hover:text-text"}`}
                >
                  <span className="size-2 rounded-full" style={{ background: color(r) }} aria-hidden />
                  {label(r)}
                  {on && <TbCheck className="ml-auto size-4 text-[color:var(--tint)]" aria-hidden />}
                </button>
              );
            })}
            <p className="px-2.5 pb-1 pt-2 text-[12px] leading-snug text-muted">{ui.role.hint}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Role pills (All | Software | Full Stack | AI/ML | AI Engineer) bound to the global role. */
export function RolePills({ label = ui.text.filterRole, layoutId = "role-pill", counts }: { label?: string; layoutId?: string; counts?: Partial<Record<RoleOrAll, number>> }) {
  const { role, setRole } = useRole();
  const reduce = useReduced();
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {opts.map((r) => {
        const on = role === r;
        return (
          <button key={r} type="button" aria-pressed={on} onClick={() => setRole(r)} className="pill">
            {on && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-10 rounded-full border bg-surface-2"
                style={{ borderColor: `color-mix(in oklab, ${color(r)} 55%, transparent)` }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className="size-1.5 rounded-full" style={{ background: color(r) }} aria-hidden />
            {r === "all" ? ui.role.allShort : roleMeta[r].short}
            {counts?.[r] !== undefined && <span className="text-[11px] opacity-60">{counts[r]}</span>}
          </button>
        );
      })}
    </div>
  );
}
