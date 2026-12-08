// Revisa el texto de todas las páginas de dist/ y falla si aparece algo que delate infraestructura
// propia: IPs, localhost, puertos o dominios internos. La vista técnica tiene que ser estática y genérica.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const reglas = [
  ["IPv4", /\b(?:\d{1,3}\.){3}\d{1,3}\b/g],
  ["IPv6", /\b(?:[0-9a-f]{1,4}:){3,7}[0-9a-f]{1,4}\b/gi],
  ["localhost", /\blocalhost\b/gi],
  ["host:puerto", /\b[a-z0-9.-]+:\d{2,5}\b/gi],
  ["dominio interno", /\b[a-z0-9-]+\.(?:local|lan|internal|home\.arpa|ts\.net|intranet|corp)\b/gi],
];

const html = [];
(function buscar(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) buscar(p);
    else if (f.endsWith(".html")) html.push(p);
  }
})("dist");

let hallazgos = 0;
for (const archivo of html) {
  // Solo el texto visible y los atributos: sin <style>, <script> ni URLs de recursos propios.
  const texto = readFileSync(archivo, "utf-8")
    .replace(/<(style|script)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, (tag) => " " + (tag.match(/(?:alt|title|aria-label|content)="[^"]*"/g) ?? []).join(" ") + " ");
  for (const [nombre, re] of reglas) {
    for (const m of texto.matchAll(re)) {
      console.error(`✗ ${archivo}: ${nombre} → "${m[0]}"`);
      hallazgos++;
    }
  }
}
console.log(hallazgos ? `${hallazgos} hallazgos` : `✓ ${html.length} páginas sin IPs, puertos ni dominios internos`);
process.exit(hallazgos ? 1 : 0);
