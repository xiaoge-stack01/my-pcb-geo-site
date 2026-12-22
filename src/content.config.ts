import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().default('Blogs'),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    isHot: z.boolean().default(false),
  }),
});

export const collections = { blog };