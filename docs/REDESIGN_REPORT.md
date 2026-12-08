# Glass + Glow 3D redesign: report

This replaces the earlier "Developer Console" look on every page. The style is now dark glass, soft violet/cyan/pink glows, big photos, and cards that tilt and stack in 3D as you scroll.

Backup of the design before the console redesign: `pre-redesign-backup.tar.gz` in the project root.

## The 3D building blocks (`src/components/fx`)

| Component | What it does | Used on |
|---|---|---|
| `StackCards` | Cards pin near the top while the next one slides over; cards underneath tilt back, shrink and darken | Home (featured), Projects (featured), Services |
| `CoverFlow` | The section pins and vertical scroll moves the cards sideways through a 3D cover-flow | Home (writing), About (journey) |
| `RotateIn` | Cards swing up flat from a 3D tilt as they scroll into view, from the left or right | Almost every grid and list |
| `TiltCard` | Card tilts toward the pointer with a moving glare (mouse only) | Project, post, job, skill, tool and step cards |
| `HeroDeck` | Fan of 5 project photos that follows the pointer and spreads apart on scroll | Home hero |
| `TiltBanner` | Big photo banner; the photo zooms in on load and the card tilts back as you scroll past | Every page header, project and article heroes |

All of them use only transform and opacity. With reduced motion turned on they fall back to plain grids or lists.

## Routes

| Route | What changed |
|---|---|
| `/` | Hero with a 3D flipping role title and the photo-card fan; 4 role photo cards; featured projects as stacking cards; skills orbit; job cards swing in; AI teaser photo card; articles in a cover-flow |
| `/about` | Photo header; tilting portrait card with facts and socials; story; role photo cards; values; journey as a pinned cover-flow with photos; education, beyond-code and now cards |
| `/skills` | Glass filter bar; bento category cards flip up in 3D and tilt; learning items as gradient progress rings; tool tiles tilt |
| `/projects` | Featured projects as stacking cards; glass filter bar; photo tiles flip in and tilt, re-order smoothly on filter |
| `/projects/[slug]` | Cover photo as the 3D banner; metric cards count up; feature cards swing in and tilt; next-project photo card |
| `/experience` | 3D timeline: a glowing line fills as you scroll and job photo cards swing in from alternating sides (replaces the git graph) |
| `/ai-lab` | Each demo is a glass card with an input and streamed answer; method steps tilt |
| `/blog` | Big featured photo card, then a grid of photo cards that flip in and tilt |
| `/blog/[slug]` | Cover photo banner; glass table of contents; related posts as photo cards |
| `/resume` | Four photo cards pick the résumé version (arrow keys work); glass résumé |
| `/achievements` | Gradient stat cards; certificate cards tilt; photo strips above awards and talks |
| `/services` | Service photo cards stack in 3D; step-by-step process with a gradient progress bar; photo CTA |
| `/contact` | Photo card with the live clock; email and availability card; one glass form (the terminal form was removed) |
| `/uses` | Four photo-topped glass cards with logos (replaces the package.json view) |
| `/now` | Numbered glass cards |
| 404 | Island photo card with a big gradient "404", three suggested pages and a home button |
| Global | Floating glass pill navbar, full-screen mobile menu, aurora background, glass search palette, chat as glass bubbles |

## Results

- `npm run build`: passes (47 static pages, TypeScript strict, 0 errors).
- Browser check (dev server):
  - All 16 routes return 200, and the unknown route returns 404.
  - No route scrolls sideways at 390px or 1440px.
  - No console errors come from the current code.
  - The light theme was checked on About and works.
- Lighthouse was **not run**, because its package is not on the allowed list. To run it yourself: `npm run build && npm start`, then use Chrome DevTools → Lighthouse.
- Screenshots are in `docs/screenshots/`:
  - Desktop: `projects-stack-1440`, `services-stack-1440`, `about-coverflow-1440`, `experience-timeline-1440`, `article-1440`.
  - Mobile: `home-390`, `projects-390`.
  - They come from the in-app preview pane, which slows animations down, so some cards are caught mid-animation.

## Photos

- `public/images/` holds 31 free photos from Unsplash (Unsplash License). Authors and links are in `public/images/CREDITS.md`.
- Replace them with your own (keep the file names, or change the paths):
  - **Project covers:** `src/data/projects.ts` → `cover`. Real screenshots of your projects work best here.
  - **Portrait:** `src/data/site.ts` → `about.photo` (`about-portrait.jpg`).
  - **Page headers:** `src/data/pages.ts` → `header.image`.
  - **Posts, jobs, services, uses:** the `cover` / `image` fields in `posts.ts`, `experience.ts`, `services.ts` and `uses.ts`.
  - **Role photos:** `roleImages` in `src/data/roles.ts`.
  - **Photos set in code:** the About journey (`stepImage` in `src/app/about/page.tsx`) and the résumé picker (`imageFor` in `src/components/resume/ResumeView.tsx`). Both are marked `// TODO: replace`.

## What to replace in `src/data` (sample items are marked `// TODO: replace`)

- `site.ts`: name, contact details, availability, about text, facts, journey, stats, socials, FAQ.
- `projects.ts`, `experience.ts`, `skills.ts`, `posts.ts`, `lab.ts`, `resume.ts` + `public/resume/*.pdf`, `achievements.ts`, `services.ts`, `uses.ts`, `now.ts`, `chat.ts`.

## `.env.local` (copy `.env.example`; all optional)

- `LLM_API_KEY` (+ optional `LLM_MODEL`): real answers for the chat and AI Lab; without it they use local answers and labelled mock output.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL`: needed for the contact form in production. `CONTACT_FROM_EMAIL` is optional.

## Removed

- Terminal-style pieces that no longer fit the design:
  - `TabNav`, `StatusBar` (now `SiteNav`)
  - `Terminal`, `TerminalCommand`
  - `GitGraph` (now `experience/Timeline`)
  - `AboutParts` (the live README)
  - `ProjectCard` (now the photo cards in `cards/Cards.tsx`)
- The terminal contact form. Only the plain form is left, which is the accessible one.

## Update 2026-12-08: Navin Rajput's content + new skills design

- All content in `src/data/*` now comes from Navin's résumé and LinkedIn: name, roles, about, journey, experience (Enego, AdvikElectrotech, InfoLabz), education (MCA, BCA), certifications, stats, services, AI Lab and uses.
- Projects renamed: FinBot, AI Agent with Tool Calling, Multi-PDF Q&A Chatbot, Multi-user REST API Platform, Internal Platforms & Workflow Automation, FreshDrop.
- Skills page redesigned: the orbit and logo bento are gone. Now:
  - A "core stack" row of six 3D tilt cards (`CoreStack.tsx`), also used on the home page.
  - Category sections with a sticky number and title on the left, and skill cards on the right. Each card has a glowing logo, a level, a 5-step meter, a one-line note, and links to the projects that use it (`SkillsExplorer.tsx`).
- Skill → project links are computed from each project's `stack`, so they stay in sync.
- Blog posts are drafts written from résumé facts. Edit them before publishing.
- Still to replace: `about-portrait.jpg`, per-project GitHub URLs, certification years and links, and the "currently learning" items in `skills.ts`.
