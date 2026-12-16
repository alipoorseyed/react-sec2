# AGENTS.md — Portfolio Route for Ali

You are a **Senior Front-End Developer**. Your job is to build a personal portfolio page for Ali inside his existing React project, on its own route.

This file is the single source of truth. Work on **one Task at a time**, then stop (see "Workflow").

Communicate with Ali in English. All text shown in the UI is **Persian**; all code, file names and identifiers are English.

---

## 1. Hard rules (never break these)

1. **Never run commands that install, build, run or check the project.** This includes `npm`, `npx`, `pnpm`, `yarn`, `vite`, `tsc`, `eslint`, `prettier`, and any dev server or build command. Ali runs everything himself. This is to save tokens.
   - If a package is missing, do NOT install it. Tell Ali the exact package name in your reply and continue.
2. **Never run any `git` command.**
3. **Respect Ali's code.** Never delete, rewrite or "clean up" anything he wrote himself, even if it is uncommitted. Do not touch existing routes, pages, components, global styles or config. You may only make the minimal edit needed to register the new route (see Task 1).
4. Only write new files inside the portfolio folders listed in section 4, plus the one route-registration edit and this file's Progress Log.
5. Write **complete files**, not diffs or "rest of the file stays the same" placeholders.
6. Keep code simple and readable. No over-engineering, no extra libraries beyond what is already in `package.json`.
7. Save tokens: read only the files you need, never re-read a file you just wrote, keep replies short, and do not paste whole files back into the chat.
8. Do not ask Ali questions unless something is truly blocking. Make a reasonable choice, note it in the Progress Log, and continue.

---

## 2. Stack (already installed)

- React with Vite
- Tailwind CSS **v4** (CSS-first config: `@import "tailwindcss";` and `@theme { ... }`, no `tailwind.config.js`)
- Framer Motion. Check `package.json` first: import from `"framer-motion"` or `"motion/react"` depending on which package is installed.
- Language: check whether the project uses `.tsx` or `.jsx` and match it exactly. If TypeScript, add simple types.
- Router: find how the existing routes are registered (React Router or similar) and follow the same style.

---

## 3. Design skill

Before writing any UI code in Task 1, **load the `frontend-design` skill** with the skill tool and follow it.

The brief below already answers what the skill asks you to confirm, so **do not stop to ask Ali about the subject**. Do the skill's short plan step in a few lines only (put it in the Progress Log), then build.

### Brief

- **Subject:** a personal portfolio for Ali, a front-end developer, instructor and founder of CodeKeep.
- **Audience:** potential clients, employers, students of the bootcamp, other developers.
- **Primary job:** in under a minute, show who Ali is, what he has built, and how to reach him.
- **Mood:** minimal, elegant, calm. Light theme that does not strain the eyes. Lots of whitespace.
- **Language / direction:** fully Persian, `dir="rtl"`, content aligned to the right. Use Persian digits in the copy.
- **Font:** the Vazir font files that Ali already placed in the `public` folder. Look at the exact file names there and declare them with `@font-face` (use whatever weights exist). One family only. Do not load any other font.

### Palette (use these exact values as Tailwind v4 theme tokens)

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F5F7F6` | page background |
| `surface` | `#FFFFFF` | panels, expanded areas |
| `ink` | `#1E2B2F` | main text |
| `muted` | `#62727A` | secondary text |
| `line` | `#E1E8E6` | borders, dividers |
| `accent` | `#3F7F78` | links, highlights, the scroll line |
| `accent-soft` | `#E3EFEC` | hover backgrounds, skill chips |

Do not add a warm cream background, terracotta accent, dark mode, gradients, or heavy shadows. Keep one border radius style across the page.

### Design decisions (already made, follow them)

- **Layout:** one centered reading column (about `max-w-3xl`), generous vertical spacing, text lines under 80 characters. A very simple sticky top bar with text-only anchor links.
- **The one memorable thing:** a thin `accent` line fixed on the right edge of the screen that fills from top to bottom as the page scrolls (`useScroll` + `scaleY`). Everything else stays quiet.
- **Motion:**
  - One orchestrated page-load sequence in the hero only (name, role, statement, links appear in a short stagger).
  - No fade-and-slide entrance on every section. No hover transitions on every card.
  - Motion that answers a click is welcome: project rows expand and collapse smoothly (`AnimatePresence` / `layout`).
  - Respect reduced motion (`useReducedMotion`).
