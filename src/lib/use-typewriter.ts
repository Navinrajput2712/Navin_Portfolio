"use client";
import { useEffect, useState } from "react";
import { useReduced } from "./use-reduced";

/**
 * Types `text` one character at a time once `start` is true.
 * Returns the visible part and whether it has finished. Reduced motion: shows everything at once.
 */
export function useTypewriter(text: string, { start = true, speed = 28, delay = 0 }: { start?: boolean; speed?: number; delay?: number } = {}) {
  const reduce = useReduced();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start || reduce) return;
    setN(0); // eslint-disable-line react-hooks/set-state-in-effect
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setN(i);
      if (i < text.length) timer = setTimeout(tick, speed * (text[i - 1] === "\n" ? 4 : 0.6 + Math.random() * 0.8));
    };
    timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [text, start, speed, delay, reduce]);

  const shown = reduce ? text.length : n;
  return { text: text.slice(0, shown), done: shown >= text.length, count: shown };
}
