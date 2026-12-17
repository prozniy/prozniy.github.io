import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { topicIds, type TopicId } from "./lib/topics";

const articles = defineCollection({
  loader: glob({ base: "./src/content/articles", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    searchTitle: z.string().min(1).optional(),
    share: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      alt: z.string().min(1),
    }).optional(),
    order: z.number().int().positive(),
    topic: z.enum(topicIds as [TopicId, ...TopicId[]]),
    contexts: z.array(z.string().min(1)).optional(),
    topicOrder: z.number().int().positive().optional(),
    related: z.array(z.string().min(1)).optional(),
    status: z.enum(["review", "approved"]),
    art: z.enum(["vybor", "pozitsiya", "motivatsiya", "otnosheniya", "petlya"]),
    published: z.string().date().optional(),
    source: z.string().url().optional(),
  }),
});
export const collections = { articles };
