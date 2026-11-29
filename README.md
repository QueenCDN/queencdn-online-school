# Brightpath Academy — Online School Website

A bright, friendly website for an online school of practical digital skills: a course picker, six course pages with programs and plans, an honest student journey, a demo log in and a working demo classroom.

> Portfolio project by **queencdn**. "Brightpath Academy" is a fictional brand created for demonstration purposes. Photos: Unsplash (see `docs/photos.md`).

**Live site:** https://brightpath-fonerge.netlify.app

## Design

"A bright notebook": a warm cream page, solid Cobalt for action, a Sunbeam highlighter behind key words, pill buttons and arch-framed portraits. Unbounded for headings, Golos Text for text. Courses are illustrated with covers built from their tools and outputs (a code editor, a design canvas, charts, brand marks, an ad dashboard, a content grid) instead of stock photos of people. There is no section numbering anywhere.

The home page works like a guided tour of the school, not a stack of card grids:

1. A **picker hero** — "What do you want to do?" — that switches a course ticket
2. A **course shelf** with category tabs
3. **The honest 12-week ride**: a mood line that dips at "The wall" and climbs to "Demo day"
4. **Inside the classroom**: a live preview of the learning panel
5. A **report card** of graduate results six months later
6. A **free lesson ticket** with a full form
7. **FAQ as a chat**

## Pages

| Page | Description |
|------|-------------|
| Home | Picker hero, course shelf, journey, classroom preview, report card, free lesson, FAQ chat |
| Courses | All courses with category filters (kept in `?category=`) |
| Course (×6) | Hero with facts, who it is for, outcomes, program accordion by weeks, teacher, student projects, Basic/Standard/Pro with this course's prices, FAQ, enroll form |
| Teachers | Five teacher profiles with bio, skills and courses |
| Pricing | Plans, prices by course, a detailed comparison table, terms |
| Blog (+4 articles) | Featured article plus grid; each article has its own page |
| Free lesson | Three steps, the lesson ticket and the sign-up form |
| Contacts | Telegram, WhatsApp, email, social links, support hours |
| Log in (demo) | Log in / sign up tabs and "Continue as demo student" (no backend) |
| Classroom `/learn` (demo) | Module sidebar with progress, lesson view, task checklist, mentor feedback, streak, "Mark as done" — saved in `localStorage` |
| 404 / Thanks | A styled not-found page and a no-JS form fallback |

## Key Features

- Courses, teachers, plans and blog posts in **Astro content collections** with typed schemas; every course and post gets its own page
- **Netlify Forms** (`free-lesson`, `enroll`) sent with fetch and an in-page success state; plain POST + `/thanks` without JavaScript
- **Demo auth and classroom** without a backend: the name and progress live in `localStorage`, and the header switches "Log in" to "My classroom"
- Course covers drawn in HTML/SVG, so they stay crisp and on-brand
- Subtle motion only: slide-up reveal, the journey line drawing itself, report bars filling, card lifts; all respect reduced motion
- Fonts declared with `font-display: optional` + preload: no layout shift
- Lighthouse 99–100 on mobile and 100 on desktop

## Tech Stack

- **Astro 7** (static output) + **TypeScript**
- **Tailwind CSS v4**, design tokens in `src/styles/global.css`
- Content collections (`src/content/`) and data files (`src/data/`)
- **Lucide** icons (social icons drawn in the same outline style), fonts self-hosted via **Fontsource** (Unbounded, Golos Text)
- **Netlify** hosting and **Netlify Forms**
- SEO: unique titles and descriptions, Open Graph image, sitemap, robots.txt, schema.org (EducationalOrganization, Course, FAQPage, BlogPosting, Person, BreadcrumbList)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type check + production build to dist/
npm run preview   # preview the build
```

## Author

**queencdn** — turnkey web development
