/** Plans comparison table: value per plan (basic, standard, pro). true / false or a short value. */
export type Cell = string | boolean;

export const comparison: { group: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    group: 'Learning',
    rows: [
      { label: 'Video lessons and notes', values: [true, true, true] },
      { label: 'Weekly tasks', values: ['Self-check', 'Mentor review', 'Mentor review'] },
      { label: 'Mentor reply time', values: [false, '48 hours', '24 hours'] },
      { label: 'Weekly live Q&A', values: [false, true, true] },
      { label: 'Student community chat', values: [true, true, true] },
    ],
  },
  {
    group: 'Portfolio',
    rows: [
      { label: 'Portfolio projects', values: ['1', '3–4', '3–4'] },
      { label: 'Real small-business brief', values: [false, true, true] },
      { label: 'Demo day', values: [false, true, true] },
    ],
  },
  {
    group: 'Career',
    rows: [
      { label: '1:1 calls with a mentor', values: [false, false, '6 calls'] },
      { label: 'CV and portfolio review', values: [false, false, true] },
      { label: 'Mock interviews', values: [false, false, '2'] },
      { label: 'Intros to hiring partners', values: [false, false, true] },
      { label: 'Job support', values: [false, false, '6 months'] },
    ],
  },
  {
    group: 'Access',
    rows: [
      { label: 'Course access', values: ['12 months', 'Lifetime', 'Lifetime'] },
      { label: 'Certificate', values: [true, true, true] },
    ],
  },
];

export const pricingTerms = [
  '14-day money-back guarantee',
  'Split any plan into 6 monthly payments, no fees',
  'Upgrade your plan any time — you only pay the difference',
  'Pause once for up to 4 weeks and join the next group',
];

/** Monthly price when split into 6 payments */
export const monthly = (price: number) => Math.round(price / 6);
