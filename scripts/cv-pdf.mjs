// Imprime /cv y /en/cv a PDF en public/ y dist/. Falla si alguno no cabe en una página A4.
// Se versionan en public/: el build de Cloudflare Pages no trae Chromium.
// Correr con: npm run cv  (usa la imagen oficial de Playwright en Docker)
import { copyFile } from "node:fs/promises";
import { chromium } from "playwright";
import { servir } from "./servir.mjs";

const salidas = [
  { ruta: "/cv/", archivo: "pedro-rojas-cv.pdf" },
  { ruta: "/en/cv/", archivo: "pedro-rojas-cv-en.pdf" },
];

const { srv, url } = await servir("dist");
const navegador = await chromium.launch();
let error = false;
try {
  const pagina = await navegador.newPage();
  for (const { ruta, archivo } of salidas) {
    await pagina.goto(url + ruta, { waitUntil: "networkidle" });
    await pagina.emulateMedia({ media: "print" });
    const desborde = await pagina.$eval(".hoja", (h) => h.scrollHeight - h.clientHeight);
    await pagina.pdf({ path: `public/${archivo}`, format: "A4", printBackground: true, preferCSSPageSize: true });
    await copyFile(`public/${archivo}`, `dist/${archivo}`);
    if (desborde > 1) {
      console.error(`✗ ${ruta}: el contenido se pasa de una página por ${desborde}px`);
      error = true;
    } else console.log(`✓ ${archivo}`);
  }
} finally {
  await navegador.close();
  srv.close();
}
process.exit(error ? 1 : 0);
