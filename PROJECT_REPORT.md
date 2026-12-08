# Project report: 3D developer portfolio

_Last updated: 7 December 2026, after the "full blueprint" upgrade (phases 1–5)._

## 1. Summary

A multi-page Next.js portfolio for one engineer who covers four roles: Software Developer, Full Stack Developer,
AI/ML Engineer and AI Engineer. The signature element is **one shared WebGL particle object** behind every page. Each page
places "slots" (`<SceneSlot>`) in its layout; the object flies to the most visible slot and morphs into that slot's shape
and tint. A global **role switcher** filters content and re-tints the whole site. An **"Ask my AI"** assistant answers
questions from the site's own data.

- **Stack:** Next.js 16.5 App Router, React 19, TypeScript strict, Tailwind CSS 4 (`@theme`), `motion/react`, Lenis,
  three.js + React Three Fiber, cmdk, zod, Resend.
- **Size:** 16 routes (plus 13 generated social images), 3 API routes, about 8,800 lines of TypeScript in `src/`.
- **Rendering:** every page is static (SSG). Only `/api/chat`, `/api/contact` and `/api/demos/[slug]` run on the server.
- **Content:** sample data marked `TODO: replace` in `src/data/`. Components contain no copy.

## 2. Route table

Shapes: 0 cubes · 1 stack · 2 network · 3 globe · 4 helix with orbits.

| Route | Status | 3D shape | Signature animation |
| --- | --- | --- | --- |
| `/` | upgraded | follows the typed role (0/1/2/4); role cards and scroll story re-target it | Typed role line synced to shape + tint, velocity marquee, 3D-tilt stats, pinned scroll story, stacked project cards |
| `/about` | upgraded | 3 in header, journey steps morph the shape | Clip-path portrait, scroll-linked story lines, pinned horizontal journey |
| `/projects` | upgraded | 0 | Rolling project counter, FLIP grid with layout animation, debounced search |
| `/projects/[slug]` | upgraded | project's role shape, in its tint | Cover scale-in, count-up metrics, architecture edges drawing, eval bars, next-project cover reveal |
| `/skills` | **new** | follows the global role (All = 3) | Shared-layout skill chips, level bars (0.9s outExpo), hover lift + tooltip, expanding related projects |
| `/experience` | upgraded | 1 | Timeline line draw, sticky dates, filter re-flow |
| `/ai-lab` | **new** | 4 in header, 2 mid-page | Terminal cards, conic glow while running, token streaming with caret, latency count-up, 3D pulse per run |
| `/blog` | upgraded | 2 | Category pill morph, cursor-following preview |
| `/blog/[slug]` | upgraded | 2, author globe 3 | Heading reveals, TOC marker, code scan line, global progress bar |
| `/resume` | **new** | follows the global role (All = 0) | Page turn (rotateY 8° + fade) between versions, new lines highlighted, arrow-into-tray download |
| `/achievements` | **new** | 0 | Count-up stats, bounce-drop masonry, holographic shine on certificates |
| `/services` | **new** | 1 → 4 (sticky, morphs on scroll) | Travelling glowing dot on the process line, spring FAQ |
| `/uses` | **new** | 0 | 40 ms stagger reveals |
| `/now` | **new** | 0 | Pulsing "updated" dot, staggered rows |
| `/contact` | upgraded | 3 (India marker, slow spin) | Floating labels, width-morph submit, paper plane flies to the globe, check-mark draw |
| 404 | upgraded | 2, scattered | Network repairs itself on hover/focus |

Global on every page: nav (More dropdown, role switcher, palette button), mobile menu (mask-reveal stagger over a blurred 3D),
curtain in the role tint with the page name (300 ms) on navigation, top scroll-progress bar, contextual cursor, chat launcher.

## 3. Folder structure

