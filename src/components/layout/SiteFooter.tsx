import Image from "next/image";
import Link from "next/link";
import { TbArrowUpRight } from "react-icons/tb";
import { tabs, moreTabs, site, socials } from "@/data/site";
import { ui } from "@/data/ui";
import { StatusDot } from "../ui/primitives";
import TechLogo from "../ui/TechLogo";
import RotateIn from "../fx/RotateIn";

const f = ui.footer;

/** Footer: a big photo CTA card that swings up in 3D, then links and socials. */
export default function SiteFooter() {
  return (
    <footer data-site-footer className="relative pb-10 pt-10">
      <div className="wrap">
        <RotateIn from={30}>
          <div className="relative isolate overflow-hidden rounded-[32px] border border-[color:var(--glass-line)]">
            <Image src="/images/hero-city.jpg" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" className="-z-10 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-tr from-black/90 via-black/60 to-black/20" />
            <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-[420px] rounded-full opacity-50 blur-[90px]" style={{ background: "var(--grad)" }} />
            <div className="px-6 py-16 sm:px-12 md:py-24">
              <p className="eyebrow !text-white">{f.kicker}</p>
              <h2 className="h-display mt-6 max-w-[12ch] text-white">
                Let&apos;s build <span className="text-grad">something</span>.
              </h2>
              <p className="mt-5 max-w-[52ch] text-[18px] text-white/75">{f.text}</p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-pri">
                  {f.cta} <TbArrowUpRight className="size-4" aria-hidden />
                </Link>
                <a href={`mailto:${site.email}`} className="btn !border-white/20 !bg-white/10 !text-white">
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </RotateIn>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[20px] font-semibold tracking-tight">{site.name}</p>
            <p className="mt-2 max-w-[34ch] text-[15px] text-muted">{site.identity}</p>
            <p className="mt-4 flex items-center gap-2 text-[14px] text-muted">
              <StatusDot /> {site.availability.label}
            </p>
          </div>
          <nav aria-label={f.nav}>
            <p className="text-[13px] font-medium text-muted">{f.pages}</p>
            <ul className="mt-3 grid gap-0.5">
              {tabs.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="inline-flex min-h-[34px] items-center text-[15px] text-muted transition-colors hover:text-text">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[13px] font-medium text-muted">{f.more}</p>
            <ul className="mt-3 grid gap-0.5">
              {moreTabs.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="inline-flex min-h-[34px] items-center text-[15px] text-muted transition-colors hover:text-text">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[13px] font-medium text-muted">{f.elsewhere}</p>
            <ul className="mt-3 grid gap-0.5">
              {socials().map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[34px] items-center gap-2 text-[15px] text-muted hover:text-text">
                    <TechLogo name={s.label} variant="icon" size={15} />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--glass-line)] pt-6 text-[13px] text-muted">
          <p>
            © {new Date().getFullYear()} {site.name}. {f.rights}
          </p>
          <p>{f.built}</p>
        </div>
      </div>
    </footer>
  );
}
