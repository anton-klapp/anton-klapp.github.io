import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${dir}` });

const projects = defineCollection({
  loader: md('projects'),
  schema: ({ image }) => z.object({
    title: z.string(),
    summary: z.string().max(140),
    kind: z.string(),                       // e.g. Game. One or two words
    date: z.coerce.date(),                  // newest first
    image: image(),
    imageAlt: z.string().default(''),
    status: z.string().optional(),          // e.g. Almost ready. Shown with the orange dot
    ready: z.boolean().default(true),       // false = shown on the homepage without a page
    featured: z.boolean().default(false),   // moves it to the top
    play: z.string().optional(),            // e.g. /play/my-game/index.html
    link: z.url().optional(),               // the project lives on another website
    facts: z.record(z.string(), z.string()).default({}),
  }),
});

const insights = defineCollection({
  loader: md('insights'),
  schema: z.object({ title: z.string(), summary: z.string().max(180), kind: z.string(), date: z.coerce.date() }),
});

const tools = defineCollection({
  loader: md('tools'),
  schema: z.object({ title: z.string(), summary: z.string().max(90), kind: z.string(), url: z.url(), order: z.number().default(100) }),
});

export const collections = { projects, insights, tools };
