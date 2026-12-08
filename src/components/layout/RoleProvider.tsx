"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { isRole, type RoleOrAll } from "@/data/roles";

type Ctx = { role: RoleOrAll; setRole: (r: RoleOrAll) => void };
const RoleCtx = createContext<Ctx>({ role: "all", setRole: () => {} });
export const useRole = () => useContext(RoleCtx);

const KEY = "portfolio-role";

// The selected role (Software / Full Stack / AI-ML / AI Engineer / all).
// Source of truth: ?role= in the URL, then localStorage. It filters lists, picks the résumé,
// and sets data-role on <html>, which re-tints the accents through CSS (--tint).
export default function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<RoleOrAll>("all");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("role");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    const r = q === "all" ? "all" : isRole(q) ? q : isRole(saved) ? saved : "all";
    if (r !== "all") setRoleState(r); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  useEffect(() => {
    document.documentElement.dataset.role = role;
  }, [role]);

  const setRole = useCallback((r: RoleOrAll) => {
    setRoleState(r);
    try {
      localStorage.setItem(KEY, r);
    } catch {}
    const u = new URL(window.location.href);
    if (r === "all") u.searchParams.delete("role");
    else u.searchParams.set("role", r);
    window.history.replaceState(window.history.state, "", u.pathname + u.search + u.hash);
  }, []);

  return <RoleCtx.Provider value={{ role, setRole }}>{children}</RoleCtx.Provider>;
}