```
src/
  app/                      routes (App Router)
    layout.tsx              fonts (next/font/local), providers, nav/footer, palette, chat, Person JSON-LD
    template.tsx            route curtain (skipped on first load)
    globals.css             Tailwind @theme tokens, type scale, components, CSS entrance animations, print styles
    opengraph-image.tsx     default social image
    sitemap.ts, robots.ts
    api/chat/route.ts       "Ask my AI" (stream, zod, 10/min/IP)
    api/contact/route.ts    contact form (zod, 5/min/IP, Resend)
    api/demos/[slug]/route.ts  AI Lab demos (stream, zod, 10/min/IP)
    <page>/page.tsx         one folder per route; projects/blog have [slug] + opengraph-image.tsx
  components/
    three/                  BackgroundScene (single canvas), ParticleMorph, SceneSlot, slots store
    nav/ palette/ chat/     RoleSwitcher, MoreMenu · PaletteHost, Palette (cmdk) · ChatLauncher, ChatPanel
    lab/ skills/ resume/ achievements/ services/ about/ blog/ project/   page-specific pieces
    *.tsx                   shared: Hero, PageHeader, SectionHead, SplitText, Reveal, CountUp, RollingNumber, Bar,
                            RolePills, RoleSlot, Faq, Magnetic, Cursor, ScrollProgress, SmoothScroll, Footer, …
  data/                     ALL content (see section 8)
  lib/
    motion.ts               easing/duration tokens and shared variants
    use-reduced.ts          hydration-safe prefers-reduced-motion hook
    llm.ts                  Claude API over fetch (streaming SSE → text), mock stream
    knowledge.ts            chat knowledge base from src/data, local similarity search, system prompt
    rate-limit.ts, contact-schema.ts, seo.ts, og.tsx, format.ts
public/resume/              four placeholder PDFs + README
```

## 4. Design system

- **Colours** (`globals.css` `@theme`):
  - background #050506; text `ink`, `soft`, `mute` (#9aa0ad), `steel`.
  - Role tints: software #7aa7d9, full stack #ff6a3d, AI/ML #a78bfa, AI #34d399.
  - Site accent: #ff5a36.
  - The active tint is a runtime CSS variable (`--tint`, `--tint-rgb`).
- **Type:** Sora (display), Inter (body), JetBrains Mono (labels). All self-hosted via `next/font/local`. Scale classes:
  `h-display`, `h-page`, `h-section`, `lede`, `eyebrow`, `mono`.
- **Components:** `card` (gradient border), `card-hover`, `glass`, `chip`, `pill`, `btn` / `btn-pri` / `btn-sm`,
  `input`, `kbd`, `link-u`, `glow-tint`.
- **Motion tokens** (`lib/motion.ts`): easings `outExpo`, `inOut`, `curtain`; durations 0.25, 0.6 and 1.1s; stagger
  0.06s. Only `transform` and `opacity` animate.

## 5. Files added and changed in this upgrade

**Added**

- Pages: `app/{skills,ai-lab,resume,achievements,services,uses,now}/page.tsx`
- API: `app/api/chat/route.ts`, `app/api/demos/[slug]/route.ts`
- SEO: `app/opengraph-image.tsx`, `app/projects/[slug]/opengraph-image.tsx`, `app/blog/[slug]/opengraph-image.tsx`
- Components:
  - `nav/RoleSwitcher.tsx`, `nav/MoreMenu.tsx`
  - `palette/PaletteHost.tsx`, `palette/Palette.tsx`
  - `chat/ChatLauncher.tsx`, `chat/ChatPanel.tsx`
  - `lab/DemoCard.tsx`, `skills/SkillsView.tsx`, `resume/ResumeView.tsx`, `achievements/AchievementsView.tsx`
  - `services/ProcessLine.tsx`, `services/ScrollShapeSlot.tsx`
  - `RoleSlot.tsx`, `Bar.tsx`, `ScrollProgress.tsx`
