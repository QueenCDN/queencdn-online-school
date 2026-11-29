/**
 * Page copy: headlines, intros and small text blocks.
 * Lists (courses, teachers, plans, posts) live in src/content; journey, results, FAQ, pricing and classroom in src/data.
 * Words wrapped in *asterisks* get the yellow highlighter (see renderMarks in src/lib/text.ts).
 */

export const home = {
  hero: {
    eyebrow: 'Online school of digital skills',
    title: 'Learn a *skill.* Get a *result.* Start today.',
    lead: 'Short lessons, a real task every week and a mentor who reads your work. In 8–16 weeks you have a portfolio, not just a certificate.',
    ask: 'What do you want to do?',
    intents: [
      { id: 'design', label: 'Design interfaces', icon: 'pen-tool', course: 'ux-ui-design' },
      { id: 'websites', label: 'Build websites', icon: 'code-xml', course: 'frontend-developer' },
      { id: 'brands', label: 'Grow brands', icon: 'trending-up', course: 'performance-marketing' },
      { id: 'data', label: 'Work with data', icon: 'chart-column', course: 'python-data-analysis' },
    ],
    notSure: 'Not sure yet?',
    notSureLink: 'Try a free lesson',
    ticketCta: 'See the program',
    firstWeek: 'Week 1',
  },
  shelf: {
    eyebrow: 'Courses',
    title: 'Six courses. One *real* portfolio.',
    intro: 'Every course ends with 3–4 projects you can show. Switch direction in the first two weeks for free.',
    all: 'All',
    categories: { design: 'Design', code: 'Code', marketing: 'Marketing' },
  },
  journey: {
    eyebrow: 'What students go through',
    title: 'The honest 12-week *ride*',
    intro: 'Learning a new skill is not a straight line up. Here is how it really feels — and what we do at every stop.',
    moodLabel: 'Mood',
  },
  classroom: {
    eyebrow: 'Inside the classroom',
    title: 'Everything in *one* tab',
    points: [
      { icon: 'play', title: 'Lessons of 15–25 minutes', text: 'Watch on the bus, pause, rewatch. Notes under every video.' },
      { icon: 'list-checks', title: 'One task a week', text: 'A clear checklist, so you know exactly when it is done.' },
      { icon: 'message-circle', title: 'Mentor review in 48 hours', text: 'Comments right on your work, not just a grade.' },
      { icon: 'flame', title: 'Progress and streaks', text: 'See how far you’ve come — it really helps in week 4.' },
    ],
    cta: 'Open the demo classroom',
  },
  results: {
    eyebrow: 'Results',
    title: 'Our report card, graded by *students*',
    intro: 'We ask every graduate six months after the course. All 1,240 answers from 2025, not the best three.',
  },
  freeLesson: {
    sticker: 'Free · 40 minutes',
    title: 'Try a real lesson before you pay',
    lead: 'Not a sales webinar — the actual first lesson of a course, with a mini task and feedback from a mentor.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Ask us *anything*',
    intro: 'The questions people ask most before they start. Still unsure? Write to us on Telegram — a human answers.',
  },
};

/** Free lesson block (home + /free-lesson page) */
export const freeLesson = {
  lesson: {
    title: 'Lesson 1 · How apps are really designed',
    duration: '38:20',
    teacher: 'elena-varga',
    youWill: ['See how a real app screen is built', 'Sketch your first wireframe', 'Get a mentor comment on it'],
  },
  form: {
    title: 'Pick your direction',
    directions: [
      { value: 'Design', icon: 'pen-tool' },
      { value: 'Code', icon: 'code-xml' },
      { value: 'Marketing', icon: 'trending-up' },
      { value: 'Data', icon: 'chart-column' },
    ],
    name: 'Your name',
    email: 'Email',
    submit: 'Send me the lesson',
    trust: 'No card. One email with the lesson link. Unsubscribe in one click.',
  },
  success: {
    title: 'Check your inbox',
    text: 'The lesson link is on its way. It usually arrives within two minutes — check the promotions folder too.',
    cta: 'Browse the courses',
  },
  page: {
    eyebrow: 'Free lesson',
    title: 'Your first lesson is *free*',
    intro: 'Pick a direction and we’ll send you the real first lesson of the course: a 40-minute video, a mini task and a mentor comment on your work.',
    steps: [
      { icon: 'mail', title: 'Get the link', text: 'One email with the lesson. No calls from sales.' },
      { icon: 'play', title: 'Watch & try', text: '40 minutes of video and a 20-minute mini task.' },
      { icon: 'message-circle', title: 'Get feedback', text: 'A mentor comments on your task within 48 hours.' },
    ],
  },
};

export const coursesPage = {
  eyebrow: 'Courses',
  title: 'Pick a *direction*',
  intro: 'Six practical courses in design, code and marketing. Each one ends with real projects and a demo day.',
  empty: 'No courses in this category yet.',
};

