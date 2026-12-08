// Lista los datos pendientes (valores "TODO") de folios publicados y del CV. No falla: informa.
import { readdirSync, readFileSync } from "node:fs";
import { parse } from "yaml";

const pendientes = [];
const recorrer = (v, donde) => {
  if (typeof v === "string") v.trim().startsWith("TODO") && pendientes.push(`${donde}: ${v}`);
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) recorrer(x, `${donde}.${k}`);
};
for (const f of readdirSync("src/content/folios").filter((f) => f.endsWith(".yaml")).sort()) {
  const d = parse(readFileSync(`src/content/folios/${f}`, "utf-8"));
  if (d.publicar) recorrer(d, d.codigo);
}
recorrer(parse(readFileSync("src/data/cv.yaml", "utf-8")), "cv");
const es = pendientes.filter((p) => !/\.en$/.test(p));
console.log(es.length ? `\n${es.length} datos pendientes (se ven marcados en el sitio):\n  ${es.join("\n  ")}` : "\nSin datos pendientes.");
