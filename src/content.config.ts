import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// Une page par projet, dans src/content/projets/. Le README décrit chaque champ.
const projets = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projets" }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      resume: z.string(),
      periode: z.string(),
      role: z.string(),
      pour: z.string().optional(),
      techniques: z.array(z.string()).min(1),
      lien: z.url().optional(),
      client: z.boolean(),
      faits: z.array(z.string()).min(1),
      captures: z.array(z.object({ image: image(), alt: z.string() })).default([]),
      chiffres: z.array(z.object({ valeur: z.string(), libelle: z.string() })).default([]),
      ordre: z.number().default(100),
      brouillon: z.boolean().default(false),
    }),
});

export const collections = { projets };
