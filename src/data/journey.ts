/**
 * "The honest 12-week ride": stops on the journey timeline.
 * mood: 0 (lowest) – 100 (highest), drives the mood line.
 */
export interface JourneyStop {
  weeks: string;
  title: string;
  text: string;
  mood: number;
  tone?: 'wall' | 'finish';
}

export const journey: JourneyStop[] = [
  {
    weeks: 'Week 1',
    title: 'Hello, blank page',
    text: 'Everything is new and a bit scary. You make one small thing and realise you can.',
    mood: 45,
  },
  {
    weeks: 'Week 2–3',
    title: 'First small win',
    text: 'Your first finished task gets a “nice!” from a real pro. You tell a friend.',
    mood: 75,
  },
  {
    weeks: 'Week 4',
    title: 'The wall',
    text: 'Everyone hits it. Your mentor has seen it 300 times and has a plan for you.',
    mood: 12,
    tone: 'wall',
  },
  {
    weeks: 'Week 6',
    title: 'Review day',
    text: 'A mentor takes your project apart — kindly — and it gets twice as good.',
    mood: 50,
  },
  {
    weeks: 'Week 8–9',
    title: 'Real brief',
    text: 'A project for a real small business, with a deadline and real feedback.',
    mood: 70,
  },
  {
    weeks: 'Week 11',
    title: 'Portfolio polish',
    text: 'Case studies, a CV that reads well and a mock interview with a mentor.',
    mood: 82,
  },
  {
    weeks: 'Week 12',
    title: 'Demo day',
    text: 'You present your work to the group and partner companies. They hire every term.',
    mood: 98,
    tone: 'finish',
  },
];
