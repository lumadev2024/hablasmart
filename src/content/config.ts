import { defineCollection, z } from 'astro:content';

/**
 * Collezione "blog": articoli in Markdown in src/content/blog/.
 * File che iniziano con "_" (es. _TEMPLATE-articolo.md) sono ignorati.
 */
const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Siti web', 'E-commerce', 'Software', 'Consigli']),
    author: z.string().optional().default('Habla Smart'),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = {
  blog: blogCollection,
};
