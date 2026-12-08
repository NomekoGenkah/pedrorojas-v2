// Piezas comunes de la tarjeta y de la pieza de prueba del QR.
include <../generated/qr.scad>

// ---------- Impresión (Ender 3 V3 KE, boquilla 0,4, capa 0,2) ----------
BASE_H    = 1.2;   // color claro: capas 1–6
RELIEVE_H = 0.6;   // color oscuro: capas 7–9. Cambio de filamento en Z = BASE_H
TRAZO_MIN = 0.8;   // ancho mínimo de todo lo que va en relieve (2 líneas de 0,4)
$fn = 64;

// ---------- QR ----------
MODULO = 1.2;      // mm por módulo
MARGEN_QR = 4;     // módulos de margen claro (zona silenciosa)
QR_LADO = QR_N * MODULO;                    // 30,0 mm: el símbolo
QR_ZONA = (QR_N + 2 * MARGEN_QR) * MODULO;  // 39,6 mm: símbolo + margen

// Módulos oscuros del QR en relieve. Origen = esquina inferior izquierda del SÍMBOLO (sin margen).
module qr_relieve() {
  e = 0.001; // solape mínimo entre módulos vecinos para que la malla quede unida
  for (r = [0 : QR_N - 1], c = [0 : QR_N - 1])
    if (QR_MATRIZ[r][c] == 1)
      translate([c * MODULO - e, (QR_N - 1 - r) * MODULO - e, BASE_H - e])
        cube([MODULO + 2 * e, MODULO + 2 * e, RELIEVE_H + e]);
}

// Lo mismo en 2D (para exportar SVG y para extruir junto al resto del relieve).
module qr_2d() {
  e = 0.001;
  for (r = [0 : QR_N - 1], c = [0 : QR_N - 1])
    if (QR_MATRIZ[r][c] == 1)
      translate([c * MODULO - e, (QR_N - 1 - r) * MODULO - e]) square(MODULO + 2 * e);
}

// Rectángulo de esquinas redondeadas, apoyado en z=0.
module placa(ancho, alto, radio, h) {
  linear_extrude(h)
    offset(r = radio) offset(delta = -radio) square([ancho, alto]);
}
