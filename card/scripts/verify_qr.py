"""Verifica que el QR del STL exportado se lea, usando la geometría real (no la matriz).

Toma las caras superiores del STL (normal hacia +Z), las rasteriza vistas desde arriba
pintando según su altura (base = color claro, relieve = color oscuro) y decodifica la
imagen con zxing-cpp en escala de grises, como la ve la cámara de un celular.
Prueba varias resoluciones y desenfoques para no aprobar por casualidad.

Uso: python verify_qr.py <modelo.stl> <imagen_salida.png> [--relieve #C8102E] [--base #F2F2F2]
Sale con código 1 si alguna variante no decodifica el texto esperado.
"""

import argparse
import struct
import sys

import zxingcpp
from PIL import Image, ImageDraw, ImageFilter

ESPERADO = "HTTPS://PEDROROJAS.CL"
BASE_H, RELIEVE_H = 1.2, 0.6
PX_MM = 12  # resolución del raster
FONDO = (90, 90, 90)  # mesa gris alrededor de la pieza


def leer_stl(ruta: str) -> list[tuple[tuple[float, float, float], list[tuple[float, float, float]]]]:
    datos = open(ruta, "rb").read()
    if datos[:5] == b"solid" and b"facet" in datos[:300]:
        tris, normal, verts = [], None, []
        for linea in datos.decode().splitlines():
            p = linea.split()
            if not p:
                continue
            if p[0] == "facet":
                normal, verts = tuple(map(float, p[2:5])), []
            elif p[0] == "vertex":
                verts.append(tuple(map(float, p[1:4])))
            elif p[0] == "endfacet":
                tris.append((normal, verts))
        return tris
    n = struct.unpack_from("<I", datos, 80)[0]
    tris = []
    for i in range(n):
        v = struct.unpack_from("<12f", datos, 84 + i * 50)
        tris.append((v[0:3], [v[3:6], v[6:9], v[9:12]]))
    return tris


def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def rasterizar(tris, color_base, color_relieve) -> Image.Image:
    arriba = [(v, max(p[2] for p in v)) for n, v in tris if n[2] > 0.99]
    xs = [p[0] for v, _ in arriba for p in v]
    ys = [p[1] for v, _ in arriba for p in v]
    pad = 6.0
    x0, y1 = min(xs) - pad, max(ys) + pad
    ancho = int((max(xs) - min(xs) + 2 * pad) * PX_MM)
    alto = int((max(ys) - min(ys) + 2 * pad) * PX_MM)
    img = Image.new("RGB", (ancho, alto), FONDO)
    d = ImageDraw.Draw(img)
    tope = BASE_H + RELIEVE_H - 0.01
    for v, z in sorted(arriba, key=lambda t: t[1]):  # de abajo hacia arriba
        pts = [((p[0] - x0) * PX_MM, (y1 - p[1]) * PX_MM) for p in v]
        d.polygon(pts, fill=color_relieve if z >= tope else color_base)
    return img


def decodifica(img: Image.Image) -> str | None:
    res = zxingcpp.read_barcodes(img.convert("L"), formats=zxingcpp.BarcodeFormat.QRCode)
    return res[0].text if res else None


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("stl")
    ap.add_argument("png")
    ap.add_argument("--base", default="#F2F2F2")
    ap.add_argument("--relieve", default="#C8102E")
    a = ap.parse_args()

    img = rasterizar(leer_stl(a.stl), hex_rgb(a.base), hex_rgb(a.relieve))
    img.save(a.png)

    fallas = 0
    for escala in (1.0, 0.5, 0.25):
        for blur in (0, 1.5):
            v = img.resize((int(img.width * escala), int(img.height * escala)), Image.LANCZOS)
            if blur:
                v = v.filter(ImageFilter.GaussianBlur(blur))
            texto = decodifica(v)
            ok = texto == ESPERADO
            fallas += not ok
            print(f"  escala {escala:<4} blur {blur:<3} {'OK ' if ok else 'FALLA'} {texto!r}")
    print(f"{a.stl}: {'QR verificado' if not fallas else f'{fallas} variantes fallaron'} ({a.base} / {a.relieve})")
    return 1 if fallas else 0


if __name__ == "__main__":
    sys.exit(main())
