import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { pages } from "@/data/pages";
import { site } from "@/data/site";
import PageHeader, { SectionHead } from "@/components/ui/PageHeader";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForms from "@/components/contact/ContactForms";

const c = pages.contact;

export const generateMetadata = (): Metadata => pageMeta("/contact", c.meta);

export default function Contact() {
  return (
    <>
      <PageHeader {...c.header} />
      <section className="wrap grid gap-12 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16" aria-label={c.header.title}>
        <div className="rise" style={{ "--d": "120ms" } as React.CSSProperties}>
          <ContactInfo />
        </div>
        <div className="rise min-w-0" style={{ "--d": "200ms" } as React.CSSProperties}>
          <ContactForms />
        </div>
      </section>

      <section className="section" aria-labelledby="contact-faq">
        <div className="wrap">
          <SectionHead id="contact-faq" label={c.faq.label} title={c.faq.title} />
          <div className="mt-8 grid max-w-[860px] gap-3">
            {site.contactFaq.map((f) => (
              <details key={f.q} className="surface surface-hover group px-6 py-1">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full border border-[color:var(--glass-line)] text-[18px] text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 pr-12 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
