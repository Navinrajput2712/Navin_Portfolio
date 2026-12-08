"use client";
import { useSyncExternalStore } from "react";

// Hydration-safe media query: returns `server` during SSR and hydration, then the real value.
export function useMedia(query: string, server = false) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => server,
  );
}

export const useIsMobile = () => useMedia("(max-width: 639px)");
export const useFinePointer = () => useMedia("(hover: hover) and (pointer: fine)");
