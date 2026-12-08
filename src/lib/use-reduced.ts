"use client";
import { useSyncExternalStore } from "react";

// Hydration-safe "prefers-reduced-motion": false on the server and during hydration,
// then the real value. (motion's useReducedMotion reads the real value on the first
// client render, which makes server and client markup differ.)
const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
export const useReduced = () =>
  useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