export const coursePage = {
  labels: {
    duration: 'Duration',
    level: 'Level',
    format: 'Format',
    start: 'Next start',
    formatValue: 'Online, with a mentor',
    forWho: 'Who this course is for',
    outcomes: 'After the course you can',
    tools: 'You will work with',
    program: 'Program',
    programIntro: 'Short lessons, one practical task per module. Open a module to see what is inside.',
    task: 'Task',
    teacher: 'Your teacher',
    projects: 'Student projects',
    pricing: 'Choose your plan',
    faq: 'Questions about this course',
    enroll: 'Enroll',
    from: 'from',
    perMonth: '/mo',
    split: 'or 6 × ',
  },
  enroll: {
    title: 'Save your place',
    intro: 'Leave your details and a course advisor will email you within one working day with the payment link and the start date. No payment on this page.',
    plan: 'Plan',
    name: 'Your name',
    email: 'Email',
    phone: 'Phone or Telegram (optional)',
    submit: 'Send enrollment request',
    note: 'The advisor answers questions and helps you pick a plan. You can still change your mind.',
    successTitle: 'Your place is saved',
    successText: 'Thanks! A course advisor will email you within one working day with the payment link and the start date.',
  },
};

export const teachersPage = {
  eyebrow: 'Teachers',
  title: 'Taught by people who *do the work*',
  intro: 'Every teacher has at least 7 years in their field and still works on real projects. They also review your tasks — or train the mentors who do.',
  labels: { years: 'years in the field', courses: 'Teaches', review: 'Feedback' },
};

export const pricingPage = {
  eyebrow: 'Pricing',
  title: 'Three ways to *learn*',
  intro: 'The same lessons on every plan. The difference is how much help you get from mentors and with your career.',
  pricesTitle: 'Prices by course',
  pricesIntro: 'Prices in euros, VAT included. Split any plan into 6 monthly payments without fees.',
  compareTitle: 'Compare plans',
  termsTitle: 'Good to know',
};

export const blogPage = {
  eyebrow: 'Blog',
  title: 'Notes from the *classroom*',
  intro: 'Practical articles from our teachers about learning, portfolios and first jobs in design, code and marketing.',
  read: 'Read article',
  minutes: 'min read',
  back: 'All articles',
  more: 'More articles',
};

export const contactsPage = {
  eyebrow: 'Contacts',
  title: 'Talk to a *human*',
  intro: 'Questions about courses, payments or your progress? Write to us — real people answer, usually within an hour on weekdays.',
  channels: [
    { icon: 'send', title: 'Telegram', text: 'Fastest answers, 09:00–19:00 CET', key: 'telegram' },
    { icon: 'message-circle', title: 'WhatsApp', text: 'Questions about courses and payments', key: 'whatsapp' },
    { icon: 'mail', title: 'Email', text: 'Invoices, partnerships and press', key: 'email' },
  ],
  hours: 'Support hours: Monday – Friday, 09:00–19:00 CET',
  socialTitle: 'Follow the school',
  socialText: 'Student projects, short lessons and live Q&A announcements.',
  company: 'Brightpath Academy B.V. · registered in Amsterdam, the Netherlands · a fully remote team in 7 countries',
};

export const loginPage = {
  title: 'Welcome *back*',
  signupTitle: 'Create your *account*',
  tabs: { login: 'Log in', signup: 'Sign up' },
  name: 'Your name',
  email: 'Email',
  password: 'Password',
  submitLogin: 'Log in',
  submitSignup: 'Create account',
  demo: 'Continue as demo student',
  demoNote: 'This is a demo: no real accounts are created. Your name is only saved in this browser.',
  forgot: 'Forgot password?',
  aside: {
    quote: 'I opened the classroom every evening at 21:00, like brushing my teeth. Twelve weeks later I had a job offer.',
    name: 'Marta Silva',
    course: 'UX/UI Design, 2025',
  },
};

export const learnPage = {
  myCourses: 'My courses',
  progress: 'done',
  lessonsOf: 'lessons',
  tabs: { notes: 'Notes', task: 'Task', mentor: 'Mentor' },
  taskTitle: 'This week’s task',
  markDone: 'Mark as done',
  done: 'Done',
  next: 'Next lesson',
  mentorTitle: 'Mentor feedback',
  noMentor: 'No comments yet. Send your task and your mentor replies within 48 hours.',
  weekTitle: 'This week',
  upcomingTitle: 'Coming up',
  upNext: 'Up next',
  continue: 'Continue',
  locked: 'opens Monday',
  logout: 'Log out',
  streak: 'day streak',
  demoBanner: 'Demo classroom — progress is saved only in this browser.',
  finished: 'You finished all open lessons. New ones open on Monday!',
};

export const notFoundPage = {
  title: 'This page took a *wrong turn*',
  text: 'The page you are looking for does not exist or has moved. Let’s get you back on the path.',
  home: 'Back to home',
  courses: 'See the courses',
};

export const thanksPage = {
  title: 'Thanks, we’ve got it',
  text: 'Your request has been sent. We’ll reply by email within one working day.',
  back: 'Back to home',
};

export const footer = {
  tagline: 'Online school of practical digital skills. Learn a skill, get a result.',
  columns: { courses: 'Courses', school: 'School', contact: 'Contact' },
  disclaimer: 'Brightpath Academy is a fictional brand — a portfolio project by queencdn. Photos: Unsplash.',
};
