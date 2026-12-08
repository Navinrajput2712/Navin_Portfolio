"use client";
import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";
export const THEME_KEY = "portfolio-theme";

// Runs in <head> before paint so the page never flashes the wrong theme.
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}`;

const read = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};

export const useTheme = () => useSyncExternalStore(subscribe, read, () => "dark" as Theme);

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(THEME_KEY, t);
  } catch {}
}

export const toggleTheme = () => setTheme(read() === "dark" ? "light" : "dark");
