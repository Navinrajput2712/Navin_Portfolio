"use client";
import Image from "next/image";
import { useState } from "react";
import { TbCheck, TbCopy, TbArrowUpRight, TbCalendarEvent } from "react-icons/tb";
import { StatusDot } from "../ui/primitives";
import TechLogo from "../ui/TechLogo";
import { useClock } from "@/lib/use-clock";
import { site, realHref, socials } from "@/data/site";
import { pages } from "@/data/pages";

const c = pages.contact;

function hourIn(tz: string) {
  return Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: tz }).format(new Date()));
}

/** Left column: email copy, live local time, availability, booking link, socials. */
export default function ContactInfo() {
  const time = useClock(site.timezone, 1000);
  const [copied, setCopied] = useState(false);
  const h = time ? hourIn(site.timezone) : 12;
  const awake = h >= 8 && h < 23;
  const booking = realHref(site.bookingUrl);
  const links = socials();

  return (
    <div className="grid content-start gap-4">
      {/* photo card with the live clock */}
      <div className="on-photo relative isolate overflow-hidden rounded-[var(--radius-card)] border border-white/10 p-6">
        <Image src="/images/cafe.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 480px" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05050a]/90 via-[#05050a]/55 to-[#05050a]/20" />
        <p className="eyebrow">
          {c.localTime} · {site.locationShort}
        </p>
        <p className="mt-16 text-[48px] font-semibold tabular-nums leading-none tracking-tight" suppressHydrationWarning>
          {time || "--:--"}
          <span className="ml-2 text-[15px] font-medium text-muted">{site.timezoneShort}</span>
        </p>
        <p className="mt-2 text-[14.5px] text-muted">{awake ? c.awake : c.asleep}</p>
      </div>

      <div className="surface p-6">
        <p className="text-[13px] font-medium text-muted">{c.email}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <a href={`mailto:${site.email}`} className="link-u break-all text-[clamp(18px,2.2vw,22px)] font-semibold">
            {site.email}
          </a>
          <button
            type="button"
            className="btn btn-sm"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(site.email);
                setCopied(true);
                setTimeout(() => setCopied(false), 1600);
              } catch {}
            }}
          >
            {copied ? <TbCheck className="size-4 text-success" aria-hidden /> : <TbCopy className="size-4" aria-hidden />}
            <span aria-live="polite">{copied ? c.copied : c.copy}</span>
          </button>
        </div>
        <p className="mt-5 text-[13px] font-medium text-muted">{c.availability}</p>
        <p className="mt-2 flex items-start gap-2.5 text-[15.5px]">
          <StatusDot className="mt-2" color={site.availability.open ? "var(--color-success)" : "var(--color-muted)"} pulse={site.availability.open} />
          {site.availability.detail}
        </p>
        {booking && (
          <a href={booking} target="_blank" rel="noopener noreferrer" className="btn mt-5">
            <TbCalendarEvent className="size-4" aria-hidden /> {c.book} <TbArrowUpRight className="size-4" aria-hidden />
          </a>
        )}
      </div>

      {links.length > 0 && (
        <div className="surface p-6">
          <p className="text-[13px] font-medium text-muted">{c.elsewhere}</p>
          <ul className="mt-3 grid gap-2">
            {links.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-full border border-[color:var(--glass-line)] px-4 py-2.5 text-[14.5px] transition-colors hover:border-[color:var(--color-accent)] hover:bg-white/[.04]">
                  <span className="flex items-center gap-2.5">
                    <TechLogo name={s.label} variant="icon" size={16} /> {s.label}
                  </span>
                  <span className="truncate pl-3 text-[12.5px] text-muted">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
