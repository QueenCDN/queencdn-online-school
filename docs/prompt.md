# Project Brief — Brightpath Academy

> Online school website. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** courses, teachers, plans and blog posts live in content collections (`src/content/`), each course and post has its own page
- **Forms:** Netlify Forms
- **Payments:** "Enroll" button leads to an enrollment request form (no real payments in this version)
- **Animations:** CSS and minimal JS, no heavy libraries
- **Language of the site:** English. Keep the structure ready for RU / TR (Astro i18n), translations are optional
- No backend in this version

## 2. Hosting

- **Netlify**, auto-deploy from GitHub (`main` branch)
- Build command: `npm run build`, publish directory: `dist`
- Forms handled by Netlify Forms (`data-netlify="true"`)
- Deploy previews for pull requests

## 3. Concept & Vision

**Idea:** an online school of practical digital skills (design, coding, marketing). The site should feel bright, friendly and energetic, like learning is fun and the result is real. Its job is to sell courses and collect leads with a free lesson.

**Audience:** people 18–35 who want to change careers or learn a new skill online.

**Personality:** friendly, motivating, clear, a bit playful.

**Key message:** "Learn a skill. Get a result. Start today."

**What makes it stand out:** clear course programs by modules, honest results of students, and a free first lesson.

## 4. Pages

### Home
- Hero: headline, subtext, "Choose a course" and "Free lesson" buttons
- Course catalog preview
- How learning works (4 steps)
- Student results and reviews
- Teachers preview
- Free lesson call to action
- FAQ

### Courses
- Course cards with filters by category: title, duration, level, price "from"

### Course Page
- Hero with course name, result promise, duration, format
- Who this course is for
- Program by modules (accordion)
- Teacher
- Student projects
- Pricing plans (Basic / Standard / Pro)
- FAQ
- Enroll form

### Teachers
- Teacher cards: photo, name, experience, courses

### Pricing
- Plans comparison table

### Blog
- Article list and article page

### Free Lesson
- Lead magnet page with a signup form

### Contacts
- Email, messengers, social links

### 404
- Styled not-found page

### Additions approved by Roman (29.11, stage 2)

- **No teachers on Home.** Teachers stay on the Teachers page and on each course page.
- **Course visuals are not photos of people.** Each course gets a cover built from its tools and outputs (code editor, design canvas, charts, brand marks, ad dashboard, content grid), made in HTML/SVG in brand colours.
- **Student journey.** A short, fun description of what students go through week by week, including the hard parts (Home section + used on course pages).
- **Log in / Sign up (demo).** `/login` page with log in and sign up tabs. No backend: any email works, the name is kept in `localStorage`, and there is a "Continue as demo student" button.
- **Learning panel (demo classroom).** `/learn`: the student's course with a module sidebar, a lesson view (video poster, lesson notes, weekly task checklist, mentor comment), progress and "Mark as done", all stored in `localStorage`. Not indexed by search engines.
- **Social icons** in the footer and contacts are icons, not text monograms.
- **A unique page structure.** Home must not repeat the section pattern of previous sites (see `docs/design.md` → Home structure).

## 5. Key Components

- Header with sticky navigation
- Footer with links and social
- Course card, module accordion, pricing plan card, teacher card, review card, FAQ accordion
- Enroll and free lesson forms (Netlify Forms)

## 6. Content & Assets

- Fictional but realistic content: 6 courses with programs (5–8 modules each), 4–5 teachers, 3 plans in EUR, 3–4 blog posts
- Photos from Unsplash / Pexels: people studying, workspaces
- No real brand names or logos

## 7. Definition of Done

- [ ] All pages from section 4 are built
- [ ] Every course and blog post has its own generated page
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms submit to Netlify Forms and show a success state
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
