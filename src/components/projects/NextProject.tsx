import Image from "next/image";
import Link from "next/link";
import { TbArrowRight } from "react-icons/tb";
import RotateIn from "../fx/RotateIn";
import type { Project } from "@/data/projects";
import { pages } from "@/data/pages";

/** Big "next project" photo card that swings up in 3D; hovering zooms the photo. */
export default function NextProject({ next }: { next: Project }) {
  return (
    <RotateIn from={30}>
      <Link href={`/projects/${next.slug}`} className="on-photo group relative isolate block overflow-hidden rounded-[32px] border border-white/10 p-7 sm:p-12">
        <Image src={next.cover} alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" className="-z-10 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#05050a] via-[#05050a]/75 to-[#05050a]/20" />
        <p className="eyebrow">{pages.project.next}</p>
        <p className="mt-6 flex items-center gap-4 text-[clamp(34px,6vw,76px)] font-semibold leading-none tracking-[-0.03em]">
          {next.title}
          <TbArrowRight className="size-[0.6em] shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-2" aria-hidden />
        </p>
        <p className="mt-4 max-w-[56ch] text-muted">{next.summary}</p>
      </Link>
    </RotateIn>
  );
}
