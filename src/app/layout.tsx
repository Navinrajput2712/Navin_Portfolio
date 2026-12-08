import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site, socials } from "@/data/site";
import { ui } from "@/data/ui";
import { jsonLd } from "@/lib/format";
import { themeScript } from "@/lib/theme";
import SmoothScroll from "@/components/layout/SmoothScroll";
import RoleProvider from "@/components/layout/RoleProvider";
import Background from "@/components/layout/Background";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";
import PaletteHost from "@/components/layout/PaletteHost";
import ChatLauncher from "@/components/layout/ChatLauncher";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.roles.join(", ")}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05050A" },
    { media: "(prefers-color-scheme: light)", color: "#F5F5FA" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.roles.join(", "),
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: site.location },
  sameAs: socials().map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-role="all" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(person) }} />
        <SmoothScroll>
          <RoleProvider>
            <a href="#main" className="btn sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[90]">
              {ui.skip}
            </a>
            <Background />
            <SiteNav />
            <main id="main" tabIndex={-1} className="relative overflow-x-clip pt-24 outline-none">
              {children}
            </main>
            <SiteFooter />
            <ChatLauncher />
            <PaletteHost />
          </RoleProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
