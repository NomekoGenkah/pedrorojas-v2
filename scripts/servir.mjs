// Servidor estático mínimo sobre dist/ (para imprimir el CV y sacar capturas sin depender de astro preview).
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const tipos = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".woff": "font/woff", ".pdf": "application/pdf", ".stl": "model/stl", ".png": "image/png" };

export function servir(raiz = "dist", puerto = 0) {
  const srv = createServer(async (req, res) => {
    let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
    let f = join(raiz, p);
    try {
      if ((await stat(f)).isDirectory()) f = join(f, "index.html");
      res.writeHead(200, { "content-type": tipos[extname(f)] ?? "application/octet-stream" });
      res.end(await readFile(f));
    } catch {
      res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      res.end(await readFile(join(raiz, "404.html")).catch(() => "404"));
    }
  });
  return new Promise((ok) => srv.listen(puerto, "127.0.0.1", () => ok({ srv, url: `http://127.0.0.1:${srv.address().port}` })));
}
