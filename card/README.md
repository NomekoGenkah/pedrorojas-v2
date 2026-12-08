# Tarjeta PCB

Tarjeta de 85,6 × 54 mm (formato ID-1) impresa en dos colores con **un solo cambio de filamento**:

| Capa | Altura | Color | Qué es |
|---|---|---|---|
| Base | 0 – 1,2 mm (capas 1–6) | blanco | placa y fondo claro del QR |
| Relieve | 1,2 – 1,8 mm (capas 7–9) | rojo | QR, texto, chips P01–P03, pistas |

El QR codifica `HTTPS://PEDROROJAS.CL`: versión 2, corrección M, modo alfanumérico, módulos de 1,2 mm y
4 módulos de margen claro (39,6 mm en total).

## Generar

Requiere Docker. Todo corre en la imagen `pedrorojas-card` (OpenSCAD nightly + Python):

```sh
make image   # una vez
make all     # QR → STL de prueba y tarjeta → verificaciones
```

Salida en `out/` (no se versiona):

- `qr-test.stl`: pieza de prueba, solo el QR (43,6 × 43,6 mm). **Imprimir esta primero.**
- `tarjeta.stl`: tarjeta completa, lista para el slicer.
- `tarjeta-base.stl`, `tarjeta-relieve.stl`: las dos partes por separado (visor 3D de la web).
- `*.png`: vista superior rasterizada desde el STL, la misma imagen que se decodifica.

## Verificaciones (`make verify`)

- `verify_qr.py`: rasteriza las caras superiores del STL exportado (geometría real, no la matriz),
  lo pasa a escala de grises y lo decodifica con zxing-cpp a 3 resoluciones, con y sin desenfoque.
  Falla si alguna variante no devuelve exactamente `HTTPS://PEDROROJAS.CL`.
- `check_trazos.py`: apertura morfológica de 0,45 mm sobre el relieve; informa qué porcentaje del
  relieve es más fino que eso (lo que queda son esquinas de letras, no trazos completos).

## Imprimir (Ender 3 V3 KE, Creality Print)

1. PLA blanco cargado. Altura de capa **0,2 mm, también la primera capa** (si la primera fuera 0,25,
   el cambio ya no cae en el límite de 1,2 mm).
2. En la vista de capas, en la **capa 7 (Z = 1,4 mm, la primera por sobre 1,2)**, agregar
   *Pausa* o *Cambio de filamento*.
3. Cuando pause: retirar el blanco, cargar el rojo, purgar hasta que salga rojo limpio, limpiar la
   boquilla y reanudar.
4. Opcional: *ironing* solo en la superficie superior; deja el rojo más parejo y con menos brillo
   (menos reflejos al escanear).

Pieza de prueba: confirmar que el celular lee el QR en interior y con luz cálida, y revisar que los
módulos aislados (1,2 mm) quedaron pegados.

## ¿Un solo color?

No sirve para el QR:

- **Mismo color, solo relieve**: vista desde arriba no hay contraste, solo sombras laterales que
  dependen de la luz. `verify_qr.py --relieve "#F2F2F2"` falla en las 6 variantes.
- **Calado (QR perforado) sobre un fondo de otro color**: los módulos claros aislados quedan como
  islas sueltas; no se sostienen.
- **Dos piezas por separado que se encajan**: el relieve del QR son decenas de piezas disjuntas.

Sí funciona: **una pieza, un cambio de filamento** (lo de arriba). Alternativa de emergencia:
imprimir todo blanco y entintar solo la cara superior del relieve con un rodillo, como un timbre.

## Parámetros

Arriba de `card.scad` y `lib/comun.scad`: medidas, alturas, módulo y margen del QR, tamaños de texto
y ancho mínimo de pista (`TRAZO_MIN = 0,8`). Los textos chicos se engrosan 0,07 mm por lado
(`ENGROSE`) para que su trazo no quede bajo el ancho de la boquilla.

Fuente: IBM Plex Mono (`fonts/`, licencia SIL OFL).