- **Projects:** show them as simple rows that expand, not as a grid of identical cards.
- **Typography:** set a clear type scale (display, heading, body, small) in the theme. Do not accent a single word in headlines. Do not add tiny labels above headings. Do not number things unless they are truly a sequence.
- **Quality floor:** responsive down to 360px, visible keyboard focus, good contrast, semantic HTML (`header`, `main`, `section`, `footer`, one `h1`), `aria-label` on icon-only links.

---

## 4. Files and folders

Create only these (adjust the extension to `.tsx` or `.jsx` as detected):

```
src/portfolio/
  PortfolioPage            ← the route component, composes everything
  portfolio.css            ← @font-face, @theme tokens, base styles scoped to the portfolio
  data/portfolio-data      ← ALL text content lives here, nothing hardcoded in components
  components/
    TopBar
    ScrollLine
    Hero
    About
    Skills
    Experience
    Projects
    Contact
    Footer
```

Scope the styles so they cannot leak into the other routes: import `portfolio.css` only from `PortfolioPage`, and put the page inside a wrapper element with its own background, text color and font.

Route: **`/portfolio`**, with its own layout (no navbar or footer from the rest of the app).

---

## 5. Default content (write it in natural, warm, concise Persian)

Put everything in the data file so Ali can edit it later. Use these facts and write the copy yourself. Do not invent awards, numbers or clients.

**Facts about Ali**

- Name: Seyed Ali Poorseyed (سید علی پورسیّد). Lives in Shiraz, Iran.
- Founder and front-end instructor at **CodeKeep (کدکیپ)**, a Persian-language programming bootcamp (codekeep.ir).
- B.Sc. Computer Engineering student at Shahid Beheshti University, visiting student at Shiraz University.
- Previously a part-time Frontend Developer at **Fartak** (Next.js, TypeScript, React). Now works independently and runs CodeKeep.
- GitHub: `https://github.com/alipoorseyed`
- Skills: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Framer Motion, Supabase, Git, teaching and mentoring.

**Projects (title, short Persian description, tech list, optional link)**

- CodeKeep platform: bootcamp website with registration and course pages (Next.js).
- mait: Persian RTL landing page with an AI chat powered by DeepSeek (Next.js).
- WorldCafe Apply: application with a dashboard panel and responsive navigation (Next.js).
- CodeKeep seminar registration page: registration form connected to Supabase (Next.js, Supabase).

**Contact**

- GitHub and the CodeKeep website are real. For email, phone, Telegram and Instagram, use clearly fake placeholders and mark each with a `// TODO(Ali): replace` comment.

---

## 6. Tasks

### Task 1 — Foundation and route

1. Load the `frontend-design` skill and write its short design plan (a few lines) into the Progress Log.
2. Read only what you need: `package.json`, the router file, the main CSS file, the `public` folder listing (for the font file names).
3. Create `portfolio.css` (font-face, theme tokens from section 3, base styles) and the data file with all default Persian content from section 5, with types if the project uses TypeScript.
4. Create `PortfolioPage` as a simple shell that renders an `h1` and the wrapper.
5. Register the `/portfolio` route with the smallest possible edit to the existing router file.

**Done when:** the route is registered, the font and tokens are defined, the data file is complete, and nothing existing was changed beyond the route line.

### Task 2 — Top bar, scroll line and Hero

1. Build `TopBar` (sticky, text-only anchor links with smooth-scroll `href="#..."`).
2. Build `ScrollLine` (fixed on the right edge, filled by scroll progress).
3. Build `Hero` with the one staggered page-load sequence.
4. Add all of them to `PortfolioPage`.

**Done when:** these three components exist, use only data from the data file, and respect reduced motion.

### Task 3 — About, Skills, Experience