- Data: `data/pages.ts` (page copy), `data/ui.ts` (interface copy)
- Lib: `lib/llm.ts`, `lib/knowledge.ts`, `lib/seo.ts`, `lib/og.tsx`, `lib/use-reduced.ts`
- Assets and docs: `public/resume/*.pdf` (placeholders), `public/resume/README.md`, `.env.example`

**Changed**

- **Layout and route shell:**
  - `layout.tsx`: local fonts, palette, chat, progress bar, JSON-LD.
  - `template.tsx`: tinted curtain with the page name, skipped on first load.
  - `globals.css`: CSS entrances, palette styles, print fixes.
  - `sitemap.ts` (all routes); `robots.ts` (disallows `/api/`).
- **Shared components:**
  - `Nav.tsx`: More menu, role switcher, ⌘K, new mobile menu.
  - `Footer.tsx`: all links, ⌘K hint, back to top.
  - `Cursor.tsx`: labels; transform/opacity only.
  - `SplitText.tsx`: CSS mode above the fold, reliable in-view trigger, fixed word spacing.
  - `PageHeader.tsx`: `scene` prop, CSS entrances.
  - `SmoothScroll.tsx`: `MotionConfig reducedMotion="user"`, stable tree.
  - `three/BackgroundScene.tsx`: deferred loading.
  - `Reveal.tsx`: no blur filter.
  - `RollingNumber.tsx`: accessible text.
  - `ScrollStory.tsx`: panels stay readable once seen.
- **Every page:** `generateMetadata` (canonical, Open Graph, Twitter); all copy moved to `data/`.
- **Removed:** `components/ReadingProgress.tsx`, replaced by the global `ScrollProgress`.

## 6. How the main systems work

- **Shared 3D.** `BackgroundScene` mounts a single R3F canvas (`frameloop="demand"`) after idle on desktop or after the
  first interaction on touch devices. `SceneSlot` registers a DOM rect and shape. `ParticleMorph` picks the most
  visible slot, eases position, size, shape (1.5s morph with swirl) and tint (~600ms). A shader handles scatter, pulse and
  pointer repulsion. It renders only while something changes.
- **Role.** `RoleProvider` reads `?role=` then localStorage, writes `--tint`/`--tint-rgb` and `data-role` on `<html>` and
  tints the 3D. Lists, the résumé, the hero and the curtain all read it.
- **Ask my AI.** `lib/knowledge.ts` turns every data file into short facts.
  - **With `LLM_API_KEY`:** `/api/chat` streams Claude (`claude-opus-5-5`, low effort, server-side refusal fallback
    `fallbacks: "default"`), grounded only in those facts. Answers end with `[Label](/path)` links that become chips.
  - **Without a key:** a local keyword/similarity search answers in the same format.
  - **Limits:** zod caps each message at 1,000 characters, the conversation at 12 messages and 6,000 characters, and
    replies at 600 tokens; requests are limited to 10 per minute per IP.
- **AI Lab demos.** `/api/demos/[slug]` streams a Claude answer using each demo's `system` prompt. Without a key it
  streams the recorded `mock` answer and sets `X-Demo-Mode: 1`. The card shows "demo mode".
- **Reduced motion.**
  - `MotionConfig reducedMotion="user"` turns off transform animations globally.
  - `useReduced()` avoids hydration mismatches.
  - The curtain, Lenis, parallax and the 3D's motion are off; CSS entrances become fades.

## 7. Build, test and Lighthouse results

- `npm run build`: passes with no errors or warnings after every phase. `tsc --noUnusedLocals`: clean.
- Smoke test of all 16 routes at **390, 768, 1024 and 1440 px**: **no horizontal overflow and no console errors**. The
  only 404 is the deliberate `/nope` test of the 404 page.
- **Interaction tests:**
  - Palette: Ctrl+K, search, Enter navigates.
  - Role switcher: arrow keys and Enter.
  - More menu: arrow keys and Esc.
  - Chat: opens, streams, link chips, and Esc returns focus to the launcher.
  - Résumé: role switch and print preview.
  - AI Lab: run in demo mode.
  - Social images: return 200 `image/png`.
  - Rate limits: chat returns 429 after 10 requests a minute; invalid bodies return 400.
