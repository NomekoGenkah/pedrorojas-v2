"""Une el contorno y el relieve exportados por OpenSCAD en un solo SVG con los colores de impresión.

Uso: python compose_svg.py <base.svg> <relieve.svg> <salida.svg>
"""
import re
import sys

ANCHO, ALTO = 85.6, 54


def paths(ruta: str) -> str:
    svg = open(ruta, encoding="utf-8").read()
    d = " ".join(re.findall(r'<path d="([^"]+)"', svg))
    return re.sub(r"-?\d+\.\d+", lambda m: f"{float(m.group()):.2f}".rstrip("0").rstrip("."), d)


base, relieve, salida = sys.argv[1:4]
# OpenSCAD exporta con Y invertida (y = -y_modelo) y viewBox según el contenido: se normaliza a 0..ANCHO × 0..ALTO.
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-ALTO} {ANCHO} {ALTO}" role="img">
<path class="base" fill="#F2F2F2" fill-rule="evenodd" d="{paths(base)}"/>
<path class="relieve" fill="#C8102E" fill-rule="evenodd" d="{paths(relieve)}"/>
</svg>
'''
open(salida, "w", encoding="utf-8").write(svg)
print(f"{salida}: {len(svg) // 1024} KB")
