# Brief: rediseño de pedrorojas.cl

Página personal original, con el CV como corresponde, pero que no sea la típica página de CV.

## Concepto (tres piezas, una historia)

1. **Tarjeta física** estilo placa PCB, impresa en 3D. Su QR abre la web. → `card/`
2. **Vista "Pública"** (por defecto): portal de "transparencia activa" ficticio. Menú numerado,
   proyectos como tabla de folios (código, materia, estado) y ficha por proyecto (materia, rol,
   estado). Botón "Descargar CV" siempre visible. Humor sutil. Claramente personal: **sin escudos,
   logos ni colores de gobierno**.
3. **Vista "Técnica"**: mismos proyectos estilo rack/consola, con diagrama de arquitectura,
   decisiones y qué falló. Interruptor Pública / Técnica.

Cada proyecto tiene un código (P01, P02…) que se repite en tarjeta, web y vista técnica.

## Visor 3D

Tarjeta en 3D en la portada (three.js; base y relieve como mallas separadas), botón para descargar
el STL listo para imprimir, alternativa estática sin WebGL, usable en móvil y sin bloquear la carga.

## Estilo y stack

- Papel crema `#F4F1E8`, rojo `#A3152A` (antes verde PCB: cambió para calzar con la tarjeta impresa en rojo), cobre `#EF9F27` solo para conexiones.
- IBM Plex Mono (títulos y códigos), IBM Plex Sans (texto).
- Astro, sitio estático, sin depender del homeserver. Hosting: Cloudflare Pages.
- Una sola fuente de datos: un archivo por proyecto alimenta las dos vistas y el CV.
- Responsive y accesible. Español e inglés.

## Restricciones

- Titular: "Ingeniero en Computación" (confirmado el 2026-12-08; reemplaza la regla anterior).
- No incluir CHIBI.
- Proyectos bajo convenio: no se publican (ni en el sitio ni en este repo) hasta confirmar que se puede.
- BidPilot CL (sucesor de LicitIA): por ahora no se publica.
- Vista técnica: datos estáticos; nada de IPs, puertos, dominios internos ni conexión al homelab.
- No inventar fechas, métricas ni logros: si falta un dato, TODO visible.
- No publicar teléfono. Contacto público: correo, GitHub, LinkedIn.

## Fases (cada una cierra con OK explícito)

0. Preguntas, estructura y plan ✔
1. Tarjeta en OpenSCAD + pieza de prueba del QR ✔
2. Vista pública + CV (web y PDF) ✔
3. Vista técnica ✔
4. Visor 3D y descarga del STL
5. Deploy en pedrorojas.cl

## Decisiones tomadas

- Tarjeta en **PLA blanco (base) + rojo (relieve)**, un cambio de filamento a 1,2 mm.
  Un solo color no sirve para el QR (ver `card/README.md`).
- Sin hueco NFC por ahora (no hay stickers); queda como parámetro futuro.
- OpenSCAD vía Docker (`openscad/openscad:dev`) para que local y CI generen lo mismo.
- Estado del dominio (2026-12-08): DNS en Cloudflare; el apex apunta a Vercel, que redirige a
  `www`, pero `www` no tiene registro DNS. Se resuelve en la fase 5.
- Folios: P01 LicitIA, P02 Homelab, P03 argos-board (chips de la tarjeta), P04 Estado CEC, P05 Vida en
  Órbita, P06 Solarired. P07 reservado (fuera del repo hasta confirmarse).
- LicitIA figura como "Sustituido" sin nombrar a su sucesor (BidPilot CL), que no se publica por ahora.
- Práctica en el Software Factory Lab: profesional, jun – dic 2026.
- Contacto público: correo, GitHub y LinkedIn. Sin teléfono.
- Astro 6.4 (Astro 7 pide Node ≥ 22.23.4; el equipo tiene 22.22.1).
- PDF del CV y STL de la tarjeta se generan en local con Docker y se versionan en `public/`, porque el
  build de Cloudflare Pages no tiene Chromium ni OpenSCAD.
- Vista técnica en `/tecnica/`: rack con todos los folios y una unidad por proyecto (diagrama generado
  desde el YAML, decisiones y qué falló, con datos de los PLAN/README/historial de cada repo). Paleta de
  consola con las mismas variables CSS. `scripts/verificar-tecnica.mjs` hace fallar el build si aparece
  una IP, `localhost`, un `host:puerto` o un dominio interno en cualquier página.
