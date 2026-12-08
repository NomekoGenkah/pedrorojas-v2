// Pieza de prueba: solo el QR con su margen. Sirve para validar contraste,
// el cambio de filamento y la lectura con el celular antes de imprimir la tarjeta.
// part = "base" | "relieve" | "todo"
include <lib/comun.scad>

part = "todo";
COLOR_BASE = "#F2F2F2";     // PLA blanco
COLOR_RELIEVE = "#C8102E";  // PLA rojo
BORDE = 2;  // mm de placa alrededor de la zona silenciosa (para despegarla de la cama)

LADO = QR_ZONA + 2 * BORDE;
OFF  = BORDE + MARGEN_QR * MODULO;  // dónde empieza el símbolo

if (part == "base" || part == "todo")
  color(COLOR_BASE) placa(LADO, LADO, 2, BASE_H);
if (part == "relieve" || part == "todo")
  color(COLOR_RELIEVE) translate([OFF, OFF, 0]) qr_relieve();
