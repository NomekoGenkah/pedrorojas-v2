import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Texto en los dos idiomas. Un valor que empieza con "TODO" se muestra marcado como pendiente.
export const bilingue = z.object({ es: z.string(), en: z.string() });

const folios = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/folios" }),
  schema: z.object({
    codigo: z.string().regex(/^P\d{2}$/),
    nombre: z.string(),
    publicar: z.boolean(),
    tarjeta: z.boolean(), // aparece como chip en la tarjeta impresa
    estado: z.enum(["vigente", "en-tramite", "sustituido", "pendiente"]),
    nota_estado: bilingue.optional(),
    materia: bilingue,
    rol: bilingue,
    periodo: bilingue,
    resumen: bilingue,
    stack: z.array(z.string()),
    enlaces: z.array(z.object({ texto: bilingue, url: z.url() })),
  }),
});

export const collections = { folios };