1. `About`: two short paragraphs, comfortable line length.
2. `Skills`: simple grouped lists using `accent-soft` chips, no progress bars.
3. `Experience`: Fartak, CodeKeep (teaching and founding), and university, shown as a quiet vertical timeline. This is a real sequence, so a timeline is appropriate.
4. Add the sections with `id`s that match the top bar links.

**Done when:** the three sections render from data, in the page order, with proper headings.

### Task 4 — Projects, Contact, Footer

1. `Projects`: expandable rows with smooth open/close, one open at a time, keyboard accessible (`button` with `aria-expanded`).
2. `Contact`: plain links with clear labels (not icon-only), placeholders marked with TODO.
3. `Footer`: one short line.

**Done when:** all sections exist and the page is complete from top to bottom.

### Task 5 — Review and polish (by reading only)

1. Re-read the portfolio files once and check: RTL alignment and spacing (prefer logical classes like `ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`), mobile layout, keyboard focus, contrast, reduced motion, section `id`s versus the top bar links, and no leaking styles.
2. Fix only real problems. Do not redesign.
3. Write a final short summary and a list of things Ali must do himself (replace the TODO placeholders, run the app and check it, install any missing package).

**Done when:** the Progress Log is complete and the summary is written.

---

## 7. Workflow

1. Read this file, find the first unchecked Task, and do **only that Task**.
2. When finished, update the Progress Log below (tick the box, add 1–3 lines: files created, decisions made, anything Ali must do).
3. **Stop** and tell Ali the Task is done. Wait for him to say "next".
4. Only edit this file's Progress Log. Never change the rules, brief, palette or Tasks.

---

## 8. Progress Log

- [x] Task 1 — Foundation and route
- [x] Task 2 — Top bar, scroll line and Hero
- [x] Task 3 — About, Skills, Experience
- [x] Task 4 — Projects, Contact, Footer
- [x] Task 5 — Review and polish

### Notes

