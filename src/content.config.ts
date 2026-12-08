import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Texto en los dos idiomas. Un valor que empieza con "TODO" se muestra marcado como pendiente.
export const bilingue = z.object({ es: z.string(), en: z.string() });

// Texto técnico corto: igual en ambos idiomas, o uno por idioma.
const etiqueta = z.union([z.string(), bilingue]);

// Vista técnica. Datos estáticos: nada de IPs, puertos ni dominios internos (lo revisa scripts/verificar-tecnica.mjs).
const tecnica = z.object({
  diagrama: z
    .object({
      nodos: z.array(
        z.object({
          id: z.string(),
          etiqueta,
          col: z.number().int().min(0),
          fila: z.number().int().min(0),
          tipo: z.enum(["propio", "externo", "datos"]).default("propio"),
        }),
      ),
      enlaces: z.array(z.object({ de: z.string(), a: z.string(), etiqueta: etiqueta.optional() })),
    })
    .optional(),
  decisiones: z.array(z.object({ titulo: bilingue, detalle: bilingue })).default([]),
  fallos: z.array(z.object({ sintoma: bilingue, causa: bilingue, arreglo: bilingue })).default([]),
});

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
    tecnica: tecnica.optional(),
  }),
});

export const collections = { folios };
