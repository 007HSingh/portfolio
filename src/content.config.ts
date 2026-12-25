import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    stack: z
      .array(
        // The filter joins tags with this character
        z.string().refine((tag) => !tag.includes("|"), "Tags cannot contain |")
      )
      .min(1),
    role: z.string().optional(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    status: z.enum(["shipped", "in-progress", "archived"]),
  }),
});

export const collections = { projects };
