"use client";
import Image from "next/image";
import Link from "next/link";
import { TbArrowRight, TbCheck, TbMessageChatbot } from "react-icons/tb";
import TiltCard from "../fx/TiltCard";
import RotateIn from "../fx/RotateIn";
import { useRole } from "../layout/RoleProvider";
import { LogoRow } from "../ui/TechLogo";
import { roleIds, roleMeta, roleImages, roleVar } from "@/data/roles";
import { site } from "@/data/site";
import { pages } from "@/data/pages";
import { openChat } from "@/lib/events";

const c = pages.home;

/** Four role cards with photos. Tilt on hover; clicking one switches the role for the whole site. */
export function RoleCards() {
  const { role, setRole } = useRole();
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {roleIds.map((r, i) => {
        const on = role === r;
        const m = roleMeta[r];
        return (
          <RotateIn key={r} from={34} side={i < 2 ? -1 : 1}>
            <TiltCard className="h-full rounded-[24px]">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setRole(on ? "all" : r)}
                className={`on-photo relative isolate flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-[24px] border p-5 text-left transition-[border-color,box-shadow] duration-300 ${on ? "border-[color:var(--rc)] shadow-[0_0_60px_-10px_var(--rc)]" : "border-white/10"}`}
                style={{ ["--rc" as string]: roleVar(r) }}
              >
                <Image src={roleImages[r]} alt="" fill sizes="(max-width: 640px) 100vw, 300px" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-110" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                <span aria-hidden className="absolute -bottom-16 left-1/2 -z-10 size-48 -translate-x-1/2 rounded-full opacity-60 blur-[60px]" style={{ background: roleVar(r) }} />
                <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full border border-white/25 bg-black/30 backdrop-blur">
                  {on ? <TbCheck className="size-4" style={{ color: roleVar(r) }} aria-hidden /> : <span className="size-2 rounded-full" style={{ background: roleVar(r) }} />}
                </span>
                <span className="text-[12px] font-medium" style={{ color: roleVar(r) }}>
                  0{i + 1}
                </span>
                <span className="mt-1 text-[22px] font-semibold leading-tight tracking-tight">{m.label}</span>
                <span className="mt-2 text-[14px] text-muted">{m.blurb}</span>
                <span className="mt-4">
                  <LogoRow names={m.logos} size={17} colored={false} />
                </span>
              </button>
            </TiltCard>
          </RotateIn>
        );
      })}
    </div>
  );
}

/** Photo card that opens the AI chat. */
export function AiTeaser() {
  const q = c.ai.question.replace("{name}", site.firstName);
  return (
    <RotateIn from={26}>
      <div className="on-photo relative isolate grid overflow-hidden rounded-[32px] border border-white/10 lg:grid-cols-2">
        <Image src="/images/hero-galaxy.jpg" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/20" />
        <div className="p-7 sm:p-12">
          <p className="eyebrow">{c.ai.label}</p>
          <h2 className="h-section mt-5 max-w-[14ch]">{c.ai.title}</h2>
          <p className="lede mt-4">{c.ai.text}</p>
          <button type="button" onClick={() => openChat()} className="btn btn-pri mt-8">
            <TbMessageChatbot className="size-5" aria-hidden /> {c.ai.cta}
          </button>
        </div>
        <div className="flex items-end p-7 sm:p-12 lg:justify-end">
          <button type="button" onClick={() => openChat(q.replace(/^ask "|"$/g, ""))} className="surface w-full max-w-[380px] !rounded-2xl p-4 text-left transition-transform duration-500 hover:-translate-y-1">
            <span className="text-[12px] text-muted">Try asking</span>
            <span className="mt-1 block text-[16px] font-medium">“{q.replace(/^ask "|"$/g, "")}”</span>
          </button>
        </div>
      </div>
    </RotateIn>
  );
}

export function SeeAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="btn btn-sm group">
      {children} <TbArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
