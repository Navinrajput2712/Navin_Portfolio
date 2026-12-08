"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { TbMenu2, TbX, TbSearch, TbSun, TbMoon, TbChevronDown, TbArrowUpRight } from "react-icons/tb";
import RoleSwitcher, { RolePills } from "./RoleSwitcher";
import { openPalette } from "./PaletteHost";
import { StatusDot } from "../ui/primitives";
import { tabs, moreTabs, site, socials } from "@/data/site";
import { ui } from "@/data/ui";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";
import { toggleTheme, useTheme } from "@/lib/theme";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/"));
const main = tabs.filter((t) => t.href !== "/contact");
const more = [...moreTabs];

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? ui.theme.toLight : ui.theme.toDark}
      className={`grid size-10 place-items-center rounded-full border border-[color:var(--glass-line)] text-muted transition-colors hover:text-text ${className}`}
    >
      {theme === "dark" ? <TbSun className="size-[18px]" aria-hidden /> : <TbMoon className="size-[18px]" aria-hidden />}
    </button>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5 pl-1 pr-2" aria-label={`${site.name}, ${ui.nav.home}`}>
      <span aria-hidden className="grid size-9 place-items-center rounded-full text-[12.5px] font-bold text-white shadow-[0_0_24px_-4px_var(--color-accent)]" style={{ background: "var(--grad)" }}>
        {site.initials}
      </span>
      <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">{site.name}</span>
    </Link>
  );
}

function MoreMenu({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const id = useId();
  const reduce = useReduced();
  const active = more.some((t) => isActive(path, t.href));

  useEffect(() => setOpen(false), [path]); // eslint-disable-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", out);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", out);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={`relative flex h-10 items-center gap-1 rounded-full px-3.5 text-[14px] font-medium transition-colors ${active ? "text-text" : "text-muted hover:text-text"}`}
      >
        {active && <Highlight />}
        <span className="relative">More</span>
        <TbChevronDown aria-hidden className={`relative size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
        <span className="sr-only">{ui.nav.more}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6, rotateX: -18 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: ease.outExpo }}
            style={{ transformPerspective: 800, transformOrigin: "50% 0%" }}
            className="surface absolute left-1/2 top-[calc(100%+14px)] z-50 w-[280px] -translate-x-1/2 !rounded-2xl p-2"
          >
            {more.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  aria-current={isActive(path, t.href) ? "page" : undefined}
                  className="flex min-h-[48px] flex-col justify-center rounded-xl px-3 py-1.5 transition-colors hover:bg-white/5 aria-[current=page]:bg-white/5"
                >
                  <span className="text-[14.5px] font-medium text-text">{t.label}</span>
                  <span className="text-[12.5px] text-muted">{t.text}</span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function Highlight() {
  const reduce = useReduced();
  return (
    <motion.span
      layoutId="nav-highlight"
      aria-hidden
      className="absolute inset-0 rounded-full border border-[color:var(--glass-line)] bg-white/[.07] shadow-[inset_0_1px_0_rgba(255,255,255,.08)] light:bg-black/[.05]"
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
    />
  );
}

/** Floating glass navbar: logo, page links with a sliding highlight, More menu, search, role, theme and a CTA. */
export default function SiteNav() {
  const path = usePathname();
  const reduce = useReduced();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => setOpen(false), [path]); // eslint-disable-line react-hooks/set-state-in-effect
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) lenis?.stop();
    else lenis?.start();
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, lenis]);

  const all = [...tabs, ...moreTabs];

  return (
    <>
      <header data-site-header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex h-[60px] max-w-[1240px] items-center gap-2 rounded-full border px-2 transition-[background-color,border-color,box-shadow] duration-500 ${
            scrolled || open ? "border-[color:var(--glass-line)] bg-[color:var(--color-bg)]/60 shadow-[0_20px_60px_-25px_rgba(0,0,0,.7)] backdrop-blur-2xl" : "border-transparent bg-transparent"
          }`}
        >
          <Logo />
          <nav aria-label={ui.nav.main} className="mx-auto hidden items-center lg:flex">
            {main.map((t) => {
              const on = isActive(path, t.href);
              return (
                <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={`relative flex h-10 items-center rounded-full px-3.5 text-[14px] font-medium transition-colors ${on ? "text-text" : "text-muted hover:text-text"}`}>
                  {on && <Highlight />}
                  <span className="relative">{t.label === "About me" ? "About" : t.label}</span>
                </Link>
              );
            })}
            <MoreMenu path={path} />
          </nav>

          <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
            <div className="hidden md:block">
              <RoleSwitcher />
            </div>
            <button
              type="button"
              onClick={() => openPalette()}
              aria-label={ui.nav.searchLabel}
              aria-keyshortcuts="Meta+K Control+K"
              className="grid size-10 place-items-center rounded-full border border-[color:var(--glass-line)] text-muted transition-colors hover:text-text"
            >
              <TbSearch className="size-[18px]" aria-hidden />
            </button>
            <ThemeToggle />
            <Link href="/contact" className="btn btn-pri btn-sm hidden !min-h-10 sm:inline-flex">
              Let&apos;s talk <TbArrowUpRight className="size-4" aria-hidden />
            </Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-[color:var(--glass-line)] text-text lg:hidden"
              aria-label={open ? ui.nav.close : ui.nav.open}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <TbX className="size-5" aria-hidden /> : <TbMenu2 className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-[color:var(--color-bg)]/85 pb-14 pt-24 backdrop-blur-2xl lg:hidden"
            initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 92% 40px)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, clipPath: "circle(150% at 92% 40px)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 92% 40px)" }}
            transition={{ duration: reduce ? 0.15 : 0.6, ease: ease.inOut }}
          >
            <nav className="wrap [perspective:900px]" aria-label={ui.nav.mobile}>
              <ul>
                {all.map((t, i) => {
                  const active = isActive(path, t.href);
                  return (
                    <motion.li
                      key={t.href}
                      initial={reduce ? false : { opacity: 0, rotateX: -70, y: 20 }}
                      animate={{ opacity: 1, rotateX: 0, y: 0 }}
                      transition={{ duration: 0.6, delay: reduce ? 0 : 0.12 + i * 0.035, ease: ease.outExpo }}
                      style={{ transformOrigin: "50% 100%" }}
                      className="border-b border-[color:var(--glass-line)]"
                    >
                      <Link href={t.href} aria-current={active ? "page" : undefined} className="flex min-h-[60px] items-baseline justify-between gap-3 py-2">
                        <span className={`text-[28px] font-semibold tracking-tight ${active ? "text-grad" : "text-text"}`}>{t.label}</span>
                        <span className="text-[13px] text-muted">{t.text}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="relative mt-8 overflow-hidden rounded-3xl">
                <div className="photo-shade relative aspect-[16/9]">
                  <Image src="/images/hero-galaxy.jpg" alt="" fill sizes="100vw" className="object-cover" />
                </div>
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <p className="flex items-center gap-2 text-[14px] text-white/85">
                    <StatusDot /> {site.availability.label}
                  </p>
                  <Link href="/contact" className="btn btn-pri btn-sm mt-3">
                    Let&apos;s talk <TbArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
              <div className="mt-8">
                <p className="text-[13px] font-medium text-muted">{ui.role.label}</p>
                <div className="mt-3">
                  <RolePills layoutId="menu-role" />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-muted">
                {socials().map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center hover:text-text">
                    {s.label}
                  </a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