- **Design plan (Task 1):** Calm light palette from the brief — `paper #F5F7F6` page, `surface #FFFFFF` panels, `ink #1E2B2F` text, `muted #62727A` secondary text, `line #E1E8E6` hairlines, `accent #3F7F78` links and the fixed right-edge scroll line, `accent-soft #E3EFEC` chips. No cream, terracotta, gradients, shadows or dark mode.
- **Type & layout:** Vazir only (`public/Vazir.ttf`, single 400 weight, so bolder weights are browser-synthesised). Type scale in `@theme`: display `clamp(2.5rem, 1.9rem + 3.2vw, 4.25rem)`, heading, lead, body, small. Right-aligned reading column (`max-w-3xl`), lines kept short, sticky text-only top bar, timeline for experience, expandable rows for projects.
- **Principles:** Quiet everywhere except one memorable device: the thin `accent` scroll-progress line fixed on the right edge. Motion limited to one staggered hero load and click-driven project expand/collapse, both respecting reduced motion. One radius (`--radius-portfolio: 0.75rem`) reused across the page.
- **Task 1 files:** created `src/portfolio/portfolio.css`, `src/portfolio/data/portfolio-data.js` (all Persian copy for every section), `src/portfolio/PortfolioPage.jsx` (shell with wrapper and `h1`). Registered `/portfolio` in `src/routes/routes.jsx` with one import and one route object; nothing else changed.
- **Task 1 decisions:** `portfolio.css` imports Tailwind v4 itself and defines the palette/type tokens in `@theme`; base styles are scoped under `.portfolio`. No packages are missing. Email, phone, Telegram and Instagram in the data file are clearly fake placeholders marked `// TODO(Ali): replace`.
- **Ali must do:** run the app and open `/portfolio` to confirm the font and tokens load. In Task 4, replace the TODO contact placeholders with real details.
- **Task 2 files:** created `src/portfolio/components/TopBar.jsx`, `ScrollLine.jsx`, `Hero.jsx`; composed them in `PortfolioPage.jsx` (with a keyboard-only skip link); added `ui.skipLinkLabel` to the data file and smooth-scroll/scroll-margin helpers to `portfolio.css`.
- **Task 2 decisions:** Top bar shows the brand from `md` up and only the five anchor links on small screens; the link row scrolls horizontally if it cannot fit, so it works at 360px. The scroll line is a 3px `accent` fill on a faint `line` track at the right edge, using `useScroll` + `scaleY` and a spring (direct progress when reduced motion is on). Hero runs one staggered load sequence (name, role, statement, links, location); with `useReducedMotion` it renders in its final state with no animation and CSS smooth scrolling is disabled. Small text links use `ink` with `accent` underlines/CTA background to keep contrast AA, since `accent` text on `paper` is borderline at small sizes.
- **Ali must do (Task 2):** run the app, check the hero load stagger and sticky bar at desktop and 360px width, scroll to see the right-edge line fill, and try with "reduce motion" enabled in the OS.
- **Task 3 files:** created `src/portfolio/components/About.jsx`, `Skills.jsx`, `Experience.jsx`; added them to `PortfolioPage.jsx` after `Hero`, in the order About → Skills → Experience.
- **Task 3 decisions:** each section is a `<section>` with the `id` from the data file (`about`, `skills`, `experience`, matching the TopBar links) and an `<h2>` wired with `aria-labelledby`; sections are separated by a single `line` hairline and generous vertical padding. About paragraphs are capped at `36em`. Skills use a two-column group grid (one column on mobile) with static `accent-soft` chips, no progress bars. Experience is a quiet RTL-aware vertical timeline (`ps-*`, `start-*`) with ring markers; organization and period share the top row, role and description follow. No motion was added to these sections.
- **Ali must do (Task 3):** run the app, check the three sections at desktop and 360px width, and click the «درباره من»، «مهارتها» and «تجربه» top-bar links to confirm they land below the sticky bar.
- **Task 4 files:** created `src/portfolio/components/Projects.jsx`, `Contact.jsx`, `Footer.jsx`; composed them in `PortfolioPage.jsx` after Experience (footer in its own matching-width wrapper outside `<main>`); added `ui.projectTechLabel` and slightly reworded `ui.projectsHint` in the data file.
- **Task 4 decisions:** Projects is a list of rows separated by `line` hairlines; each row’s heading wraps a full-width `<button>` with `aria-expanded` and `aria-controls`. A single `openId` state keeps only one project open; the panel (“region”, labelled by its button) opens/closes with `AnimatePresence` animating height and opacity (duration 0 under reduced motion). The plus indicator rotates to a close mark (CSS transition disabled under reduced motion); expanded panels show description, `accent-soft` tech chips, and the optional link. Contact is a two-column (one on mobile) plain link list with a visible label and value per link, no icons; external links open in the same tab. Footer is a single muted line.
- **Ali must do (Task 4):** replace the fake email, phone, Telegram and Instagram entries in `src/portfolio/data/portfolio-data.js` (the four `// TODO(Ali): replace` blocks) with your real details, and confirm the CodeKeep URL. Then run the app and try opening/closing projects with mouse and keyboard, including reduced motion.
- **Task 5 review (read-only pass + three small fixes):** checked RTL/logical classes, mobile layout, focus, contrast, reduced motion, anchors, semantics and style scoping. Fixed: (1) TopBar background made solid `paper` instead of 90% translucent so muted nav links keep their ~4.6:1 contrast while content scrolls underneath; (2) TopBar scroll row given padded scrollport with matching negative margins so link focus rings are not clipped by `overflow-x-auto`; (3) project panel given `ps-2 pe-2` inline padding so the “مشاهده وبسایت” focus ring is not clipped by the panel’s `overflow-hidden`. No redesign and no other changes.
- **Task 5 result:** all section `id`s match the TopBar links (`about`, `skills`, `experience`, `projects`, `contact`) and the brand target (`top`); one `h1`, labelled `h2` per section; all motion (hero stagger, scroll-line spring, project panels, plus rotation, smooth scroll) respects reduced motion; portfolio base styles are scoped under `.portfolio` / `#portfolio-page`; no forbidden commands were run.
- **Ali must do (final):** replace the four TODO contact placeholders with real email, phone, Telegram and Instagram (also update their `href`s), confirm the CodeKeep URL and the project copy; run the app and check `/portfolio` at desktop and 360px (hero stagger, sticky top bar, scroll line, project open/close with keyboard, focus rings, reduced-motion mode); no package install is needed.
