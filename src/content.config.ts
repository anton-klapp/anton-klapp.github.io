import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { areas } from './site';

// Everything on the site is one kind of file. `area` decides where it appears.
const work = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/work' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    area: z.string().refine((a) => areas.some((x) => x.id === a), { error: `Use one of: ${areas.map((a) => a.id).join(', ')}` }),
    date: z.coerce.date(),                  // newest first, unfinished things last
    summary: z.string().max(140).optional(),
    image: image().optional(),              // shown on its page, unless there is something to play
    imageAlt: z.string().default(''),
    status: z.string().optional(),          // instead of "Play" or "Soon"
    ready: z.boolean().default(true),       // false = listed, but without a page
    play: z.string().optional(),            // e.g. /play/my-game/index.html
    link: z.url().optional(),               // it lives on another website
    facts: z.record(z.string(), z.string()).default({}),
  }),
});

export const collections = { work };
