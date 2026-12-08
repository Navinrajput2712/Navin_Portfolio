# 3D Developer Portfolio (Next.js)

A dark, animated, multi-page portfolio for a **Software Developer · Full Stack Developer · AI/ML Engineer · AI Engineer**.
One shared WebGL particle object morphs between shapes as you move through the site. A global role switcher filters
and re-tints the whole site, and an "Ask my AI" assistant answers questions about the portfolio.

All words, links and numbers live in `src/data/`. The current content is **sample data** (marked `TODO: replace`).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (static pages + 3 API routes)
npm start            # serve the build
```

Optional: copy `.env.example` to `.env.local` and add keys (see below). Everything works without them.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 (`@theme` tokens) · motion (`motion/react`) ·
Lenis smooth scroll · three.js + React Three Fiber (one canvas) · cmdk (command palette) · zod (validation) · Resend (email).
The LLM is called over HTTPS with `fetch` (no SDK dependency).

## Pages

| Route | What's on it |
| --- | --- |
| `/` | Hero with typed roles synced to the 3D shape, marquee, stats, role cards, scroll story, stacked project cards, chat teaser, timeline, posts |
| `/about` | Portrait reveal, story lines, pinned horizontal journey, what I do, education, values, fun facts, now |
| `/projects` | Role filter, search, tech filter, sort, animated grid, open-source strip |
| `/projects/[slug]` | Case study: metrics, architecture diagram, features, ML/LLM evaluation bars, challenges, impact, next project |
| `/skills` | Disciplines, skill matrix with level bars, tooltips and related projects, tools, learning |
| `/experience` | Filterable timeline, education, certifications |
| `/ai-lab` | Live demos (streaming), embeddable demo, evaluation method, models, experiments |
| `/blog`, `/blog/[slug]` | Categories, search, featured post, table of contents, code blocks with copy, share |
| `/resume` | Web résumé per role, highlights new lines, PDF download, print styles |
| `/achievements` | Stats, type filter, masonry cards, coding profiles |
| `/services` | Services, sticky 3D that morphs on scroll, process line, FAQ, booking CTA |
| `/uses`, `/now` | Setup and this month's focus |
| `/contact` | Form (zod + Resend), local clock, availability, FAQ |
| 404 | Broken network that repairs on hover |

## Global features

- **Role switcher** (nav, `?role=` in the URL, saved in localStorage): filters lists, picks the résumé, re-tints the 3D and accents.
- **Command palette**: <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd> or the search button. Pages, projects, posts and actions.
- **Ask my AI**: floating chat with streaming, typing dots and link chips. `/api/chat` is rate limited (10/min/IP) and validated with zod.
- Page-transition curtain in the role tint, top scroll-progress bar, contextual cursor (`data-cursor="View|Drag|Open|Copy|Read"`).
- SEO: per-page metadata, social images (`opengraph-image.tsx`) tinted per project/post, Person and Article JSON-LD, sitemap, robots.

## Environment variables

| Name | Used for | Without it |
| --- | --- | --- |
| `LLM_API_KEY` | Claude API key for chat and AI Lab demos | Chat answers from site content (keyword search); demos replay recorded answers |
| `LLM_MODEL` | Optional model override | `claude-opus-5-5` |
| `RESEND_API_KEY` | Sending contact-form email | Dev: logs and succeeds. Production: returns 503 |
| `CONTACT_TO_EMAIL` | Inbox for contact messages | Same as above |
| `CONTACT_FROM_EMAIL` | Sender address (verified domain in Resend) | `onboarding@resend.dev` |

## Make it yours

1. **Identity, links, résumé paths, availability**: `src/data/site.ts`
2. **Projects / experience / skills / posts**: `projects.ts`, `experience.ts`, `skills.ts`, `posts.ts`
3. **New pages**: `lab.ts`, `achievements.ts`, `services.ts`, `uses.ts`, `now.ts`, `resume.ts`
4. **Headings and page text**: `src/data/pages.ts`; **interface text** (nav, palette, chat, forms): `src/data/ui.ts`
5. **Chat starters**: `src/data/chat.ts` (the assistant's knowledge is built from all data files automatically)
6. **Résumé PDFs**: replace the placeholders in `public/resume/` (see the README there)
7. **Role colours and 3D shapes**: `src/data/roles.ts`

## Accessibility and motion

Skip link, visible focus rings, keyboard support for every menu (arrows, Esc), 44px touch targets, semantic headings,
`aria-live` for streaming output. With *reduce motion* on, the curtain, smooth scrolling, parallax and 3D movement are
off and entrances become simple fades. Only `transform` and `opacity` are animated.

## Performance

Above-the-fold text animates in CSS (visible on first paint), fonts are self-hosted and preloaded, and the palette, chat panel
and three.js load on demand. The 3D canvas loads when the browser is idle on desktop and on first interaction on touch devices.
See `PROJECT_REPORT.md` for Lighthouse results and the full file map.
