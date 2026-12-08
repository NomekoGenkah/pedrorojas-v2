"""Busca zonas del relieve más finas que la boquilla (apertura morfológica sobre el raster).

Uso: python check_trazos.py <modelo.stl> [ancho_min_mm]
"""
import sys
from PIL import Image, ImageChops, ImageFilter
import verify_qr as v

v.PX_MM = 40
ancho = float(sys.argv[2]) if len(sys.argv) > 2 else 0.4
img = v.rasterizar(v.leer_stl(sys.argv[1]), (255, 255, 255), (0, 0, 0)).convert("L")
mask = img.point(lambda x: 255 if x < 128 else 0)        # relieve = blanco
k = int(ancho * v.PX_MM) | 1
abierto = mask.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.MaxFilter(k))
perdido = ImageChops.subtract(mask, abierto)
px = sum(1 for p in perdido.getdata() if p)
total = sum(1 for p in mask.getdata() if p)
print(f"relieve que no soporta {ancho} mm: {100*px/total:.2f}% del área")
bbox = perdido.point(lambda x: 255 if x else 0).getbbox()
print("zona afectada (px):", bbox)
perdido.save("out/trazos-finos.png")