- **Reduced motion:** no hidden headings, no curtain, no hydration errors. **Keyboard:** the skip link is first and
  focuses `<main>`; focus rings are a 2px tint outline.

**Lighthouse 12** (local production server, headless Chromium with software WebGL):

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | mobile | 92 | 96 | 100 | 100 | 3.4 s | 50 ms | 0 |
| Home | desktop | 100 | 96 | 100 | 100 | 0.7 s | 10 ms | 0.001 |
| Projects | mobile | 91 | 100 | 100 | 100 | 3.4 s | 40 ms | 0 |
| Projects | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 ms | 0.001 |

What moved mobile performance from 64/58 to 92/91:

- Above-the-fold text animates in CSS.
- Fonts moved to `next/font/local`, which removed the font-swap layout shift.
- The 3D loads after idle (desktop) or first interaction (touch).

## 8. What to replace before going live

**`src/data/` (everything marked `TODO: replace`):**

| File | Replace |
| --- | --- |
| `site.ts` | `name`, `url` (your domain: used by SEO, sitemap, social images), `email`, `location`, `timezone`, `bookingUrl`, `availability`, `roles`, `identity`, `headline`, `description`, `resumes`, `about.*`, `stats`, `socials` (real profile URLs; empty `href` hides one), `typing`, `marquee`, `contactFaq`, `lastUpdated` |
| `projects.ts` | All 8 projects: text, metrics, architecture, ML evals, `links` (`"#"` or `""` hides a link) |
| `experience.ts` | Jobs, education, certifications |
| `skills.ts` | Disciplines, skills with levels and related projects, tools, learning |
| `posts.ts` | Articles |
| `lab.ts` | Demos (`embedUrl` for the vision demo, `system` prompts, recorded `mock` answers), models, experiments |
| `achievements.ts`, `services.ts`, `uses.ts`, `now.ts`, `resume.ts`, `chat.ts` | Their content |
| `pages.ts`, `ui.ts` | Headings and interface text, if you want different wording |
| `roles.ts` | Only if you want different role colours or shapes |

**Files:** `public/resume/{general,fullstack,aiml,ai}.pdf` are placeholder PDFs. Replace them with your real résumés.
Add a portrait if you use one (see `components/about/Portrait.tsx`).

**`.env.local` (copy `.env.example`):** `LLM_API_KEY`, optional `LLM_MODEL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
optional `CONTACT_FROM_EMAIL` (a domain verified in Resend).

## 9. Known issues and notes

- **Testimonials were skipped on purpose.** The blueprint marked them optional, and invented quotes would look real.
  Add real ones later if you have them.
- The **LLM uses raw `fetch`** rather than `@anthropic-ai/sdk`, because new dependencies were limited to cmdk, resend
  and zod. Switching to the SDK is a small change in `lib/llm.ts`.
- **Mobile 3D loads on first touch, scroll or key** (or after 7 s), so a phone visitor who never interacts sees the hero
  without the canvas for those seconds. Desktop loads it at idle.
- **Mobile LCP is 3.4 s** under Lighthouse's simulated slow 4G and 4× CPU. The score is above 90, but LCP is still above
  the 2.5 s "good" mark. Most of it is framework JavaScript.
- **Lighthouse accessibility on Home is 96**, not 100. axe flags a few below-the-fold elements caught mid-fade
  (e.g. the 3D-tilted stats). Their real colours pass AA (`mute` #9aa0ad on #050506 is about 7.5:1).
- The **rate limiter is in-memory** (per server instance). On serverless hosting with many instances, use a shared store
  (e.g. Upstash Redis) if you need strict limits.
- **No ESLint config** in the project (Next 16 no longer runs lint during build); type-checking is strict.
- **The `Drag` cursor label is supported but unused**, since no element is draggable yet.

## 10. How to run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```
