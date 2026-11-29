# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glassmorphism, frosted glass cards, 3D blobs and abstract "AI" shapes
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction

> Approved direction for Brightpath Academy (fictional online school, remote team, prices in EUR).

### Mood / References

- **"A bright notebook":** a sunny morning desk with a laptop, a fresh notebook, a highlighter and a coffee. It should feel friendly, energetic and clear, like a good teacher who explains things simply and shows you the result.
- The base is a warm cream page with soft rounded shapes. Solid bold blue is used for action and confidence, and a sunny yellow highlighter marks the important words.
- Layouts are light and airy, but never boring: rounded photo frames, slightly rotated sticker badges, and a dotted "path" that leads you from step to step.
- No gradients (and never purple-blue), no glass, no 3D blobs, no flat illustrated people. Real photos of real people learning.

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Cream | `#FBF7F0` |
| Surface (cards on cream) | White | `#FFFFFF` |
| Text | Ink | `#18202A` |
| Muted text | Slate | `#5B6573` |
| Primary | Cobalt | `#2D5BFF` |
| Primary tint (soft sections, chips) | Sky | `#E6ECFF` |
| Accent | Sunbeam | `#FFD84D` |

- **Cobalt** is for buttons, links, the active state and one full-bleed section per page at most. White text on Cobalt and Cobalt text on Cream both pass AA.
- **Sunbeam** is for highlighter marks behind words, sticker badges, progress fills and small dots, always with Ink text on it. It is never used as text colour.
- **Ink** is used for the footer and dark blocks. Sky is used for soft sections and filter chips.
- Borders: `#18202A` at 10% opacity.

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings, numbers, stickers | Unbounded (`@fontsource-variable/unbounded`) | 500, 600, 700 |
| Body, UI, forms | Golos Text (`@fontsource-variable/golos-text`) | 400, 500, 600 |

- Unbounded is wide and rounded, which makes it friendly but confident. Keep headings at weight 600, set in sentence case (not all caps), with tight tracking (-0.02em).
- Scale: H1 `clamp(2.75rem, 7vw, 5.5rem)` with line-height 1.02; H2 `clamp(2rem, 4.5vw, 3.5rem)` with line-height 1.08; H3 1.375rem in Unbounded 600; body 1.0625rem/1.65 in Golos Text; small labels in Golos 600, 0.8125rem.
- Big numbers (prices, weeks, results) are set in Unbounded 700.

### Spacing & Radius

- 4px base scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128.
- Section padding: 72px on mobile, 104px on tablet, 128px on desktop. Container max 1240px with a 20px gutter on mobile.
- Radius is generous and soft: cards 28px, images 24–32px, inputs 16px. Buttons, chips and stickers are full pills (999px).
- Shadows: none, except one soft shadow `0 12px 32px -16px rgb(24 32 42 / 0.25)` on hovered cards.
- Focus ring: 3px Cobalt with a 2px offset.

### Visuals: covers first, photos second

- **Course covers, not people.** Every course has a cover built in HTML/SVG from what you actually work with and make: a code editor for Frontend, a design canvas with frames and a cursor for UX/UI, a notebook cell and a bar chart for Python, logo marks and swatches for Branding, an ad card and a growth chart for Performance Marketing, and a post grid and calendar for Content & SMM. They use brand colours only, are crisp at any size and never show a real product's UI or logo.
- **Photos** (Unsplash) are used only where people matter: student stories, teacher portraits and the free-lesson section. Bright daylight, candid, warm tones.
- Photos sit in rounded frames (28px radius, or an arch with a fully rounded top), sometimes on an offset Sky or Sunbeam tile.
- Teacher portraits share one style: head-and-shoulders, light neutral background, the same arch frame.

### Home structure (unique to this site)

Not the "hero photo → card grid → reviews → CTA" pattern used before. Home works like a guided tour of the school:

