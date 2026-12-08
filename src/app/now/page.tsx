import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import RotateIn from "@/components/fx/RotateIn";
import { StatusDot } from "@/components/ui/primitives";
import { now } from "@/data/now";
import { pages } from "@/data/pages";
import { formatDate } from "@/lib/format";

const c = pages.now;
export const generateMetadata = (): Metadata => pageMeta("/now", c.meta);

/** What I'm doing now: one glass card per topic, swinging in as you scroll. */
export default function NowPage() {
  return (
    <>
      <PageHeader {...c.header}>
        <p className="flex flex-wrap items-center gap-2 text-[14px]">
          <span className="chip !text-white/85">
            <StatusDot />
            {c.updated} <time dateTime={now.updated}>{formatDate(now.updated)}</time>
          </span>
          <span className="chip !text-white/85">
            {c.from} {now.location}
          </span>
        </p>
      </PageHeader>
      <section className="wrap pb-28" aria-label={c.header.label}>
        <div className="grid gap-4 md:grid-cols-2">
          {now.items.map((it, i) => (
            <RotateIn key={it.label} side={i % 2 ? 1 : -1} from={30}>
              <div className="surface surface-hover h-full p-7">
                <h2 className="flex items-center gap-3">
                  <span className="text-grad text-[34px] font-semibold leading-none">0{i + 1}</span>
                  <span className="eyebrow">{it.label}</span>
                </h2>
                <p className="mt-5 text-[clamp(18px,2vw,22px)] leading-snug">{it.text}</p>
              </div>
            </RotateIn>
          ))}
        </div>
      </section>
    </>
  );
}
