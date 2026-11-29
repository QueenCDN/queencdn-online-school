/**
 * Demo classroom (/learn). Uses the UX/UI Design course program from the content collection
 * and adds lesson details here. Progress is kept in localStorage in the browser.
 */
export const classroom = {
  courseSlug: 'ux-ui-design',
  demoStudent: 'Lina Kowalska',
  streakDays: 6,
  /** Lessons done by default for the demo student (index in the flat lesson list) */
  doneByDefault: 5,
  /** Modules after this index are shown as locked ("opens Monday") */
  unlockedModules: 3,
  upcoming: [
    { when: 'Thu 19:00 CET', what: 'Live Q&A with Elena' },
    { when: 'Sun 23:59', what: 'Task deadline for this week' },
    { when: 'Mar 30', what: 'Review day: wireframes' },
  ],
};

export interface LessonDetail {
  minutes: number;
  notes: string[];
  task: string[];
  mentor?: string;
}

/** Details per lesson title. Lessons without an entry get a generic note. */
export const lessonDetails: Record<string, LessonDetail> = {
  'The design process in one afternoon': {
    minutes: 22,
    notes: [
      'Design is not one big idea; it is a loop of small ones: understand, sketch, test, improve.',
      'Today we walk through the whole loop on a tiny example: an app that reminds you to water plants.',
    ],
    task: ['Write down three apps you use every day', 'For each, note one thing that annoys you', 'Share the list in the group chat'],
  },
  'Good and bad apps, taken apart': {
    minutes: 19,
    notes: [
      'Most bad screens are not ugly; they are unclear. You don’t know what to do next.',
      'We look at five real-life patterns: empty states, forms, errors, onboarding and settings.',
    ],
    task: ['Screenshot one confusing screen', 'Explain in two sentences why it is confusing', 'Sketch a clearer version on paper'],
    mentor: 'Great eye for empty states! Next time, add one sentence about who the user is.',
  },
  'Research you can do this week': {
    minutes: 24,
    notes: ['Five short conversations beat one big survey. Ask about the last time something happened, not about the future.'],
    task: ['Write five interview questions', 'Talk to three people for 15 minutes each', 'Write down three surprising things you heard'],
  },
  'User flows': {
    minutes: 17,
    notes: ['A user flow is the shortest path from “I want to…” to “done”. Draw it with boxes and arrows before any screen.'],
    task: ['Draw the flow for adding a task', 'Draw the flow for moving a task to tomorrow', 'Mark the step where people might give up'],
  },
  'Low-fi wireframes': {
    minutes: 24,
    notes: ['Grey boxes on purpose: when there is no colour, people comment on the structure, not on taste.'],
    task: ['Wireframe the home screen', 'Wireframe the add-task screen', 'Ask one person to “use” them on paper'],
    mentor: 'The add-task flow is very clear now. Try removing the second confirmation screen.',
  },
  'Grids that work': {
    minutes: 18,
    notes: [
      'A grid is a promise: things line up, so the eye can relax.',
      'On mobile, start with 4 columns, 16px margins and 16px gutters. It fits almost every app screen.',
    ],
    task: ['Pick a 4-column mobile grid with 16px gutters', 'Rebuild the home screen of your app on it', 'Upload a link and one sentence: what changed?'],
    mentor: 'Spacing is much calmer now. Try 16px gutters on the cards and you’re there.',
  },
  'Mobile first': {
    minutes: 21,
    notes: ['Design the smallest screen first. If it works with one thumb, the desktop version almost designs itself.'],
    task: ['Redesign one screen for a 360px wide phone', 'Check every button can be reached with a thumb', 'Note what you removed and why'],
  },
};

export const genericLesson: LessonDetail = {
  minutes: 20,
  notes: ['This lesson opens when your group reaches this module. Keep going — you are closer than you think.'],
  task: ['Watch the lesson', 'Do the task in the checklist', 'Send your work to your mentor'],
};
