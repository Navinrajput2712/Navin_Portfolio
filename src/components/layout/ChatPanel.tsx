"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { TbX, TbArrowRight, TbArrowUp, TbSparkles } from "react-icons/tb";
import { chatGreeting, chatSuggestions } from "@/data/chat";
import { ui } from "@/data/ui";
import { ease } from "@/lib/motion";
import { fetchOrLocal } from "@/lib/offline";
import { useReduced } from "@/lib/use-reduced";

type Msg = { role: "user" | "assistant"; content: string };
const t = ui.chat;
const LINK = /\[([^\]]{1,60})\]\((\/[^)\s]*)\)/g;

// Split an answer into text and internal link chips ([Label](/path)).
function parse(s: string) {
  const links: { label: string; href: string }[] = [];
  const text = s.replace(LINK, (_, label: string, href: string) => {
    if (!links.some((l) => l.href === href)) links.push({ label, href });
    return "";
  });
  return { text: text.replace(/[ \t]+\n/g, "\n").trim(), links };
}

/** Glass chat panel: bubbles, answers stream token by token with page links. */
export default function ChatPanel({ onClose, ask }: { onClose: () => void; ask: { q: string; n: number } | null }) {
  const reduce = useReduced();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [local, setLocal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);
  const lastAsk = useRef<number>(0);

  useEffect(() => {
    inputRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      abort.current?.abort();
    };
  }, [onClose]);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, waiting, reduce]);

  async function send(text: string) {
    const q = text.trim().slice(0, 1000);
    if (!q || busy) return;
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    setWaiting(true);
    const ac = new AbortController();
    abort.current = ac;
    const write = (s: string) => setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: s }]);
    try {
      const res = await fetchOrLocal(
        "/api/chat",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history.slice(-10).filter((m) => m.content) }),
          signal: ac.signal,
        },
        // No server (static hosting): answer from the site's content in the browser.
        async () => (await import("@/lib/knowledge")).localAnswer(q),
        ["X-Chat-Mode", "local"],
      );
      if (res.status === 429) throw new Error(t.limit);
      if (!res.ok || !res.body) throw new Error(t.error);
      setLocal(res.headers.get("X-Chat-Mode") === "local");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setWaiting(false);
        write(acc);
      }
      if (!acc) write(t.error);
    } catch (e) {
      if ((e as Error).name !== "AbortError") write(e instanceof Error && e.message ? e.message : t.error);
    } finally {
      setBusy(false);
      setWaiting(false);
    }
  }

  // Questions sent from elsewhere on the site (e.g. the home AI teaser).
  useEffect(() => {
    if (ask && ask.n !== lastAsk.current) {
      lastAsk.current = ask.n;
      send(ask.q);
    }
  }); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      id="chat-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="chat-title"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: reduce ? 0.15 : 0.3, ease: ease.outExpo }}
      style={{ transformOrigin: "bottom right" }}
      data-lenis-prevent
      className="no-print fixed inset-x-3 bottom-[calc(var(--statusbar-h)+12px)] z-[46] flex h-[min(600px,calc(100dvh-96px))] flex-col overflow-hidden rounded-[28px] border border-[color:var(--glass-line)] bg-[color:var(--color-surface)]/90 backdrop-blur-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,.65),0_0_80px_-30px_var(--color-accent)] sm:inset-x-auto sm:right-6 sm:w-[420px]"
    >
      <header className="flex items-center gap-3 border-b border-[color:var(--glass-line)] px-4 py-3">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full text-black" style={{ background: "var(--grad)" }}>
          <TbSparkles className="size-5" />
        </span>
        <h2 id="chat-title" className="text-[15px] leading-tight">
          {t.title}
          <span className="block text-[12.5px] font-normal text-muted">{t.subtitle}</span>
        </h2>
        <div className="ml-auto flex items-center">
          {msgs.length > 0 && (
            <button
              type="button"
              onClick={() => {
                abort.current?.abort();
                setMsgs([]);
              }}
              className="min-h-[36px] rounded-full px-3 text-[12.5px] text-muted hover:bg-white/[.06] hover:text-text"
            >
              {t.reset}
            </button>
          )}
          <button type="button" onClick={onClose} aria-label={t.close} className="grid size-9 place-items-center rounded-full text-muted hover:bg-white/[.06] hover:text-text">
            <TbX className="size-4" aria-hidden />
          </button>
        </div>
      </header>

      <div ref={list} className="thin-scroll flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 text-[14.5px] leading-[1.65]" aria-live="polite" aria-busy={busy}>
        <p className="w-fit max-w-[90%] rounded-[20px] rounded-bl-md border border-[color:var(--glass-line)] bg-white/[.04] px-4 py-2.5 text-text/90">{chatGreeting}</p>
        {msgs.length === 0 && (
          <div role="group" aria-label={t.suggestionsLabel} className="grid gap-1 pt-1">
            {chatSuggestions.map((s, i) => (
              <motion.button
                key={s}
                type="button"
                onClick={() => send(s)}
                initial={reduce ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.05, duration: 0.25 }}
                className="w-fit rounded-full border border-[color:var(--glass-line)] px-3.5 py-2 text-left text-[13.5px] text-muted transition-colors hover:border-[color:var(--color-accent)] hover:text-text"
              >
                {s}
              </motion.button>
            ))}
          </div>
        )}
        {msgs.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] break-words rounded-[20px] rounded-br-md px-4 py-2.5 text-black" style={{ background: "var(--grad)" }}>
              <span className="sr-only">{t.you}: </span>
              {m.content}
            </p>
          ) : m.content ? (
            <Answer key={i} text={m.content} streaming={busy && i === msgs.length - 1} />
          ) : null,
        )}
        {waiting && (
          <p className="flex items-center gap-2 text-muted" role="status" aria-label={t.typing}>
            <span className="flex gap-1" aria-hidden>
              <span className="size-1.5 animate-bounce rounded-full bg-[color:var(--color-accent)]" />
              <span className="size-1.5 animate-bounce rounded-full bg-[color:var(--color-accent-2)] [animation-delay:.15s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-[color:var(--color-accent-3)] [animation-delay:.3s]" />
            </span>
          </p>
        )}
      </div>

      {local && <p className="border-t border-[color:var(--glass-line)] px-4 py-1.5 text-[11.5px] text-muted">{t.demo}</p>}
      <form
        className="flex items-center gap-2 border-t border-[color:var(--glass-line)] p-3"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label htmlFor="chat-input" className="sr-only">
          {t.placeholder}
        </label>
        <input
          id="chat-input"
          ref={inputRef}
          value={input}
          maxLength={1000}
          autoComplete="off"
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.placeholder}
          className="h-11 min-w-0 flex-1 rounded-full border border-[color:var(--glass-line)] bg-white/[.03] px-4 text-[14.5px] text-text caret-[color:var(--color-accent)] placeholder:text-muted focus:border-[color:var(--color-accent)] focus:outline-none"
        />
        <button type="submit" disabled={busy || !input.trim()} aria-label={t.send} className="grid size-11 shrink-0 place-items-center rounded-full text-black transition-opacity disabled:opacity-40" style={{ background: "var(--grad)" }}>
          <TbArrowUp className="size-5" aria-hidden />
        </button>
      </form>
    </motion.div>
  );
}

function Answer({ text, streaming }: { text: string; streaming?: boolean }) {
  const reduce = useReduced();
  // Hide a half-written link while it streams in.
  const { text: body, links } = parse(streaming ? text.replace(/\[[^\]]*(\]\([^)]*)?$/, "") : text);
  return (
    <div>
      <span className="sr-only">{ui.chat.bot}: </span>
      <p className="w-fit max-w-[92%] whitespace-pre-wrap rounded-[20px] rounded-bl-md border border-[color:var(--glass-line)] bg-white/[.04] px-4 py-2.5 text-text/90">
        {body}
        {streaming && <span aria-hidden className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[3px] animate-blink bg-[color:var(--tint)]" />}
      </p>
      {links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {links.map((l, i) => (
            <motion.span key={l.href} initial={reduce ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Link href={l.href} className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[color:var(--glass-line)] px-3 text-[12.5px] text-text transition-colors hover:border-[color:var(--color-accent)]">
                {l.label} <TbArrowRight className="size-3" aria-hidden />
              </Link>
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}
