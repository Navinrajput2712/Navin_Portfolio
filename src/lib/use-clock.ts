"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

/** "21:35" in the site's time zone; empty on the server, then live. */
export function useClock(timeZone = site.timezone, every = 15_000) {
  const [now, setNow] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone });
    const tick = () => setNow(f.format(new Date()));
    tick();
    const id = setInterval(tick, every);
    return () => clearInterval(id);
  }, [timeZone, every]);
  return now;
}
