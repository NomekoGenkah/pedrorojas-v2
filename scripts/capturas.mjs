// Capturas de revisión: node scripts/capturas.mjs <carpeta_salida> (dentro de la imagen de Playwright)
import { chromium } from "playwright";
import { servir } from "./servir.mjs";

const out = process.argv[2] ?? "capturas";
const { srv, url } = await servir("dist");
const b = await chromium.launch();
const vistas = [
  ["escritorio", { width: 1440, height: 900 }],
  ["movil", { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true }],
];
for (const [nombre, viewport] of vistas) {
  const p = await b.newPage({ viewport, deviceScaleFactor: viewport.deviceScaleFactor ?? 1 });
  for (const [ruta, id] of [["/", "inicio"], ["/folio/p01/", "p01"], ["/folio/p02/", "p02"], ["/cv/", "cv"], ["/en/", "en"], ["/tecnica/", "rack"], ["/tecnica/p01/", "t-p01"], ["/tecnica/p02/", "t-p02"], ["/en/tecnica/p03/", "t-p03-en"]]) {
    await p.goto(url + ruta, { waitUntil: "networkidle" });
    const sobra = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (sobra > 0) console.error(`✗ ${nombre} ${ruta}: ${sobra}px de scroll horizontal`);
    await p.screenshot({ path: `${out}/${nombre}-${id}.png`, fullPage: true });
  }
}
await b.close();
srv.close();