1. **Picker hero.** "What do you want to do?" with four intent pills (Design interfaces, Build websites, Grow brands, Work with data). Picking one swaps a big course "ticket" on the right (cover, weeks, level, price, first module, "See the program"). There is no hero photo. The headline uses highlighter words, with "Free lesson" as a secondary link.
2. **Course shelf.** All six courses as cover cards in a varied grid with category tabs (Design / Code / Marketing).
3. **The journey.** A playful 12-week timeline drawn as the bright path, with a "mood line" that dips at "The wall" and climbs to "Demo day". Each stop has a week, a funny honest title and one line ("Week 4 — The wall. Everyone hits it. Your mentor has seen it 300 times.").
4. **Inside the classroom.** A live-looking preview of the learning panel (built UI, not a screenshot) with 3–4 callouts, plus "Open demo classroom" → `/learn`.
5. **Report card.** Honest results as a report card: where graduates are 6 months later (bar list), plus two student stories with their project cover and quote.
6. **Free lesson ticket.** Redesigned (see below).
7. **FAQ as a chat.** Questions as student messages on the right, answers as school messages on the left, and each one opens like an accordion.

### Free lesson section

Two halves on one Cobalt card. **Left:** a "lesson ticket": a video poster with a play button and duration, the lesson title, the teacher avatar and name, and "In 40 minutes you will…" with 3 checks. **Right:** the form, where direction is chosen with 4 selectable tiles (icon + name) instead of an empty select, then name and email, a Sunbeam button and a small trust line ("No card. One email with the lesson link. Unsubscribe in one click."). No empty space: every part carries information.

### Learning panel (`/learn`, demo)

- A light app layout. The left sidebar has the course, a progress ring and modules with lessons (done / current / locked). The main area has the lesson video poster, tabs (Notes / Task / Mentor), a checklist and "Mark as done" + "Next lesson". The top bar shows the student name (from `localStorage`), the streak and "Log out".
- Same tokens as the site: Cream app background, white panels, Cobalt progress and Sunbeam for streak and highlights.

### Log in (`/login`, demo)

- A split screen: the form on the left (Log in / Sign up tabs, email, password, "Continue as demo student"), and on the right a Cobalt panel with the journey mood line and a student quote.

### Signature Moves

1. **The bright path.** A dotted, gently curving Cobalt line with Sunbeam dots at the stops. It connects the 4 learning steps on Home and appears in the logo: a path that climbs to a sun dot.
2. **Highlighter words.** One or two key words in each big heading get a hand-drawn Sunbeam marker stroke behind them (SVG), for example "Learn a *skill*. Get a *result*."
3. **Stickers.** Small rotated pills (-4° to 6°) in Sunbeam or Cobalt stick to photos and cards: "Free first lesson", "Portfolio project", "Job-ready". Max one or two per section.
4. **Module progress.** Courses show their structure as a segmented bar (one segment per module). The module accordion numbers modules by week ("Week 1–2"), not as section numbering, and fills a small progress dot as you open each one.
5. **Report card and mood line.** Results are shown as a school report card (big Unbounded numbers and bars). The journey has a mood line that honestly dips before it climbs.

### Components Notes

- **Header:** sticky, solid Cream background (no backdrop-blur). Logo on the left, nav in the centre, and on the right a Cobalt pill "Choose a course" plus a text link "Free lesson". On mobile, a full-screen Cream menu with large Unbounded links.
- **Buttons:** primary is a Cobalt pill with white text and an arrow that slides on hover. Secondary is an Ink 1.5px outline pill. On Cobalt sections, buttons are Sunbeam with Ink text.
- **Course card:** a white 28px card with the course cover (HTML/SVG) in a rounded frame, a category chip, the title, "12 weeks · Beginner", a module bar and "from €390". On hover it lifts by 4px with the soft shadow. Layouts vary per section (featured big card plus a grid), never just three identical cards.
- **Accordions** (modules, FAQ): rounded white rows with a plus icon that rotates to a cross. Only one row is open at a time in FAQ; modules can be opened freely.
- **Pricing:** Basic / Standard / Pro. Standard is highlighted with a Cobalt background and a Sunbeam "Most popular" sticker.
- **Socials and messengers:** shown as round icon buttons in the footer and contacts (Instagram, YouTube, LinkedIn, Telegram, WhatsApp) with `href="#"` or fake numbers (demo site). The icons are drawn in the same outline style as Lucide (2px stroke, inline SVG in one `SocialIcon` component), so the set still looks like one family. This is the one approved exception to "Lucide only".
- **Motion:** fade/slide-up on scroll (once), the path draws itself on Home, a sticker wiggles slightly on hover, and the accordion height transitions. Nothing else.
- No section numbering. Steps use Lucide icons plus the path, not "01 / 02".
