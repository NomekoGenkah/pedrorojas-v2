# pedrorojas.cl

Sitio personal de Pedro Rojas y la tarjeta PCB impresa en 3D que apunta a él.

- `card/`: tarjeta paramétrica en OpenSCAD, generación y verificación del QR. Ver `card/README.md`.
- `docs/BRIEF.md`: concepto, restricciones y fases.
- `src/content/folios/*.yaml`: un archivo por proyecto; alimenta la portada, las fichas y el CV.
- `src/data/cv.yaml`: experiencia, habilidades y educación (español e inglés).

```sh
npm install
npm run dev        # desarrollo
npm run build      # sitio en dist/; falla si hay IPs, puertos o dominios internos; lista los TODO
npm run cv         # build + PDF del CV (es/en) en public/; falla si no cabe en una página
npm run a11y       # axe-core WCAG 2.1 AA sobre todas las páginas, escritorio y móvil
npm run capturas   # capturas de revisión en capturas/ y aviso de scroll horizontal
npm run card       # regenera tarjeta, QR verificado y archivos en public/tarjeta/
```

Los scripts con navegador usan la imagen oficial de Playwright en Docker.
