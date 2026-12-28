// src/content.config.ts
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const adrs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/adrs" }),
  schema: z.object({
    id: z.string(),        // e.g., "ADR-01"
    title: z.string(),
    summary: z.string(),
    date: z.string(),
    status: z.enum(["Accepted", "Draft"]).default("Accepted"),
    tags: z.array(z.string()),
  }),
});

export const collections = { adrs };