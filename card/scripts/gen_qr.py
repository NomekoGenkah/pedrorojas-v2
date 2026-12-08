"""Genera la matriz del QR de la tarjeta como un archivo .scad.

Falla si el símbolo no sale exactamente como se especificó (versión 2, corrección M,
modo alfanumérico), para que un cambio de texto no altere el tamaño impreso en silencio.

Uso: python gen_qr.py <salida.scad>
"""

import sys

import segno

TEXTO = "HTTPS://PEDROROJAS.CL"  # mayúsculas: cabe en modo alfanumérico (más denso que bytes)
VERSION = 2
ERROR = "M"


def main(salida: str) -> None:
    qr = segno.make(TEXTO, version=VERSION, error=ERROR.lower(), mode="alphanumeric", boost_error=False)
    assert qr.version == VERSION, qr.version
    assert qr.error == ERROR, qr.error
    assert qr.mode == "alphanumeric", qr.mode

    filas = [[1 if m else 0 for m in fila] for fila in qr.matrix]  # sin margen; el margen lo pone OpenSCAD
    n = len(filas)
    assert n == 17 + 4 * VERSION == 25, n

    lineas = ",\n".join("  [" + ",".join(map(str, f)) + "]" for f in filas)
    with open(salida, "w", encoding="utf-8") as f:
        f.write(
            "// GENERADO por card/scripts/gen_qr.py: no editar a mano.\n"
            f"// Texto: {TEXTO} | versión {VERSION}-{ERROR} | máscara {qr.mask} | {n}x{n} módulos\n"
            f'QR_TEXTO = "{TEXTO}";\n'
            f"QR_N = {n};\n"
            "// Fila 0 = arriba. 1 = módulo oscuro (relieve).\n"
            f"QR_MATRIZ = [\n{lineas}\n];\n"
        )
    print(f"{salida}: {TEXTO} v{qr.version}-{qr.error} máscara {qr.mask}, {n}x{n}")


if __name__ == "__main__":
    main(sys.argv[1])
