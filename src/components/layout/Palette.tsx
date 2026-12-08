"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { TbCopy, TbDownload, TbMessageCircle, TbCalendar, TbSunMoon, TbArrowUp, TbArrowUpRight, TbFileText, TbSearch } from "react-icons/tb";
import { useRole } from "./RoleProvider";
import { Kbd } from "../ui/primitives";
import { allPages, site, socials } from "@/data/site";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { roleIds, roleMeta, roleVar, type RoleOrAll } from "@/data/roles";
import { resumeKeyForRole } from "@/data/resume";
import { ui } from "@/data/ui";
import { openChat } from "@/lib/events";
import { toggleTheme } from "@/lib/theme";

const t = ui.palette;

/** Glass command palette: search pages, projects, posts and actions. */
export default function Palette({ open, onOpenChange, initialQuery }: { open: boolean; onOpenChange: (o: boolean) => void; initialQuery: string }) {
  const router = useRouter();
  const { role, setRole } = useRole();
  const [q, setQ] = useState(initialQuery);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (open) setQ(initialQuery); // eslint-disable-line react-hooks/set-state-in-effect
  }, [open, initialQuery]);

  const run = (fn: () => void) => {
    onOpenChange(false);
    fn();
  };
  const go = (href: string) => run(() => router.push(href));
  const flash = (s: string) => {
    setToast(s);
    setTimeout(() => setToast(""), 1800);
  };

  return (
    <>
      <Command.Dialog
        open={open}
        onOpenChange={onOpenChange}
        label={t.title}
        loop
        overlayClassName="palette-overlay fixed inset-0 z-[80] bg-black/55 backdrop-blur-md"
        contentClassName="palette-content fixed left-1/2 top-[12vh] z-[81] w-[min(640px,calc(100vw-24px))] -translate-x-1/2 overflow-hidden rounded-[26px] border border-[color:var(--glass-line)] bg-[color:var(--color-surface)]/90 backdrop-blur-2xl shadow-[0_40px_120px_-20px_rgba(0,0,0,.7),0_0_80px_-30px_var(--color-accent)]"
      >
        <div className="flex items-center gap-3 border-b border-[color:var(--glass-line)] px-5">
          <TbSearch aria-hidden className="size-5 shrink-0 text-muted" />
          <Command.Input
            value={q}
            onValueChange={setQ}
            placeholder={t.placeholder}
            className="h-[60px] w-full bg-transparent text-[16px] text-text caret-[color:var(--tint)] placeholder:text-muted focus:outline-none"
          />
        </div>
        <Command.List data-lenis-prevent className="thin-scroll max-h-[min(420px,58vh)] overflow-y-auto overscroll-contain p-1.5">
          <Command.Empty className="px-4 py-8 text-center text-[14px] text-muted">{t.empty}</Command.Empty>

          <Command.Group heading={t.groups.pages}>
            {allPages.map((p) => (
              <Item key={p.href} value={`page ${p.label} ${p.file} ${p.href}`} onSelect={() => go(p.href)} icon={<TbArrowUpRight className="size-4" />} hint={p.text}>
                {p.label}
              </Item>
            ))}
          </Command.Group>

          <Command.Group heading={t.groups.projects}>
            {projects.map((p) => (
              <Item
                key={p.slug}
                value={`project ${p.title}`}
                keywords={[...p.stack, ...p.roles.map((r) => roleMeta[r].label), p.summary]}
                onSelect={() => go(`/projects/${p.slug}`)}
                icon={<span className="size-2 rounded-full" style={{ background: roleVar(p.roles[0]) }} />}
                hint={p.year}
              >
                projects/{p.slug}
              </Item>
            ))}
          </Command.Group>

          <Command.Group heading={t.groups.posts}>
            {posts.map((p) => (
              <Item key={p.slug} value={`post ${p.title}`} keywords={[...p.tags, p.category]} onSelect={() => go(`/blog/${p.slug}`)} icon={<TbFileText className="size-4" />} hint={p.readTime}>
                {p.title}
              </Item>
            ))}
          </Command.Group>

          <Command.Group heading={t.groups.actions}>
            {(["all", ...roleIds] as RoleOrAll[]).map((r) => (
              <Item
                key={r}
                value={`${t.actions.role} ${r === "all" ? ui.role.all : roleMeta[r].label}`}
                keywords={["role", "switch", "filter", "view"]}
                icon={<span className="size-2 rounded-full" style={{ background: r === "all" ? "var(--color-text)" : roleVar(r) }} />}
                hint={role === r ? "● active" : `--role=${r === "all" ? "all" : roleMeta[r].flag}`}
                onSelect={() => run(() => setRole(r))}
              >
                {t.actions.role} {r === "all" ? ui.role.all : roleMeta[r].label}
              </Item>
            ))}
            <Item
              value={t.actions.copyEmail}
              keywords={["email", "mail", site.email]}
              icon={<TbCopy className="size-4" />}
              hint={site.email}
              onSelect={() =>
                run(() => {
                  navigator.clipboard?.writeText(site.email).catch(() => {});
                  flash(t.actions.copied);
                })
              }
            >
              {t.actions.copyEmail}
            </Item>
            <Item value={t.actions.resume} keywords={["cv", "pdf", "resume"]} icon={<TbDownload className="size-4" />} hint="pdf" onSelect={() => run(() => window.open(site.resumes[resumeKeyForRole(role)], "_blank", "noopener"))}>
              {t.actions.resume}
            </Item>
            <Item value={t.actions.theme} keywords={["dark", "light", "theme", "mode"]} icon={<TbSunMoon className="size-4" />} onSelect={() => run(toggleTheme)}>
              {t.actions.theme}
            </Item>
            <Item value={t.actions.chat} keywords={["ai", "chat", "assistant", "question"]} icon={<TbMessageCircle className="size-4" />} onSelect={() => run(() => openChat())}>
              {t.actions.chat}
            </Item>
            <Item value={t.actions.book} keywords={["call", "meeting", "calendar", "hire"]} icon={<TbCalendar className="size-4" />} onSelect={() => run(() => window.open(site.bookingUrl, "_blank", "noopener"))}>
              {t.actions.book}
            </Item>
            {socials().map((s) => (
              <Item key={s.label} value={`open ${s.label}`} keywords={["social", "profile"]} icon={<TbArrowUpRight className="size-4" />} hint={s.handle} onSelect={() => run(() => window.open(s.href, "_blank", "noopener"))}>
                {s.label}
              </Item>
            ))}
            <Item value={t.actions.top} keywords={["top", "scroll", "up"]} icon={<TbArrowUp className="size-4" />} onSelect={() => run(() => window.scrollTo({ top: 0 }))}>
              {t.actions.top}
            </Item>
          </Command.Group>
        </Command.List>
        <div className="hidden items-center gap-4 border-t border-[color:var(--glass-line)] px-5 py-2.5 text-[11.5px] text-muted sm:flex">
          <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> {t.footer.navigate}</span>
          <span className="flex items-center gap-1"><Kbd>↵</Kbd> {t.footer.open}</span>
          <span className="flex items-center gap-1"><Kbd>esc</Kbd> {t.footer.close}</span>
        </div>
      </Command.Dialog>
      {toast && (
        <div role="status" className="fixed bottom-12 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-[color:var(--glass-line)] bg-[color:var(--color-surface)]/90 px-5 py-2.5 text-[13.5px] text-success shadow-lg backdrop-blur-xl">
          {toast}
        </div>
      )}
    </>
  );
}

function Item({ children, value, keywords, onSelect, icon, hint }: { children: React.ReactNode; value: string; keywords?: string[]; onSelect: () => void; icon?: React.ReactNode; hint?: string }) {
  return (
    <Command.Item
      value={value}
      keywords={keywords}
      onSelect={onSelect}
      className="group flex min-h-[44px] cursor-pointer items-center gap-3 rounded-2xl px-3 text-[14px] text-muted data-[selected=true]:bg-white/[.07] data-[selected=true]:text-text"
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-[color:var(--glass-line)] bg-white/[.03] transition-colors group-data-[selected=true]:border-[color:var(--color-accent)]" aria-hidden>
        {icon}
      </span>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {hint && <span className="shrink-0 text-[11.5px] text-muted">{hint}</span>}
    </Command.Item>
  );
}
