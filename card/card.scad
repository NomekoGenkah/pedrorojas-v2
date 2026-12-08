// Tarjeta PCB de pedrorojas.cl — 85,6 × 54 mm, relieve en una sola cara.
// Base clara (BASE_H) + relieve oscuro (RELIEVE_H): un solo cambio de filamento en Z = BASE_H.
// part = "base" | "relieve" | "todo"
include <lib/comun.scad>
use <fonts/IBMPlexMono-Bold.ttf>

part = "todo";
COLOR_BASE = "#F2F2F2";     // PLA blanco
COLOR_RELIEVE = "#C8102E";  // PLA rojo

// ---------- Tarjeta ----------
ANCHO = 85.6;
ALTO  = 54;
RADIO = 3.18;   // esquina ISO/IEC 7810 ID-1
M     = 4;      // margen izquierdo del contenido

FUENTE = "IBM Plex Mono:style=Bold";

// ---------- Zonas ----------
// QR (con su margen claro) en la esquina superior derecha, al ras del borde.
QR_X = ANCHO - QR_ZONA;              // 46,0
QR_Y = ALTO - QR_ZONA;               // 14,4
SIMB_X = QR_X + MARGEN_QR * MODULO;  // inicio del símbolo
SIMB_Y = QR_Y + MARGEN_QR * MODULO;
COL_DER = QR_X - 2;                  // nada en relieve a la derecha de esto sobre la franja del QR

// ---------- Textos ----------
NOMBRE_T = 8;      // alto de mayúscula ≈ tamaño (Plex Mono)
TEXTO_T  = 2.8;    // ≥ 2,8 para que el trazo del Bold quede sobre ~0,45 mm

ENGROSE = 0.07;    // los textos chicos se engrosan 0,07 mm por lado: trazo ≥ 0,5 mm

module texto(t, s, x, y, engrose = 0) {
  translate([x, y]) offset(r = engrose)
    text(t, size = s, font = FUENTE, halign = "left", valign = "baseline");
}

// ---------- Elementos de circuito ----------
TR = TRAZO_MIN;  // ancho de pista

module pista(pts) {  // polilínea de ancho TR con uniones redondeadas
  for (i = [0 : len(pts) - 2])
    hull() { translate(pts[i]) circle(d = TR); translate(pts[i + 1]) circle(d = TR); }
}

module via(p, d = 2.4, hueco = 1.0) {  // anillo: el hueco deja ver la base
  translate(p) difference() { circle(d = d); circle(d = hueco); }
}

CHIP = [11, 7];
CHIP_Y = 18.5;
CHIP_PASO = CHIP.x + 2.5;
function chip_x(i) = M + i * CHIP_PASO;
function pata_x(i, k) = chip_x(i) + 2.5 + k * 3;  // 3 patas por lado: k = 0, 1, 2

module chip(i, etiqueta) {
  x = chip_x(i);
  translate([x, CHIP_Y]) difference() {          // cuerpo en contorno
    square(CHIP);
    translate([TR, TR]) square(CHIP - [2 * TR, 2 * TR]);
  }
  for (k = [0 : 2]) {                            // patas arriba y abajo
    translate([pata_x(i, k) - TR / 2, CHIP_Y - 1.4]) square([TR, 1.4]);
    translate([pata_x(i, k) - TR / 2, CHIP_Y + CHIP.y]) square([TR, 1.4]);
  }
  translate([x + CHIP.x / 2, CHIP_Y + CHIP.y / 2])
    offset(r = ENGROSE) text(etiqueta, size = 2.6, font = FUENTE, halign = "center", valign = "center");
}

// Peineta de contactos tipo conector de borde, abajo a la derecha.
DEDOS_X0 = 64; DEDOS_N = 6; DEDO = [1.8, 4.2]; DEDO_PASO = 3;
function dedo_x(j) = DEDOS_X0 + j * DEDO_PASO + DEDO.x / 2;

module dedos() {
  for (j = [0 : DEDOS_N - 1])
    translate([dedo_x(j) - DEDO.x / 2, 1.2]) square(DEDO);
}

module pistas() {
  tope_dedo = 1.2 + DEDO.y;
  // P03 → baja por el borde de la columna y corre bajo el QR hasta el primer dedo
  pista([[pata_x(2, 2), CHIP_Y - 1.4], [pata_x(2, 2), 15.6], [COL_DER - 1, 12.8], [dedo_x(0) - 1.5, 12.8],
         [dedo_x(0), 11.3], [dedo_x(0), tope_dedo]]);
  // Dedos restantes → vías escalonadas
  for (j = [1 : DEDOS_N - 1]) {
    vy = 7.6 + (j % 2) * 3.2;
    pista([[dedo_x(j), tope_dedo], [dedo_x(j), vy]]);
    via([dedo_x(j), vy]);
  }
  // Patas superiores → vías bajo el nombre
  pista([[pata_x(0, 1), CHIP_Y + CHIP.y + 1.4], [pata_x(0, 1), 29.4]]);  via([pata_x(0, 1), 29.4]);
  pista([[pata_x(1, 0), CHIP_Y + CHIP.y + 1.4], [pata_x(1, 0), 27.6], [pata_x(0, 2), 27.6], [pata_x(0, 2), CHIP_Y + CHIP.y + 1.4]]);
  pista([[pata_x(2, 1), CHIP_Y + CHIP.y + 1.4], [pata_x(2, 1), 29.4]]);  via([pata_x(2, 1), 29.4]);
  // Bus entre chips
  pista([[pata_x(0, 2), CHIP_Y - 1.4], [pata_x(0, 2), 15.6], [pata_x(1, 0), 15.6], [pata_x(1, 0), CHIP_Y - 1.4]]);
  pista([[pata_x(1, 2), CHIP_Y - 1.4], [pata_x(1, 2), 15.6], [pata_x(2, 0), 15.6], [pata_x(2, 0), CHIP_Y - 1.4]]);
}

module relieve_2d() {
  texto("PEDRO", NOMBRE_T, M, 43.5);
  texto("ROJAS", NOMBRE_T, M, 33);
  chip(0, "P01"); chip(1, "P02"); chip(2, "P03");
  pistas();
  dedos();
  texto("Software · datos · infra", TEXTO_T, M, 7.8, ENGROSE);
  texto("pedrorojas.cl", TEXTO_T, M, 3.2, ENGROSE);
}

// ---------- Ensamble ----------
module contorno_2d() { offset(r = RADIO) offset(delta = -RADIO) square([ANCHO, ALTO]); }

// Todo lo rojo, en 2D: dibujo recortado a la tarjeta (sin invadir el margen claro del QR) + QR.
module relieve_total_2d() {
  intersection() {
    offset(delta = -0.6) contorno_2d();
    difference() { relieve_2d(); translate([QR_X, QR_Y]) square(QR_ZONA); }
  }
  translate([SIMB_X, SIMB_Y]) qr_2d();
}

if (part == "svg-base") contorno_2d();
if (part == "svg-relieve") relieve_total_2d();

if (part == "base" || part == "todo")
  color(COLOR_BASE) linear_extrude(BASE_H) contorno_2d();

if (part == "relieve" || part == "todo")
  color(COLOR_RELIEVE) translate([0, 0, BASE_H - 0.001])
    linear_extrude(RELIEVE_H + 0.001) relieve_total_2d();
