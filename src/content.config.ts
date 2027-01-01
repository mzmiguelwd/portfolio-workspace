import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    name: z.string(),
    order: z.number(),
    visual: z.enum(['naticake', 'server', 'underwater', 'space-uv']),
    summary: z.string(),
    role: z.string(),
    // Only the projects with details have their own page.
    details: z
      .object({
        status: z.string(),
        technologies: z.array(z.string()),
        code: z.url().optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
