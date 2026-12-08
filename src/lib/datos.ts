import { readFileSync } from "node:fs";
import { getCollection } from "astro:content";
import { parse } from "yaml";
import { z } from "astro/zod";
import { bilingue } from "../content.config";

export async function foliosPublicos() {
  const todos = await getCollection("folios", (f) => f.data.publicar);
  return todos.map((f) => f.data).sort((a, b) => a.codigo.localeCompare(b.codigo));
}

const cvSchema = z.object({
  nombre: z.string(),
  nombre_completo: z.string(),
  titular: bilingue,
  lema: bilingue,
  ubicacion: bilingue,
  contacto: z.object({ email: z.email(), github: z.url(), linkedin: z.url(), sitio: z.url() }),
  perfil: bilingue,
  experiencia: z.array(
    z.object({
      cargo: bilingue,
      organizacion: z.string(),
      periodo: bilingue,
      modalidad: bilingue,
      logros: z.array(bilingue),
    }),
  ),
  proyectos: z.array(z.string()),
  habilidades: z.array(z.object({ categoria: bilingue, detalle: bilingue })),
  idiomas: bilingue,
  educacion: z.array(z.object({ titulo: bilingue, institucion: z.string(), periodo: bilingue })),
  intereses: bilingue,
});

export const cv = cvSchema.parse(parse(readFileSync("src/data/cv.yaml", "utf-8")));

export const fechaBuild = new Date();
