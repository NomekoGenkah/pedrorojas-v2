// Auditoría axe-core (WCAG 2.1 AA) de todas las páginas de dist/. Falla si hay violaciones.
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { servir } from "./servir.mjs";

const paginas = [];
(function buscar(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) buscar(p);
    else if (f === "index.html") paginas.push("/" + d.replace(/^dist\/?/, "") + (d === "dist" ? "" : "/"));
  }
})("dist");

const { srv, url } = await servir("dist");
const b = await chromium.launch();
let total = 0;
for (const ruta of paginas.map((p) => p.replace("//", "/"))) {
  for (const width of [1280, 390]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } });
    const pg = await ctx.newPage();
    await pg.goto(url + ruta);
    const r = await new AxeBuilder({ page: pg }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    for (const v of r.violations) console.error(`✗ ${ruta} @${width}: ${v.id} (${v.nodes.length}) ${v.help}`);
    total += r.violations.length;
    await ctx.close();
  }
}
await b.close();
srv.close();
console.log(total ? `${total} violaciones` : `✓ ${paginas.length} páginas sin violaciones WCAG 2.1 AA`);
process.exit(total ? 1 : 0);
