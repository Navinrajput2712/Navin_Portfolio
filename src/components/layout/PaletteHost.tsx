"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
export { openPalette } from "@/lib/events";

const Palette = dynamic(() => import("./Palette"), { ssr: false });

// Listens for Ctrl/Cmd+K and "palette:open"; loads the palette on first use.
export default function PaletteHost() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoaded(true);
        setQ("");
        setOpen((o) => !o);
      }
    };
    const ev = (e: Event) => {
      setLoaded(true);
      setQ((e as CustomEvent<{ q?: string }>).detail?.q ?? "");
      setOpen(true);
    };
    window.addEventListener("keydown", key);
    window.addEventListener("palette:open", ev);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("palette:open", ev);
    };
  }, []);

  return loaded ? <Palette open={open} onOpenChange={setOpen} initialQuery={q} /> : null;
}
