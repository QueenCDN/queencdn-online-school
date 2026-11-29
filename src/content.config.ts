import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { file, glob } from 'astro/loaders';

/** Course cover illustrations (built in HTML/SVG, see src/components/covers) */
export const coverKinds = ['ux', 'frontend', 'python', 'branding', 'performance', 'content'] as const;

/**
 * Courses: one Markdown file per course. Frontmatter holds the program; the body is the long "about" text.
 */
const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    category: z.enum(['design', 'code', 'marketing']),
    intent: z.enum(['design', 'websites', 'brands', 'data']),
    cover: z.enum(coverKinds),
    promise: z.string(),
    summary: z.string(),
    metaDescription: z.string(),
    weeks: z.number(),
    hoursPerWeek: z.string(),
    level: z.enum(['Beginner', 'Intermediate']),
    levelNote: z.string(),
    nextStart: z.string(),
    badge: z.string().optional(),
    prices: z.object({ basic: z.number(), standard: z.number(), pro: z.number() }),
    teacher: reference('teachers'),
    forWho: z.array(z.object({ title: z.string(), text: z.string() })),
    outcomes: z.array(z.string()),
    tools: z.array(z.string()),
    modules: z.array(
      z.object({
        weeks: z.string(),
        title: z.string(),
        lessons: z.array(z.string()),
        task: z.string(),
      }),
    ),
    projects: z.array(z.object({ title: z.string(), student: z.string(), text: z.string() })),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })),
    order: z.number(),
  }),
});

/** Teachers: one Markdown file per teacher, the body is the bio. */
const teachers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/teachers' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      years: z.number(),
      photo: image(),
      photoAlt: z.string(),
      focus: z.string().optional(),
      background: z.string(),
      skills: z.array(z.string()),
      quote: z.string(),
      reviewTime: z.string(),
      order: z.number(),
    }),
});

/** Blog posts */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.enum(['Career', 'Design', 'Code', 'Marketing', 'Learning']),
      readingMinutes: z.number(),
      author: reference('teachers'),
      cover: image(),
      coverAlt: z.string(),
    }),
});

/** Study plans (Basic / Standard / Pro). Prices live on each course. */
const plans = defineCollection({
  loader: file('src/content/plans.json'),
  schema: z.object({
    id: z.enum(['basic', 'standard', 'pro']),
    name: z.string(),
    tagline: z.string(),
    features: z.array(z.string()),
    highlight: z.boolean().default(false),
    badge: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { courses, teachers, blog, plans };
