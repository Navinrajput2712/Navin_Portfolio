"use client";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import { TbSparkles } from "react-icons/tb";
import { ui } from "@/data/ui";

// The panel (and its logic) loads only when someone opens the chat.
const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

/** Floating "Ask my AI" button (bottom-right, above the status bar). */
export default function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ask, setAsk] = useState<{ q: string; n: number } | null>(null);
  const btn = useRef<HTMLButtonElement>(null);

  const show = useCallback((q?: string) => {
    setLoaded(true);
    setOpen(true);
    if (q) setAsk({ q, n: Date.now() });
  }, []);

  useEffect(() => {
    const on = (e: Event) => show((e as CustomEvent<{ q?: string }>).detail?.q);
    window.addEventListener("chat:open", on);
    return () => window.removeEventListener("chat:open", on);
  }, [show]);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => btn.current?.focus());
  }, []);

  return (
    <>
      <button
        ref={btn}
        type="button"
        onClick={() => (open ? close() : show())}
        onPointerEnter={() => setLoaded(true)}
        aria-expanded={open}
        aria-controls="chat-panel"
        className={`no-print fixed bottom-[calc(var(--statusbar-h)+16px)] right-4 z-[45] flex h-12 items-center gap-2.5 rounded-full border border-[color:var(--glass-line)] bg-[color:var(--color-surface)]/80 pl-1.5 pr-4 text-[14px] font-medium text-text shadow-[0_12px_40px_-12px_rgba(0,0,0,.6),0_0_40px_-12px_var(--color-accent)] backdrop-blur-xl transition-[transform,opacity,border-color] duration-300 hover:border-[color:var(--tint)] sm:right-6 ${open ? "pointer-events-none translate-y-2 opacity-0" : ""}`}
      >
        <span className="grid size-9 place-items-center rounded-full text-black" style={{ background: "var(--grad)" }}>
          <TbSparkles className="size-[18px]" aria-hidden />
        </span>
        <span className="hidden sm:inline">{ui.chat.open}</span>
        <span className="sr-only sm:hidden">{ui.chat.open}</span>
      </button>
      <AnimatePresence>{loaded && open && <ChatPanel key="panel" onClose={close} ask={ask} />}</AnimatePresence>
    </>
  );
}
