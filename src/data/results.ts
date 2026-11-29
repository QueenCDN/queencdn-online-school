import type { ImageMetadata } from 'astro';
import marta from '../assets/photos/student-marta.jpg';
import aisha from '../assets/photos/student-aisha.jpg';

/** "Report card": graduate survey six months after the course (fictional data). */
export const survey = {
  title: 'Six months after the course',
  subtitle: 'Where Brightpath graduates are now',
  stamp: ['Survey', '2025', 'n=1,240'],
  rows: [
    { label: 'Working in their new field', value: 64 },
    { label: 'Freelancing with paying clients', value: 18 },
    { label: 'Got a raise in their current job', value: 9 },
    { label: 'Still looking', value: 9, muted: true },
  ],
  totals: [
    { value: '4.5 mo', label: 'median time to first job' },
    { value: '4.9/5', label: 'average course rating' },
    { value: '83%', label: 'finish their course' },
  ],
};

export interface Story {
  name: string;
  course: string;
  year: number;
  headline: string;
  quote: string;
  photo: ImageMetadata;
  photoAlt: string;
}

export const stories: Story[] = [
  {
    name: 'Marta Silva',
    course: 'UX/UI Design',
    year: 2025,
    headline: 'Retail → Junior UX',
    quote: 'My first client found me through the course case study. Five months from the first lesson to the offer.',
    photo: marta,
    photoAlt: 'Marta Silva smiling at her laptop in a bright office',
  },
  {
    name: 'Aisha Mensah',
    course: 'Frontend Developer',
    year: 2025,
    headline: '+€900 / month',
    quote: 'Three landing pages for local shops in my first month of freelancing — while keeping my day job.',
    photo: aisha,
    photoAlt: 'Aisha Mensah on a phone call at her desk with a laptop and a mug',
  },
];

/** Social proof line under the free-lesson form */
export const freeLessonProof = { count: '2,310', text: 'people took a free lesson this month' };
